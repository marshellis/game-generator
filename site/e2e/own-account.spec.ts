// A player without a grown-up, in a real browser: no new account, and one that exists looks after itself; and a parent adding a child whose name nobody typed.
import { test, expect } from "@playwright/test";
import { becomeKid, makeFamily, PASSWORD, status, uniq, sayYes } from "./helpers";

test("a new player is sent to their grown-up, not to an account of their own", async ({ page }) => {
  await page.goto("/profile"); await page.getByRole("button", { name: "Sign in" }).last().click();
  const box = page.getByRole("dialog"); await expect(box).toContainText("a grown-up makes it for you");
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/sign-in.png` });
  await box.getByRole("link", { name: "New here? Ask my grown-up" }).click();
  await expect(page.getByRole("heading", { name: "Show this to your grown-up" })).toBeVisible();
  await page.goto("/profile#new"); await expect(page).toHaveURL(/\/join$/);   // the address older pages used
});

test("an account from before: sign in, change the nickname, download, delete", async ({ page, context }) => {
  const name = `brave-fox-${10 + Math.floor(Math.random() * 90)}`;
  expect((await page.request.post("/api/auth/signup", { data: { username: name, pin: "739154" } })).status()).toBe(201);   // (only with in-memory storage)
  await context.clearCookies(); await page.goto("/profile"); await page.getByRole("button", { name: "Sign in" }).last().click();
  const box = page.getByRole("dialog"); await box.getByLabel("Username").fill(name); await box.getByLabel(/^PIN/).fill("739154");
  await box.getByRole("button", { name: "Sign in" }).click();
  await expect(page.locator("#profile-chip")).toContainText(name);
  expect(await status(context)).toMatchObject({ ok: true, alone: true });
  expect((await context.request.post("/api/completions", { data: { game: "maze", puzzleId: "maze-1", grade: "g3" } })).ok()).toBe(true);

  const mine = page.locator("#account-root");
  await mine.getByRole("button", { name: "Change my nickname" }).click();
  const next = await mine.locator("[data-nick]").innerText();
  await mine.getByLabel("Your PIN").fill("111222"); await mine.getByRole("button", { name: "Use this nickname" }).click();
  await expect(mine.getByRole("alert")).toHaveText("That is not your PIN.");
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/own-account.png`, fullPage: true });
  await mine.getByLabel("Your PIN").fill("739154"); await mine.getByRole("button", { name: "Use this nickname" }).click();
  await expect(page.locator("#profile-chip")).toContainText(next);
  const [file] = await Promise.all([page.waitForEvent("download"), mine.getByRole("link", { name: "Download my data" }).click()]);
  expect(file.suggestedFilename()).toBe(`${next}-data.json`);

  await mine.getByRole("button", { name: "Delete my account" }).click();
  await mine.getByLabel("Your PIN").fill("739154"); await mine.getByRole("button", { name: "Delete for good" }).click();
  await expect(page).toHaveURL(/\/$/);
  expect((await context.request.get("/api/me")).status()).toBe(401);
  expect((await context.request.post("/api/auth/login", { data: { username: next, pin: "739154" } })).status()).toBe(401);
});

test("a parent adds a child by nickname, never by name", async ({ page, context }) => {
  await context.request.post("/api/family/parent/signup", { data: { email: `${uniq("p")}@example.com`, password: PASSWORD, householdName: "E2E" } }); await sayYes(context.request);
  await page.goto("/family");
  const nn = page.locator("#nn"), first = await nn.innerText();
  await page.getByRole("button", { name: "Another one" }).click(); await expect(nn).not.toHaveText(first);
  const name = await nn.innerText();
  await page.locator("#by").fill("2016"); await page.getByRole("button", { name: "Add my child" }).click();
  const child = page.locator(`#p-${name}`);
  await expect(child).toContainText("born 2016");
  await child.getByText("Time limits, learning and progress").click();
  await expect(child.getByLabel(/leaderboards/)).not.toBeChecked();
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/family.png`, fullPage: true });
});

test("a child in a family changes their own nickname from the menu; with a PIN they type it", async ({ page, context }) => {
  await page.setViewportSize({ width: 390, height: 844 }); const fam = await makeFamily(context); await becomeKid(context, fam); await page.goto("/");
  const chip = page.locator("#profile-chip"), mine = page.locator("#account-root"), menu = async () => { await chip.getByRole("button").first().click(); await page.getByRole("link", { name: "Change my nickname" }).click(); };
  await menu(); await expect(mine.getByRole("button", { name: "Use this nickname" })).toBeInViewport(); await expect(mine.getByLabel("Your PIN")).toHaveCount(0); await expect(mine.getByRole("button", { name: "Delete my account" })).toHaveCount(0);
  const old = await mine.locator("[data-nick]").innerText(); await mine.getByRole("button", { name: "Another one" }).click(); await expect(mine.locator("[data-nick]")).not.toHaveText(old); const next = await mine.locator("[data-nick]").innerText();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0); if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/kid-nickname.png` });
  await mine.getByRole("button", { name: "Use this nickname" }).click(); await expect(chip).toContainText(next); await expect(mine.getByRole("button", { name: "Use this nickname" })).toHaveCount(0);
  const parent = { data: { email: fam.email, password: PASSWORD } }; expect((await context.request.post("/api/family/parent/login", parent)).ok()).toBe(true); expect((await context.request.patch(`/api/family/profiles/${next}`, { data: { pin: "4821" } })).ok()).toBe(true);
  await page.goto("/"); await menu(); await mine.getByLabel("Your PIN").fill("1111"); await mine.getByRole("button", { name: "Use this nickname" }).click(); await expect(mine.getByRole("alert")).toHaveText("That is not your PIN.");
  const last = await mine.locator("[data-nick]").innerText(); await mine.getByLabel("Your PIN").fill("4821"); await mine.getByRole("button", { name: "Use this nickname" }).click(); await expect(chip).toContainText(last);
});
