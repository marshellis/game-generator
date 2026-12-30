// The owner of the site in a browser test: the one whose yes puts a family's game on the site (docs/studio.md "Before it is on the site").
import { expect, type Browser, type BrowserContext } from "@playwright/test";
import { makeFamily, PASSWORD } from "./helpers";

const REPORT = { authorization: "Bearer e2e-report-token-e2e-report-token" };
/** Logged in as an owner. Only a server with its data in memory lets the key name one when there is one already. */
export async function owner(browser: Browser, viewport = { width: 1280, height: 800 }): Promise<BrowserContext> {
  const c = await browser.newContext({ viewport }), f = await makeFamily(c);
  expect((await c.request.post("/api/admin/studio", { headers: REPORT, data: { action: "owners", emails: [f.email] } })).ok()).toBe(true); return c;
}
export async function sayYes(browser: Browser, game: string): Promise<void> {
  const c = await owner(browser), at = "/api/family/studio/owner", it = (await (await c.request.get(`${at}/waiting`)).json()).waiting.find((x: { id: string }) => x.id === game);
  const r = await c.request.post(`${at}/decide`, { data: { game, release: it?.release, say: "yes", password: PASSWORD } }); expect(r.status(), await r.text()).toBe(200); await c.close();
}
