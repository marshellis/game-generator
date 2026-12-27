// One More Floor on the real site: lose, answer 2 questions (no way to skip them), keep playing, and the save is still there after a reload.
import { test, expect, type Frame, type Page } from "@playwright/test";
import { gameFrame, touches, until } from "./helpers";

test.use({ viewport: { width: 390, height: 760 }, hasTouch: true, deviceScaleFactor: 1 });
const opened = async (page: Page) => { const f = await gameFrame(page, "one-more-floor"); await until(f, "window.__omf", 30_000); return f; };
const open = async (page: Page) => { await page.goto("/arcade/one-more-floor/play#play"); return opened(page); };
const answer = async (f: Frame) => {
  for (let i = 0; i < 2; i++) { await expect(f.locator("#quizStop")).toBeHidden(); await f.waitForFunction((n) => (window as any).__omf.quiz.at === n && !(document.querySelector("#quizA button") as HTMLButtonElement).disabled, i); await f.page().waitForTimeout(500); const right = await f.evaluate("window.__omf.quiz.q.answer") as string; await f.locator("#quizA button").getByText(right, { exact: true }).click(); }
  await f.locator("#quizNext").getByText("Keep playing").click();
  await expect(f.locator("#quiz")).toBeHidden();
};

if (touches("one-more-floor")) test("lose, answer 2, keep playing; saved after a reload; nothing for sale", async ({ page }) => {
  test.setTimeout(150_000);
  const errors: string[] = []; page.on("pageerror", (e) => errors.push(e.message));
  let f = await open(page);
  await f.locator("#more15").click();
  await expect(f.locator(".game")).toHaveCount(15);
  await expect(f.locator(".game i")).toHaveCount(0);
  await expect(f.locator("#games")).not.toContainText("Coming soon");
  for (const id of ["fit", "stars", "guard", "golf", "drop"]) {   // the five big games really open
    await f.locator(`[data-game=${id}]`).click();
    await expect(f.locator("#arc")).toBeVisible();
    expect(await f.evaluate("window.__omf.arcade.game.id")).toBe(id);
    await f.locator("#arcX").click();
  }
  await page.screenshot({ path: "test-results/omf-games.png" });
  await expect(f.locator("#games")).not.toContainText(/family plan|premium|\$/i);
  await f.locator("[data-game=gate]").click();
  await f.locator("#ac").click({ position: { x: 200, y: 400 } });
  await f.evaluate(() => { const s = (window as any).__omf.arcade.s; s.score = 9; s.over = true; s.why = "Test."; });
  await f.locator('[data-grade="3"]').click({ timeout: 20_000 });
  await page.screenshot({ path: "test-results/omf-quiz.png" });
  await answer(f);
  expect(await f.evaluate("window.__omf.arcade.s.score")).toBe(9);
  await f.locator("#arcX").click();
  expect(await f.evaluate("window.__omf.rec.arcade.gate.best")).toBe(9);
  await page.waitForTimeout(500);
  // losing and closing the page during the questions: the next game just starts
  await f.locator("[data-game=gate]").click();
  await f.locator("#ac").click({ position: { x: 200, y: 400 } });
  await f.evaluate(() => { const s = (window as any).__omf.arcade.s; s.score = 4; s.over = true; });
  await expect(f.locator("#quiz")).toBeVisible({ timeout: 20_000 });
  await page.waitForTimeout(500);
  await page.reload(); f = await opened(page);   // the reload is enough: going there again cuts off its requests, which Safari reports as errors
  expect(await f.evaluate("window.__omf.rec.arcade.gate.best")).toBe(9);
  expect(await f.evaluate("window.__omf.rec.grade")).toBe(3);
  await f.locator("#play").click();
  expect(await f.evaluate("window.__omf.mode")).toBe("play");
  await expect(f.locator("#quiz")).toBeHidden();
  expect(errors.filter((e) => !/WebGL|GPU/i.test(e))).toEqual([]);
});
