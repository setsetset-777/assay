import i18n, { type Resource } from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import fr from "./locales/fr";

const appResources = { fr };

export const initI18n = async ({
  supported,
  fallback,
  resources = appResources,
}: {
  supported: string[];
  fallback: string;
  resources?: Resource;
}) => {
  const instance = i18n.createInstance();
  await instance
    .use(initReactI18next)
    .use(LanguageDetector)
    .init({
      resources,
      fallbackLng: fallback,
      supportedLngs: supported,
      detection: {
        caches: [],
      },
    });
  return instance;
};

// export const resolveI18nT = (key: string, defaultKey: string) => {};
