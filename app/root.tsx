import { useEffect } from "react";
import {
  isRouteErrorResponse,
  type LinksFunction,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useMatches,
} from "react-router";

import { defineLocaleStrategies } from "./lib/locale";
import { m } from "~/app/paraglide/messages";
import { getLocale } from "~/app/paraglide/runtime";
import { ErrorScreen } from "./ui/error-screen";
import { Logo } from "./ui/logo";
import { pageMeta } from "./ui/meta";
import { registerServiceWorker, useUpdateOnNavigation } from "./ui/update";
import "./app.css";

import type { Route } from "./+types/root";

defineLocaleStrategies();

export function loader({ request }: Route.LoaderArgs) {
  return { origin: new URL(request.url).origin };
}

// The origin never changes while the app is open, so client navigations need not ask the server.
export function shouldRevalidate() {
  return false;
}

export const meta: Route.MetaFunction = ({ loaderData }) =>
  pageMeta({
    origin: loaderData?.origin ?? "",
    title: "ghostdrop",
    description: m.common_description(),
  });

export const links: LinksFunction = () => [
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
  { rel: "apple-touch-icon", href: "/icons/apple-touch-icon.png" },
  { rel: "manifest", href: "/manifest.webmanifest" },
];

function handleOption(handle: unknown, name: string): unknown {
  return typeof handle === "object" && handle !== null ? Reflect.get(handle, name) : undefined;
}

export function Layout({ children }: { children: React.ReactNode }) {
  const matches = useMatches();
  const scripts = !matches.some(({ handle }) => handleOption(handle, "scripts") === false);
  // Search engines are kept out unless a page's route lets them in, so a new page can't be indexed
  // by being forgotten.
  const indexed = matches.some(({ handle }) => handleOption(handle, "indexed") === true);
  return (
    <html lang={getLocale()}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#1a1b26" />
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#eef0f7" />
        {!indexed && <meta name="robots" content="noindex" />}
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        {scripts && (
          <>
            <ScrollRestoration />
            <Scripts />
          </>
        )}
      </body>
    </html>
  );
}

export default function App() {
  useEffect(registerServiceWorker, []);
  useUpdateOnNavigation();
  return <Outlet />;
}

// Shown while a page waits for what only the browser holds: the passphrase key and decrypted data.
export function HydrateFallback() {
  return (
    <main className="grid min-h-dvh place-items-center">
      <Logo className="display text-[40px]" />
    </main>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  return <ErrorScreen notFound={isRouteErrorResponse(error) && error.status === 404} />;
}
