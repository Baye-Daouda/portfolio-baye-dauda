export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  fr: "Français",
  en: "English",
};

export function isValidLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}
