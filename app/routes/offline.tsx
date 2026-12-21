import { ErrorScreen } from "~/app/ui/error-screen";

// The service worker shows this screen in place of whatever page failed to load, so hydrating it
// would run that page's code with no network.
export const handle = { scripts: false, indexed: false };

export default function Offline() {
  return <ErrorScreen />;
}
