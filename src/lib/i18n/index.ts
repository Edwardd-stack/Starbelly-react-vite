import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./en";
import ko from "./ko";

export const LANGUAGES = ["en", "ko"] as const;
export type Language = (typeof LANGUAGES)[number];

const saved = localStorage.getItem("lang");
// Birinchi kirishda — ingliz tili; keyin foydalanuvchi tanlagani saqlanadi
const initial: Language = saved === "ko" || saved === "en" ? saved : "en";

i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, ko: { translation: ko } },
  lng: initial,
  fallbackLng: "en",
  interpolation: { escapeValue: false }, // React o'zi xavfsiz qiladi
});

i18n.on("languageChanged", (lng) => {
  localStorage.setItem("lang", lng);
  document.documentElement.lang = lng;
});
document.documentElement.lang = initial;

export default i18n;
