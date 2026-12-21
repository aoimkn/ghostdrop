import { m } from "~/app/paraglide/messages";

import { COLUMN, Heading, Section } from "./layout";

const PLATFORMS = ["iOS", "Android", "macOS", "Windows", "Linux", "ChromeOS"];

export function Platforms() {
  return (
    <Section>
      <div className={`flex flex-wrap items-end justify-between gap-x-16 gap-y-8 ${COLUMN}`}>
        <div className="max-w-130 flex-[1_1_360px]">
          <Heading title={m.landing_platforms_title()} lead={m.landing_platforms_lead()} />
        </div>
        <ul className="mono m-0 flex flex-[1_1_360px] list-none flex-wrap justify-end gap-2 p-0">
          {PLATFORMS.map((platform) => (
            <li key={platform} className="rounded-sm border border-border/60 px-3.5 py-2">
              {platform}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
