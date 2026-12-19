import { error } from "~/app/.server/http";
import { account, clearedSessionCookie, sessionContext } from "~/app/.server/session";

import type { Route } from "./+types/index";

export async function action({ request, context }: Route.ActionArgs) {
  if (request.method !== "DELETE") return error(405, "method-not-allowed");
  const { accountId } = context.get(sessionContext);
  await account(accountId).delete();
  return new Response(null, { status: 204, headers: { "Set-Cookie": clearedSessionCookie() } });
}
