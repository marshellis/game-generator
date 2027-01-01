import { expect, type APIRequestContext, type BrowserContext, type Frame, type Page } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const HERE = path.dirname(fileURLToPath(import.meta.url));
import { loadBundles } from "../src/lib/arcade-manifest";
import { readFolder, releaseOf, releasePath } from "../src/lib/arcade-release";
import { checkAnswer } from "../src/lib/family/questions";

/** Where the site under test runs (playwright.config.ts, E2E_PORT). */
export const SITE = `http://localhost:${process.env.E2E_PORT ?? "4321"}`;
export const SESSION_SECRET = "e2e-session-secret-e2e-session-secret";
export const PASSWORD = "e2e correct horse battery";
export const ARCADE_DIR = path.resolve(HERE, "../public/arcade");
export const CONTENT_DIR = path.resolve(HERE, "../src/content");

const BUNDLES = loadBundles(ARCADE_DIR);
/** Where a game is served from: an isolated one from its release. */
const folder = (b: (typeof BUNDLES)[number]) => (b.isolated ? releasePath(b.id, releaseOf(readFolder(path.join(ARCADE_DIR, b.id)))) : `/arcade/${b.id}`);
/** Every thing to play, with what its folder says about it (game.json). `file` is the page its frame loads. */
export const arcadeEntries = () => BUNDLES.flatMap((b) => b.entries.map((e) => ({ ...e, checks: b.checks, isolated: b.isolated, file: `${folder(b)}/${e.path}` }))).sort((a, b) => a.slug.localeCompare(b.slug));
/** The ones to run the once-per-game tests on: all of them, or (E2E_GAMES="flappy,hand-wizard", set by e2e/which.mjs) the folders a change touched. */
const ONLY = process.env.E2E_GAMES && process.env.E2E_GAMES !== "all" ? process.env.E2E_GAMES.split(",") : null;
export const gamesToTest = () => arcadeEntries().filter((e) => !ONLY || ONLY.includes(e.bundle));
/** For a test about one game only: does this run touch it? A change to another game must not wait for, or fail on, this one. */
export const touches = (slug: string) => gamesToTest().some((e) => e.slug === slug);
export const arcadeEntry = (slug: string) => arcadeEntries().find((e) => e.slug === slug)!;
export const arcadeSlugs = (): string[] => arcadeEntries().map((e) => e.slug);
/** The frame a play page loaded its game into. */
export async function gameFrame(page: Page, slug: string) {
  const file = arcadeEntry(slug).file.split("#")[0];
  for (let i = 0; i < 80; i++) { const f = page.frames().find((x) => x !== page.mainFrame() && x.url().includes(file)); if (f) { await f.waitForLoadState("domcontentloaded"); return f; } await page.waitForTimeout(250); }
  throw new Error(`no frame for ${slug}`);
}

/** Everything a game does that its content policy (src/lib/arcade-policy.ts) does not allow, as "directive address". */
export async function watchPolicy(page: Page): Promise<string[]> {
  const seen: string[] = [];
  page.on("console", (m) => { if (m.text().startsWith("MG-POLICY ")) seen.push(m.text().slice(10)); });
  await page.addInitScript(() => document.addEventListener("securitypolicyviolation", (e) => console.log(`MG-POLICY ${e.effectiveDirective} ${e.blockedURI} ${e.sourceFile}:${e.lineNumber}`)));
  return seen;
}

let n = 0;
/** A name no other test uses: one in-memory server is shared by the whole run. */
export const uniq = (p: string) => `${p}${Date.now().toString(36).slice(-4)}${process.env.TEST_PARALLEL_INDEX ?? ""}${(n++).toString(36)}`.toLowerCase().slice(0, 18);

export interface Family { email: string; child: string; parent: APIRequestContext }

/** The yes on the family page: this site sends no email. */
export async function sayYes(r: APIRequestContext) {
  const { version } = await (await r.get("/api/family/notice")).json(), a = await r.post("/api/family/parent/agree", { data: { version } });
  expect(a.ok(), await a.text()).toBe(true);
}

/** Create a parent + one managed child through the API (the UI path is covered in learning-flow.spec). */
export async function makeFamily(ctx: BrowserContext, opts: { settings?: object; birthYear?: number; plan?: "free" } = {}): Promise<Family> {
  const email = `${uniq("p")}@example.com`, child = uniq("kid");
  const r = ctx.request;
  const su = await r.post("/api/family/parent/signup", { data: { email, password: PASSWORD, householdName: "E2E" } });
  expect(su.ok(), await su.text()).toBe(true); await sayYes(r);
  const add = await r.post("/api/family/profiles", { data: { nickname: child, birthYear: opts.birthYear ?? 2017 } });
  expect(add.ok(), await add.text()).toBe(true);
  if (opts.settings) expect((await r.patch(`/api/family/profiles/${child}`, { data: { settings: opts.settings } })).ok()).toBe(true);
  return { email, child, parent: r };
}

/** Hand the device to the kid: lock parent mode, switch profile. After this the context is the child. */
export async function becomeKid(ctx: BrowserContext, f: Family) {
  await ctx.request.post("/api/family/parent/lock");
  const sw = await ctx.request.post("/api/family/switch", { data: { username: f.child } });
  expect(sw.ok(), await sw.text()).toBe(true);
}

/** Remember every learning question the server hands this page, so a test can answer like a kid who knows the math. */
export function trackQuestions(page: Page) {
  const items: { id: string; token: string; prompt: string; choices: string[] }[] = [];
  page.on("response", async (res) => {
    if (/\/api\/family\/learn\/(next|answer)/.test(res.url()) && res.ok()) {
      try { const j = await res.json(); items.push(...(j.items ?? []), ...(j.again ? [j.again] : [])); } catch { /* ignore */ }
    }
  });
  return items;
}

/** In an open learning-break overlay, answer the question on screen (picking a skill first when asked to). `right` = pick the correct
 *  choice; a wrong one shows the right answer and waits for "Got it". */
export async function answerBreak(page: Page, items: ReturnType<typeof trackQuestions>, right: boolean) {
  const overlay = page.locator(".mg-ov"), pick = overlay.locator(".mg-pickone button");
  await expect(overlay.locator(".mg-ch button").first()).toBeVisible();
  if (await pick.count()) { await pick.first().click(); await expect(pick).toHaveCount(0); }
  await expect(overlay.locator(".mg-q")).toBeVisible();
  const prompt = (await overlay.locator(".mg-q").innerText()).trim();
  const it = items.find((i) => i.prompt === prompt);
  expect(it, `no served item for prompt "${prompt}"`).toBeTruthy();
  const correct = it!.choices.find((c) => checkAnswer(SESSION_SECRET, it!.id, it!.token, c))!;
  const wrong = it!.choices.find((c) => c !== correct)!;
  await overlay.locator(".mg-ch button", { hasText: new RegExp(`^${(right ? correct : wrong).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`) }).click();
  if (!right) { await expect(overlay.locator(".mg-how")).toContainText(correct); await overlay.locator(".mg-go").click(); }
}

export async function status(ctx: BrowserContext) {
  return (await ctx.request.get("/api/family/play/status")).json();
}

/**
 * Wait until `expr` is true in a game. Use this, not waitForFunction("some text"): that one looks again from INSIDE the page, by evaluating text, which
 * the policy on a game's files refuses (script-src without 'unsafe-eval'). Its first look is allowed, so it even works now and then. Here every look
 * is made from the test through the browser's debugger, so the policy stays on and as strict as for players.
 */
export async function until(f: Frame, expr: string, timeout = 90_000, every = 500): Promise<void> {
  const end = Date.now() + timeout;
  for (;;) {
    let late: ReturnType<typeof setTimeout> | undefined;
    const looked = f.evaluate(`!!(${expr})`).catch((e: Error) => { if (/Execution context was destroyed|Cannot find context/.test(e.message)) return false; throw e; }); // the page was loading: look again
    const out = new Promise<"late">((r) => { late = setTimeout(() => r("late"), Math.max(1, end - Date.now())); });
    const got = await Promise.race([looked, out]).finally(() => clearTimeout(late));
    if (got === true) return;
    if (got === "late" || Date.now() + every > end) { looked.catch(() => {}); throw new Error(`still not true after ${timeout} ms: ${expr}`); }
    await new Promise((r) => setTimeout(r, every));
  }
}
