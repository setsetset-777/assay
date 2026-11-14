import { vi, describe, it, beforeEach, afterEach, expect } from "vitest";
import { initI18n } from ".";

const resources = {
  fr: { translation: { hello: "Bonjour" } },
  en: { translation: { hello: "Hello" } },
  de: { translation: { hello: "Guten Tag" } },
};

const setBrowserLanguages = (langs: string[]) => {
  vi.spyOn(window.navigator, "languages", "get").mockReturnValue(langs);
  vi.spyOn(window.navigator, "language", "get").mockReturnValue(langs[0]);
};

const setup = (opts: { supported: string[]; fallback: string }) =>
  initI18n({ ...opts, resources });

beforeEach(() => {
  localStorage.clear();
  document.cookie = "i18next=; expires=Thu, 01 Jan 1970 00:00:00 GMT";
  vi.restoreAllMocks();
});

afterEach(() => {});

describe("initI18n", () => {
  it("uses the browser language when the form supports it", async () => {
    setBrowserLanguages(["fr"]);
    const i18n = await setup({ supported: ["fr", "en"], fallback: "fr" });

    expect(i18n.resolvedLanguage).toBe("fr");
    expect(i18n.t("hello" as never)).toBe("Bonjour");
  });

  it("matches a regional variant to its base language", async () => {
    setBrowserLanguages(["fr-CA"]);
    const i18n = await setup({ supported: ["fr", "en"], fallback: "en" });

    expect(i18n.resolvedLanguage).toBe("fr");
    expect(i18n.t("hello" as never)).toBe("Bonjour");
  });

  it("fallbaks when the browser language is not supported by the app", async () => {
    setBrowserLanguages(["es-ES"]);
    const i18n = await setup({ supported: ["fr", "en"], fallback: "fr" });

    expect(i18n.resolvedLanguage).toBe("fr");
    expect(i18n.t("hello" as never)).toBe("Bonjour");
  });

  it("fallbaks when the browser language is not supported by the form", async () => {
    setBrowserLanguages(["de"]);
    const i18n = await setup({ supported: ["fr", "en"], fallback: "fr" });

    expect(i18n.resolvedLanguage).toBe("fr");
    expect(i18n.t("hello" as never)).toBe("Bonjour");
  });

  it("respects a different callback for each form config", async () => {
    setBrowserLanguages(["es"]);

    const a = await setup({ supported: ["fr", "en"], fallback: "en" });
    const b = await setup({ supported: ["fr", "de"], fallback: "de" });

    expect(a.resolvedLanguage).toBe("en");
    expect(b.resolvedLanguage).toBe("de");
  });
});
