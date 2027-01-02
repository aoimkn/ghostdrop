import { useRef } from "react";

import { sentenceGap } from "~/app/lib/locale";
import { m } from "~/app/paraglide/messages";
import { Mark } from "~/app/ui/logo";

import { COLUMN, GUTTER, HEADLINE_BREAKS, StartButtons } from "./layout";
import { useWanderingLight } from "./use-wandering-light";

// The logo mark, drawn large as decoration, with its light wandering.
function HeroMark() {
  const mark = useRef<HTMLSpanElement>(null);
  useWanderingLight(mark);
  return (
    <div className="isolate grid aspect-square w-[min(360px,70vw)] place-items-center">
      <Mark ref={mark} className="hero-mark" />
    </div>
  );
}

export const FACTS = [
  m.landing_hero_fact_install,
  m.landing_hero_fact_passkey,
  m.landing_hero_fact_size,
];

// Each fact stays on one line; when they don't all fit, whole facts wrap.
function Facts() {
  return (
    <ul className="mono m-0 flex list-none flex-wrap justify-center gap-x-2 p-0 text-ink-muted">
      {FACTS.map((fact, index) => (
        <li key={index} className="whitespace-nowrap">
          {index > 0 && (
            <span aria-hidden className="me-2">
              ·
            </span>
          )}
          {fact()}
        </li>
      ))}
    </ul>
  );
}

export function Hero() {
  return (
    <section
      className={`relative overflow-hidden pt-[clamp(48px,8vw,96px)] pb-[clamp(64px,9vw,120px)] ${GUTTER}`}
    >
      <div className={`flex flex-col items-center gap-[clamp(40px,6vw,64px)] ${COLUMN}`}>
        <HeroMark />
        <div className="flex max-w-190 flex-col items-center gap-7 text-center">
          <h1
            className={`m-0 text-[clamp(32px,5.2vw,56px)] leading-[1.12] font-semibold tracking-[-0.01em] ${HEADLINE_BREAKS}`}
          >
            {m.landing_hero_title()}
            {sentenceGap()}
            <span className="text-ink-muted">{m.landing_hero_lead()}</span>
          </h1>
          <StartButtons />
          <Facts />
        </div>
      </div>
    </section>
  );
}
