import "i18next";
import type fr from "./locales/fr";

declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "translation";
    resources: typeof fr; // { translation: { form: { ... } } }
  }
}
