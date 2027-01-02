// "Make a puzzle": somebody knows the exact exercise they want. From the name they know it by, to a new one, its paper and its answers.
import { test, expect, type Page } from "@playwright/test";

const shot = (page: Page, name: string) => page.screenshot({ path: `test-results/make-${name}.png`, fullPage: true });
const errorsOf = (page: Page) => { const e: string[] = []; page.on("pageerror", (x) => e.push(x.message.slice(0, 160))); return e; };
const ready = (page: Page) => expect(page.locator("#made-root[data-ready]")).toBeAttached();
const answers = (page: Page) => page.locator("#made-root input.ans-num").evaluateAll((all) => all.map((x) => (x as HTMLInputElement).dataset.answer));

test("“math snake” on the front page leads to a new number path at the grade asked for, to play, print and check", async ({ page }) => {
  const errors = errorsOf(page);
  await page.goto("/"); await page.locator("#q").fill("math snake");
  const found = page.locator("#results-make li:visible"); await expect(found.first()).toContainText("Number Path");
  await shot(page, "home-search");
  await found.first().getByRole("link").click();
  await expect(page).toHaveURL(/\/make\/number-path\?grade=3&n=\d+$/); await ready(page);
  await page.getByLabel("Grade").selectOption("5"); await page.getByLabel("How many").selectOption("s");
  await page.getByRole("button", { name: "Make a new one" }).click();
  await expect(page).toHaveURL(/grade=5&size=s&n=\d+$/); await ready(page); await shot(page, "number-path");
  const first = await answers(page); expect(first).toHaveLength(8); // two paths of five steps, the last one given

  await page.getByRole("link", { name: "Print", exact: true }).click();
  await expect(page.locator(".worksheet")).toContainText("Grade 5"); await shot(page, "print");
  await page.getByRole("link", { name: "See the answers" }).click(); await shot(page, "answers");
  const key = await page.locator(".answer-key li").allTextContents();
  expect(key.flatMap((k) => k.split(" → ").slice(1, -1).map((x) => x.trim()))).toEqual(first);
  await page.getByRole("link", { name: "Back to the puzzle" }).click(); await ready(page);
  expect(await answers(page)).toEqual(first);

  const inputs = page.locator("#made-root input.ans-num");
  for (let i = 0; i < first.length; i++) await inputs.nth(i).fill(first[i]!);
  await page.locator("#check").click();
  const at = page.url(); await page.getByRole("dialog").getByRole("link", { name: "Make another one" }).click();
  await expect(page).toHaveURL(/number-path\?grade=5&size=s&n=\d+$/); expect(page.url()).not.toBe(at);
  expect(errors).toEqual([]);
});

test("the picker: find by name, keep to a grade, and come back to it as it was", async ({ page }) => {
  await page.goto("/make"); await shot(page, "picker");
  await page.getByLabel("Grade").selectOption("1");
  await expect(page.locator('[data-kind="number-path"]')).toBeHidden(); await expect(page.locator('[data-kind="number-bonds"]')).toBeVisible();
  await page.getByLabel("Find").fill("snake"); await expect(page.locator("#pick-said")).toHaveText("Not for grade 1. Choose another grade.");
  await page.getByLabel("Find").fill("zzz"); await expect(page.locator("#pick-said")).toHaveText("Nothing with that name. Try another word.");
  await page.getByLabel("Grade").selectOption("4"); await page.getByLabel("Find").fill("times");
  await page.locator('[data-kind="times-tables"] a').click(); await expect(page).toHaveURL(/times-tables\?grade=4&n=/);
  await page.getByLabel("Table").selectOption("7"); await page.getByRole("button", { name: "Make a new one" }).click(); await ready(page);
  await expect(page.getByLabel("Table")).toHaveValue("7"); await shot(page, "times-7");
  await page.goBack(); await page.goBack(); await expect(page.getByLabel("Find")).toHaveValue("times"); await expect(page.getByLabel("Grade")).toHaveValue("4");
});

test("every kind opens on a small phone, easiest and hardest, with nothing broken and no sideways scrolling", async ({ page }) => {
  test.setTimeout(240_000);
  const errors = errorsOf(page); await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/make"); await shot(page, "picker-phone");
  const wide = () => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(await wide()).toBeLessThanOrEqual(0);
  const slugs = await page.locator("[data-kind]").evaluateAll((all) => all.map((x) => (x as HTMLElement).dataset.kind!)); expect(slugs.length).toBe(28);
  const broken: string[] = [];
  for (const slug of slugs) for (const grade of [1, 8]) {
    await page.goto(`/make/${slug}?grade=${grade}&n=77`); await ready(page);
    const w = await wide(); if (w > 0) broken.push(`${slug} ${grade}: ${w}px too wide`);
  }
  expect(broken).toEqual([]); expect(errors).toEqual([]);
});

test("what is not there is not found, and nobody is sent round in circles", async ({ request }) => {
  expect((await request.get("/make/nope")).status()).toBe(404);
  const r = await request.get("/make/maze?grade=77&n=abc", { maxRedirects: 0 }); expect(r.status()).toBe(302); expect(r.headers().location).toMatch(/^\/make\/maze\?grade=8&n=\d+$/);
  expect((await request.get(r.headers().location!, { maxRedirects: 0 })).status()).toBe(200);
});
