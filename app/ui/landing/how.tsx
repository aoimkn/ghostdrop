import { useEffect, useRef, useState } from "react";

import { m } from "~/app/paraglide/messages";
import { Logo } from "~/app/ui/logo";

import { COLUMN, Heading, Section } from "./layout";

const FILE = "IMG_2041.HEIC";
const SIZE = "3.1 MiB";
const HARDWARE = "border border-border/55 bg-[#0c0d13]";
const SHADOW = "shadow-[0_32px_80px_color-mix(in_srgb,var(--surface-sunken)_85%,transparent)]";

// A progress bar the animation fills: the native bar draws the track, the span the fill.
function DemoBar({ fill }: { fill: string }) {
  return (
    <div className="relative">
      <progress className="gd-progress" max={1} value={0} />
      <span className={`absolute inset-y-0 left-0 w-full rounded-sm bg-accent ${fill}`} />
    </div>
  );
}

function Phone() {
  return (
    <div
      className={`relative z-1 -mb-2.5 w-50 flex-none rounded-[46px] p-2.5 sm:mr-[-16px] sm:mb-0 sm:w-65 ${HARDWARE} ${SHADOW}`}
    >
      <div className="relative flex h-75 flex-col gap-4 overflow-hidden rounded-[36px] bg-surface px-3 pt-11 pb-3 sm:h-125 sm:px-4.5 sm:pt-13 sm:pb-4.5">
        <span className="absolute top-3 left-1/2 h-6 w-21 -translate-x-1/2 rounded-xl bg-[#0c0d13]" />
        <span className="demo-sending label text-ink-muted">{m.drop_send_in_progress()}</span>
        <div className="aspect-4/3 rounded-md bg-[linear-gradient(150deg,#2f3b66,#7aa2f7_45%,#bb9af7_75%,#1f2335)]" />
        <div className="flex flex-col gap-2">
          <div className="mono flex justify-between gap-2 whitespace-nowrap text-ink-muted">
            <span className="truncate text-ink">{FILE}</span>
            <span>{SIZE}</span>
          </div>
          <div className="demo-sending">
            <DemoBar fill="demo-send-bar" />
          </div>
        </div>
      </div>
    </div>
  );
}

// The drop as it appears on the receiving device, reduced to what the story needs.
function ArrivingDrop() {
  return (
    <div className="gd-drop gd-drop--arrived">
      <div className="gd-drop__main">
        <div className="gd-drop__route label">
          <span>iPhone</span>
          <span className="gd-drop__arrow">&rarr;</span>
          <span>MacBook Air</span>
          <span className="demo-new gd-badge gd-badge--signal caption">{m.drop_new()}</span>
        </div>
        <div className="gd-drop__meta mono">
          {FILE} · {SIZE}
        </div>
      </div>
      {/* Folds away as the progress opens, so where the button wraps under the row it leaves no gap. */}
      <div className="demo-receive-slot grid">
        <div className="gd-drop__actions min-h-0 overflow-hidden">
          <span className="demo-receive gd-button gd-button--primary label">
            {m.drop_receive()}
          </span>
        </div>
      </div>
      {/* Expands in place under the row; the negative margin cancels the row gap while it is closed. */}
      <div className="demo-receiving -mt-4 grid basis-full">
        <div className="min-h-0 overflow-hidden">
          <div className="flex flex-col gap-2 pt-4">
            <div className="flex items-baseline justify-between gap-4">
              <span className="label">{m.drop_receive_in_progress()}</span>
              <span className="mono text-ink-muted">{SIZE}</span>
            </div>
            <DemoBar fill="demo-receive-bar" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Laptop() {
  return (
    <div className="relative flex min-w-0 flex-[0_1_640px] basis-full flex-col items-center px-[7%] sm:basis-auto sm:px-0">
      <div className={`w-full rounded-t-[18px] border-b-0 px-3 pt-3 pb-4.5 ${HARDWARE} ${SHADOW}`}>
        <div className="flex flex-col gap-4 overflow-hidden rounded-sm bg-surface p-3.5 sm:aspect-16/10 sm:px-5.5 sm:py-4.5">
          <div className="flex items-center justify-between">
            <Logo className="label text-[15px]" />
            <span className="caption text-ink-muted">MacBook Air</span>
          </div>
          <span className="label text-ink-muted">{m.drop_pending_title()}</span>
          <div className="grid">
            <p className="demo-empty body col-start-1 row-start-1 m-0 self-start rounded-md bg-surface-raised px-4 py-6 text-center text-ink-muted">
              {m.drop_pending_empty()}
            </p>
            <div className="demo-drop col-start-1 row-start-1">
              <ArrivingDrop />
            </div>
          </div>
        </div>
      </div>
      <div className="relative h-3.5 w-[116%] rounded-b-[14px] border border-t-0 border-border/45 bg-linear-to-b from-[#3b4261] to-[#1f2335]">
        <span className="absolute top-0 left-1/2 h-1.25 w-[18%] -translate-x-1/2 rounded-b-md bg-[#16161e]" />
      </div>
    </div>
  );
}

// Plays the story once, the first time enough of it is on screen to follow.
function usePlayOnceVisible() {
  const ref = useRef<HTMLElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting !== true) return;
        setPlaying(true);
        observer.disconnect();
      },
      { threshold: 0.5 },
    );
    if (ref.current !== null) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, playing };
}

function Demo() {
  const { ref, playing } = usePlayOnceVisible();
  return (
    <figure
      ref={ref}
      data-playing={playing || undefined}
      className="demo relative m-0 flex flex-wrap items-center justify-center py-[clamp(16px,4vw,48px)]"
    >
      <div
        aria-hidden
        className="absolute inset-x-[15%] inset-y-[10%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent)_20%,transparent),transparent)] blur-2xl"
      />
      <div aria-hidden className="contents">
        <Phone />
        <Laptop />
      </div>
      <figcaption className="sr-only">{m.landing_how_demo_label()}</figcaption>
    </figure>
  );
}

export function How() {
  return (
    <Section id="how">
      <div className={`flex flex-col gap-12 ${COLUMN}`}>
        <div className="max-w-160">
          <Heading title={m.landing_how_title()} lead={m.landing_how_lead()} />
        </div>
        <Demo />
      </div>
    </Section>
  );
}
