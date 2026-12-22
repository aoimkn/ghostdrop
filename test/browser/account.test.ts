import { expect, test } from "@playwright/test";

import { addDevice, DESKTOP, open, PASSPHRASE, PHONE, signInAs, signUp } from "./helpers";
import { m } from "~/app/paraglide/messages";

test("replacing the passphrase locks the other devices until they enter it", async ({
  browser,
}) => {
  const phone = await open(browser, PHONE);
  await signUp(phone.page, "iPhone");
  const desktop = await open(browser, DESKTOP);
  await signInAs(desktop.page, desktop.authenticator, phone.authenticator);
  await addDevice(desktop.page, PASSPHRASE, "MacBook Air");
  await expect(desktop.page.getByText(m.drop_pending_title())).toBeVisible();

  const replaced = "a different passphrase for this account";
  await phone.page.goto("/settings/passphrase");
  await phone.page.getByLabel(m.passphrase_new_label()).fill(replaced);
  await phone.page.getByRole("button", { name: m.passphrase_replace() }).click();
  await phone.page
    .getByRole("button", { name: m.passphrase_replace_confirm(), exact: true })
    .click();
  await expect(phone.page.getByText(m.drop_pending_title())).toBeVisible();

  await desktop.page.reload();
  await expect(desktop.page).toHaveURL(/\/unlock$/);
  await desktop.page.getByLabel(m.passphrase_label()).fill(PASSPHRASE);
  await desktop.page.getByRole("button", { name: m.device_unlock() }).click();
  await expect(desktop.page.getByText(m.error_wrong_passphrase())).toBeVisible();
  await desktop.page.getByLabel(m.passphrase_label()).fill(replaced);
  await desktop.page.getByRole("button", { name: m.device_unlock() }).click();
  await expect(desktop.page.getByText(m.drop_pending_title())).toBeVisible();
});

test("the server sends a browser that is not signed in to sign-in before any page renders", async ({
  page,
}) => {
  for (const path of ["/home", "/settings", "/unlock", "/add-device"]) {
    const response = await page.request.get(path, { maxRedirects: 0 });
    expect(response.status(), path).toBe(302);
    expect(response.headers().location, path).toBe("/sign-in");
  }
});

test("a device removed from another one leaves home for sign-in", async ({ browser }) => {
  const phone = await open(browser, PHONE);
  await signUp(phone.page, "iPhone");
  const desktop = await open(browser, DESKTOP);
  await signInAs(desktop.page, desktop.authenticator, phone.authenticator);
  await addDevice(desktop.page, PASSPHRASE, "MacBook Air");
  await expect(desktop.page.getByText(m.drop_pending_title())).toBeVisible();

  await phone.page.goto("/settings");
  await phone.page
    .locator(".gd-device", { hasText: "MacBook Air" })
    .getByRole("button", { name: m.device_remove() })
    .click();
  await phone.page.getByRole("button", { name: m.device_remove_confirm() }).click();

  await expect(desktop.page).toHaveURL(/\/sign-in$/);
});
