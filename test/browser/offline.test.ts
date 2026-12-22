import { expect, test, type WebSocketRoute } from "@playwright/test";

import { open, PHONE, signUp, untilServiceWorkerControls } from "./helpers";
import { m } from "~/app/paraglide/messages";

test("an unknown address shows the not-found screen", async ({ page }) => {
  const response = await page.goto("/no-such-page");
  expect(response?.status()).toBe(404);
  await expect(page.getByText(m.error_not_found_title())).toBeVisible();
  await page.getByRole("link", { name: m.common_go_home() }).click();
  await expect(page).toHaveURL(/\/sign-in$/);
});

test("home survives a reload, says when it is offline, and shows the error screen when it cannot load", async ({
  browser,
}) => {
  const phone = await open(browser, PHONE);
  await signUp(phone.page, "iPhone");
  await expect(phone.page.getByText(m.common_offline())).toBeHidden();

  await phone.page.context().setOffline(true);
  await expect(phone.page.getByText(m.common_offline())).toBeVisible();
  await phone.page.context().setOffline(false);
  await expect(phone.page.getByText(m.common_offline())).toBeHidden();

  await phone.page.reload();
  await expect(phone.page.getByText(m.drop_pending_title())).toBeVisible();

  await phone.page.route("**/api/session", (route) => route.abort());
  await phone.page.reload();
  await expect(phone.page.getByText(m.error_unknown_title())).toBeVisible();
});

test("home does not say it is offline when a lost connection comes straight back", async ({
  browser,
}) => {
  const phone = await open(browser, PHONE);
  const sockets: WebSocketRoute[] = [];
  await phone.page.routeWebSocket(/\/api\/events$/, (socket) => {
    socket.connectToServer();
    sockets.push(socket);
  });
  // The list loads once the socket opens; closing it any earlier is a failed attempt, which does mean offline.
  const opened = phone.page.waitForResponse(/\/api\/drops$/);
  await signUp(phone.page, "iPhone");
  await opened;
  expect(sockets).toHaveLength(1);
  await phone.page.evaluate(() => {
    new MutationObserver(() => {
      if (document.body.innerText.includes(m.common_offline())) {
        document.documentElement.dataset.sawOffline = "";
      }
    }).observe(document.body, { subtree: true, childList: true, characterData: true });
  });

  await sockets[0]?.close();
  await expect.poll(() => sockets.length).toBe(2);
  await expect(phone.page.getByText(m.drop_pending_title())).toBeVisible();
  await expect(phone.page.locator("html")).not.toHaveAttribute("data-saw-offline");
});

test("once opened, the app shows its own error screen when offline", async ({ browser }) => {
  const { page } = await open(browser, PHONE, { serviceWorker: true });
  await page.goto("/sign-in");
  await untilServiceWorkerControls(page);

  await page.context().setOffline(true);
  await page.goto("/");
  await expect(page.getByText(m.error_unknown_title())).toBeVisible();
});
