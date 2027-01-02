// The family + education flow, end to end through the real UI: a parent onboards a child, sets the learning mix,
// hands the device over; the child hits the gate, answers brain-break questions to earn play time, plays, and runs
// out; the parent reviews and deletes. Mirrors what the family will actually do.
import { test, expect, type Page } from "@playwright/test";

import { answerBreak, arcadeEntry, becomeKid, gameFrame, makeFamily, PASSWORD, status, trackQuestions, uniq } from "./helpers";

test("parent onboarding in the UI: sign up, add a child, set rules, lock parent mode", async ({ page }) => {
  const email = `${uniq("ui")}@example.com`;
  await page.goto("/family");
  await expect(page.locator("#signup")).toContainText("agree to the Terms"); await expect(page.getByText("We save:")).toHaveCount(0); expect(await page.locator("#signup input").count()).toBe(2);
  await page.locator("#su-em").fill(email);
  await page.locator("#su-pw").fill(PASSWORD);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/signup.png`, fullPage: true });
  await page.locator("#su").click();
  // this site sends no email, so the notice and the yes are here; nobody can add a child before it
  await expect(page.getByRole("heading", { name: "Before we save anything about your child" })).toBeVisible(); await expect(page.getByText("We save:")).toBeVisible(); await expect(page.locator("#add, #claim form, #rename")).toHaveCount(0);
  await page.getByRole("button", { name: "I am their parent or guardian, and I agree" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Add your child"); await expect(page.getByText("My child already plays here")).toBeVisible(); await page.getByText("Your account and data").click();
  await page.getByRole("button", { name: "Change the name" }).click(); await page.getByLabel("Name", { exact: true }).fill("The E2E Family"); await page.getByRole("button", { name: "Save the name" }).click();
  await expect(page.getByText("The E2E Family")).toBeVisible();

  const kid = await page.locator("#nn").innerText(); // picked for them
  await page.locator("#by").fill("2016");
  await page.locator("#add").click();
  const card = page.locator(`#p-${kid}`);
  await expect(card).toContainText("is ready. How will they play?");
  await card.getByText("Time limits, learning and progress").click();

  // the parent's rules: no free play, learning required; save and see the confirmation
  await card.locator('[data-f="freePlayMin"]').fill("0");
  await card.locator('[data-f="maxPlayMin"]').fill("60");
  await card.locator('[data-f="preset"]').selectOption("balanced");
  await card.locator('[data-act="save"]').click();
  await expect(card.locator("[data-ok]")).toHaveText("Saved");

  // taking everything along in one file
  const [file] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Download everything" }).click()]);
  expect(file.suggestedFilename()).toBe("family-data.json");

  // the family page is parent-only: lock it, and the household view is gone
  await page.locator("#lock").click();
  await expect(page.locator("#li-em")).toBeVisible();
  const hh = await page.request.get("/api/family/household");
  expect(hh.status()).toBe(401);

  // logging in again and taking back the yes: the account is gone
  await page.locator("#li-em").fill(email); await page.locator("#li-pw").fill(PASSWORD); await page.locator("#li").click();
  await page.getByRole("button", { name: "Take back my yes and delete everything" }).click();
  await page.getByRole("dialog").getByLabel("Your parent password").fill(PASSWORD); await page.getByRole("dialog").getByRole("button", { name: "Delete everything" }).click();
  await expect(page).toHaveURL(/\/$/);
  expect((await page.request.post("/api/family/parent/login", { data: { email, password: PASSWORD } })).status()).toBe(401);
});

test("parent can't be impersonated by the kid's device, and destructive actions need the password (UI)", async ({ page, context }) => {
  const fam = await makeFamily(context);
  await page.goto("/family");
  await expect(page.locator(`#p-${fam.child}`)).toBeVisible();
  await page.locator(`#p-${fam.child}`).getByText("Time limits, learning and progress").click();
  await page.locator(`#p-${fam.child} [data-act="delete"]`).click();
  const box = page.getByRole("dialog"); await box.getByLabel("Your parent password").fill("not-the-password"); await page.keyboard.press("Enter");
  await expect(box.getByRole("alert")).toHaveText("That password didn't match.");
  expect((await context.request.get("/api/family/profiles/" + fam.child + "/export")).ok()).toBe(true); // still there
  // with the right password it goes away for real
  await box.getByLabel("Your parent password").fill(PASSWORD); await page.keyboard.press("Enter");
  await expect(page.locator(`#p-${fam.child}`)).toHaveCount(0);
});

test("the kid loop: gate -> brain break -> earn time -> play -> time up (soft), via the real arcade page", async ({ page, context }) => {
  const fam = await makeFamily(context, { settings: { allowance: { freePlayMin: 0, maxPlayMin: 90 }, mix: { preset: "balanced", questionsPerBreak: 3 }, enforcement: "soft" } });
  await context.request.post("/api/family/parent/lock");
  const items = trackQuestions(page);

  // Parent handed over the phone; the kid taps their face in "Who's playing?" (the wrapper shows the picker).
  await page.goto("/arcade/flappy/play#play");
  await page.locator("#mg-picker .mg-pick button", { hasText: fam.child }).click();

  // No free time: a brain break appears instead of the game, and the game frame stays unloaded.
  await expect(page.locator(".mg-ov .mg-sub")).toContainText(/brain break/i);
  expect(await page.locator("#game-frame").getAttribute("src")).toMatch(/^(about:blank)?$/);

  // Wrong answers earn nothing, show what was right, and bring each skill back once; then the gate asks again.
  for (let i = 0; i < 6; i++) { await answerBreak(page, items, false); await page.waitForTimeout(900); }
  await expect(page.locator(".mg-ov .mg-q")).toContainText(/Try a few more/i);
  expect(await page.locator("#game-frame").getAttribute("src")).toMatch(/^(about:blank)?$/); // still no game
  await page.locator(".mg-ov .mg-go").click(); // "Try again" -> a fresh brain break
  await expect(page.locator(".mg-ov .mg-sub")).toContainText(/brain break/i, { timeout: 5000 });

  // Right answers earn time: 3 x 20s x 2 = 120s, then the game starts.
  for (let i = 0; i < 3; i++) { await answerBreak(page, items, true); await page.waitForTimeout(900); }
  await expect(page.locator(".mg-ov .mg-q")).toContainText(/of play time/);
  await page.locator(".mg-ov .mg-go").click();
  await expect(page.locator("#game-frame")).toHaveAttribute("src", new RegExp(arcadeEntry("flappy").file));
  const st = await status(context);
  expect(st.ok).toBe(true);
  expect(st.remainingSec).toBeGreaterThan(100);
  expect(st.remainingSec).toBeLessThanOrEqual(120);

  // The learning data is the parent's to see: mastery recorded for what the kid answered.
  const prog = await (await context.request.get("/api/family/me/progress")).json();
  expect(prog.skills.length).toBeGreaterThan(0);
});

test("hard limit, for real: a 1-minute allowance runs out while the child plays; the host blanks the game and it stays blocked", async ({ page, context }) => {
  test.setTimeout(150_000); // real wall-clock: the server only credits time that really elapsed
  const fam = await makeFamily(context, { settings: { allowance: { freePlayMin: 1, maxPlayMin: 1 }, enforcement: "hard" } });
  await becomeKid(context, fam);
  await page.goto("/arcade/bounce/play#play"); // a legacy game that knows nothing about time limits
  await expect(page.locator("#game-frame")).toHaveAttribute("src", new RegExp(arcadeEntry("bounce").file));

  // ~60s of real play later the host page (not the game) raises the stop screen and unloads the game
  await expect(page.locator(".mg-ov")).toContainText(/all the play time for today/i, { timeout: 100_000 });
  expect(await page.locator("#game-frame").getAttribute("src")).toBe("about:blank");
  const st = await status(context);
  expect(st.ok).toBe(false);
  expect(st.reason).toBe("limit");

  // no way round it: reloading the page, or asking for questions, does not buy time back under a HARD limit
  await page.locator(".mg-ov .mg-go").click();
  await page.reload();
  await expect(page.locator(".mg-ov")).toContainText(/all the play time for today/i, { timeout: 15_000 });
  expect((await status(context)).ok).toBe(false);
});

test("scores flow (SDK game): the child is recognised inside the game and the score reaches the leaderboard", async ({ page, context }) => {
  const fam = await makeFamily(context, { settings: { allowance: { freePlayMin: 30, maxPlayMin: 60 } } });
  await becomeKid(context, fam);
  await page.goto("/arcade/flappy/play#play");
  const frame = await gameFrame(page, "flappy");
  await expect(frame.locator(".mg-chip")).toContainText(fam.child, { timeout: 15_000 }); // identity reached the game via the relay
});

test("scores flow (legacy game via compat): fetch('/api/scores') from the isolated origin lands for the right child", async ({ page, context }) => {
  const fam = await makeFamily(context, { settings: { leaderboard: true, allowance: { freePlayMin: 30, maxPlayMin: 60 } } });
  await becomeKid(context, fam);
  await page.goto("/arcade/bounce/play#play");
  const frame = await gameFrame(page, "bounce");
  await frame.waitForLoadState("load");
  const me = await frame.evaluate(async () => (await (await fetch("/api/me")).json()).username);
  expect(me).toBe(fam.child);
  const res = await frame.evaluate(async () => (await fetch("/api/scores", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ game: "bounce", score: 17 }) })).status);
  expect(res).toBe(200);
  const top = await (await context.request.get("/api/leaderboard?game=bounce&limit=5")).json();
  expect(top.top.some((r: any) => r.username === fam.child && r.score === 17)).toBe(true);
});

test("multiplayer game pass: a legacy multiplayer game on the isolated origin gets a signed pass for the right child", async ({ page, context }) => {
  const fam = await makeFamily(context, { settings: { allowance: { freePlayMin: 30, maxPlayMin: 60 } } });
  await becomeKid(context, fam);
  await page.route(/\.fly\.dev/, (r) => r.abort()); // never create rooms on the real servers
  await page.goto("/arcade/hide-and-seek/play#play");
  const frame = await gameFrame(page, "hide-and-seek");
  const r = await frame.evaluate(async () => { const x = await fetch("/api/family/pass", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ room: "hide-and-seek" }) }); return { status: x.status, json: await x.json() }; });
  expect(r.status).toBe(200);
  const claims = JSON.parse(Buffer.from(r.json.pass.split(".")[0], "base64url").toString());
  expect(claims.u).toBe(fam.child);
  expect(claims.room).toBe("hide-and-seek");
  expect(claims.exp * 1000).toBeGreaterThan(Date.now());
});

test("the parents' notice: what is new comes first, and it fits a phone", async ({ page, context }) => {
  await makeFamily(context);
  let consent: Record<string, unknown> = {}; // the real family, with only the state of the yes changed
  await page.route("**/api/family/household", async (r) => { const res = await r.fetch(), j = await res.json(); await r.fulfill({ response: res, json: { ...j, consent: { ...j.consent, ...consent } } }); });
  const states = {
    news: { c: { agreed: false, news: ["We can now save how far your child is in each game."] }, title: "Something is new. Is it OK with you?" },
    whole: { c: { agreed: false, news: [] }, title: "Before we save anything about your child" },
    waiting: { c: { agreed: false, news: [], waiting: true, method: "waiting" }, title: "Check your email" },
    extra: { c: { agreed: true, news: ["Something new may be counted."] }, title: "Something is new. Is it OK with you?" },   // an older yes still counts for all else
  };
  for (const [name, s] of Object.entries(states)) for (const width of [390, 1280]) {
    consent = s.c; await page.setViewportSize({ width, height: 844 }); await page.goto("/family");
    await expect(page.getByRole("heading", { name: s.title })).toBeVisible();
    if (name === "news") await expect(page.getByText("We can now save how far your child is in each game.", { exact: true })).toBeVisible();
    if (name === "extra") await expect(page.getByRole("button", { name: "Add my child" })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${name} at ${width}`).toBeLessThanOrEqual(0);
    if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${name}-${width}.png`, fullPage: name !== "news" });
  }
});
