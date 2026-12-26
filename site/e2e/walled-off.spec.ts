// A game written for localStorage, running walled off ("isolated" with "storage" in game.json): what it kept before is still there, what it keeps now
// comes back after a reload and on the child's other device, and it is the player's own.
import { test, expect, type Browser, type BrowserContext } from "@playwright/test";
import { becomeKid, gameFrame, makeFamily } from "./helpers";
import { ORIGINS } from "../playwright.config";

const GAME = "cop-chase", KEY = "cop-chase:best";
async function open(context: BrowserContext) {
  const page = await context.newPage(); await page.goto(`/arcade/${GAME}/play#play`);
  const f = await gameFrame(page, GAME); await expect.poll(() => f.evaluate(() => { try { return typeof localStorage.getItem; } catch { return "none"; } })).toBe("function");
  return { page, best: () => f.evaluate((k) => localStorage.getItem(k), KEY), set: async (v: string) => { await f.evaluate(([k, x]) => localStorage.setItem(k!, x!), [KEY, v]); await page.waitForTimeout(700); }, origin: () => f.evaluate(() => self.origin) };
}
/** As a browser that played before the wall: the best score is under the arcade's own address. */
async function playedBefore(context: BrowserContext, best: string) {
  const p = await context.newPage(); await p.goto(`${ORIGINS.PLAY}/arcade/_saves/old.html`);
  await p.evaluate(([k, v]) => { localStorage.setItem(k!, v!); localStorage.setItem("another-game:secret", "x"); }, [KEY, best]); await p.close();
}

test("a guest's best score from before is still there, and a new one stays", async ({ context }) => {
  await playedBefore(context, "120");
  const a = await open(context); expect(await a.origin()).toBe("null"); expect(await a.best()).toBe("120");
  await a.set("300"); await a.page.close();
  expect(await (await open(context)).best()).toBe("300");
});
test("only the keys the game had are brought over", async ({ context }) => {
  await playedBefore(context, "5"); const a = await open(context); void a;
  const kept = await a.page.evaluate(() => Object.entries(localStorage).filter(([k]) => k.startsWith("mg-save:")).map(([, v]) => v));
  expect(kept.join()).toContain("cop-chase:best"); expect(kept.join()).not.toContain("secret");
});
test("a child goes on from it on another device", async ({ browser }: { browser: Browser }) => {
  const one = await browser.newContext(), fam = await makeFamily(one); await becomeKid(one, fam);
  const a = await open(one); await a.set("777"); await a.page.goto("about:blank");      // leaving sends it
  const two = await browser.newContext(); await two.addCookies(await one.cookies());
  const b = await open(two); await expect.poll(() => b.best(), { timeout: 10_000 }).toBe("777");
  await one.close(); await two.close();
});
