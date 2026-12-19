import { error } from "~/app/.server/http";
import { account, sessionContext } from "~/app/.server/session";

import type { Route } from "./+types/received";

export async function action({ params, context }: Route.ActionArgs) {
  const { accountId, tokenHash } = context.get(sessionContext);
  if (!(await account(accountId).receiveDrop(tokenHash, params.id))) {
    return error(404, "not-found");
  }
  return new Response(null, { status: 204 });
}
