import { Link } from "react-router";

import { LANDING_PATHS } from "~/app/lib/locale";
import { m } from "~/app/paraglide/messages";
import { getLocale } from "~/app/paraglide/runtime";
import { Logo } from "~/app/ui/logo";

import { COLUMN, GUTTER } from "./layout";

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <a href={href} className="text-ink-muted no-underline hover:text-ink">
      {label}
    </a>
  );
}

export function Header() {
  return (
    <header
      className={`sticky top-0 z-10 border-b border-border/35 bg-surface-sunken/85 backdrop-blur ${GUTTER}`}
    >
      <div className={`flex min-h-16 items-center justify-between gap-4 py-3 ${COLUMN}`}>
        <Link to={LANDING_PATHS[getLocale()]} className="no-underline">
          <Logo />
        </Link>
        <nav aria-label={m.landing_nav_label()} className="label hidden gap-7 sm:flex">
          <NavLink href="#how" label={m.landing_nav_how()} />
          <NavLink href="#faq" label={m.landing_nav_faq()} />
        </nav>
        <div className="flex items-center gap-2">
          {/* On a phone the header keeps only the one action that starts something new. */}
          <Link
            to="/sign-in"
            className="gd-button gd-button--subtle label hidden min-h-9 no-underline sm:inline-flex"
          >
            {m.account_sign_in()}
          </Link>
          <Link to="/sign-up" className="gd-button gd-button--primary label min-h-9 no-underline">
            {m.account_sign_up()}
          </Link>
        </div>
      </div>
    </header>
  );
}
