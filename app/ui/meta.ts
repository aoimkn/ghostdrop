import type { MetaDescriptor } from "react-router";

import { m } from "~/app/paraglide/messages";
import { baseLocale, type Locale, locales } from "~/app/paraglide/runtime";

type Page = { origin: string; title: string; description: string };

// The head tags every page shares. A route's meta replaces its parent's, so a route that sets its
// own title starts from these.
export function pageMeta({ origin, title, description }: Page): MetaDescriptor[] {
  return [
    { title },
    { name: "description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: `${origin}/og.png` },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { name: "twitter:card", content: "summary_large_image" },
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        "@id": `${origin}/#app`,
        name: "ghostdrop",
        url: `${origin}/`,
        description: m.common_description(),
        applicationCategory: "UtilitiesApplication",
        publisher: {
          "@type": "Organization",
          "@id": "https://fukaiao.xyz/#organization",
          name: "fukaiao",
          url: "https://fukaiao.xyz/",
        },
      },
    },
  ];
}

// For a page with one address per language: names this version's address as the one to index, and
// points to every other.
export function languageVersions(
  current: Locale,
  urlFor: (locale: Locale) => string,
): MetaDescriptor[] {
  return [
    { tagName: "link", rel: "canonical", href: urlFor(current) },
    { property: "og:url", content: urlFor(current) },
    { property: "og:locale", content: current },
    ...[...locales, "x-default" as const].map((hrefLang) => ({
      tagName: "link",
      rel: "alternate",
      hrefLang,
      href: urlFor(hrefLang === "x-default" ? baseLocale : hrefLang),
    })),
  ];
}
