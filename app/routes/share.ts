import { redirect } from "react-router";
import { STAGE_HOME } from "~/app/lib/stage";

// Shares are taken by the service worker before they reach the network. One that arrives here
// came without it, so its content is dropped unread.
export function action() {
  return redirect(STAGE_HOME.ready, 303);
}
