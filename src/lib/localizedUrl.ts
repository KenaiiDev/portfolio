import { SITE_CONFIG } from "@/constants/metadata";

/** Absolute URL for a locale home page. English, the default locale, has no prefix. */
export function localizedUrl(locale: string): string {
  const prefix = locale === "en" ? "" : `/${locale}`;
  return `${SITE_CONFIG.url}${prefix}`;
}

export function localizedAlternates(locale: string) {
  return {
    canonical: localizedUrl(locale),
    languages: {
      en: localizedUrl("en"),
      es: localizedUrl("es"),
    },
  };
}
