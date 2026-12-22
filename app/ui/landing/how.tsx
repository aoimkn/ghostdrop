import { CheckIcon } from "@phosphor-icons/react/dist/csr/Check";
import { type ReactNode, useEffect, useRef, useState } from "react";

import { m } from "~/app/paraglide/messages";
import { Logo } from "~/app/ui/logo";

import { Section } from "./layout";

// A screenshot, the kind of thing that ends up on the other device's clipboard.
const FILE = "IMG_2041.PNG";
const SIZE = "1.8 MiB";
const SCREENSHOT = "bg-[linear-gradient(150deg,#2f3b66,#7aa2f7_45%,#bb9af7_75%,#1f2335)]";
const HARDWARE = "border border-border/55 bg-[#0c0d13]";
const SHADOW = "shadow-[0_32px_80px_color-mix(in_srgb,var(--surface-sunken)_85%,transparent)]";

// Its children share one place and take turns there, as the animation shows one and hides another.
function Layered({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`grid *:col-start-1 *:row-start-1 ${className}`}>{children}</div>;
}

// Content whose height the animation opens and closes, by moving grid-template-rows between 0fr
// and 1fr.
function Fold({ className, children }: { className: string; children: ReactNode }) {
  return (
    <div className={`grid ${className}`}>
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}

// A progress bar the animation fills: the native bar draws the track, the span the fill.
function DemoBar({ fill }: { fill: string }) {
  return (
    <div className="relative">
      <progress className="gd-progress" max={1} value={0} />
      <span className={`absolute inset-y-0 left-0 w-full rounded-sm bg-accent ${fill}`} />
    </div>
  );
}

function Phone({ className }: { className: string }) {
  return (
    <div className={`w-65 flex-none rounded-[46px] p-2.5 ${HARDWARE} ${SHADOW} ${className}`}>
      <div className="relative flex h-125 flex-col gap-4 overflow-hidden rounded-[36px] bg-surface px-4.5 pt-13 pb-4.5">
        <span className="absolute top-3 left-1/2 h-6 w-21 -translate-x-1/2 rounded-xl bg-[#0c0d13]" />
        <span className="demo-sending label text-ink-muted">{m.drop_send_in_progress()}</span>
        <div className={`aspect-3/4 rounded-md ${SCREENSHOT}`} />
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

// What receiving leaves on the laptop: the image, ready to go to the clipboard.
function ReceivedImage() {
  return (
    <div className="flex items-end gap-4">
      <div className="flex h-24 flex-1 justify-center rounded-sm bg-ink/10 py-2">
        <div className={`aspect-3/4 h-full rounded-xs ${SCREENSHOT}`} />
      </div>
      <Layered className="justify-items-end">
        <span className="demo-copy gd-button gd-button--primary label">
          {m.drop_copy_to_clipboard()}
        </span>
        <span className="demo-copied gd-button gd-button--secondary label">
          <CheckIcon size={20} aria-hidden />
          {m.drop_copied()}
        </span>
      </Layered>
    </div>
  );
}

// The drop as it appears on the receiving device, reduced to what the story needs. Under its row,
// the progress opens and then gives way to the received image; each fold's negative margin cancels
// the card's row gap while it is closed.
function ArrivingDrop() {
  return (
    <div className="gd-drop gd-drop--arrived">
      <div className="gd-drop__main">
        <div className="gd-drop__route label">
          <span>iPhone</span>
          <span className="gd-drop__arrow">&rarr;</span>
          <span>MacBook Air</span>
          <Layered className="justify-items-start">
            <span className="demo-new gd-badge gd-badge--signal caption">{m.drop_new()}</span>
            <span className="demo-received-badge gd-badge gd-badge--signal caption">
              {m.drop_received()}
            </span>
          </Layered>
        </div>
        <div className="gd-drop__meta mono">
          {FILE} · {SIZE}
        </div>
      </div>
      {/* Folds away as the progress opens, so where the button wraps under the row it leaves no gap. */}
      <Fold className="demo-receive-slot">
        <div className="gd-drop__actions">
          <span className="demo-receive gd-button gd-button--primary label">
            {m.drop_receive()}
          </span>
        </div>
      </Fold>
      <Fold className="demo-receiving -mt-4 basis-full">
        <div className="flex flex-col gap-2 pt-4">
          <div className="flex items-baseline justify-between gap-4">
            <span className="label">{m.drop_receive_in_progress()}</span>
            <span className="mono text-ink-muted">{SIZE}</span>
          </div>
          <DemoBar fill="demo-receive-bar" />
        </div>
      </Fold>
      <Fold className="demo-received -mt-4 basis-full">
        <div className="pt-4">
          <ReceivedImage />
        </div>
      </Fold>
    </div>
  );
}

// The screen keeps a laptop's shape whatever it shows. On narrow screens its contents keep their
// wide layout and are drawn smaller.
function Laptop({ className }: { className: string }) {
  return (
    <div className={`flex min-w-0 flex-col items-center ${className}`}>
      <div className={`w-full rounded-t-[18px] border-b-0 px-3 pt-3 pb-4.5 ${HARDWARE} ${SHADOW}`}>
        <div className="flex aspect-16/10 flex-col gap-4 overflow-hidden rounded-sm bg-surface px-5.5 py-4.5 max-sm:[zoom:0.49]">
          <div className="flex items-center justify-between">
            <Logo className="label text-[15px]" />
            <span className="caption text-ink-muted">MacBook Air</span>
          </div>
          <span className="label text-ink-muted">{m.drop_pending_title()}</span>
          <Layered>
            <p className="demo-empty body m-0 self-start rounded-md bg-surface-raised px-4 py-6 text-center text-ink-muted">
              {m.drop_pending_empty()}
            </p>
            <div className="demo-drop">
              <ArrivingDrop />
            </div>
          </Layered>
        </div>
      </div>
      <div className="relative h-3.5 w-[116%] rounded-b-[14px] border border-t-0 border-border/45 bg-linear-to-b from-[#3b4261] to-[#1f2335] max-sm:w-[106%]">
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

// The two devices stand side by side, the phone just in front of the laptop's left edge. On narrow
// screens the laptop takes the full width and the phone, drawn smaller, stands in front of its lower
// left corner, nearer the viewer, the way the two would sit on a desk.
function Demo() {
  const { ref, playing } = usePlayOnceVisible();
  return (
    <figure
      ref={ref}
      data-playing={playing || undefined}
      className="demo relative m-0 flex flex-col items-start py-[clamp(16px,4vw,48px)] sm:flex-row sm:items-center sm:justify-center"
    >
      <div
        aria-hidden
        className="absolute inset-x-[15%] inset-y-[10%] bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent)_20%,transparent),transparent)] blur-2xl"
      />
      <div aria-hidden className="contents">
        <Phone className="relative z-1 mr-[-16px] max-sm:order-1 max-sm:mt-[-300px] max-sm:ml-[4%] max-sm:[zoom:0.34]" />
        <Laptop className="relative flex-[0_1_640px] max-sm:w-full max-sm:flex-none max-sm:px-[3%]" />
      </div>
      <figcaption className="sr-only">{m.landing_how_demo_label()}</figcaption>
    </figure>
  );
}

export function How() {
  return (
    <Section id="how" title={m.landing_how_title()} lead={m.landing_how_lead()}>
      <Demo />
    </Section>
  );
}
