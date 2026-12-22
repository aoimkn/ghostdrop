import { landingUrl, LANGUAGE_NAMES, sentenceGap } from "~/app/lib/locale";
import { m } from "~/app/paraglide/messages";
import { baseLocale, locales } from "~/app/paraglide/runtime";
import { FAQ_ENTRIES } from "~/app/ui/landing/faq";
import { FACTS } from "~/app/ui/landing/hero";
import { POINTS } from "~/app/ui/landing/points";

import type { Route } from "./+types/llms";

function list(items: string[]): string {
  return items.map((item) => `- ${item}`).join("\n");
}

// The landing page's words as markdown, following the llms.txt proposal, for AI agents that read
// a site rather than render it. It follows the page section by section, so the two say the same
// thing in the same order. Always the base language: agents translate as they need.
export function loader({ request }: Route.LoaderArgs) {
  const origin = new URL(request.url).origin;
  const locale = { locale: baseLocale };
  const gap = sentenceGap(baseLocale);
  const sentence = (title: string, lead: string) => `${title}${gap}${lead}`;

  const sections = [
    "# ghostdrop",
    `> ${m.landing_description({}, locale)}`,
    sentence(m.landing_hero_title({}, locale), m.landing_hero_lead({}, locale)),
    list(FACTS.map((fact) => fact({}, locale))),
    list(locales.map((each) => `[${LANGUAGE_NAMES[each]}](${landingUrl(origin, each)})`)),
    `## ${sentence(m.landing_how_title({}, locale), m.landing_how_lead({}, locale))}`,
    m.landing_how_demo_label({}, locale),
    `## ${m.landing_points_title({}, locale)}`,
    ...POINTS.map(({ title, body }) => `### ${title({}, locale)}\n\n${body({}, locale)}`),
    `## ${m.landing_faq_title({}, locale)}`,
    ...FAQ_ENTRIES.map(
      ({ question, answer }) => `### ${question({}, locale)}\n\n${answer({}, locale)}`,
    ),
  ];
  return new Response(`${sections.join("\n\n")}\n`, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
