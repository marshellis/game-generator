// "My child already has an account" on /family, in a real browser: errors a parent can act on, what will change said before it
// happens, and the child's scores and puzzles still there afterwards, under the family's limits, with their old sign-in.
import { test, expect } from "@playwright/test";
import { makeFamily, status, uniq } from "./helpers";

test("a parent brings in an account their child already has", async ({ page, context, browser }) => {
  const kidCtx = await browser.newContext({ baseURL: "http://localhost:4321" }), kid = kidCtx.request, name = uniq("solo");
  expect((await kid.post("/api/auth/signup", { data: { username: name, pin: "7391" } })).status()).toBe(201);
  expect((await kid.post("/api/scores", { data: { game: "flappy", score: 41 } })).ok()).toBe(true);
  expect((await kid.post("/api/completions", { data: { game: "maze", puzzleId: "maze-1", grade: "g3" } })).ok()).toBe(true);
  expect(await status(kidCtx)).toMatchObject({ unmanaged: true });

  await makeFamily(context);
  await page.goto("/family");
  // Adding the name as a new child says where to go instead.
  await page.locator("#nn").fill(name); await page.locator("#by").fill("2016"); await page.locator("#add").click();
  await expect(page.locator("#aerr")).toContainText("My child already has an account");

  const box = page.locator("#claim");
  const next = async (pin: string, year = "2016") => {
    await box.getByLabel("Username").fill(name); await box.getByLabel("PIN").fill(pin); await box.getByLabel("Birth year").fill(year);
    await box.getByRole("button", { name: "Next" }).click();
  };
  await next("12"); await expect(box.getByRole("alert")).toContainText("PIN: 4–8 digits");
  await next("7391", "1950"); await expect(box.getByRole("alert")).toContainText("birth year");
  await next("0000");
  await expect(box).toContainText("20 minutes of free play a day");
  await expect(box).toContainText("up to 90 minutes a day");
  await expect(box).toContainText("3 questions after every 3 rounds");
  await expect(box).toContainText("Their best scores");
  if (process.env.SHOTS) await box.screenshot({ path: `${process.env.SHOTS}/claim-confirm.png` });
  expect(await status(kidCtx)).toMatchObject({ unmanaged: true }); // reading it changes nothing
  await box.getByRole("button", { name: "Yes, bring in" }).click();
  await expect(box.getByRole("alert")).toContainText("don't match");
  await expect(box.getByLabel("Username")).toHaveValue(name); // nothing to type again
  if (process.env.SHOTS) await box.screenshot({ path: `${process.env.SHOTS}/claim-error.png` });
  await next("7391");
  await expect(box.getByRole("checkbox")).not.toBeChecked(); // scores are public only if the parent says so
  await box.getByRole("checkbox").check();
  await box.getByRole("button", { name: "Yes, bring in" }).click();
  await expect(page.getByRole("status").filter({ hasText: name })).toContainText(`${name} is in your family now`);
  await expect(page.locator(`#p-${name}`)).toContainText("born 2016");
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/claim-done.png`, fullPage: true });

  // The child's own device, signed in all along, and a fresh sign-in with the old PIN.
  const freshCtx = await browser.newContext({ baseURL: "http://localhost:4321" });
  expect((await freshCtx.request.post("/api/auth/login", { data: { username: name, pin: "7391" } })).status()).toBe(200);
  for (const c of [kidCtx, freshCtx]) {
    const st = await status(c);
    expect(st.unmanaged).toBeUndefined();
    expect(st.remainingSec).toBe(20 * 60);
    expect((await (await c.request.get("/api/me/completions")).json()).total).toBe(1);
  }
  const board = await (await kid.get("/api/leaderboard?game=flappy&limit=50")).json();
  expect(board.top.find((e: { username: string }) => e.username === name)?.score).toBe(41);
  await kidCtx.close(); await freshCtx.close();
});
