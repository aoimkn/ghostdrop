import {
  defineCustomClientStrategy,
  defineCustomServerStrategy,
  getLocale,
  type Locale,
} from "~/app/paraglide/runtime";

// Each language's name in that language, so a reader finds their own whatever the page shows.
export const LANGUAGE_NAMES: Record<Locale, string> = { en: "English", ja: "日本語" };

// One landing page per language, at the paths the route strategies in the paraglide config fix
// to that language.
export const LANDING_PATHS: Record<Locale, string> = { en: "/", ja: "/ja" };

// What goes between two sentences set side by side. Japanese puts nothing there: 。 already carries
// its own space.
export function sentenceGap(locale: Locale = getLocale()): string {
  return locale === "ja" ? "" : " ";
}

export function landingUrl(origin: string, locale: Locale): string {
  return `${origin}${LANDING_PATHS[locale]}`;
}

export function defineLocaleStrategies() {
  defineCustomServerStrategy("custom-japanese", { getLocale: () => "ja" });
  defineCustomClientStrategy("custom-japanese", { getLocale: () => "ja", setLocale: () => {} });
}
