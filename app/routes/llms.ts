import { landingUrl, LANGUAGE_NAMES } from "~/app/lib/locale";
import { m } from "~/app/paraglide/messages";
import { baseLocale, locales } from "~/app/paraglide/runtime";
import { FAQ_ENTRIES } from "~/app/ui/landing/faq";

import type { Route } from "./+types/llms";

// The landing page's words as markdown, following the llms.txt proposal, for AI agents that read
// a site rather than render it. Always the base language: agents translate as they need.
export function loader({ request }: Route.LoaderArgs) {
  const origin = new URL(request.url).origin;
  const locale = { locale: baseLocale };
  const sections = [
    "# ghostdrop",
    `> ${m.landing_description({}, locale)}`,
    `## ${m.landing_faq_title({}, locale)}`,
    ...FAQ_ENTRIES.map(
      ({ question, answer }) => `### ${question({}, locale)}\n\n${answer({}, locale)}`,
    ),
    "## ghostdrop",
    locales.map((each) => `- [${LANGUAGE_NAMES[each]}](${landingUrl(origin, each)})`).join("\n"),
  ];
  return new Response(`${sections.join("\n\n")}\n`, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
