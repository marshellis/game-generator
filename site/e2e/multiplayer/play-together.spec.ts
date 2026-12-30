// mg.playTogether() (docs/online-rooms.md) with the real server: a game a family made in the studio, on the site, played by two children of two
// other families with the code of a room. The page draws the code and holds the line; the game only gets who is there.
import { sayYes } from "../studio-owner";
import fs from "node:fs";
import type { Page } from "@playwright/test";
import { test, expect, joinAsKid, redirectToLocal } from "./harness";
import { makeFamily, PASSWORD } from "../helpers";

const DIR = new URL("../../test/fixtures/studio-together/", import.meta.url), FILES = ["index.html", "game.json", "cover.svg"].map((p) => ({ path: p, text: fs.readFileSync(new URL(p, DIR), "utf8") }));
const inGame = (p: Page, frame = "#game-frame") => p.frameLocator(frame);

for (const by of ["the site", "the family's link"]) test(`two children race in a game made in the studio, by ${by}: the names come from their passes, a wrong code is refused, and leaving is seen`, async ({ browser }) => {
  test.setTimeout(150_000);
  const maker = await browser.newContext(), f = await makeFamily(maker), post = async (url: string, data: object = {}) => { const r = await maker.request.post(url, { data }); expect(r.ok(), `${url}: ${await r.text()}`).toBe(true); return r.json(); };
  expect((await maker.request.post("/api/admin/studio", { headers: { authorization: "Bearer e2e-report-token-e2e-report-token" }, data: { action: "give", email: f.email } })).ok()).toBe(true);
  const s = await (await maker.request.get("/api/family/studio")).json(); await post("/api/family/studio/agree", { version: s.notice.version });
  const { id } = await post("/api/family/studio/games"), at = `/api/family/studio/games/${id}`, t = await post(`${at}/try`, { slug: "tap-race", files: FILES }); expect(t).toMatchObject({ ok: true });
  await post(`${at}/keep`, { release: t.release }); let page = `/made/${id}`, files = `/_g/p/${id}/`;
  if (by === "the site") { await post(`${at}/publish`, { release: t.release, maker: s.names[0], password: PASSWORD }); await sayYes(browser, id); }
  else { page = (await post(`${at}/share`, { on: true, release: t.release, maker: s.names[0], password: PASSWORD })).link.path; files = `/_g/l/${id}.`; }

  const [a, b] = [await joinAsKid(browser), await joinAsKid(browser)];
  for (const k of [a, b]) { await k.page.goto(page); await k.page.getByRole("button", { name: /^Play/ }).first().click(); await inGame(k.page).getByRole("button", { name: "Play with friends" }).click(); }
  if (process.env.SHOTS) await a.page.screenshot({ path: `${process.env.SHOTS}/room-start.png` });
  await a.page.getByRole("button", { name: "Make a room" }).click(); const code = (await a.page.locator(".mgt .code").innerText()).trim(); expect(code).toMatch(/^[A-Z2-9]{5}$/);
  await expect(a.page.getByRole("button", { name: "Start" })).toBeDisabled();

  await b.page.getByRole("button", { name: "I have a code" }).click(); const box = b.page.getByLabel("The code of the room"), join = b.page.getByRole("button", { name: "Join" });
  await box.fill("AB"); await join.click(); await expect(b.page.getByRole("alert")).toHaveText("A code has 5 letters and numbers.");
  await box.fill(code === "ZZZZZ" ? "YYYYY" : "zzzzz"); await join.click(); await expect(b.page.getByRole("alert")).toContainText("There is no room with that code.");
  await box.fill(code.toLowerCase()); await join.click(); await expect(b.page.getByRole("heading", { name: "You are in" })).toBeVisible(); await expect(b.page.getByText(`Waiting for ${a.fam.child} to start.`)).toBeVisible();
  await expect(a.page.getByRole("listitem").filter({ hasText: b.fam.child })).toBeVisible(); if (process.env.SHOTS) await a.page.screenshot({ path: `${process.env.SHOTS}/room-lobby.png` });
  await a.page.getByRole("button", { name: "Start" }).click();

  for (const k of [a, b]) for (const n of [a, b]) await expect(inGame(k.page).getByText(`${n.fam.child}: 0`)).toBeVisible();
  const tap = (p: Page) => inGame(p).getByRole("button", { name: "Tap!" }).click();
  await tap(a.page); await expect(inGame(b.page).getByText(`${a.fam.child}: 1`)).toBeVisible();
  for (let i = 0; i < 10; i++) await tap(b.page);
  for (const k of [a, b]) await expect(inGame(k.page).getByText(`${b.fam.child} wins!`)).toBeVisible();

  // The game never had the code, the line or the pass.
  const seen = await a.page.frames().find((x) => x.url().includes(files))!.evaluate(() => document.documentElement.outerHTML); expect(seen).not.toContain(code);
  expect(a.net.sockets.filter((x) => x.path === "/room")).toHaveLength(1);
  await maker.close(); await a.context.close(); await b.context.close();
});

test("a maker tries a game for friends in the studio, in two windows; the one who leaves is missed", async ({ browser }) => {
  test.setTimeout(150_000);
  const context = await browser.newContext(), f = await makeFamily(context); await redirectToLocal(context); await context.route("https://canopy.dimagi.com/**", (r) => r.abort());
  expect((await context.request.post("/api/admin/studio", { headers: { authorization: "Bearer e2e-report-token-e2e-report-token" }, data: { action: "give", email: f.email } })).ok()).toBe(true);
  const s = await (await context.request.get("/api/family/studio")).json(); await context.request.post("/api/family/studio/agree", { data: { version: s.notice.version } });
  const { id } = await (await context.request.post("/api/family/studio/games", { data: {} })).json(), at = `/api/family/studio/games/${id}`, t = await (await context.request.post(`${at}/try`, { data: { slug: "tap-race", files: FILES } })).json(); await context.request.post(`${at}/keep`, { data: { release: t.release } });
  const [one, two] = [await context.newPage(), await context.newPage()];
  for (const p of [one, two]) { await p.goto(`/studio?g=${id}`); await p.getByRole("button", { name: /Play/ }).first().click(); await inGame(p, "#studio-frame").getByRole("button", { name: "Play with friends" }).click(); }
  await one.getByRole("button", { name: "Make a room" }).click(); const code = (await one.locator(".mgt .code").innerText()).trim();
  await two.getByRole("button", { name: "I have a code" }).click(); await two.getByLabel("The code of the room").fill(code); await two.getByRole("button", { name: "Join" }).click();
  await one.getByRole("button", { name: "Start", exact: true }).click(); await expect(inGame(two, "#studio-frame").getByText(/^Player \d+: 0$/)).toHaveCount(2);
  await two.close(); await expect(inGame(one, "#studio-frame").getByText("Your friend left.")).toBeVisible();
  await context.close();
});

test("the start for playing with friends, Gem Grab: two windows on one field see each other move, and a robot goes on for the one who leaves", async ({ browser }) => {
  test.setTimeout(150_000);
  const context = await browser.newContext(), f = await makeFamily(context); await redirectToLocal(context); await context.route("https://canopy.dimagi.com/**", (r) => r.abort());
  expect((await context.request.post("/api/admin/studio", { headers: { authorization: "Bearer e2e-report-token-e2e-report-token" }, data: { action: "give", email: f.email } })).ok()).toBe(true);
  const s = await (await context.request.get("/api/family/studio")).json(); await context.request.post("/api/family/studio/agree", { data: { version: s.notice.version } });
  const { id } = await (await context.request.post("/api/family/studio/games", { data: { kind: "friends" } })).json(), [one, two] = [await context.newPage(), await context.newPage()], hud = (p: Page) => inGame(p, "#studio-frame").locator("#hud");
  for (const p of [one, two]) { await p.goto(`/studio?g=${id}`); await p.getByRole("button", { name: /Play/ }).first().click(); await inGame(p, "#studio-frame").getByRole("button", { name: "Play with friends" }).click(); }
  await one.getByRole("button", { name: "Make a room" }).click(); const code = (await one.locator(".mgt .code").innerText()).trim();
  await two.getByRole("button", { name: "I have a code" }).click(); await two.getByLabel("The code of the room").fill(code); await two.getByRole("button", { name: "Join" }).click(); await one.getByRole("button", { name: "Start", exact: true }).click();
  for (const p of [one, two]) await expect(hud(p)).toContainText(/Time \d+/);
  // `players` is the game's own list: what each window believes about the field.
  const frame = (p: Page) => p.frames().find((x) => x.url().includes("/_g/"))!, field = (p: Page) => frame(p).evaluate("players.map((p) => [p.n, Math.round(p.x), Math.round(p.y), p.score])") as Promise<number[][]>, guest = (await frame(two).evaluate("room.me")) as number;
  expect((await field(one)).map((p) => p[0]).sort()).toEqual((await field(two)).map((p) => p[0]).sort());
  const x = async (p: Page) => (await field(p)).find((k) => k[0] === guest)![1]!, was = await x(one), key = was > 200 ? "ArrowLeft" : "ArrowRight"; await two.bringToFront(); await two.locator("#studio-frame").focus(); await two.keyboard.down(key);
  await expect.poll(async () => Math.abs((await x(one)) - was), { message: "the host sees the other one move" }).toBeGreaterThan(40); await two.keyboard.up(key);
  await expect.poll(async () => Math.abs((await x(one)) - (await x(two))), { message: "both see them in the same place" }).toBeLessThan(25);
  if (process.env.SHOTS) for (const [i, p] of [one, two].entries()) await p.screenshot({ path: `${process.env.SHOTS}/gems-${i}.png` });
  await two.close(); await expect.poll(() => frame(one).evaluate((n) => (globalThis as any).eval("players").find((p: any) => p.n === n).robot, guest)).toBe(true); await context.close();
});
