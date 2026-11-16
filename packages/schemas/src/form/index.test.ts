import { describe, expect, it } from "vitest";
import {
  buildValuesSchema,
  fieldSchema,
  formSchema,
  buildDefaultValues,
} from ".";

const rawForm = (overrides: Record<string, unknown> = {}) => ({
  id: "f1",
  locales: { supported: ["en", "fr"], fallback: "en" },
  title: "Contact",
  route: "contact",
  steps: [
    {
      title: "Step 1",
      fields: [{ name: "email", type: "text" }],
    },
  ],
  ...overrides,
});

// parsed (post-transform) form, as buildValuesSchema expects
const parsedForm = (overrides: Record<string, unknown> = {}) =>
  formSchema.parse(rawForm(overrides));

describe("fieldSchema", () => {
  it.each([
    ["text", { name: "a", type: "text" }],
    ["textarea", { name: "a", type: "textarea" }],
    ["textblock", { name: "a", type: "textblock", value: "Hello" }],
  ])("accepts a valid %s field", (_label, field) => {
    expect(fieldSchema.safeParse(field).success).toBe(true);
  });

  it("rejects an unknown field type", () => {
    expect(fieldSchema.safeParse({ name: "a", type: "checkbox" }).success).toBe(
      false,
    );
  });

  it("requires a value on textblock", () => {
    expect(
      fieldSchema.safeParse({ name: "a", type: "textblock" }).success,
    ).toBe(false);
  });

  it("requires a name", () => {
    expect(fieldSchema.safeParse({ type: "text" }).success).toBe(false);
  });
});

describe("formSchema: locales", () => {
  it("accepts supported locales with a valid fallback", () => {
    expect(formSchema.safeParse(rawForm()).success).toBe(true);
  });

  it("rejects an app-unsupported locale in `supported`", () => {
    const result = formSchema.safeParse(
      rawForm({ locales: { supported: ["en", "de"], fallback: "en" } }),
    );
    expect(result.success).toBe(false);
  });

  it("rejects an unknown fallback", () => {
    const result = formSchema.safeParse(
      rawForm({ locales: { supported: ["en"], fallback: "de" } }),
    );
    expect(result.success).toBe(false);
  });

  it("rejects a fallback that is not in `supported`", () => {
    const result = formSchema.safeParse(
      rawForm({ locales: { supported: ["en"], fallback: "fr" } }),
    );
    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.path).toEqual(["locales", "fallback"]);
  });

  it("rejects an empty `supported` list", () => {
    const result = formSchema.safeParse(
      rawForm({ locales: { supported: [], fallback: "en" } }),
    );
    expect(result.success).toBe(false);
  });
});

describe("formSchema: step i18n", () => {
  const withI18n = (i18n: unknown) =>
    rawForm({ steps: [{ title: "S", i18n, fields: [] }] });

  it("accepts previous and next overrides", () => {
    const result = formSchema.safeParse(
      withI18n({ previous: "Back", next: "Go" }),
    );
    expect(result.success).toBe(true);
  });

  it("accepts a partial override", () => {
    expect(formSchema.safeParse(withI18n({ next: "Go" })).success).toBe(true);
  });

  it("accepts a missing i18n", () => {
    expect(formSchema.safeParse(withI18n(undefined)).success).toBe(true);
  });

  it("rejects unknown keys", () => {
    expect(formSchema.safeParse(withI18n({ foo: "bar" })).success).toBe(false);
  });
});

describe("formSchema: success i18n", () => {
  it("accepts body override", () => {
    const result = formSchema.safeParse(
      rawForm({ success: { i18n: { body: "This is a success" } } }),
    );
    expect(result.success).toBe(true);
  });
});

describe("formSchema: uniqueness", () => {
  it("rejects duplicate field names inside a step", () => {
    const result = formSchema.safeParse(
      rawForm({
        steps: [
          {
            title: "S1",
            fields: [
              { name: "a", type: "text" },
              { name: "a", type: "textarea" },
            ],
          },
        ],
      }),
    );

    expect(result.success).toBe(false);

    expect(result.error?.issues[0]?.path).toEqual([
      "steps",
      0,
      "fields",
      1,
      "name",
    ]);
  });

  it("rejects duplicate field names across steps", () => {
    const result = formSchema.safeParse(
      rawForm({
        steps: [
          { title: "S1", fields: [{ name: "a", type: "text" }] },
          { title: "S2", fields: [{ name: "a", type: "text" }] },
        ],
      }),
    );

    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toContain('Duplicate name: "a"');

    expect(result.error?.issues[0]?.path).toEqual([
      "steps",
      1,
      "fields",
      0,
      "name",
    ]);
  });

  it("rejects duplicate step ids", () => {
    const result = formSchema.safeParse(
      rawForm({
        steps: [
          { title: "S1", id: "intro", fields: [] },
          { title: "S2", id: "intro", fields: [] },
        ],
      }),
    );

    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toContain(
      'Duplicate step id: "intro"',
    );

    expect(result.error?.issues[0]?.path).toEqual(["steps", 1, "id"]);
  });

  it("accepts the same field name in different forms (no shared state between parses)", () => {
    expect(formSchema.safeParse(rawForm()).success).toBe(true);
    expect(formSchema.safeParse(rawForm()).success).toBe(true);
  });
});

describe("formSchema: transform", () => {
  it("generates 1-based string ids for steps without one", () => {
    const form = parsedForm({
      steps: [
        { title: "S1", fields: [] },
        { title: "S2", fields: [] },
      ],
    });

    expect(form.steps.map((s) => s.id)).toEqual(["1", "2"]);
  });

  it("keeps explicit step ids", () => {
    const form = parsedForm({
      steps: [{ title: "S1", id: "intro", fields: [] }],
    });
    expect(form.steps[0]?.id).toBe("intro");
  });

  it("builds an href from the id and the step id", () => {
    const form = parsedForm({
      id: "contact",
      steps: [
        { title: "S1", id: "intro", fields: [] },
        { title: "S2", fields: [] },
      ],
    });

    expect(form.steps.map((s) => s.href)).toEqual([
      "/form/contact/step/intro",
      "/form/contact/step/2",
    ]);
  });

  it("preserves the other form properties", () => {
    const form = parsedForm({ editor: "Jane", time: "5 min" });
    expect(form).toMatchObject({
      id: "f1",
      title: "Contact",
      editor: "Jane",
      time: "5 min",
    });
  });

  it("rejects a generated step id colliding with an explicit one", () => {
    const result = formSchema.safeParse(
      rawForm({
        steps: [
          { title: "S1", id: "2", fields: [] },
          { title: "S2", fields: [] }, // gets generated id "2"
        ],
      }),
    );
    expect(result.success).toBe(false);
  });
});

describe("buildValuesSchema", () => {
  const formWith = (fields: unknown[], extraSteps: unknown[] = []) =>
    parsedForm({ steps: [{ title: "S1", fields }, ...extraSteps] });

  describe("text field", () => {
    describe("required", () => {
      const build = (required?: boolean) =>
        buildValuesSchema(
          parsedForm({
            steps: [
              { title: "S", fields: [{ name: "a", type: "text", required }] },
            ],
          }),
        );

      it.each([
        ["reject undefined", {}, false],
        ["reject empty string", { a: "" }, false],
        ["reject whitespace", { a: "   " }, false],
        ["accept value", { a: "x" }, true],
      ])("true to %s", (_l, input, ok) => {
        expect(build(true).safeParse(input).success).toBe(ok);
      });

      it("uses the required error message for empty and missing values", () => {
        const missing = build(true).safeParse({});
        const empty = build(true).safeParse({ a: "" });
        expect(missing.error?.issues[0]?.message).toBe("form.errors.required");
        expect(empty.error?.issues[0]?.message).toBe("form.errors.required");
      });

      it.each([undefined, false])("%s accepts missing and empty", (flag) => {
        expect(build(flag).safeParse({}).success).toBe(true);
        expect(build(flag).safeParse({ a: "" }).success).toBe(true);
      });
    });

    it("rejects non-string text values", () => {
      const schema = buildValuesSchema(
        formWith([{ name: "email", type: "text" }]),
      );
      expect(schema.safeParse({ email: 42 }).success).toBe(false);
    });
  });

  describe("textarea", () => {
    describe("required", () => {
      const build = (required?: boolean) =>
        buildValuesSchema(
          parsedForm({
            steps: [
              {
                title: "S",
                fields: [{ name: "a", type: "textarea", required }],
              },
            ],
          }),
        );

      it.each([
        ["reject undefined", {}, false],
        ["reject empty string", { a: "" }, false],
        ["reject whitespace", { a: "   " }, false],
        ["accept value", { a: "x" }, true],
      ])("true to %s", (_l, input, ok) => {
        expect(build(true).safeParse(input).success).toBe(ok);
      });

      it("uses the required error message for empty and missing values", () => {
        const missing = build(true).safeParse({});
        const empty = build(true).safeParse({ a: "" });
        expect(missing.error?.issues[0]?.message).toBe("form.errors.required");
        expect(empty.error?.issues[0]?.message).toBe("form.errors.required");
      });

      it.each([undefined, false])("%s accepts missing and empty", (flag) => {
        expect(build(flag).safeParse({}).success).toBe(true);
        expect(build(flag).safeParse({ a: "" }).success).toBe(true);
      });
    });

    it("rejects non-string text values", () => {
      const schema = buildValuesSchema(
        formWith([{ name: "intro", type: "textarea" }]),
      );
      expect(schema.safeParse({ intro: 42 }).success).toBe(false);
    });
  });

  describe("textblock fields", () => {
    it("ignores them", () => {
      const schema = buildValuesSchema(
        formWith([
          { name: "intro", type: "textblock", value: "Welcome" },
          { name: "email", type: "text" },
        ]),
      );

      expect(Object.keys(schema.shape)).toEqual(["email"]);
    });
  });

  it("merges fields from all steps", () => {
    const schema = buildValuesSchema(
      formWith(
        [{ name: "email", type: "text" }],
        [{ title: "S2", fields: [{ name: "msg", type: "textarea" }] }],
      ),
    );

    expect(Object.keys(schema.shape).sort()).toEqual(["email", "msg"]);
  });

  it("returns an empty schema for a form without input fields", () => {
    const schema = buildValuesSchema(
      formWith([{ name: "intro", type: "textblock", value: "Hi" }]),
    );

    expect(Object.keys(schema.shape)).toEqual([]);
    expect(schema.safeParse({}).success).toBe(true);
  });
});

describe("defaultValues", () => {
  it("return fields' defined defaultValues", () => {
    const values = buildDefaultValues(
      parsedForm({
        steps: [
          {
            title: "S1",
            fields: [
              {
                name: "f1",
                type: "text",
                defaultValue: "foo",
              },
              {
                name: "f2",
                type: "text",
              },
            ],
          },
          {
            title: "S2",
            fields: [
              {
                name: "f3",
                type: "textarea",
                defaultValue: "bar",
              },
              {
                name: "f4",
                type: "textarea",
              },
            ],
          },
        ],
      }),
    );

    expect(values).toEqual({
      f1: "foo",
      f3: "bar",
    });
  });
});
