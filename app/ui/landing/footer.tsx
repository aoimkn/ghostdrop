import { LANDING_PATHS, LANGUAGE_NAMES } from "~/app/lib/locale";
import { m } from "~/app/paraglide/messages";
import { getLocale, locales } from "~/app/paraglide/runtime";

import { COLUMN, GUTTER } from "./layout";

// Plain links, not router links: each language's page is its own document, head included.
function LanguageLinks() {
  const current = getLocale();
  return (
    <span className="flex gap-2">
      {locales.map((locale) => (
        <a
          key={locale}
          href={LANDING_PATHS[locale]}
          hrefLang={locale}
          lang={locale}
          aria-current={locale === current ? "page" : undefined}
          className={locale === current ? "text-ink" : "text-ink-muted"}
        >
          {LANGUAGE_NAMES[locale]}
        </a>
      ))}
    </span>
  );
}

export function Footer() {
  return (
    <footer className={`border-t border-border/30 py-8 ${GUTTER}`}>
      <div
        className={`caption flex flex-wrap items-center justify-between gap-x-8 gap-y-4 text-ink-muted ${COLUMN}`}
      >
        <span>
          {m.landing_footer_made_by()}{" "}
          <a href="https://fukaiao.xyz/" className="text-ink">
            fukaiao
          </a>
        </span>
        <nav aria-label={m.landing_footer_label()} className="flex flex-wrap gap-x-6 gap-y-2">
          <a href="https://github.com/aoimkn/ghostdrop" className="text-ink-muted">
            GitHub
          </a>
          <LanguageLinks />
        </nav>
      </div>
    </footer>
  );
}
