import { sentenceGap } from "~/app/lib/locale";
import { m } from "~/app/paraglide/messages";
import { Logo } from "~/app/ui/logo";

import { HEADLINE_BREAKS, Section, StartButtons } from "./layout";

export function Closing() {
  return (
    <Section className="relative overflow-hidden bg-[radial-gradient(40%_55%_at_50%_42%,color-mix(in_srgb,var(--signal)_12%,transparent),transparent_72%)] py-[clamp(80px,11vw,144px)]">
      <div className="mx-auto flex max-w-190 flex-col items-center gap-8 text-center">
        <Logo className="text-[clamp(48px,9vw,96px)]" />
        <h2
          className={`m-0 text-[clamp(22px,3vw,30px)] leading-[1.3] font-semibold ${HEADLINE_BREAKS}`}
        >
          {m.landing_cta_title()}
          {sentenceGap()}
          <span className="text-ink-muted">{m.landing_cta_lead()}</span>
        </h2>
        <StartButtons />
      </div>
    </Section>
  );
}
