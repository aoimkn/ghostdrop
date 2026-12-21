import { createRequestHandler, RouterContextProvider } from "react-router";

import { cloudflareContext } from "~/app/.server/context";
import { defineLocaleStrategies } from "~/app/lib/locale";
import { paraglideMiddleware } from "~/app/paraglide/server";

export { Account } from "./account";
export { Challenge } from "./challenge";

defineLocaleStrategies();

const requestHandler = createRequestHandler(
  () => import("virtual:react-router/server-build"),
  import.meta.env.MODE,
);

export default {
  async fetch(request, env, ctx) {
    // Not a route middleware: React Router runs none for a URL no route matches, and its
    // not-found page must still render in the visitor's language.
    return paraglideMiddleware(request, ({ request: localized }) => {
      const context = new RouterContextProvider();
      context.set(cloudflareContext, { env, ctx });
      return requestHandler(localized, context);
    });
  },
} satisfies ExportedHandler<Env>;
