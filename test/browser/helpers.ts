import { type Browser, expect, type Page } from "@playwright/test";

import { attachAuthenticator, type Authenticator } from "./authenticator";
import { m } from "~/app/paraglide/messages";

export const PHONE = { width: 390, height: 844 };
export const DESKTOP = { width: 1280, height: 800 };
export const PASSPHRASE = "lantern orchard copper meadow";

export async function open(
  browser: Browser,
  viewport: { width: number; height: number },
  { serviceWorker = false }: { serviceWorker?: boolean } = {},
) {
  const context = await browser.newContext({
    viewport,
    serviceWorkers: serviceWorker ? "allow" : "block",
    // Sign-in attempts are limited per network, so each device comes from its own, as separate
    // people's devices would rather than all of them from this machine.
    extraHTTPHeaders: { "CF-Connecting-IP": randomAddress() },
  });
  const page = await context.newPage();
  return { page, authenticator: await attachAuthenticator(page) };
}

export async function untilServiceWorkerControls(page: Page) {
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    if (navigator.serviceWorker.controller === null) {
      await new Promise((resolve) =>
        navigator.serviceWorker.addEventListener("controllerchange", resolve, { once: true }),
      );
    }
  });
}

export async function signUp(page: Page, deviceName: string) {
  await page.goto("/sign-in");
  await page.getByRole("link", { name: m.account_sign_up() }).click();
  await page.getByLabel(m.passphrase_new_label()).fill(PASSPHRASE);
  await page.getByLabel(m.device_name_label()).fill(deviceName);
  await page.getByRole("button", { name: m.account_sign_up() }).click();
  await expect(page.getByText(m.drop_pending_title())).toBeVisible();
}

export async function signInAs(page: Page, authenticator: Authenticator, from: Authenticator) {
  await authenticator.add(await from.credentials());
  await page.goto("/sign-in");
  await page.getByRole("button", { name: m.account_sign_in() }).click();
  await expect(page).toHaveURL(/\/add-device$/);
}

export async function addDevice(page: Page, passphrase: string, deviceName: string) {
  await page.getByLabel(m.passphrase_label()).fill(passphrase);
  await page.getByLabel(m.device_name_label()).fill(deviceName);
  await page.getByRole("button", { name: m.device_add() }).click();
}

function randomAddress(): string {
  return Array.from(crypto.getRandomValues(new Uint8Array(4))).join(".");
}
