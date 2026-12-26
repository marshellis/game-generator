// A player without a grown-up, in a real browser: a picked nickname and a six-number PIN, a guest's play time, then looking after their
// own account; and a parent adding a child whose name nobody typed.
import { test, expect } from "@playwright/test";
import { PASSWORD, status, uniq } from "./helpers";

test("make a profile, change the nickname, download, delete", async ({ page, context }) => {
  await page.goto("/profile#new");
  const box = page.getByRole("dialog"), nick = box.locator("[data-nick]"), pin = box.getByLabel(/^PIN/);
  await expect(box.getByRole("heading")).toHaveText("Create a profile");
  await expect(box.getByLabel("Username")).toBeHidden(); // nothing to type a name into
  const first = await nick.innerText();
  await box.getByRole("button", { name: "Another one" }).click();
  await expect(nick).not.toHaveText(first);
  const name = await nick.innerText();
  await pin.fill("123456"); await box.getByRole("button", { name: "Create profile" }).click();
  await expect(box.getByRole("alert")).toContainText("not in a row");
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/new-profile.png` });
  await pin.fill("739154"); await box.getByRole("button", { name: "Create profile" }).click();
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
  await context.request.post("/api/family/parent/signup", { data: { email: `${uniq("p")}@example.com`, password: PASSWORD, consent: true, householdName: "E2E" } });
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
