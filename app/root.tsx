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

import { m } from "./paraglide/messages";
import { getLocale } from "./paraglide/runtime";
import { ErrorScreen } from "./ui/error-screen";
import { Logo } from "./ui/logo";
import { registerServiceWorker, useUpdateOnNavigation } from "./ui/update";
import "./app.css";

import type { Route } from "./+types/root";

export function loader({ request }: Route.LoaderArgs) {
  return { origin: new URL(request.url).origin };
}

// The origin never changes while the app is open, so client navigations need not ask the server.
export function shouldRevalidate() {
  return false;
}

export const meta: Route.MetaFunction = ({ loaderData }) => [
  { title: "ghostdrop" },
  { name: "description", content: m.common_description() },
  { property: "og:type", content: "website" },
  { property: "og:title", content: "ghostdrop" },
  { property: "og:description", content: m.common_description() },
  { property: "og:image", content: `${loaderData?.origin ?? ""}/og.png` },
  { property: "og:image:width", content: "1200" },
  { property: "og:image:height", content: "630" },
  { name: "twitter:card", content: "summary_large_image" },
];

export const links: LinksFunction = () => [
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
  { rel: "apple-touch-icon", href: "/icons/apple-touch-icon.png" },
  { rel: "manifest", href: "/manifest.webmanifest" },
];

function withoutScripts(handle: unknown): boolean {
  return (
    typeof handle === "object" && handle !== null && "scripts" in handle && handle.scripts === false
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const scripts = !useMatches().some(({ handle }) => withoutScripts(handle));
  return (
    <html lang={getLocale()}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#1a1b26" />
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#eef0f7" />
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
