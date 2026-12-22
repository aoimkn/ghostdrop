import { expect, test } from "@playwright/test";

import { open, PHONE, signUp } from "./helpers";

test("each language's landing page is its own indexable page", async ({ page }) => {
  for (const [path, locale] of [
    ["/", "en"],
    ["/ja", "ja"],
  ]) {
    await page.goto(path);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      new URL(path, page.url()).href,
    );
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  }
});

test("pages of the app stay out of search results", async ({ page }) => {
  for (const path of ["/sign-in", "/sign-up", "/no-such-page"]) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
  }
});

test("a signed-in browser skips the landing page", async ({ browser }) => {
  const { page } = await open(browser, PHONE);
  await signUp(page, "iPhone");
  await page.goto("/");
  await expect(page).toHaveURL(/\/home$/);
});

test("search engines and agents can find the landing pages", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("<loc>");
  expect(sitemap).toContain("/ja</loc>");
  const llms = await request.get("/llms.txt");
  expect(llms.headers()["content-type"]).toContain("text/markdown");
  expect(await llms.text()).toMatch(/^# ghostdrop\n/);
});
