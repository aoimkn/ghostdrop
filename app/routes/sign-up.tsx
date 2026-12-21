import { useState } from "react";
import { useNavigate } from "react-router";

import { onlyAt } from "~/app/.server/stage";
import { signUp } from "~/app/lib/account.client";
import { isValidDeviceName, MAX_DEVICE_NAME_LENGTH } from "~/app/lib/device-name";
import { isLongEnough, MIN_PASSPHRASE_LENGTH } from "~/app/lib/passphrase";
import { STAGE_HOME } from "~/app/lib/stage";
import { m } from "~/app/paraglide/messages";
import { Alert } from "~/app/ui/alert";
import { errorMessage, isCancelledByUser } from "~/app/ui/error-message";
import { Field } from "~/app/ui/field";
import { BackHeader, Column } from "~/app/ui/page";

import type { Route } from "./+types/sign-up";

export const middleware: Route.MiddlewareFunction[] = [onlyAt("signed-out")];

export default function SignUp() {
  const navigate = useNavigate();
  const [passphrase, setPassphrase] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const valid = isLongEnough(passphrase) && isValidDeviceName(name);

  const submit = async () => {
    setBusy(true);
    setError(null);
    try {
      await signUp(passphrase, name);
      await navigate(STAGE_HOME.ready);
    } catch (caught) {
      if (!isCancelledByUser(caught)) setError(errorMessage(caught));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Column>
      <BackHeader to="/sign-in">
        <h1 className="title m-0">{m.account_sign_up_title()}</h1>
      </BackHeader>
      {error !== null && <Alert tone="warning">{error}</Alert>}
      <form
        className="flex flex-1 flex-col gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          if (valid) void submit();
        }}
      >
        <p className="body m-0 text-ink-muted">{m.account_sign_up_body()}</p>
        <Field
          label={m.passphrase_new_label()}
          hint={m.passphrase_hint({ min: MIN_PASSPHRASE_LENGTH })}
          type="password"
          autoComplete="new-password"
          value={passphrase}
          onChange={(event) => setPassphrase(event.target.value)}
        />
        <Field
          label={m.device_name_label()}
          hint={m.device_name_hint({ max: MAX_DEVICE_NAME_LENGTH })}
          autoComplete="off"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <button
          type="submit"
          className="gd-button gd-button--primary label mt-auto min-h-12"
          disabled={!valid || busy}
          aria-busy={busy || undefined}
        >
          {m.account_sign_up()}
        </button>
      </form>
    </Column>
  );
}
