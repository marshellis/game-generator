// A friend's link: the score to beat, and then exactly what any guest gets.
import { test, expect } from "@playwright/test";

test("a guest shares a game with their score; the link holds nothing else, and a friend arrives as a guest", async ({ page, context, browser, baseURL }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]).catch(() => {}); // Safari has no such permission
  await page.addInitScript(() => { Object.defineProperty(navigator, "share", { value: undefined }); (window as any).copied = ""; navigator.clipboard.writeText = async (t: string) => { (window as any).copied = t; }; });
  await page.goto("/arcade/flappy/play#play");
  await expect(page.locator("#game-frame")).toHaveAttribute("src", /flappy/);
  await page.evaluate(() => document.dispatchEvent(new CustomEvent("mg:score", { detail: 17 })));
  await expect(page.locator("[data-with]")).toContainText("17");
  await page.getByRole("button", { name: "Challenge a friend" }).click();
  await expect(page.locator("[data-said]")).toContainText("Link copied");
  const link = await page.evaluate(() => (window as any).copied);
  expect(link).toBe(`${baseURL}/arcade/flappy/play?c=1&beat=17`);

  const friend = await (await browser.newContext()).newPage();
  await friend.goto(link);
  await expect(friend.locator("[data-arrived]")).toHaveText("👋 A friend challenged you! Score to beat: 17");
  await expect(friend).toHaveURL(/\?beat=17$/); // opened once, however often it is reloaded
  await expect(friend.locator("#game-frame")).not.toHaveAttribute("src", /./); // no game file until they press Play
  await friend.getByRole("button", { name: "Play Flappy" }).click();
  await expect(friend.locator("#game-frame")).toHaveAttribute("src", /flappy/);
  await expect(friend.locator(".mg-ov")).toHaveCount(0);
  expect(await (await friend.request.get("/api/family/play/status")).json()).toMatchObject({ guest: true, limitSec: 15 * 60 });
  if (process.env.SHOTS) await friend.screenshot({ path: `${process.env.SHOTS}/friend.png` });
  await friend.context().close();
});

test("puzzle pages have the button too, without a score", async ({ page }) => {
  await page.goto("/maze");
  await page.locator('a[href^="/maze/"]').first().click(); // a grade
  await page.locator('a[href^="/maze/20"]').first().click(); // a maze
  await expect(page.getByRole("button", { name: "Challenge a friend" })).toBeVisible();
  await expect(page.locator("[data-with]")).toBeHidden();
});
