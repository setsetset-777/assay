export const test = "test";

import * as z from "zod";

export const errors = {
  required: "Required",
};

const textblockType = "textblock";

const textblockSchema = z.object({
  name: z.string(),
  type: z.literal(textblockType),
  value: z.string(),
});

const textType = "text";

const textSchema = z.object({
  name: z.string(),
  type: z.literal(textType),
  label: z.string().optional(),
  required: z.boolean().optional(),
  placeholder: z.string().optional(),
  description: z.string().optional(),
  defaultValue: z.string().optional(),
});

const textareaType = "textarea";

const textareaSchema = z.object({
  name: z.string(),
  type: z.literal(textareaType),
  label: z.string().optional(),
  required: z.boolean().optional(),
  placeholder: z.string().optional(),
  description: z.string().optional(),
  defaultValue: z.string().optional(),
});

export const fieldValueSchemas = {
  [textType]: (field: Form.FieldOf<typeof textType>) => {
    if (field.required === true) {
      return z.string(errors.required).trim().min(1, errors.required);
    }
    return z.string().optional();
  },
  [textareaType]: (field: Form.FieldOf<typeof textareaType>) => {
    if (field.required === true) {
      return z.string(errors.required).trim().min(1, errors.required);
    }
    return z.string().optional();
  },
  [textblockType]: () => undefined,
} satisfies {
  [T in Form.FieldType]: (field: Form.FieldOf<T>) => z.ZodType | undefined;
};

export const fieldSchema = z.discriminatedUnion("type", [
  textSchema,
  textareaSchema,
  textblockSchema,
]);

const i18nSchema = (keys: string[]) =>
  z.partialRecord(z.literal(keys), z.string()).optional();

export const stepSchema = z.object({
  title: z.string(),
  i18n: i18nSchema(["previous", "next"]),
  id: z.string().optional(),
  fields: z.array(fieldSchema),
});

export const LOCALES = ["en", "fr"] as const;

export const stepsSchema = z.array(stepSchema);

export const formSchema = z
  .object({
    id: z.string(),
    locales: z
      .object({
        supported: z.array(z.enum(LOCALES)).min(1),
        fallback: z.literal(LOCALES),
      })
      .refine((l) => l.supported.includes(l.fallback), {
        message: "Fallback must be one of supported",
        path: ["fallback"],
      }),
    title: z.string(),
    route: z.string(),
    editor: z.string().optional(),
    time: z.string().optional(),
    steps: stepsSchema,
  })
  .transform((form) => {
    return {
      ...form,
      steps: form.steps.map((step, index) => {
        const stepId = step.id ?? String(index + 1);
        return {
          ...step,
          id: stepId,
          href: `/form/${form.route}/step/${stepId}`,
        };
      }),
    };
  })
  .superRefine((form, ctx) => {
    const seenFieldName = new Set<string>();
    const seenStepId = new Set<string>();

    form.steps.forEach(({ fields, id }, stepIndex) => {
      if (id) {
        if (seenStepId.has(id)) {
          ctx.addIssue({
            code: "custom",
            message: `Duplicate step id: "${id}"`,
            path: ["steps", stepIndex, "id"],
          });
        }

        seenStepId.add(id);
      }

      fields.forEach(({ name }, fieldIndex) => {
        if (seenFieldName.has(name)) {
          ctx.addIssue({
            code: "custom",
            message: `Duplicate name: "${name}"`,
            path: ["steps", stepIndex, "fields", fieldIndex, "name"],
          });
        }

        seenFieldName.add(name);
      });
    });
  });

export const buildValuesSchema = (form: Form.Form) => {
  const shape: Partial<Record<Form.FieldNames, z.ZodType>> = {};

  for (const step of form.steps) {
    for (const field of step.fields) {
      const build = fieldValueSchemas[field.type] as (
        filed: Form.Field,
      ) => z.ZodType | undefined;

      const valueSchema = build(field);
      if (!valueSchema) continue;

      shape[field.name as string] = valueSchema;
    }
  }

  return z.object(shape);
};

export namespace Form {
  export type FieldValue = z.infer<(typeof fieldValueSchemas)[FieldType]>;
  export type Values = Record<FieldNames, FieldValue | undefined>;
  export type Form = z.infer<typeof formSchema>;
  export type Field = z.infer<typeof fieldSchema>;
  export type FieldType = Field["type"];
  export type FieldNames = Field["name"];
  export type FieldOf<T extends FieldType> = Extract<Field, { type: T }>;
  export type Textblock = z.infer<typeof textblockSchema>;
  export type Text = z.infer<typeof textSchema>;
  export type Textarea = z.infer<typeof textareaSchema>;
  export type Locales = (typeof LOCALES)[number];
  export type Step = z.infer<typeof stepSchema>;
  export type Steps = z.infer<typeof stepsSchema>;
}
