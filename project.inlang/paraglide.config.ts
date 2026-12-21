import { defineConfig } from "@inlang/paraglide-js";

export default defineConfig({
  outdir: "./app/paraglide",
  strategy: ["cookie", "preferredLanguage", "baseLocale"],
  // The landing page has one URL per language so search engines can index each; the app's own
  // pages follow the visitor's choice instead.
  routeStrategies: [
    { match: "/ja", strategy: ["custom-japanese"] },
    { match: "/", strategy: ["baseLocale"] },
  ],
});
