import { landingUrl } from "~/app/lib/locale";
import { locales } from "~/app/paraglide/runtime";

import type { Route } from "./+types/sitemap";

// Only the landing page is listed: everything else is the app, which has nothing to show signed out.
export function loader({ request }: Route.LoaderArgs) {
  const origin = new URL(request.url).origin;
  const alternates = locales
    .map(
      (locale) =>
        `<xhtml:link rel="alternate" hreflang="${locale}" href="${landingUrl(origin, locale)}"/>`,
    )
    .join("");
  const urls = locales
    .map((locale) => `<url><loc>${landingUrl(origin, locale)}</loc>${alternates}</url>`)
    .join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
}
