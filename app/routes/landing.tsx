import { onlyAt } from "~/app/.server/stage";
import { landingUrl } from "~/app/lib/locale";
import { m } from "~/app/paraglide/messages";
import { getLocale } from "~/app/paraglide/runtime";
import { Closing } from "~/app/ui/landing/closing";
import { Faq, faqSchema } from "~/app/ui/landing/faq";
import { Footer } from "~/app/ui/landing/footer";
import { Header } from "~/app/ui/landing/header";
import { Hero } from "~/app/ui/landing/hero";
import { How } from "~/app/ui/landing/how";
import { Platforms } from "~/app/ui/landing/platforms";
import { Points } from "~/app/ui/landing/points";
import { languageVersions, pageMeta } from "~/app/ui/meta";
import "~/app/styles/landing.css";

import type { Route } from "./+types/landing";

// Anyone signed in has somewhere to be; the landing page is for those who aren't yet.
export const middleware: Route.MiddlewareFunction[] = [onlyAt("signed-out")];

export const meta: Route.MetaFunction = ({ matches }) => {
  const { origin } = matches[0].loaderData;
  const locale = getLocale();
  return [
    ...pageMeta({ origin, title: m.landing_title(), description: m.landing_description() }),
    ...languageVersions(locale, (version) => landingUrl(origin, version)),
    ...faqSchema(locale),
  ];
};

export default function Landing() {
  return (
    <div className="min-h-dvh bg-surface-sunken">
      <Header />
      <main>
        <Hero />
        <How />
        <Points />
        <Platforms />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </div>
  );
}
