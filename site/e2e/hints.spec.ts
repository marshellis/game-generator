// The tools beside a puzzle, used the way a child would: hints that explain, notes, undo, and marks that follow from others.
import { test, expect, type Page } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { CONTENT_DIR } from "./helpers";
type Json = any;
const first = (dir: string, grade: string): Json => fs.readdirSync(path.join(CONTENT_DIR, dir)).filter((f) => f.endsWith(".json")).sort().map((f) => JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, dir, f), "utf8"))).find((p) => p.difficulty === grade);
const said = (page: Page) => page.locator("#result"), hint = (page: Page) => page.locator("#hint").click();
/** The number a full hint names. After it comes, for somebody who hears the page, which square it is. */
const named = async (page: Page) => /(\d)[^\d]*$/.exec((await said(page).textContent())!.replace(/ Row \d+, column \d+\.$/, ""))![1]!;
const shot = async (page: Page, name: string) => { if (process.env.SHOTS) await page.screenshot({ path: path.join(process.env.SHOTS, `${name}.png`) }); };
/** The page must not be wider than the phone, and every tool is big enough for a thumb. */
const fits = async (page: Page) => {
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  for (const b of await page.locator("#hint, #undo, #notes").all()) expect((await b.boundingBox())!.height).toBeGreaterThanOrEqual(44);
};

for (const [name, size] of [["phone", { width: 360, height: 740 }], ["laptop", { width: 1280, height: 900 }]] as const) test.describe(name, () => {
  test.use({ viewport: size });
  test("sudoku: a hint says where, then why, and never fills it in; notes, undo and clear", async ({ page }) => {
    const p = first("sudokus", "g6"); await page.goto(`/sudoku/${p.id}`);
    const filled = () => page.locator(".sudoku-cell").evaluateAll((all) => all.filter((e) => /^\d$/.test(e.textContent!)).length), start = await filled();
    await hint(page); await expect(said(page)).toContainText("Press Hint again"); await hint(page); await expect(said(page)).toContainText(/So it is|can only go/);
    expect(await filled()).toBe(start); await shot(page, `${name}-sudoku-hint`);
    const n = await named(page);
    await page.locator(`.num[data-n="${n}"]`).click(); expect(await filled()).toBe(start + 1);
    await page.locator("#check").click(); await expect(said(page)).toContainText("All good so far");
    await page.locator("#undo").click(); expect(await filled()).toBe(start); await expect(page.locator("#undo")).toBeDisabled();
    await page.locator("#notes").click(); await page.locator('.num[data-n="1"]').click(); await page.locator('.num[data-n="2"]').click();
    await expect(page.locator(".small-numbers")).toHaveText("12"); await shot(page, `${name}-sudoku-notes`);
    await page.reload(); await expect(page.locator(".small-numbers")).toHaveText("12");
    await page.locator("#clear").click(); await expect(page.locator(".small-numbers")).toHaveCount(0);
    await page.locator("#undo").click(); await expect(page.locator(".small-numbers")).toHaveText("12"); await fits(page);
  });
  test("number cages: a full cage that misses its target lights up at once", async ({ page }) => {
    const p = first("kenkens", "g4"), cage = p.cages.find((c: Json) => c.cells.length === 2); await page.goto(`/number-cages/${p.id}`);
    const at = (a: Json) => page.locator(`.kenken-cell[data-r="${a.r}"][data-c="${a.c}"]`), v = cage.cells.map((a: Json) => p.solution[a.r][a.c]);
    const wrong = Array.from({ length: p.size }, (_, i) => i + 1).find((n) => n !== v[1] && n !== v[0] && !(cage.op === "-" && Math.abs(n - v[0]) === cage.target) && !(cage.op === "/" && (n / v[0] === cage.target || v[0] / n === cage.target)))!;
    await at(cage.cells[0]).click(); await page.keyboard.press(String(v[0])); await at(cage.cells[1]).click(); await page.keyboard.press(String(wrong));
    await expect(at(cage.cells[0])).toHaveClass(/bg-bad-bg/); await page.keyboard.press(String(v[1])); await expect(at(cage.cells[0])).not.toHaveClass(/bg-bad-bg/);
    await hint(page); await shot(page, `${name}-cages`); await fits(page);
  });
  test("logic grid: a yes crosses out its row and column, a clue can be crossed off, undo, and hints", async ({ page }) => {
    const p = first("puzzles", "g3"); await page.goto(`/puzzle/${p.id}`);
    await page.locator("td.cell").first().click(); await page.locator("td.cell").first().click();
    const M = p.categories[0].items.length; await expect(page.locator('td.cell[data-mark="x"]')).toHaveCount(2 * (M - 1)); await expect(page.locator("td.cell.auto")).toHaveCount(2 * (M - 1));
    await page.locator("td.cell").first().click(); await expect(page.locator("td.cell[data-mark]")).toHaveCount(0);
    await page.locator(".clue").first().click(); await expect(page.locator(".clue").first()).toHaveAttribute("aria-pressed", "true");
    await page.reload(); await expect(page.locator(".clue").first()).toHaveAttribute("aria-pressed", "true");
    await page.locator(".clue").first().click(); await hint(page); await hint(page); await expect(page.locator("td.cell.lit")).toHaveCount(1); await shot(page, `${name}-logic`);
    await expect(page.locator("td.cell[data-mark]")).toHaveCount(0); await fits(page);
  });
  test("maze and word search: a hint points the way and leaves the rest", async ({ page }) => {
    const m = first("mazes", "g3"); await page.goto(`/maze/${m.id}`); await hint(page);
    await expect(page.locator("#dots circle")).toHaveCount(4); await expect(said(page)).toHaveText("Follow the yellow dots."); await shot(page, `${name}-maze`); await fits(page);
    const w = first("wordsearches", "g3"); await page.goto(`/word-search/${w.id}`); await hint(page); await expect(said(page)).toContainText(`${w.words[0].word} starts`);
    await expect(page.locator(".ws-cell.ring-2")).toHaveAttribute("data-r", String(w.words[0].start.r)); await hint(page); await expect(said(page)).toContainText("goes");
    for (const x of w.words.slice(0, 4)) for (const e of [x.start, x.end]) await page.locator(`.ws-cell[data-r="${e.r}"][data-c="${e.c}"]`).click();
    await expect(page.locator(".ws-word.line-through")).toHaveCount(4); await shot(page, `${name}-words`); await fits(page);
  });
  test("worksheet: a miss says how, and the right choice is shown only after a second different miss", async ({ page }) => {
    await page.goto("/make/make-it-true?grade=3&n=5"); const g = page.locator(".js-choice").first(), right = (await g.getAttribute("data-answer"))!;
    const others = (await g.locator("button.seg").evaluateAll((b) => b.map((x) => (x as HTMLElement).dataset.val!))).filter((v) => v !== right), seg = (v: string) => g.locator(`button[data-val="${v}"]`);
    await expect(page.locator("[data-how]")).toBeHidden();
    await seg(others[0]!).click(); await page.locator("#check").click(); await expect(page.locator("[data-how]")).toBeVisible(); await expect(seg(right)).not.toHaveClass(/bg-good/); await shot(page, `${name}-sheet`);
    await page.locator("#check").click(); await expect(seg(right)).not.toHaveClass(/bg-good/);
    await seg(others[1]!).click(); await page.locator("#check").click(); await expect(seg(right)).toHaveClass(/bg-good/);
    await seg(right).click(); await page.locator("#check").click(); await expect(page.locator("[data-how]")).toBeHidden();
  });
});

test("the win box offers a harder one, or an easier one after many hints", async ({ page }) => {
  const solve = async () => {
    const d = JSON.parse((await page.locator("#made-data").textContent())!);
    for (let r = 0; r < d.size; r++) for (let c = 0; c < d.size; c++) if (!d.givens[r][c]) { await page.locator(`.sudoku-cell[data-r="${r}"][data-c="${c}"]`).click(); await page.keyboard.press(String(d.solution[r][c])); }
  };
  await page.goto("/make/sudoku?grade=2&n=7"); await solve(); await page.getByRole("link", { name: "Try a harder one" }).click(); await expect(page).toHaveURL(/grade=3&n=\d+/);
  await page.goto("/make/sudoku?grade=2&n=8"); for (let i = 0; i < 4; i++) { await hint(page); await hint(page); await page.keyboard.press(await named(page)); } await solve(); await expect(page.getByRole("link", { name: "Try an easier one" })).toHaveAttribute("href", "/make/sudoku?grade=1");
});
