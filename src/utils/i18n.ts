export type LanguageCode = "en" | "fr" | "sw" | "de" | "es";

export type LanguageOption = {
  code: LanguageCode;
  short: string;
  label: string;
};

export const LANGUAGE_STORAGE_KEY = "tangatanga-language";

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: "en", short: "EN", label: "English" },
  { code: "fr", short: "FR", label: "Français" },
  { code: "sw", short: "SW", label: "Kiswahili" },
  { code: "de", short: "DE", label: "Deutsch" },
  { code: "es", short: "ES", label: "Español" },
];

const SUPPORTED_SET = new Set<LanguageCode>(["en", "fr", "sw", "de", "es"]);

/**
 * Normalizes any browser locale, query value, or stored string into one of
 * the five supported Tangatanga Trails languages, defaulting to English.
 */
export function normalizeLanguage(raw: string | null | undefined): LanguageCode {
  if (!raw || typeof raw !== "string") return "en";
  const base = raw.trim().toLowerCase().split(/[-_]/)[0] as LanguageCode;
  return SUPPORTED_SET.has(base) ? base : "en";
}

export function getLanguageOption(code: LanguageCode): LanguageOption {
  return LANGUAGE_OPTIONS.find((opt) => opt.code === code) ?? LANGUAGE_OPTIONS[0];
}
