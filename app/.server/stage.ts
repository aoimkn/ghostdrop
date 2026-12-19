import { type MiddlewareFunction, redirect } from "react-router";

import { type Stage, STAGE_HOME } from "~/app/lib/stage";

import { account, readSession } from "./session";

// The server sees only the session, so "ready" here can still turn out locked in a browser whose
// passphrase key is gone.
async function serverStage({ request }: { request: Request }): Promise<Stage> {
  const session = await readSession(request);
  if (session === null) return "signed-out";
  const device = await account(session.accountId).currentDevice(session.tokenHash);
  if (device === null) return "no-device";
  return device.locked ? "locked" : "ready";
}

// Sends the browser where its session belongs before the page is rendered, so it never sees a page
// it would be moved away from.
export function onlyAt(...allowed: Stage[]): MiddlewareFunction<Response> {
  return async (args, next) => {
    const stage = await serverStage(args);
    if (!allowed.includes(stage)) throw redirect(STAGE_HOME[stage]);
    return next();
  };
}
