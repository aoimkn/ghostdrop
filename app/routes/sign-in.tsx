import { useState } from "react";
import { Link, useNavigate } from "react-router";

import { onlyAt } from "~/app/.server/stage";
import { signIn } from "~/app/lib/account.client";
import { STAGE_HOME } from "~/app/lib/stage";
import { m } from "~/app/paraglide/messages";
import { Alert } from "~/app/ui/alert";
import { errorMessage, isCancelledByUser } from "~/app/ui/error-message";
import { Logo } from "~/app/ui/logo";
import { Column } from "~/app/ui/page";

import type { Route } from "./+types/sign-in";

export const middleware: Route.MiddlewareFunction[] = [onlyAt("signed-out")];

export default function SignIn() {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    setBusy(true);
    setError(null);
    try {
      await signIn();
      await navigate(STAGE_HOME.ready);
    } catch (caught) {
      if (!isCancelledByUser(caught)) setError(errorMessage(caught));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Column spread>
      <div className="pt-30 md:pt-0">
        <Logo className="display text-[40px]" />
      </div>
      <div className="flex flex-col gap-2">
        {error !== null && <Alert tone="warning">{error}</Alert>}
        <button
          type="button"
          className="gd-button gd-button--primary label min-h-12"
          disabled={busy}
          aria-busy={busy || undefined}
          onClick={() => void submit()}
        >
          {m.account_sign_in()}
        </button>
        <Link to="/sign-up" className="gd-button gd-button--secondary label min-h-12">
          {m.account_sign_up()}
        </Link>
      </div>
    </Column>
  );
}
