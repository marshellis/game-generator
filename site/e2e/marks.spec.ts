// What a worksheet tells the family: the first check of each answer, by skill. Looking at the answers first counts for nothing.
import { test, expect, type Page } from "@playwright/test";
import { becomeKid, makeFamily, PASSWORD } from "./helpers";

const shot = (page: Page, name: string) => page.screenshot({ path: `test-results/marks-${name}.png`, fullPage: true });
const ready = (page: Page) => expect(page.locator("#made-root[data-ready]")).toBeAttached();
const signedIn = (page: Page) => expect(page.locator("[data-chip] .who-name")).toBeVisible();
async function fill(page: Page, wrong = 0) {
  const all = page.locator("#made-root input.ans-num"), n = await all.count(); expect(n).toBeGreaterThan(3);
  for (let i = 0; i < n; i++) await all.nth(i).fill(i < wrong ? "99999" : (await all.nth(i).getAttribute("data-answer"))!);
  await page.locator("#check").click(); return n;
}

test("first tries count, by skill; the parent sees what to practice and makes the next worksheet from there", async ({ page, context }) => {
  const errors: string[] = []; page.on("pageerror", (e) => errors.push(e.message));
  const fam = await makeFamily(context); await becomeKid(context, fam);
  const reports: any[] = []; page.on("request", (r) => { if (r.url().endsWith("/learn/report")) reports.push(r.postDataJSON()); });
  const progress = async () => (await context.request.get("/api/family/me/progress")).json();
  await page.goto("/make/times-tables?grade=4&n=5"); await ready(page); await signedIn(page);
  const n = await fill(page, 3); // three wrong, then put right: the sheet is solved, and the three misses stay misses
  await expect.poll(() => reports.length).toBe(1);
  const m = Object.values(reports[0].marks as Record<string, { of: number; right: number }>); expect(m.reduce((a, x) => a + x.of, 0)).toBe(n); expect(m.reduce((a, x) => a + x.right, 0)).toBe(n - 3);
  await fill(page); await expect(page.getByRole("dialog")).toContainText("Great job"); await expect.poll(() => reports.length).toBe(2); expect(reports[1].marks).toBeUndefined();

  // another sheet: two answers, and then off to another page. What was checked still counts.
  await page.goto("/make/missing-number?grade=4&only=subtract&n=6"); await ready(page); await signedIn(page);
  for (const i of [0, 1]) await page.locator("#made-root input.ans-num").nth(i).fill("99999");
  await page.locator("#check").click(); await page.goto("/"); await expect.poll(async () => (await progress()).skills.some((s: any) => s.id === "math.sub")).toBe(true);
  for (let i = 0; i < 3; i++) { await page.goto(`/make/missing-number?grade=4&only=subtract&n=${20 + i}`); await ready(page); await signedIn(page); const before = reports.length; await fill(page, 99); await expect.poll(() => reports.length).toBe(before + 1); }
  await expect.poll(async () => (await progress()).skills.find((s: any) => s.id === "math.sub").state).toBe("practice");

  await context.request.post("/api/family/parent/login", { data: { email: fam.email, password: PASSWORD } });
  await page.goto("/family"); await page.getByText("Time limits, learning and progress").click(); await page.locator('[data-act="progress"]').click();
  const report = page.locator("[data-report]"); await expect(report).toContainText("Needs practice"); await expect(report).toContainText("Math worksheets 1"); await expect(report).not.toContainText("%");
  await report.screenshot({ path: "test-results/marks-report.png" });
  await page.setViewportSize({ width: 360, height: 740 }); await report.screenshot({ path: "test-results/marks-report-phone.png" });
  await report.getByRole("link", { name: "Make a worksheet on Subtraction" }).click(); await expect(page).toHaveURL(/\/make\/missing-number\?grade=\d&only=subtract&n=\d+$/);
  expect(errors).toEqual([]);
});

test("somebody who looked at the answers has not solved it", async ({ page, context }) => {
  const fam = await makeFamily(context); await becomeKid(context, fam);
  const reports: any[] = []; page.on("request", (r) => { if (/learn\/report|api\/completions/.test(r.url())) reports.push(r.postDataJSON()); });
  await page.goto("/make/times-tables?grade=4&n=5"); await ready(page); await signedIn(page);
  await page.locator("#reveal").click(); await expect(page.locator("#result")).toHaveText("Showing the answers. This one will not count as solved."); await page.locator("#reveal").click();
  await page.reload(); await ready(page); await signedIn(page); // loading it again does not make them forget
  await fill(page); await expect(page.getByRole("dialog")).toContainText("You looked at the answers, so this one does not count as solved."); await shot(page, "looked");
  await expect(page.getByRole("link", { name: "Make another one" })).toBeVisible(); await page.goto("/"); await signedIn(page);
  expect(reports).toEqual([]);
});
