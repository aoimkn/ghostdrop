import { bindings, defineConfig, exports } from "cf/config";

import * as entrypoint from "./workers/app.ts" with { type: "cf-worker" };

export default defineConfig({
  accountId: "372c721f03a9c2e5dc7bc93fc6e94b98",
  worker: {
    name: "ghostdrop",
    compatibilityDate: "2026-11-03",
    entrypoint,
    domains: ["ghostdrop.fukaiao.xyz"],
    // Passkeys are bound to the hostname, so the app is served from this hostname only.
    workersDev: false,
    previewUrls: false,
    observability: {
      enabled: true,
      // Invocation logs record every visitor's IP address and user agent; keep only what the code logs.
      logs: { invocationLogs: false },
    },
    env: {
      DROPS: bindings.r2({ name: "ghostdrop-drops" }),
      AUTH_LIMITER: bindings.rateLimit({ namespace: "1001", simple: { limit: 10, period: 60 } }),
      DROP_LIMITER: bindings.rateLimit({ namespace: "1002", simple: { limit: 30, period: 60 } }),
    },
    // Both classes went live with Wrangler's `new_sqlite_classes` migration (tag v1).
    exports: {
      Account: exports.durableObject({ storage: "sqlite" }),
      Challenge: exports.durableObject({ storage: "sqlite" }),
    },
  },
});
