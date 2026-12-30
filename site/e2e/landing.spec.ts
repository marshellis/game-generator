// Pages people reach from a link we send: a teacher, a coach, and a parent who opens a game.
import { test, expect, type Page } from "@playwright/test";
const both = async (page: Page, name: string, look: () => Promise<void>) => {
  for (const [w, h] of [[1280, 800], [390, 844]] as const) {
    await page.setViewportSize({ width: w, height: h }); await look();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${name} at ${w}: nothing sticks out`).toBeLessThanOrEqual(0);
    if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${name}-${w}.png`, fullPage: true });
  }
};

test("a teacher finds a grade, a kind and a sheet to print, without signing in", async ({ page }) => {
  await page.goto("/teachers");
  await both(page, "teachers", () => expect(page.getByRole("heading", { level: 2, name: /^Grade/ })).toHaveCount(8));
  await page.getByRole("link", { name: "Mazes for grade 3" }).click();
  await page.locator("a[data-puzzle-id]").first().click();
  await expect(page.locator('a[href$="/print"]').first()).toBeVisible();
});

test("on paper a puzzle is not cut in two, clues use the whole width, and nobody is told to tap", async ({ page }) => {
  await page.emulateMedia({ media: "print" }); await page.setViewportSize({ width: 740, height: 980 }); // Letter, less a browser's usual margins
  await page.goto("/packet/2026-06-01-math-mix-g3-1264355969/print");
  await expect(page.getByText("Circle the number that matches each picture.")).toBeVisible(); await expect(page.getByText(/^Tap /)).toHaveCount(0);
  for (const a of await page.locator(".activity").all()) await expect(a).toHaveCSS("break-inside", "avoid");
  await page.goto("/puzzle/2026-06-01-the-great-pet-mix-up-3271092847/print");
  expect((await page.locator(".clues").boundingBox())!.width).toBeGreaterThan(600);
  expect(await page.evaluate(() => [document.documentElement.scrollWidth <= innerWidth, document.querySelector("main")!.getBoundingClientRect().height <= 980])).toEqual([true, true]);
});

test("a coach sees both lacrosse games and gets to one", async ({ page }) => {
  await page.goto("/lacrosse");
  await both(page, "lacrosse", () => expect(page.locator(".feature").filter({ visible: true })).toHaveCount(2));
  await page.locator('.feature[data-game-link="top-shelf"]').click();
  await expect(page.getByRole("heading", { level: 1, name: "Top Shelf" })).toBeVisible();
});

test("a parent reads what is in a game before anybody plays it", async ({ page }) => {
  await page.goto("/arcade/rocket-arena/play");
  const box = page.getByRole("region", { name: "What parents need to know" });
  await both(page, "parents", async () => { await expect(box.getByText("people you do not know")).toBeVisible(); await expect(box.getByText("No ads, and nothing to buy")).toBeVisible(); });
});
