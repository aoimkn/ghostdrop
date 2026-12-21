import type { ReactNode } from "react";
import { Link } from "react-router";

import { sentenceGap } from "~/app/lib/locale";
import { m } from "~/app/paraglide/messages";

// Every band of the page spans the window; its content keeps to one centered column inside a
// gutter that grows with the window.
export const GUTTER = "px-[max(16px,3vw)]";
export const COLUMN = "mx-auto w-full max-w-280";

export function Section({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`border-t border-border/30 py-[clamp(64px,9vw,112px)] ${GUTTER} ${className}`}
    >
      {children}
    </section>
  );
}

// Large Japanese text breaks only at punctuation, so a phrase like 「あのデバイスへ」 stays whole;
// a run too long for the line still breaks anywhere.
export const HEADLINE_BREAKS = "break-keep";

// Headings read as one sentence: a statement, then a quieter elaboration.
export function Heading({ title, lead }: { title: string; lead?: string }) {
  return (
    <h2
      className={`m-0 text-[clamp(24px,3.2vw,34px)] leading-tight font-semibold ${HEADLINE_BREAKS}`}
    >
      {title}
      {lead !== undefined && (
        <>
          {sentenceGap()}
          <span className="text-ink-muted">{lead}</span>
        </>
      )}
    </h2>
  );
}

export function StartButtons() {
  const size = "label min-h-12 px-6 no-underline";
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Link to="/sign-up" className={`gd-button gd-button--primary ${size}`}>
        {m.account_sign_up()}
      </Link>
      <Link to="/sign-in" className={`gd-button gd-button--secondary ${size}`}>
        {m.account_sign_in()}
      </Link>
    </div>
  );
}
