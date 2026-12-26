// "Full screen" makes the play page bigger, not the game alone: the clock, the breaks and the sandbox still apply.
import { test, expect } from "@playwright/test";
import { becomeKid, gameFrame, makeFamily } from "./helpers";

const size = (page: import("@playwright/test").Page) => page.evaluate(() => { const r = document.getElementById("game-frame")!.getBoundingClientRect(); return [r.x, r.y, r.width === innerWidth, Math.abs(r.height - innerHeight) < 1]; });
const FULL = [0, 0, true, true];

for (const api of [true, false]) {
  test(`${api ? "with" : "without (iPhone)"} the browser's own full screen: the frame fills the window, in the same sandbox, and comes back`, async ({ page }) => {
    if (!api) await page.addInitScript(() => { for (const k of ["requestFullscreen", "webkitRequestFullscreen"]) (Element.prototype as any)[k] = undefined; });
    await page.goto("/arcade/bounce/play#play");
    const frame = await gameFrame(page, "bounce"), before = await page.locator("#game-frame").getAttribute("sandbox");
    await expect(page.getByRole("link", { name: /full ?screen/i })).toHaveCount(0);          // no link to the bare game
    await page.getByRole("button", { name: "Full screen", exact: true }).click();
    await expect.poll(() => size(page)).toEqual(FULL);
    await expect.poll(() => page.evaluate(() => document.fullscreenElement?.tagName ?? null)).toBe(api ? "HTML" : null);   // the browser gets there a moment after the page does
    expect(await page.locator("#game-frame").getAttribute("sandbox")).toBe(before);
    expect(frame.isDetached()).toBe(false);                                                   // the game kept running: same frame, nothing reloaded
    await page.getByRole("button", { name: "Exit full screen" }).click();
    await expect.poll(() => size(page)).not.toEqual(FULL);
    await expect(page.getByRole("button", { name: "Exit full screen" })).toBeHidden();
  });
}

test("in full screen a brain break is drawn over the game", async ({ page, context }) => {
  const fam = await makeFamily(context, { settings: { allowance: { freePlayMin: 30, maxPlayMin: 90 }, mix: { preset: "balanced", breakEveryRounds: 1, dailyLearningTarget: 50, questionsPerBreak: 2 } } });
  await becomeKid(context, fam);
  await page.goto("/arcade/bounce/play#play");
  const frame = await gameFrame(page, "bounce");
  await frame.waitForFunction(() => !!(window as any).MGRounds);
  await page.getByRole("button", { name: "Full screen", exact: true }).click();
  await expect.poll(() => size(page)).toEqual(FULL);
  await frame.evaluate(() => (window as any).MGRounds.end());
  const ov = page.locator(".mg-ov"); await expect(ov).toContainText(/brain break/i);
  // on top of the game, not behind it
  expect(await page.evaluate(() => !!document.elementFromPoint(innerWidth / 2, innerHeight / 2)?.closest(".mg-ov"))).toBe(true);
});

test("a game that puts its own frame in full screen cannot hide a break behind it", async ({ page, context }) => {
  const fam = await makeFamily(context, { settings: { allowance: { freePlayMin: 30, maxPlayMin: 90 }, mix: { preset: "balanced", breakEveryRounds: 1, dailyLearningTarget: 50, questionsPerBreak: 2 } } });
  await becomeKid(context, fam);
  await page.goto("/arcade/bounce/play#play");
  const frame = await gameFrame(page, "bounce");
  await frame.waitForFunction(() => !!(window as any).MGRounds);
  await frame.evaluate(() => addEventListener("pointerdown", () => { void document.documentElement.requestFullscreen(); }, { once: true }));
  const box = (await page.locator("#game-frame").boundingBox())!; await page.mouse.click(box.x + 20, box.y + 20);
  await expect.poll(() => page.evaluate(() => document.fullscreenElement?.id ?? null)).toBe("game-frame");
  await frame.evaluate(() => (window as any).MGRounds.end());
  await expect(page.locator(".mg-ov")).toContainText(/brain break/i);
  await expect.poll(() => page.evaluate(() => document.fullscreenElement)).toBeNull();
});
