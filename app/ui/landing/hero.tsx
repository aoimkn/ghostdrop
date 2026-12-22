import { sentenceGap } from "~/app/lib/locale";
import { m } from "~/app/paraglide/messages";
import { SOUL, VESSEL_PATH } from "~/app/ui/logo";

import { COLUMN, GUTTER, HEADLINE_BREAKS, StartButtons } from "./layout";

const VESSEL_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="${VESSEL_PATH}"/></svg>`,
)}") center / 100% 100% no-repeat`;

// The soul's box within the mark, in percent of the mark's size.
const SOUL_BOX = {
  left: `${SOUL.cx - SOUL.r}%`,
  top: `${SOUL.cy - SOUL.r}%`,
  width: `${SOUL.r * 2}%`,
  height: `${SOUL.r * 2}%`,
};

// A blurred copy of the mark that lights the page behind it.
function Backlight({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 100 100" className={`absolute w-[62%] overflow-visible ${className}`}>
      <path className="fill-accent" d={VESSEL_PATH} />
      <circle className="hero-backlight-soul fill-signal" {...SOUL} />
    </svg>
  );
}

// The logo mark, drawn large as decoration. Its soul arrives from the upper right and settles into
// the vessel; the three wrappers move it across, move it down and grow it, each on its own curve.
function Mark() {
  return (
    <div aria-hidden className="relative grid aspect-square w-[min(360px,70vw)] place-items-center">
      <Backlight className="translate-y-[-3%] scale-104 opacity-90 blur-[10px]" />
      <Backlight className="translate-y-[-8%] scale-120 opacity-55 blur-[36px]" />
      <div className="hero-mark relative aspect-square w-[62%]">
        <div className="hero-vessel absolute inset-0" style={{ mask: VESSEL_MASK }} />
        <div className="hero-arrive-x absolute" style={SOUL_BOX}>
          <div className="hero-arrive-y size-full">
            <div className="hero-arrive-grow hero-soul size-full rounded-full" />
          </div>
        </div>
      </div>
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
        <Mark />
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
