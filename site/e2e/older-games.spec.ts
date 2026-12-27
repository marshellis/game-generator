// Games for older players: off the shelves until a grown-up adds them, for this device or for one child.
import { test, expect, type Page } from "@playwright/test";
import { becomeKid, makeFamily } from "./helpers";
const card = (page: Page, id: string) => page.locator(`#shelves .cart[data-id="${id}"]`).filter({ visible: true });
const shot = async (page: Page, name: string) => { if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${name}.png`, fullPage: true }); };

test("a visitor sees games up to 7+, is told about the rest, and a direct link still opens one", async ({ page }) => {
  await page.goto("/");
  await expect(card(page, "flappy").first()).toBeVisible();
  await expect(page.locator(".cart.older, .feature.older").filter({ visible: true })).toHaveCount(0);
  await expect(page.locator("[data-shelf]").filter({ visible: true, hasNot: page.locator(".cart:visible") })).toHaveCount(0);
  await expect(page.getByText("Games for ages 10 and up are not shown here.")).toBeVisible();
  await shot(page, "home-7");
  await page.goto("/?q=breachline");
  await expect(page.getByText("There is one for older players.").filter({ visible: true }).first()).toBeVisible();
  await expect(page.locator('#results .cart[data-id="breachline"]')).toHaveCount(0);
  await shot(page, "search-older");
  await page.goto("/arcade/breachline/play");
  await expect(page.getByRole("heading", { name: "Breachline", level: 1 })).toBeVisible();
});

test("a grown-up adds them for the device, without an account", async ({ page }) => {
  await page.goto("/family#ages");
  await page.getByLabel("Games shown to guests on this device").selectOption("13");
  await expect(page.locator("#device-said")).toHaveText("Saved");
  await shot(page, "family-guest");
  await page.goto("/"); await expect(card(page, "breachline").first()).toBeVisible(); await expect(card(page, "nexus").first()).toBeVisible();
  await expect(page.locator(".older-note")).toBeHidden();
  await page.goto("/?q=breachline"); await expect(page.locator('#results .cart[data-id="breachline"]')).toBeVisible();
});

test("a child in a family gets what the parent picked for them, whatever the device says", async ({ page, context }) => {
  const f = await makeFamily(context);
  await page.goto("/family");
  await page.locator(`#p-${f.child}`).getByText("Time limits, learning and progress").click();
  await page.locator(`#p-${f.child}`).getByLabel("Games they can play").selectOption("10");
  await page.locator(`#p-${f.child}`).getByRole("button", { name: /^save/i }).click();
  await expect.poll(async () => JSON.stringify(await (await context.request.get("/api/family/household")).json())).toContain('"gamesUpTo":10');
  await shot(page, "family-child");
  await page.evaluate(() => localStorage.setItem("mg_ages", JSON.stringify({ device: 13, now: 13 })));
  await becomeKid(context, f);
  await page.goto("/");
  await expect(card(page, "nexus").first()).toBeVisible();
  await expect(page.locator(".cart.older-13").filter({ visible: true })).toHaveCount(0);
  await expect(page.getByText("Games for ages 13 and up are not shown here.")).toBeVisible();
  await page.goto("/arcade/breachline/play#play");   // from a link: this child may not
  await expect(page.locator(".mg-ov")).toContainText("This game is for older players"); await shot(page, "older-blocked");
  await page.locator(".mg-ov").getByRole("button", { name: "OK" }).click();
  await expect(page.getByText("This game is for older players. A grown-up can change that")).toBeVisible();
  expect((await page.locator("#game-frame").getAttribute("src")) ?? "").toMatch(/^(about:blank)?$/);
  await page.goto("/"); await page.setViewportSize({ width: 390, height: 844 }); await page.locator(".older-note").scrollIntoViewIfNeeded(); await shot(page, "home-kid-390");
});
