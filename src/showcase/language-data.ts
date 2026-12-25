import arabic from "./arabic.json";

export type Language = "en" | "ar";
export const LANGUAGE_STORAGE_KEY = "zahi-portfolio-language";
export const arabicTranslations: Readonly<Record<string, string>> = arabic;

export function normalizeLanguage(value: unknown): Language {
  return value === "ar" ? "ar" : "en";
}

export function translateText(value: string | number | undefined, language: Language): string {
  const text = String(value ?? "");
  return language === "ar" ? arabicTranslations[text] ?? text : text;
}