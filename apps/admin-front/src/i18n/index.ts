import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import fr from "./locales/fr";

const resources = { fr };

i18n.use(initReactI18next).init({
  resources,
  fallbackLng: "fr",
  supportedLngs: ["fr", "en"],
  detection: {
    caches: [],
  },
});

export default i18n;
