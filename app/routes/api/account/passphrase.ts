import { isoBase64URL } from "@simplewebauthn/server/helpers";

import { error, readJson } from "~/app/.server/http";
import { passphraseSchema, verifier } from "~/app/.server/passphrase-proof";
import { account, sessionContext } from "~/app/.server/session";

import type { Route } from "./+types/passphrase";

export async function loader({ context }: Route.LoaderArgs) {
  const { accountId } = context.get(sessionContext);
  const params = await account(accountId).passphraseParams();
  if (!params) return error(404, "not-found");
  return Response.json({ params: isoBase64URL.fromBuffer(new Uint8Array(params)) });
}

export async function action({ request, context }: Route.ActionArgs) {
  if (request.method !== "PUT") return error(405, "method-not-allowed");
  const { accountId, tokenHash } = context.get(sessionContext);
  const { params, proof } = await readJson(request, passphraseSchema);
  await account(accountId).replacePassphrase(
    { params, verifier: await verifier(proof) },
    tokenHash,
  );
  return new Response(null, { status: 204 });
}
