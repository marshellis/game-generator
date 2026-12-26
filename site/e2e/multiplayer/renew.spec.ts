// A pass lasts 15 minutes. A child with play time left must not be dropped when it runs out: the page hands the server a fresh one in time.
// Here the pages do it every two seconds instead of every ten minutes.
import { test, expect, until, joinAsKid, gameFrame, passClaims, type Kid } from "./harness";

const kidInAHurry = async (browser: import("@playwright/test").Browser): Promise<Kid> => {
  const kid = await joinAsKid(browser);
  await kid.context.addInitScript(() => { (window as any).PASS_RENEW_MS = 2000; });
  return kid;
};
/** Everything a Colyseus room of the page is asked to send from now on. */
const watchRenewals = (f: import("@playwright/test").Frame, room: string) =>
  f.evaluate(`(() => { const r = ${room}, send = r.send.bind(r); window.__renewed = []; r.send = (t, m) => { if (t === 'renew') window.__renewed.push(m.pass); return send(t, m); }; })()`);

test("hide-and-seek: the page renews the pass and the server takes it", async ({ browser }) => {
  const kid = await kidInAHurry(browser);
  await kid.page.goto("/arcade/hide-and-seek/play#play");
  const f = await gameFrame(kid.page, "hide-and-seek");
  await until(f, "typeof Net !== 'undefined' && Net.connected === true", 90_000);
  const sock = kid.net.sockets.find((s) => s.host.startsWith("hide-and-seek"))!;
  await expect.poll(() => (sock.lastToPage ?? []).some((m) => m.includes('"renewed"')), { timeout: 30_000 }).toBe(true);
  expect(sock.open).toBe(true);
  await kid.context.close();
});

test("battle-royale: the page renews the pass in the party and again in the match", async ({ browser }) => {
  const kid = await kidInAHurry(browser);
  await kid.page.goto("/arcade/battle-royale/play#play");
  const f = await gameFrame(kid.page, "battle-royale");
  const click = (id: string) => f.evaluate(`document.getElementById('${id}').click()`);
  await until(f, "!!document.getElementById('btnParty')"); await click("btnParty"); await click("btnCreateParty");
  await until(f, "typeof partyClient !== 'undefined' && !!partyClient");
  await watchRenewals(f, "partyClient");
  await until(f, "window.__renewed.length > 0", 30_000);
  expect(passClaims((await f.evaluate("window.__renewed[0]")) as string)).toMatchObject({ u: kid.fam.child, room: "battle-royale" });
  await until(f, "document.querySelectorAll('#partyMemberList li').length === 1"); await click("btnStartMatch");
  await until(f, "typeof matchClient !== 'undefined' && !!matchClient && state.partyMatch === true", 120_000);
  await watchRenewals(f, "matchClient");
  await until(f, "window.__renewed.length > 0", 60_000);
  await kid.context.close();
});

test("galaga: the page keeps asking the site for a fresh pass while its room is open", async ({ browser }) => {
  const kid = await kidInAHurry(browser);
  let passes = 0; kid.page.on("response", (r) => { if (r.url().endsWith("/api/family/pass") && r.ok()) passes++; });
  await kid.page.setViewportSize({ width: 800, height: 1000 });
  await kid.page.goto("/arcade/galaga/play#play");
  await gameFrame(kid.page, "galaga"); await kid.page.waitForTimeout(6000);
  await kid.page.frameLocator("#game-frame").locator("canvas").first().click({ force: true });
  await kid.page.keyboard.press("c"); await kid.page.waitForTimeout(500); await kid.page.keyboard.press("Enter");   // CREATE ROOM, in the first mode
  await expect.poll(() => kid.net.sockets.filter((s) => s.open).length, { timeout: 60_000 }).toBeGreaterThan(0);
  const joined = passes; expect(joined).toBeGreaterThan(0);
  await expect.poll(() => passes, { timeout: 30_000 }).toBeGreaterThan(joined);
  await kid.context.close();
});
