// Typing, played through the real keyboard by a robot: every screen, right and wrong, and what gets saved.
import { test, expect, type Page } from "@playwright/test";
import { becomeKid, makeFamily, status } from "./helpers";

const SHOTS = process.env.SHOTS;
const shot = async (page: Page, name: string) => { if (SHOTS) await page.screenshot({ path: `${SHOTS}/${name}.png`, fullPage: true }); };
const result = (page: Page) => page.locator(".ty-result");
const start = async (page: Page, path: string, grade = 3) => {
  await page.goto(path);
  await page.getByRole("button", { name: `Grade ${grade}`, exact: true }).click();
  await page.locator("[data-start]").click();
};
/** Type what the line still asks for. */
async function typeLine(page: Page, miss = 0, delay = 4) {
  const text = await page.locator(".ty-line").evaluate((el) => [...el.querySelectorAll(".ty-ch:not(.ty-ok)")].map((x) => x.textContent!.replace("\u00a0", " ")).join(""));
  for (let i = 0; i < miss; i++) { await page.keyboard.press(text[i] === "q" ? "p" : "q"); await page.keyboard.type(text[i]); }
  await page.keyboard.type(text.slice(miss), { delay });
}
/** A player at about 60 words a minute: finishes the word in hand, else takes the lowest or last one. Runs on the page's (fake) clock. */
const robot = (page: Page, sel: string) => page.evaluate((sel) => {
  setInterval(() => {
    const y = (e: HTMLElement) => e.getBoundingClientRect().top;
    const el = document.querySelector<HTMLElement>(".ty-aim") ?? [...document.querySelectorAll<HTMLElement>(sel)].sort((a, b) => y(b) - y(a))[0];
    const left = el && [...el.childNodes].find((n) => n.nodeType === 3)?.textContent;
    if (left) document.dispatchEvent(new KeyboardEvent("keydown", { key: left[0], bubbles: true, cancelable: true }));
  }, 200);
}, sel);
/** Ten frames a second of pretend time. */
const fakeClock = async (page: Page) => { await page.setViewportSize({ width: 760, height: 620 }); await page.emulateMedia({ reducedMotion: "reduce" }); await page.clock.install(); await page.addInitScript(() => { window.requestAnimationFrame = (f) => window.setTimeout(() => f(performance.now()), 100) as unknown as number; }); };
const untilHud = async (page: Page, want: RegExp) => { for (let i = 0; i < 120 && !want.test(await page.locator(".ty-hud").innerText()); i++) await page.clock.runFor(1000); await expect(page.locator(".ty-hud")).toHaveText(want); };

test.describe("typing", () => {
  let errors: string[];
  test.beforeEach(({ page }) => { errors = []; page.on("pageerror", (e) => errors.push(e.message)); });
  test.afterEach(() => expect(errors).toEqual([]));

  test("home card leads to a first visit that asks the grade, then says where to start", async ({ page }) => {
    await page.goto("/"); await page.locator('a[href="/typing"]').click();
    await page.getByRole("button", { name: "Grade 4" }).click();
    await expect(page.getByRole("link", { name: "Start lesson 1" })).toBeVisible();
    await expect(page.locator(".ty-les")).toHaveCount(15); await shot(page, "hub-new");
    await page.reload(); await expect(page.getByRole("link", { name: "Start lesson 1" })).toBeVisible(); // remembered
  });

  test("a child passes a lesson, it is recorded and earns play time, and the next one is offered", async ({ page, context }) => {
    const fam = await makeFamily(context, { settings: { allowance: { freePlayMin: 0, maxPlayMin: 90 }, mix: { preset: "balanced" } } });
    await becomeKid(context, fam); await start(page, "/typing/learn/6");
    await expect(page.locator(".ty-key.ty-lit")).toHaveText("E"); await expect(page.locator(".ty-say")).toContainText("left middle finger"); await shot(page, "lesson-meet");
    for (const step of ["Meet the keys", "Warm up", "Words", "Show it"]) { await expect(page.locator(".ty-is")).toHaveText(step); await page.waitForTimeout(100); if (step === "Words") await shot(page, "lesson-words"); await typeLine(page); if (step !== "Show it") await expect(page.locator(".ty-is")).not.toHaveText(step); }
    await expect(result(page)).toContainText("You learned E and I!"); await shot(page, "lesson-done");
    await expect(page.getByRole("link", { name: "Next: R and U" })).toBeVisible();
    await expect.poll(async () => (await status(context)).remainingSec).toBe(120);
    expect((await (await context.request.get("/api/me/completions")).json()).completions).toMatchObject([{ game: "typing", puzzleId: "lesson-6", grade: "g3" }]);
    await page.evaluate(() => localStorage.clear()); await page.goto("/typing"); // another device: the lesson comes back from the account
    await page.getByRole("button", { name: "Grade 3", exact: true }).click(); await expect(page.locator(".ty-les").nth(5).locator(".ty-num")).toHaveText("✓");
  });

  test("too many misses: no pass, nothing recorded, and more practice with the tricky ones", async ({ page }) => {
    await start(page, "/typing/learn/6");
    for (const step of ["Meet the keys", "Warm up", "Words", "Show it"]) { await expect(page.locator(".ty-is")).toHaveText(step); await page.waitForTimeout(100); await typeLine(page, step === "Show it" ? 14 : 0); if (step !== "Show it") await expect(page.locator(".ty-is")).not.toHaveText(step); }
    await expect(result(page)).toContainText("So close!"); await shot(page, "lesson-close");
    await page.getByRole("button", { name: "Practice the tricky ones" }).click(); await expect(page.locator(".ty-lesson .ty-title")).toContainText("More practice with");
  });

  test("speed check, then today's passage, then tricky keys", async ({ page }) => {
    await start(page, "/typing/play/check"); await typeLine(page, 12, 45);
    await expect(result(page)).toContainText("This is where you start"); await expect(result(page)).toContainText("Next time:"); await shot(page, "check-done");
    await page.goto("/typing/play/daily"); await page.locator("[data-start]").click(); await page.getByRole("button", { name: /Show the keyboard/ }).click(); await shot(page, "daily"); await typeLine(page, 0, 45);
    await expect(result(page)).toContainText("Done for today!");
    await page.goto("/typing"); await expect(page.locator(".ty-tile", { hasText: "Today's passage" })).toContainText("Done today"); await expect(page.locator(".ty-chart")).toBeVisible(); await shot(page, "hub-used");
    await page.goto("/typing/play/tricky"); await expect(page.locator(".ty-title")).toBeVisible(); await shot(page, "tricky");
  });

  test("race: nothing moves before Go, then the fastest typist wins and meets a ghost", async ({ page }) => {
    await start(page, "/typing/play/race"); await page.keyboard.type("zzz"); await expect(page.locator(".ty-ok")).toHaveCount(0);
    await expect(page.locator(".ty-count")).toHaveText("Go!"); await page.waitForTimeout(700); await shot(page, "race"); await typeLine(page);
    await expect(result(page)).toContainText("You won!"); await expect(page.locator("[data-with]")).toBeVisible();
    await page.getByRole("button", { name: "Race again" }).click(); await expect(page.locator(".ty-lane")).toHaveCount(5);
  });

  // These two games run on a fake clock: minutes of play in seconds, the same on a slow machine.
  test("falling words: a good typist clears five waves; pausing stops the words", async ({ page }) => {
    await fakeClock(page); await start(page, "/typing/play/falling", 1); await page.clock.runFor(3500); await expect(page.locator(".ty-rock").first()).toBeVisible(); await shot(page, "falling");
    await page.keyboard.press("Escape"); const at = () => page.locator(".ty-rock").first().getAttribute("style"); const y = await at(); await page.clock.runFor(1000); expect(await at()).toBe(y);
    await page.getByRole("button", { name: "Keep playing" }).click(); await robot(page, ".ty-rock"); await untilHud(page, /Wave 6/);
    await page.getByRole("button", { name: "Stop" }).click();
    await expect(result(page)).toContainText("You cleared 5 waves!"); await shot(page, "falling-done");
  });

  test("falling words: doing nothing loses, kindly", async ({ page }) => {
    await fakeClock(page); await start(page, "/typing/play/falling", 8); for (let i = 0; i < 12 && !(await result(page).count()); i++) await page.clock.runFor(10_000);
    await expect(result(page)).toContainText("Good try!");
  });

  test("battle: beat four monsters and the boss; doing nothing loses", async ({ page }) => {
    await fakeClock(page); await start(page, "/typing/play/battle", 5); await expect(page.locator(".ty-pick")).toHaveCount(3); await page.clock.runFor(1500); await shot(page, "battle");
    await robot(page, ".ty-pick"); await untilHud(page, /Monster 5/); await page.clock.runFor(700); await shot(page, "battle-boss"); await untilHud(page, /Monster 6/);
    await page.getByRole("button", { name: "Stop" }).click(); await expect(result(page)).toContainText("You beat the boss!");
    await page.reload(); await page.locator("[data-start]").click(); for (let i = 0; i < 12 && !(await result(page).count()); i++) await page.clock.runFor(10_000);
    await expect(result(page)).toContainText("got you!");
  });

  test("a phone's own keyboard works, and every screen fits a phone", async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 375, height: 720 }, hasTouch: true, isMobile: test.info().project.use.browserName !== "firefox" }), page = await ctx.newPage();
    const fits = async (n: string) => { expect(await page.evaluate(() => document.documentElement.scrollWidth), n).toBeLessThanOrEqual(375); await shot(page, `phone-${n}`); };
    await start(page, "/typing/play/daily", 1); await page.locator("[data-typebox]").evaluate((el: HTMLInputElement) => { const now = document.querySelector(".ty-now")!.textContent!; el.value = now; el.dispatchEvent(new Event("input")); });
    await expect(page.locator(".ty-ok")).toHaveCount(1); await fits("daily");
    for (const [n, path] of [["hub", "/typing"], ["lesson", "/typing/learn/1"], ["falling", "/typing/play/falling"], ["battle", "/typing/play/battle"], ["race", "/typing/play/race"]]) { await page.goto(path); const go = page.locator("[data-start]"); if (n !== "hub") { await go.click(); await page.waitForTimeout(1800); } else await expect(page.locator(".ty-tile").first()).toBeVisible(); await fits(n); }
    await ctx.close();
  });

  test("signing in from a result: typing the name does not play the game", async ({ page }) => {
    await start(page, "/typing/play/daily"); await page.evaluate(() => window.mgSignIn!()); await page.locator("[data-username]").pressSequentially("ava"); expect(await page.locator("[data-username]").inputValue()).toBe("ava"); await expect(page.locator(".ty-ok")).toHaveCount(0);
  });
});
