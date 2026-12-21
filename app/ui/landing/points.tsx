import type { ReactNode } from "react";

import { sentenceGap } from "~/app/lib/locale";
import { m } from "~/app/paraglide/messages";

import { COLUMN, Heading, Section } from "./layout";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      aria-hidden
      className="stroke-accent"
    >
      {children}
    </svg>
  );
}

const POINTS = [
  {
    id: "encrypted",
    title: m.landing_point_encrypted_title,
    body: m.landing_point_encrypted_body,
    icon: (
      <Icon>
        <rect x="4" y="10" width="16" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </Icon>
    ),
  },
  {
    id: "burn",
    title: m.landing_point_burn_title,
    body: m.landing_point_burn_body,
    icon: (
      <Icon>
        <path
          d="M12 3a7 7 0 0 0-7 7v10l2.3-1.6L9.7 20l2.3-1.6 2.3 1.6 2.4-1.6L19 20V10a7 7 0 0 0-7-7z"
          strokeDasharray="3 2.5"
        />
      </Icon>
    ),
  },
  {
    id: "own-devices",
    title: m.landing_point_own_devices_title,
    body: m.landing_point_own_devices_body,
    icon: (
      <Icon>
        <rect x="2" y="5" width="13" height="10" rx="1.5" />
        <path d="M6 19h5" />
        <rect x="17" y="8" width="5" height="11" rx="1.2" />
      </Icon>
    ),
  },
  {
    id: "no-install",
    title: m.landing_point_no_install_title,
    body: m.landing_point_no_install_body,
    icon: (
      <Icon>
        <circle cx="8" cy="12" r="4" />
        <path d="M12 12h10M18 12v4M21 12v3" />
      </Icon>
    ),
  },
];

// The grid draws each line once: every cell has a right and bottom border, the grid the top and
// left. A cross marks each cell's top-left corner, where the lines meet.
function Point({ title, body, icon }: (typeof POINTS)[number]) {
  return (
    <article className="relative flex flex-col gap-3.5 border-r border-b border-border/45 p-8">
      <svg
        viewBox="0 0 9 9"
        fill="none"
        aria-hidden
        className="absolute -top-1.25 -left-1.25 size-2.25 stroke-border"
      >
        <path d="M4.5 0v9M0 4.5h9" />
      </svg>
      {icon}
      <p className="body m-0 text-ink-muted">
        <strong className="font-semibold text-ink">{title()}</strong>
        {sentenceGap()}
        {body()}
      </p>
    </article>
  );
}

export function Points() {
  return (
    <Section>
      <div className={`flex flex-col gap-12 ${COLUMN}`}>
        <div className="max-w-160">
          <Heading title={m.landing_points_title()} lead={m.landing_points_lead()} />
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] border-t border-l border-border/45">
          {POINTS.map((point) => (
            <Point key={point.id} {...point} />
          ))}
        </div>
      </div>
    </Section>
  );
}
