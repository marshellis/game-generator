// The site as our phone app shows it, next to the site as everybody else sees it. Real browser, phone size.
import { test, expect, type Browser } from "@playwright/test";
import { makeFamily, SITE } from "./helpers";
import { APP_NAME } from "../src/lib/in-app";

const phone = (browser: Browser, app: boolean) => browser.newContext({
  baseURL: SITE, viewport: { width: 393, height: 852 }, hasTouch: true, isMobile: test.info().project.use.browserName !== "firefox",
  userAgent: `Mozilla/5.0 (Linux; Android 16; Pixel) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/145.0 Mobile Safari/537.36${app ? ` ${APP_NAME}/1.0.0` : ""}`,
});
const shot = (name: string) => (process.env.SHOTS ? { path: `${process.env.SHOTS}/${name}.png` } : null);

test("camera and keyboard games are not offered in the app, and are everywhere else", async ({ browser }) => {
  for (const app of [true, false]) {
    const ctx = await phone(browser, app), page = await ctx.newPage();
    await page.addInitScript(() => localStorage.setItem("mg_ages", JSON.stringify({ device: 13, now: 13 }))); // the older games too: Breachline is one
    await page.goto("/");
    await expect(page.locator(".feature").nth(1)).toBeVisible();
    await expect(page.locator(".in-camera").filter({ visible: true })).toHaveCount(app ? 0 : await page.locator(".in-camera:not([hidden] *)").count());
    await expect(page.locator("[data-only=camera]")).toBeVisible({ visible: !app });
    const s = shot(`home-${app ? "app" : "web"}`); if (s) await page.screenshot(s);
    await expect(page.locator('.cart[data-id="breachline"], .cart[data-id="galaga"]').filter({ visible: true })).toHaveCount(app ? 0 : await page.locator('.cart[data-id="breachline"], .cart[data-id="galaga"]').count());
    await expect(page.locator('.cart[data-id="flappy"]').filter({ visible: true }).first()).toBeVisible();
    await expect(page.locator("[data-shelf]").filter({ visible: true, hasNot: page.locator(".cart:visible") })).toHaveCount(0);
    await page.goto("/?q=eye"); // a camera game by name
    await expect(page.locator('#results .cart[data-id="eye-racer"]')).toHaveCount(app ? 0 : 1);
    await page.goto("/arcade/eye-racer/play#play");
    await expect(page.getByText("with a camera, so it is not in the app yet")).toBeVisible({ visible: app });
    if (app) { await page.waitForTimeout(2500); await expect(page.locator("#game-frame")).not.toHaveAttribute("src", /./); const c = shot("camera-app"); if (c) await page.screenshot(c); }
    else await expect(page.locator("#game-frame")).toHaveAttribute("src", /eye-racer|hand-wizard/, { timeout: 15_000 });
    await page.goto("/arcade/reverse-zelda/play");
    await expect(page.getByText("This game needs a keyboard, so it is not in the app yet")).toBeVisible({ visible: app });
    await ctx.close();
  }
});

test("an ordinary game plays in the app, and printing is not offered", async ({ browser }) => {
  const ctx = await phone(browser, true), page = await ctx.newPage();
  await page.goto("/arcade/flappy/play#play");
  await expect(page.locator("#game-frame")).toHaveAttribute("src", /flappy/, { timeout: 15_000 });
  await page.goto("/maze"); await page.locator('a[href^="/maze/"]').first().click();
  await expect(page.getByRole("link", { name: /^Print/ }).filter({ visible: true })).toHaveCount(0);
  await ctx.close();
});

test("the family page in the app sells nothing and says where to look; saving a file says how", async ({ browser }) => {
  const ctx = await phone(browser, true), page = await ctx.newPage();
  await makeFamily(ctx);
  await page.route("**/api/family/billing/subscription", async (r) => { const a = await r.fetch(); await r.fulfill({ response: a, json: { ...(await a.json()), selling: true } }); });
  await page.goto("/family");
  await expect(page.getByText("go back and press “Family plan”")).toBeVisible();
  await expect(page.locator("[data-buy]")).toHaveCount(0);
  await page.getByText("Your account and data").click(); await page.getByRole("button", { name: "Download everything" }).click();
  await expect(page.getByRole("dialog")).toContainText("in your web browser"); await page.getByRole("button", { name: "OK" }).click();
  await ctx.close();
});

test("a parent sees what the family has, where each was bought, how to stop it, and what they can add", async ({ browser }) => {
  const ctx = await phone(browser, false), page = await ctx.newPage();
  await makeFamily(ctx);
  let over: object = {};
  await page.route("**/api/family/billing/subscription", async (r) => { const a = await r.fetch(); await r.fulfill({ response: a, json: { ...(await a.json()), ...over } }); });
  await page.goto("/family");
  await page.getByText("Your account and data").click(); await expect(page.getByText("Everything here is free for your family. Nothing is for sale.")).toBeVisible(); // as it is today
  await expect(page.locator("[data-buy], #gift")).toHaveCount(0);
  const has = { kind: "subscription", status: "active", renews: true, until: Date.UTC(2027, 0, 20), price: null, opens: [] };
  over = { selling: true, alsoPaying: ["stripe"], bought: [{ ...has, id: "a", name: "Family, monthly", source: "apple" }, { ...has, id: "s", name: "Family, yearly", source: "stripe", price: { amountCents: 5900, currency: "usd", interval: "year" } }, { ...has, id: "o", name: "Tower", source: "google", kind: "once", until: null }],
    offers: [{ id: "bundle", name: "Bundle", kind: "once", opens: ["Five more games"], price: { amountCents: 1250, currency: "usd" } }, { id: "m", name: "Monthly", kind: "subscription", every: "month", trialDays: 7, opens: ["Reports"], price: { amountCents: 499, currency: "usd" } }] };
  await page.reload();
  await expect(page.getByRole("link", { name: "Manage or cancel in the App Store" })).toHaveAttribute("href", "https://apps.apple.com/account/subscriptions");
  await expect(page.getByRole("alert").filter({ hasText: "paying in two places" })).toBeVisible();
  await expect(page.locator("[data-cancel]")).toHaveCount(1); await expect(page.locator('[data-cancel="s"]')).toBeVisible();
  await expect(page.getByText("Yours for good.")).toBeVisible();
  await expect(page.getByRole("button", { name: "$12.50, once" })).toBeVisible(); await expect(page.getByRole("button", { name: "$4.99 a month" })).toBeVisible();
  await expect(page.getByText(/Free for the first 7 days .* renews every month until you cancel/)).toBeVisible();
  if (process.env.SHOTS) await page.locator("h2", { hasText: "What your family has" }).locator("..").screenshot({ path: `${process.env.SHOTS}/family.png` });
  await page.getByLabel("Gift code").fill("nope"); await page.getByRole("button", { name: "Use it" }).click();
  await expect(page.getByText("We do not know that code.")).toBeVisible();
  // One that was cancelled says until when.
  over = { selling: true, alsoPaying: [], offers: [], bought: [{ ...has, id: "s", name: "Family, yearly", source: "stripe", renews: false }] };
  await page.reload();
  await expect(page.getByText(/Cancelled. You keep it until/)).toBeVisible(); await expect(page.locator('[data-resume="s"]')).toBeVisible();
  await ctx.close();
});
