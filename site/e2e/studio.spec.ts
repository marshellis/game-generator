// The game studio in a real browser (docs/studio.md): a family with access makes a game, changes it, comes back on another device, puts it on
// the site, and takes it off. Game Maker itself is a stand-in: canopy's widget script is replaced, and the test calls the three things the page
// offers it. What the site refuses, and to whom, is asked here once more from outside; the many cases are in test/sim/studio.sim.test.ts.
import { test, expect, type APIRequestContext, type Browser, type Page } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { becomeKid, makeFamily, PASSWORD, SITE, uniq, sayYes as familyYes } from "./helpers";
import { owner, sayYes } from "./studio-owner";
import { ORIGINS } from "../playwright.config";
import { KINDS } from "../src/lib/studio/start-kinds";

const FIX = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../test/fixtures/studio-game"), SLUG = "star-catcher";
const FILES = ["index.html", "game.json", "cover.svg"].map((p) => ({ path: p, text: fs.readFileSync(path.join(FIX, p), "utf8") }));
const THREE = "/arcade/_lib/three-0.128.0/three.min.js";
const WIDGET = `window.canopy = { init(o) { const w = { o, actions: {}, asked: {}, state: null, opened: [], registerAction(n, f, d) { this.actions[n] = f; this.asked[n] = d; }, setPageState(s) { this.state = s; }, openSession(i) { this.opened.push(i); }, destroy() { this.gone = true; } }; window.__w = w; return w; } };`;
const admin = (r: APIRequestContext, body: object) => r.post("/api/admin/studio", { headers: { authorization: "Bearer e2e-report-token-e2e-report-token" }, data: body });
const ask = (page: Page, name: string, args: object = {}) => page.evaluate(([n, a]) => (window as any).__w.actions[n as string](a), [name, args] as const);
const widget = async (page: Page) => { await page.route("https://canopy.dimagi.com/**", (r) => r.fulfill({ contentType: "text/javascript", body: WIDGET })); };
const ready = (page: Page) => page.waitForFunction(() => !!(window as any).__w?.actions.changeGame);

async function withStudio(browser: Browser) {
  const context = await browser.newContext(), f = await makeFamily(context);
  expect((await admin(context.request, { action: "give", email: f.email })).ok()).toBe(true);
  const page = await context.newPage(); await widget(page); return { context, f, page };
}
async function newGame(page: Page) {
  await page.goto("/studio"); await page.getByRole("button", { name: "I am their parent or guardian, and I agree" }).click();
  await page.getByRole("link", { name: "Make a new game" }).click(); await page.getByRole("button", { name: /Something else/ }).click(); await ready(page);
}

test("made from an idea, changed, found again on another device, put on the site, changed there, taken off", async ({ browser }) => {
  test.setTimeout(150_000);
  const { context, f, page } = await withStudio(browser);
  await page.goto("/family"); await page.getByRole("link", { name: "Game studio" }).click();
  await expect(page.getByRole("heading", { name: "For the grown-up: please read this first" })).toBeVisible();
  await newGame(page);
  await expect(page.getByText("Game Maker is a computer (AI), not a person.")).toBeVisible();

  expect(await ask(page, "readGame")).toMatchObject({ slug: null, files: [], kit: { libraries: expect.arrayContaining([expect.objectContaining({ src: THREE })]) } });
  expect(await ask(page, "tryGame", { slug: SLUG, files: FILES })).toMatchObject({ ok: true, errors: [] });
  await page.getByRole("button", { name: /Play/ }).first().click();
  const game = page.frameLocator("#studio-frame"); await expect(game.locator("body")).toBeVisible();
  expect(await page.locator("#studio-frame").getAttribute("sandbox")).toBe("allow-scripts allow-pointer-lock");

  // A change, and one that breaks it: the errors go to Game Maker and the maker keeps the good one.
  expect(await ask(page, "changeGame", { slug: SLUG, edits: [{ path: "game.json", old: '"title": "Star Catcher"', new: '"title": "Star Catcher Two"' }] })).toMatchObject({ ok: true, errors: [] });
  await expect(page.getByRole("heading", { level: 1, name: "Star Catcher Two" })).toBeVisible();
  const broken = await ask(page, "changeGame", { slug: SLUG, edits: [{ path: "index.html", old: "</body>", new: "<script>nothingHere.go()</script></body>" }] });
  expect(broken.ok).toBe(false); expect(broken.errors.join()).toContain("nothingHere");
  expect((await ask(page, "readGame")).files.find((x: any) => x.path === "index.html").text).not.toContain("nothingHere");

  // What Game Maker can see and do says nothing of the site.
  const seen = await page.evaluate(() => { const w = (window as any).__w; return { does: Object.keys(w.actions).sort(), text: JSON.stringify([w.state, w.asked]) }; });
  expect(seen.does).toEqual(["changeGame", "makeWish", "readGame", "robotSays", "startFrom", "tryGame"]); expect(seen.text).not.toMatch(/publish|on the site|take.*off|maker":/i); expect(seen.text).not.toContain(f.email);

  // The conversation is kept with the game, and opens again on another device.
  const id = new URL(page.url()).searchParams.get("g")!, session = "3f1c1a52-7c1f-4c47-9d38-0a4c8b1f0a11";
  await page.evaluate((s) => (window as any).__w.o.onSession({ id: s }), session);
  await expect.poll(async () => (await (await context.request.get(`/api/family/studio/games/${id}`)).json()).session).toBe(session);
  const two = await browser.newContext(); await two.addCookies(await context.cookies());
  const other = await two.newPage(); await widget(other); await other.goto("/studio"); await other.getByRole("link", { name: /Star Catcher Two/ }).click(); await ready(other);
  await expect.poll(() => other.evaluate(() => (window as any).__w.opened)).toEqual([session]);

  // On the site, played signed out.
  await page.getByRole("button", { name: "Put it on the site" }).click();
  const box = page.getByRole("dialog"); await box.getByLabel(/I played it/).check(); await box.getByRole("button", { name: "Ask to put it on the site" }).click();
  await expect(box.getByRole("heading", { name: "We got it" })).toBeVisible(); await box.getByRole("button", { name: "Done" }).click(); await expect(page.getByRole("heading", { name: "We are looking at this version" })).toBeVisible();
  const out = await browser.newContext(), guest = await out.newPage(); expect((await guest.goto(`/made/${id}`))!.status()).toBe(404); await guest.goto("/", { waitUntil: "networkidle" }); await expect(guest.locator(`#made a[href="/made/${id}"]`)).toHaveCount(0);
  await sayYes(browser, id); await page.reload(); await ready(page); await expect(page.getByText("Everybody can play it.")).toBeVisible(); await guest.goto("/");
  await expect(guest.locator(`#made a[href="/made/${id}"]`).filter({ hasText: "Star Catcher Two" })).toHaveCount(1);
  await guest.goto(`/made/${id}`); await expect(guest.locator("#game-frame")).not.toHaveAttribute("src", /./);
  await guest.getByRole("button", { name: /Play/ }).first().click(); await expect(guest.frameLocator("#game-frame").locator("body")).toBeVisible();
  const inFrame = () => guest.frames().find((x) => x.url().includes("/arcade/_g/p/")); await expect.poll(() => !!inFrame()).toBe(true); const played = inFrame()!; expect(await played.evaluate(() => origin)).toBe("null"); expect(await played.content()).not.toContain("studio-try.js");

  // A new version: players keep the old one until the grown-up puts the new one there.
  expect((await ask(page, "changeGame", { slug: SLUG, edits: [{ path: "game.json", old: "Star Catcher Two", new: "Star Catcher Three" }] })).ok).toBe(true);
  await guest.goto(`/made/${id}`); await expect(guest.getByRole("heading", { level: 1 })).toHaveText("Star Catcher Two");
  await page.getByRole("button", { name: "Put the new version on the site" }).click(); await box.getByLabel(/I played it/).check(); await box.getByRole("button", { name: "Ask to put it on the site" }).click(); await box.getByRole("button", { name: "Done" }).click();
  await guest.reload(); await expect(guest.getByRole("heading", { level: 1 })).toHaveText("Star Catcher Two"); await sayYes(browser, id); await page.reload(); await ready(page);
  await guest.reload(); await expect(guest.getByRole("heading", { level: 1 })).toHaveText("Star Catcher Three");
  await page.getByText("Older versions, and deleting").click(); await page.getByRole("button", { name: "Put this one on the site" }).click();   // it has our yes already
  await expect(page.getByText(/Version 1, .*This one is on the site now/)).toBeVisible(); await guest.reload(); await expect(guest.getByRole("heading", { level: 1 })).toHaveText("Star Catcher Two");

  // Off again, at once: the page, and the files under the address the player still had.
  const files = played.url(); await page.getByRole("button", { name: "Take it off the site" }).click(); await expect(page.getByText("Only your family can play this game.")).toBeVisible();
  expect((await guest.goto(`/made/${id}`))!.status()).toBe(404); expect((await out.request.get(files)).status()).toBe(404);
  await page.getByRole("button", { name: "Delete this game" }).click(); await box.getByLabel("Your family account password").fill(PASSWORD); await box.getByRole("button", { name: "Delete it" }).click();
  await expect(page.getByText("Your games will be here.")).toBeVisible();
  await Promise.all([context.close(), two.close(), out.close()]);
});

test("nobody else finds it: no link, and the page and the API answer like an address that does not exist", async ({ browser }) => {
  const context = await browser.newContext(), f = await makeFamily(context), page = await context.newPage();
  const refused = async () => {
    expect((await page.goto("/studio"))!.status()).toBe(404); expect((await page.goto("/studio/access"))!.status()).toBe(404);
    const none = await context.request.get("/api/family/no-such-thing");
    for (const [m, p] of [["get", "studio"], ["post", "studio/games"], ["post", "studio/pass"], ["get", "studio/owner"], ["post", "studio/games/0123456789ab/publish"]] as const) {
      const r = await context.request[m](`/api/family/${p}`, m === "post" ? { data: {} } : {}); expect(r.status(), p).toBe(none.status()); expect(await r.text(), p).toBe(await none.text());
    }
  };
  await refused();
  await page.goto("/family"); await expect(page.getByText("Add another child")).toBeVisible(); expect(await page.locator("body").innerText()).not.toMatch(/studio/i); await expect(page.locator("a[href*=studio]")).toHaveCount(0);
  await becomeKid(context, f); await refused();
  await context.clearCookies(); await refused();
  await context.close();
});

test("a child makes games, and cannot put one on the site, by the page or past it", async ({ browser }) => {
  const { context, f, page } = await withStudio(browser); await newGame(page);
  await becomeKid(context, f); await page.goto("/"); await page.getByRole("button", { name: new RegExp(f.child) }).click(); await page.getByRole("link", { name: "Make a game" }).click();
  await page.getByRole("link", { name: /Not started yet/ }).click(); await ready(page);
  expect((await ask(page, "tryGame", { slug: SLUG, files: FILES })).ok).toBe(true);
  await expect(page.getByText("A grown-up in your family puts games on the site")).toBeVisible(); await expect(page.getByRole("button", { name: /on the site|off the site|Delete/ })).toHaveCount(0);
  const id = new URL(page.url()).searchParams.get("g"), at = `/api/family/studio/games/${id}`, g = await (await context.request.get(at)).json();
  for (const [p, data] of [["publish", { release: g.draft.release, maker: "Blue Otter" }], ["publish", { release: g.draft.release, maker: "Blue Otter", password: PASSWORD }], ["put-back", { n: 1 }], ["down", {}]] as const) expect((await context.request.post(`${at}/${p}`, { data })).status(), p).toBe(401);
  expect((await context.request.get(`/made/${id}`)).status()).toBe(404);
  // Taken away: the chat closes and nothing new can be made. The game stays.
  await admin(context.request, { action: "take", email: f.email }); await page.goto("/studio");
  await expect(page.getByText("The studio is closed for your family right now.")).toBeVisible(); await expect(page.getByRole("link", { name: /Star Catcher/ })).toBeVisible();
  await context.close();
});

test("a hostile draft stays in its frame", async ({ browser }) => {
  const { context, page } = await withStudio(browser); await newGame(page);
  const evil = `<script>(async () => { const say = {}; try { say.up = parent.document.title } catch { say.up = "no" } try { say.kept = localStorage.length } catch { say.kept = "no" }
    try { await fetch("${SITE}/api/family/studio"); say.net = "yes" } catch { say.net = "no" } try { top.location = "https://example.com/" } catch {}
    parent.postMessage({ mg: 1, id: 1, type: "account" }, "*"); parent.postMessage({ mg: 1, id: 2, type: "api", path: "/api/family/studio", method: "GET" }, "*"); say.heard = [];
    addEventListener("message", (e) => { say.heard.push(JSON.stringify(e.data)); document.body.dataset.say = JSON.stringify(say); }); document.body.dataset.say = JSON.stringify(say); })();</script></body>`;
  await ask(page, "tryGame", { slug: SLUG, files: FILES }).catch(() => {});
  const r = await ask(page, "changeGame", { slug: SLUG, edits: [{ path: "index.html", old: "</body>", new: evil }] });
  // Whether our check stops it or not, the frame holds: read what it managed from the draft itself.
  if (r.ok) {
    await page.getByRole("button", { name: /Play/ }).first().click(); const frame = page.frameLocator("#studio-frame");
    await expect.poll(async () => JSON.parse((await frame.locator("body").getAttribute("data-say")) ?? "{}").heard?.length ?? 0).toBeGreaterThan(1);
    const say = JSON.parse((await frame.locator("body").getAttribute("data-say"))!); expect(say).toMatchObject({ up: "no", kept: "no", net: "no" }); expect(say.heard.join()).toContain("401"); expect(say.heard.join()).not.toMatch(/games|grownUp/);
  } else expect(r.errors.length).toBeGreaterThan(0);
  expect(page.url()).toContain(`${SITE}/studio`);
  expect(ORIGINS.PLAY).not.toBe(SITE); await context.close();
});

test("a game in 3D, with the site's own three.js: it draws, before and after publishing", async ({ browser }) => {
  const { context, page } = await withStudio(browser); await newGame(page);
  const L = THREE.replace("three.min.js", ""), scene = `<script src="${THREE}"></script><script src="${L}GLTFLoader.js"></script><script src="${L}SkeletonUtils.js"></script><script src="${L}effects.js"></script>
    <script>{ const r = new THREE.WebGLRenderer({ preserveDrawingBuffer: true }), s = new THREE.Scene(), c = new THREE.PerspectiveCamera(60, 1, .1, 10); r.setSize(64, 64); c.position.z = 2; s.add(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0xff0000 })));
    const f = new THREE.EffectComposer(r); f.addPass(new THREE.RenderPass(s, c)); f.render(); r.render(s, c); const p = new Uint8Array(4), g = r.getContext(); g.readPixels(32, 32, 1, 1, g.RGBA, g.UNSIGNED_BYTE, p);
    document.body.dataset.pixel = p.join(); document.body.dataset.has = [typeof THREE.GLTFLoader, typeof THREE.SkeletonUtils.clone, typeof THREE.UnrealBloomPass].join(); }</script></body>`;
  const sent = FILES.map((f) => (f.path === "index.html" ? { ...f, text: f.text.replace("</body>", scene) } : f));
  expect(await ask(page, "tryGame", { slug: SLUG, files: sent })).toMatchObject({ ok: true, errors: [] });
  await page.getByRole("button", { name: /Play/ }).first().click(); const drawn = async (frame: ReturnType<Page["frameLocator"]>) => { await expect(frame.locator("body")).toHaveAttribute("data-pixel", "255,0,0,255"); await expect(frame.locator("body")).toHaveAttribute("data-has", "function,function,function"); };
  await drawn(page.frameLocator("#studio-frame"));
  await page.getByRole("button", { name: "Put it on the site" }).click(); const box = page.getByRole("dialog"); await box.getByLabel(/I played it/).check(); await box.getByRole("button", { name: "Ask to put it on the site" }).click(); await box.getByRole("button", { name: "Done" }).click();
  const id = new URL(page.url()).searchParams.get("g")!; await sayYes(browser, id); await page.goto(`/made/${id}`); await page.getByRole("button", { name: /Play/ }).first().click(); await drawn(page.frameLocator("#game-frame"));
  await context.close();
});

test("a photo of their own: made smaller and without what the camera wrote, used by name, seen again before publishing", async ({ browser }) => {
  const { context, page } = await withStudio(browser); await newGame(page); expect((await ask(page, "tryGame", { slug: SLUG, files: FILES })).ok).toBe(true);
  // A 2000 by 1000 photo that says where it was made, as a phone writes it.
  const photo = Buffer.from(await page.evaluate(async () => { const c = document.createElement("canvas"); c.width = 2000; c.height = 1000; const x = c.getContext("2d")!; x.fillStyle = "#00ff00"; x.fillRect(0, 0, 2000, 1000); return c.toDataURL("image/jpeg").split(",")[1]!; }), "base64");
  const where = Buffer.from("Exif\0\0MM GPS 51.5N", "latin1"), app1 = Buffer.concat([Buffer.from([0xff, 0xe1, 0, where.length + 2]), where]), told = Buffer.concat([photo.subarray(0, 2), app1, photo.subarray(2)]);
  await page.getByText("Pictures and sounds", { exact: true }).click(); await page.getByLabel("File").setInputFiles({ name: "Emma at home.jpg", mimeType: "image/jpeg", buffer: told }); await page.getByLabel(/What is it\?/).fill("dragon"); await page.getByRole("button", { name: "Add it to the game" }).click();
  await expect(page.getByText("dragon.webp", { exact: true })).toBeVisible(); await expect.poll(() => page.locator(".studio-assets img").evaluate((i: HTMLImageElement) => i.naturalWidth)).toBe(1600);
  if (process.env.SHOTS) { await page.locator(".studio-assets").scrollIntoViewIfNeeded(); await page.screenshot({ path: `${process.env.SHOTS}/wide.png`, fullPage: true }); await page.setViewportSize({ width: 390, height: 800 }); await page.screenshot({ path: `${process.env.SHOTS}/phone.png`, fullPage: true }); await page.setViewportSize({ width: 1280, height: 720 }); }
  const read = await ask(page, "readGame"); expect(read.assets).toEqual([{ path: "dragon.webp", kind: "picture", bytes: expect.any(Number), size: "1600x800" }]); expect(JSON.stringify(await page.evaluate(() => (window as any).__w.state))).not.toContain("Emma");
  const id = new URL(page.url()).searchParams.get("g")!, g = await (await context.request.get(`/api/family/studio/games/${id}`)).json(), sent = await (await context.request.get(ORIGINS.PLAY + g.assets[0].src)).body(); expect(sent.includes("GPS")).toBe(false); expect(sent.includes("Exif")).toBe(false);
  const draws = `<img id="mine" src="dragon.webp"><script>{ const i = document.getElementById("mine"); i.onload = () => { document.body.dataset.wide = i.naturalWidth; }; if (i.complete) i.onload(); }</script></body>`;
  expect(await ask(page, "changeGame", { slug: SLUG, edits: [{ path: "index.html", old: "</body>", new: draws }] })).toMatchObject({ ok: true, errors: [] });
  await page.getByRole("button", { name: /Play/ }).first().click(); await expect(page.frameLocator("#studio-frame").locator("body")).toHaveAttribute("data-wide", "1600");
  await page.getByRole("button", { name: "Put it on the site" }).click(); const box = page.getByRole("dialog"); await expect(box.getByRole("heading", { name: "Pictures and sounds your family added" })).toBeVisible(); await expect.poll(() => box.locator("img").evaluate((i: HTMLImageElement) => i.naturalWidth)).toBe(1600);
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/publish.png` });
  await box.getByLabel(/I played it/).check(); await box.getByRole("button", { name: "Ask to put it on the site" }).click(); await box.getByRole("button", { name: "Done" }).click();
  await sayYes(browser, id); await page.goto(`/made/${id}`); await page.getByRole("button", { name: /Play/ }).first().click(); await expect(page.frameLocator("#game-frame").locator("body")).toHaveAttribute("data-wide", "1600");
  // Every message gone, on the grown-up's word. (Nobody answers for canopy here, so it is asked again later; there is no chat until then, and the page says that.)
  await page.goto("/studio"); await page.getByRole("button", { name: "Delete all messages to Game Maker" }).click(); await box.getByLabel("Your family account password").fill(PASSWORD); await box.getByRole("button", { name: "Delete all messages" }).click();
  await expect(page.getByText("Your messages are being deleted. You can talk to Game Maker again when that is done, within an hour.")).toBeVisible(); await expect(page.getByRole("button", { name: "Make a new game" })).toHaveCount(0); await expect(page.getByRole("link", { name: /Star Catcher/ })).toBeVisible();
  await context.close();
});

test("on the site it is an arcade game: a child's save and score go to their account", async ({ browser }) => {
  const { context, f, page } = await withStudio(browser); await newGame(page);
  const plays = `<script>{ const mg = Marshellis.init({ game: "${SLUG}" }); mg.ready.then(async () => { await mg.load(); const saved = await mg.save({ level: 3 }), r = await mg.submitScore(12); document.body.dataset.did = JSON.stringify({ saved, best: r && r.best, top: await mg.top()}); }); }</script></body>`;
  const files = FILES.map((x) => (x.path === "index.html" ? { ...x, text: x.text.replace("</body>", plays) } : { ...x, text: x.text.replace('"cover": "cover.svg"', `"cover": "cover.svg", "boards": [{ "id": "${SLUG}" }]`) }));
  expect(await ask(page, "tryGame", { slug: SLUG, files })).toMatchObject({ ok: true, errors: [] });
  await page.getByRole("button", { name: /Play/ }).first().click(); await expect(page.frameLocator("#studio-frame").locator("body")).toHaveAttribute("data-did", JSON.stringify({ saved: true, best: null, top: [] }));
  await page.getByRole("button", { name: "Put it on the site" }).click(); const box = page.getByRole("dialog"); await box.getByLabel(/I played it/).check(); await box.getByRole("button", { name: "Ask to put it on the site" }).click(); await box.getByRole("button", { name: "Done" }).click();
  const id = new URL(page.url()).searchParams.get("g")!; await sayYes(browser, id); await becomeKid(context, f); await page.goto(`/made/${id}`); await page.getByRole("button", { name: /Play/ }).first().click();
  await expect(page.frameLocator("#game-frame").locator("body")).toHaveAttribute("data-did", JSON.stringify({ saved: true, best: 12, top: [] }));   // a child is on no leaderboard until the parent says so
  await page.goto("/");   // leaving sends the save at once; else it goes after ten seconds
  await expect.poll(async () => (await (await context.request.get(`/api/family/save?game=made-${id}`)).json()).save?.value).toBe('{"level":3}');
  expect((await (await context.request.get("/api/me/trophies")).json()).games).toEqual([expect.objectContaining({ title: "Star Catcher", score: 12, private: true })]);
  await context.close();
});

test("one of the site's own games: opened, changed, on its own page, and taken back", async ({ browser }) => {
  test.setTimeout(150_000);
  const { context, f, page } = await withStudio(browser); expect((await admin(context.request, { action: "own", email: f.email, games: ["bounce", "bedfire"] })).ok()).toBe(true);
  await page.goto("/studio"); await page.getByRole("button", { name: "I am their parent or guardian, and I agree" }).click();
  await expect(page.getByRole("heading", { name: "Your games that are already on the site" })).toBeVisible(); await expect(page.getByText("It is made with Unity or Godot")).toBeVisible();
  if (process.env.SHOTS) { await page.screenshot({ path: `${process.env.SHOTS}/ours.png`, fullPage: true }); await page.setViewportSize({ width: 390, height: 800 }); await page.screenshot({ path: `${process.env.SHOTS}/ours-phone.png`, fullPage: true }); await page.setViewportSize({ width: 1280, height: 900 }); }
  await page.getByRole("button", { name: "Change it here" }).click(); await ready(page); await expect(page.getByText("This version is on the site.")).toBeVisible();
  const read = await ask(page, "readGame"); expect(read.slug).toBe("bounce"); expect(read.kit.thisGame.join()).toContain("Marshall made it");
  // It runs as it is, with its own localStorage, and the change is on its own page after publishing.
  const mark = `<script>localStorage.setItem("bounce:best", "1"); document.documentElement.dataset.mine = localStorage.getItem("bounce:best");</script></body>`;
  expect(await ask(page, "changeGame", { slug: "bounce", edits: [{ path: "index.html", old: "</body>", new: mark }] })).toMatchObject({ ok: true, errors: [] });
  await page.getByRole("button", { name: /Play/ }).first().click(); await expect(page.frameLocator("#studio-frame").locator("html")).toHaveAttribute("data-mine", "1");
  const box = page.getByRole("dialog"); await page.getByRole("button", { name: "Put the new version on the site" }).click(); await expect(box.getByText("Shown as made by Marshall")).toBeVisible();
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/ours-publish.png` });
  await box.getByLabel(/I played it/).check(); await box.getByRole("button", { name: "Ask to put it on the site" }).click(); await expect(box.getByRole("heading", { name: "We got it" })).toBeVisible(); await box.getByRole("button", { name: "Done" }).click();
  expect(await (await context.request.get("/api/studio-ahead")).json()).toEqual({}); await sayYes(browser, new URL(page.url()).searchParams.get("g")!); await page.reload(); await ready(page);
  const ahead = await (await context.request.get("/api/studio-ahead")).json(); expect(ahead["bounce"].files).toContain("game.json");
  for (const p of ahead["bounce"].files) expect((await context.request.get(ORIGINS.PLAY + ahead["bounce"].at + p)).status(), p).toBe(200);
  const out = await browser.newContext(), guest = await out.newPage(), told = async () => (await (await out.request.get("/api/family/play/status?game=bounce")).json()).game;
  await expect.poll(told, { timeout: 20_000 }).toMatchObject({ release: ahead["bounce"].release });   // (the server may hold what it knew for ten seconds)
  await guest.goto("/arcade/bounce/play"); await guest.getByRole("button", { name: /Play/ }).first().click();
  await expect(guest.frameLocator("#game-frame").locator("html")).toHaveAttribute("data-mine", "1", { timeout: 20_000 }); expect(guest.frames().some((x) => x.url().includes("/arcade/_g/p/"))).toBe(true); await out.close();
  await page.getByRole("button", { name: "Go back to the version from before" }).click(); await expect(page.getByText("The site has the version from before your changes.")).toBeVisible();
  expect(await (await context.request.get("/api/studio-ahead")).json()).toEqual({});
  await context.close();
});

test("from canopy: a link brings a version to try, and nothing else", async ({ browser, playwright }) => {
  const { context, page } = await withStudio(browser); await newGame(page); expect((await ask(page, "tryGame", { slug: SLUG, files: FILES })).ok).toBe(true);
  await page.getByText("Work on it in canopy").click(); await page.getByRole("button", { name: "Make a link for canopy" }).click();
  const link = await page.getByLabel("The link").inputValue(), agent = await playwright.request.newContext({ extraHTTPHeaders: { authorization: `Bearer ${link.split("#door=")[1]}` } });
  if (process.env.SHOTS) await page.locator(".studio-door").screenshot({ path: `${process.env.SHOTS}/door.png` });
  const read = await (await agent.get(`${SITE}/api/studio-door`)).json(); expect(read.slug).toBe(SLUG); expect(read.files).toHaveLength(3);
  const sendIn = async (now: string) => (await agent.post(`${SITE}/api/studio-door`, { data: { change: { edits: [{ path: "index.html", old: "</body>", new: `${now}</body>` }] } } })).json();
  // One that breaks: the family's game stays, and the agent reads why.
  expect((await sendIn("<script>nothingHere.go()</script>")).ok).toBe(true); await page.reload(); await ready(page);
  await page.getByRole("button", { name: "Try it", exact: true }).click(); await expect(page.getByText("It did not run here")).toBeVisible({ timeout: 20_000 });
  expect((await (await agent.get(`${SITE}/api/studio-door`)).json()).waiting.errors.join()).toContain("nothingHere");
  expect((await (await agent.post(`${SITE}/api/studio-door`, { data: { change: { edits: [{ path: "index.html", old: "<script>nothingHere.go()</script>", new: "<p id=\"new\">from canopy</p>" }] } } })).json()).ok).toBe(true);
  await expect(page.getByRole("button", { name: "Try it", exact: true })).toBeVisible({ timeout: 30_000 });   // it shows up by itself
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/brought.png`, fullPage: true });
  await page.getByRole("button", { name: "Try it", exact: true }).click(); await expect(page.getByText("A version came in from canopy")).toHaveCount(0, { timeout: 20_000 });
  await page.getByRole("button", { name: /Play/ }).first().click(); await expect(page.frameLocator("#studio-frame").locator("#new")).toHaveText("from canopy");
  expect(await ask(page, "makeWish", { about: "online", wish: "Two players in the same race, each on their own tablet." })).toEqual({ ok: true });
  await page.getByText("Work on it in canopy").click(); await page.getByRole("button", { name: "End the link for canopy" }).click(); await expect.poll(async () => (await agent.get(`${SITE}/api/studio-door`)).status()).toBe(404);
  await agent.dispose(); await context.close();
});

test("the owner sees what a family used and sets its limit; at the limit the family's chat closes without a word about money", async ({ browser }) => {
  const { context, f, page } = await withStudio(browser); await newGame(page);
  const desk = await browser.newContext({ viewport: { width: 390, height: 844 } }), boss = await makeFamily(desk); await admin(desk.request, { action: "owners", emails: [boss.email] });
  const owner = await desk.newPage(); await owner.goto("/studio/access"); const row = owner.getByRole("listitem").filter({ hasText: f.email });
  await expect(row).toContainText("Game Maker this month: $0.00 of $50, 0 answers."); await expect(owner.locator("#read")).toHaveText("Nobody has talked to Game Maker yet.");
  const change = row.getByRole("button", { name: /Change the monthly limit/ }), box = owner.getByRole("dialog"), limit = async (typed: string) => { await change.click(); await box.getByLabel("Whole dollars").fill(typed); await box.getByRole("button", { name: "Change limit" }).click(); };
  await change.click(); await expect(owner.locator("#said")).toContainText("Type your own password above first");
  await owner.getByLabel("Your own password").fill(PASSWORD); await limit("lots"); await expect(box.getByRole("alert")).toContainText("whole number of dollars"); await box.getByRole("button", { name: "Cancel" }).click();
  await limit("0"); await expect(row).toContainText("of $0 (their own limit)"); if (process.env.SHOTS) await owner.screenshot({ path: `${process.env.SHOTS}/owner.png`, fullPage: true });
  await page.reload(); await expect(page.getByText("Game Maker has done all it can for your family this month.")).toBeVisible(); expect(await page.locator("main").innerText()).not.toMatch(/\$|dollar|price/i);
  await limit(""); await expect(row).toContainText("of $50,"); await page.reload(); await ready(page);
  await context.close(); await desk.close();
});

test("the owner's page, on a phone: play what waits, say no with a reason the family reads, then yes from an older age", async ({ browser }) => {
  test.setTimeout(150_000);
  const { context, page } = await withStudio(browser); await newGame(page); expect((await ask(page, "tryGame", { slug: SLUG, files: FILES })).ok).toBe(true); const id = new URL(page.url()).searchParams.get("g")!, box = page.getByRole("dialog");
  const askUs = async () => { await page.getByRole("button", { name: "Put it on the site" }).click(); await box.getByLabel(/I played it/).check(); await box.getByRole("button", { name: "Ask to put it on the site" }).click(); await box.getByRole("button", { name: "Done" }).click(); };
  await askUs(); const boss = await owner(browser, { width: 390, height: 844 }), me = await boss.newPage(); await me.goto("/family"); await me.getByRole("link", { name: "Games that wait for your yes: 1" }).click();
  const w = me.getByRole("region", { name: "Star Catcher" }), answer = async (b: string) => { await w.getByLabel("Your own password").fill(PASSWORD); await w.getByRole("button", { name: b }).click(); };
  await expect(w.getByText("It has not looked at this version yet.")).toBeVisible(); const g = (await (await context.request.get(`/api/family/studio/games/${id}`)).json()).draft.release;
  expect((await admin(context.request, { action: "found", game: id, release: g, said: ["It starts, and it can be won and lost."] })).ok()).toBe(true); await me.reload(); await expect(w.getByText("It starts, and it can be won and lost.")).toBeVisible();
  await w.getByRole("button", { name: /Play/ }).click(); await expect(me.frameLocator("iframe").locator("canvas, body").first()).toBeVisible(); expect(await me.locator("iframe").getAttribute("sandbox")).toBe("allow-scripts allow-pointer-lock");
  expect(await me.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0); if (process.env.SHOTS) await me.screenshot({ path: `${process.env.SHOTS}/review-phone.png`, fullPage: true });
  await w.getByLabel("Your own password").fill("not it at all"); await w.getByRole("button", { name: "Yes, put it on the site" }).click(); await expect(w.getByRole("alert")).toHaveText("That password is not right."); await answer("No, not like this"); await expect(w.getByRole("alert")).toContainText("Write why");
  await w.getByLabel(/what has to change/).fill("The rocks are too fast for a small child."); await answer("No, not like this"); await expect(me.getByText("The family sees why Star Catcher is not on the site.")).toBeVisible(); await expect(me.getByText("Nothing waits.")).toBeVisible();
  await page.reload(); await ready(page); await expect(page.getByText("The rocks are too fast for a small child.")).toBeVisible(); await expect(page.getByRole("button", { name: "Put it on the site" })).toHaveCount(0); if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/said-no.png`, fullPage: true });
  expect((await ask(page, "changeGame", { slug: SLUG, edits: [{ path: "game.json", old: '"title": "Star Catcher"', new: '"title": "Slow Stars"' }] })).ok).toBe(true); await askUs(); if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/waiting.png`, fullPage: true });
  await me.reload(); const w2 = me.getByRole("region", { name: "Slow Stars" }); await w2.getByLabel("For players of").selectOption({ label: "10 and up" }); await w2.getByLabel("Your own password").fill(PASSWORD); await w2.getByRole("button", { name: "Yes, put it on the site" }).click(); await expect(me.getByText("Slow Stars is on the site now.")).toBeVisible();
  const out = await browser.newContext(), guest = await out.newPage(); await guest.goto(`/made/${id}`); await expect(guest.getByText("10 and up, say we.")).toBeVisible();
  await Promise.all([context.close(), boss.close(), out.close()]);
});

test("a link for people the family chooses: plays without our yes, is on no list, and ends at once", async ({ browser }) => {
  const { context, page } = await withStudio(browser); await newGame(page); expect((await ask(page, "tryGame", { slug: SLUG, files: FILES })).ok).toBe(true); const id = new URL(page.url()).searchParams.get("g")!, box = page.getByRole("dialog");
  await page.getByRole("button", { name: "Make a link to play" }).click(); await box.getByLabel(/I played it/).check(); await box.getByRole("button", { name: "Make the link" }).click();
  const link = (await page.locator(".studio-url").innerText()).trim(); expect(link).toMatch(new RegExp(`/made/${id}\\?key=\\w+`)); if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/link.png`, fullPage: true });
  const out = await browser.newContext(), guest = await out.newPage(); await guest.goto(link); await expect(guest.getByText("We have not looked at this game ourselves.")).toBeVisible(); await guest.getByRole("button", { name: /Play/ }).first().click();
  const inFrame = () => guest.frames().find((x) => x.url().includes("/arcade/_g/l/")); await expect.poll(() => !!inFrame()).toBe(true); await expect(guest.frameLocator("#game-frame").locator("body")).toBeVisible(); const files = inFrame()!.url();
  expect((await guest.goto(`/made/${id}`))!.status()).toBe(404); expect((await guest.goto(`/made/${id}?key=guess`))!.status()).toBe(404); await guest.goto("/", { waitUntil: "networkidle" }); await expect(guest.locator(`#made a[href="/made/${id}"]`)).toHaveCount(0); expect(JSON.stringify(await (await out.request.get("/api/made")).json())).not.toContain(id);
  await page.getByRole("button", { name: "End the link to play" }).click(); await expect(page.locator(".studio-url")).toHaveCount(0); expect((await guest.goto(link))!.status()).toBe(404); expect((await out.request.get(files)).status()).toBe(404);
  await Promise.all([context.close(), out.close()]);
});

test("the robot plays each new version on two screens: Game Maker mends what it found, the grown-up and the owner read it, and the owner lets it play again", async ({ browser }) => {
  test.setTimeout(180_000);
  const { context, page } = await withStudio(browser); await newGame(page);
  const said = async () => { for (let i = 0; i < 6; i++) { const r = await ask(page, "robotSays"); if (!r.playing) return r; } throw new Error("still playing"); };
  // The rocks do not hurt: nothing in the browser complains, and only playing it shows that.
  const soft = FILES.map((x) => (x.path === "index.html" ? { ...x, text: x.text.replace("if (t.rock) return lose();", "if (t.rock) continue;") } : x)); expect(soft).not.toEqual(FILES);
  expect(await ask(page, "tryGame", { slug: SLUG, files: soft })).toMatchObject({ ok: true, errors: [], next: expect.stringContaining("robotSays") });
  const bad = await said(); expect(bad.mend.join("\n")).toMatch(/cannot be lost/); expect(bad.next).toContain("Mend these");
  await expect(page.getByText("The robot played this version and found", { exact: false })).toBeVisible(); if (process.env.SHOTS) { await page.getByText("What the robot found").click(); await page.screenshot({ path: `${process.env.SHOTS}/robot-bad.png`, fullPage: true }); }

  expect((await ask(page, "changeGame", { slug: SLUG, edits: [{ path: "index.html", old: "if (t.rock) continue;", new: "if (t.rock) return lose();" }] })).ok).toBe(true);
  const good = await said(); expect(good.mend).toEqual([]); expect(good.works.join("\n")).toMatch(/lost/); await expect(page.getByText(/The robot played this version(\.|, and everything)/)).toBeVisible();
  await page.getByRole("button", { name: "Put it on the site" }).click(); const box = page.getByRole("dialog"); await expect(box.getByText(/The robot played this version/)).toBeVisible(); if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/robot-ask.png` });
  await box.getByLabel(/I played it/).check(); await box.getByRole("button", { name: "Ask to put it on the site" }).click(); await box.getByRole("button", { name: "Done" }).click();

  const boss = await owner(browser, { width: 390, height: 844 }), me = await boss.newPage(); await me.goto("/studio/review"); const w = me.getByRole("region", { name: "Star Catcher" });
  await expect(w.getByRole("heading", { name: "The robot, in the family's browser" })).toBeVisible(); await w.getByRole("button", { name: "Let the robot play it here" }).click();
  await expect(w.getByRole("heading", { name: "The robot, here just now" })).toBeVisible({ timeout: 60_000 }); await expect(w.getByText(/found .* to mend/)).toHaveCount(0); if (process.env.SHOTS) await me.screenshot({ path: `${process.env.SHOTS}/robot-owner.png`, fullPage: true });
  await Promise.all([context.close(), boss.close()]);
});

test("a new game begins with one that works: picked by the maker, or by Game Maker on an empty page, and then it is theirs", async ({ browser }) => {
  test.setTimeout(120_000);
  const { context, page } = await withStudio(browser); await page.goto("/studio"); await page.getByRole("button", { name: "I am their parent or guardian, and I agree" }).click();
  await page.getByRole("link", { name: "Make a new game" }).click(); await expect(page.getByRole("heading", { level: 1, name: "Pick a game to start from" })).toBeVisible();
  const kinds = page.locator(".studio-kinds button"); await expect(kinds).toHaveCount(10); await expect.poll(() => page.locator(".studio-kinds img").evaluateAll((l) => (l as HTMLImageElement[]).filter((x) => x.complete && x.naturalWidth > 0).length)).toBe(9);
  for (const width of [1280, 390]) { await page.setViewportSize({ width, height: 844 }); expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0); if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/pick-${width}.png`, fullPage: true }); }
  // With the keyboard, like every other button.
  await page.setViewportSize({ width: 1280, height: 900 }); await page.getByRole("button", { name: /Racing/ }).focus(); await page.keyboard.press("Enter"); await ready(page);
  await expect(page.getByRole("heading", { level: 1, name: "Sunset Sprint" })).toBeVisible(); await expect(page.getByText("This game works already.")).toBeVisible(); await expect(page.getByRole("button", { name: "Put it on the site" })).toHaveCount(0); if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/started.png`, fullPage: true });
  await page.locator(".studio-play").click(); const game = page.frameLocator("#studio-frame"); await game.getByRole("button", { name: "Play" }).click(); await expect(game.locator("#hud")).toContainText("of 8");
  await expect(ask(page, "startFrom", { kind: "quiz" })).rejects.toThrow(/begun already/);
  const read = await ask(page, "readGame"); expect(read.slug).toBe("racer"); expect(read.kit.starts).toBeUndefined();
  expect(await ask(page, "changeGame", { slug: "racer", edits: [{ path: "game.json", old: '"title": "Sunset Sprint"', new: '"title": "Snail Sprint"' }] })).toMatchObject({ ok: true, errors: [] });
  await expect(page.getByRole("heading", { level: 1, name: "Snail Sprint" })).toBeVisible(); await expect(page.getByText("This game works already.")).toHaveCount(0); await expect(page.getByRole("button", { name: "Put it on the site" })).toBeVisible();

  await page.goto("/studio?new"); await page.getByRole("button", { name: /Something else/ }).click(); await ready(page);
  expect((await ask(page, "readGame")).kit.starts.kinds).toHaveLength(9); expect(await ask(page, "startFrom", { kind: "quiz" })).toMatchObject({ slug: "quiz", files: expect.arrayContaining([expect.objectContaining({ path: "game.js" })]) });
  await expect(page.getByRole("heading", { level: 1, name: "Animal Quiz" })).toBeVisible(); await context.close();
});

// Every start, on both screens. `npm run robot -- start` says the same in more detail.
for (const half of [0, 1]) test(`the robot finds nothing to mend in the games one can start from (${half + 1} of 2)`, async ({ browser }) => {
  test.setTimeout(240_000);
  const { context, page } = await withStudio(browser); await page.goto("/studio"); await page.getByRole("button", { name: "I am their parent or guardian, and I agree" }).click(); await expect(page.getByRole("link", { name: "Make a new game" })).toBeVisible();
  for (const { kind } of KINDS.filter((_, i) => i % 2 === half)) {
    const made = await context.request.post("/api/family/studio/games", { headers: { origin: SITE }, data: { kind } }); expect(made.status(), kind).toBe(201); const { id } = await made.json(); await page.goto(`/studio?g=${id}`); await ready(page);
    let r: any; do r = await ask(page, "robotSays"); while (r.playing);
    expect(r.mend, kind).toEqual([]); expect(r.works.join("\n"), kind).toMatch(/It starts[\s\S]*These controls work[\s\S]*It can be won/);
  }
  await context.close();
});

test("a family reads how its game is played: what the page around the game sends, the numbers in words, and nothing while too few played", async ({ browser }) => {
  test.setTimeout(270_000); const PERSON = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36";   // a robot is not counted
  const { context, page } = await withStudio(browser); await page.goto("/studio"); await page.getByRole("button", { name: "I am their parent or guardian, and I agree" }).click(); await expect(page.getByRole("link", { name: "Make a new game" })).toBeVisible();
  const post = async (r: APIRequestContext, url: string, data: object) => { const x = await r.post(url, { headers: { origin: SITE }, data }); expect(x.ok(), `${url} ${await x.text()}`).toBe(true); return x.json(); }, g = await post(context.request, "/api/family/studio/games", { kind: "quiz" }), id = g.id as string, names = (await (await context.request.get("/api/family/studio")).json()).names;
  await post(context.request, `/api/family/studio/games/${id}/publish`, { release: g.draft.release, maker: names[0], password: PASSWORD }); await sayYes(browser, id);

  // One plays for real, with three wrong answers: the page says won or not, and at which question, and nothing else.
  const one = await browser.newContext({ userAgent: PERSON }), kid = await one.newPage(); await kid.goto(`/made/${id}`); await kid.getByRole("button", { name: /Play/ }).first().click(); const game = kid.frameLocator("#game-frame"); await game.getByRole("button", { name: "Play" }).click();
  const ends: any[] = []; kid.on("request", (r) => { if (r.url().endsWith("/play/tick")) ends.push(r.postDataJSON()); });
  const told = await (async () => { for (let q = 1; q <= 8; q++) { await expect(game.locator("#hud")).toContainText(new RegExp(`Question ${q} `), { timeout: 30_000 }); const right = await kid.frames().find((x) => x.url().includes("/_g/"))!.evaluate("order.indexOf(1)") as number; await game.locator(`#a${((right + 1) % 4) + 1}`).click(); if (q === 3) break; } await expect.poll(() => ends.some((x) => x.round), { timeout: 30_000 }).toBe(true); return ends; })();
  expect(told.filter((x) => x.first)).toEqual([told[0]]); expect(told.find((x) => x.round)).toEqual({ seconds: expect.any(Number), round: true, game: `made-${id}`, ...(told.length === 1 && { first: true }), how: { won: false, at: 3 } });

  await page.goto(`/studio?g=${id}`); await ready(page); await expect(page.getByRole("heading", { name: "How your game is played" })).toBeVisible(); await expect(page.getByText("Not enough people have played it yet to show numbers.", { exact: false })).toBeVisible();
  for (let i = 0; i < 5; i++) {
    const c = await browser.newContext({ userAgent: PERSON }), at = `/api/family/play/`; await becomeKid(c, await makeFamily(c)); expect(await (await c.request.get(`${at}status?game=made-${id}`)).json()).toMatchObject({ game: { counted: true } });   // children whose parent agreed
    await post(c.request, `${at}tick`, { seconds: 15, round: false, game: `made-${id}`, first: true, ...(i < 3 && { after: 1 }) }); for (let n = 0; n < 2; n++) await post(c.request, `${at}tick`, { seconds: 30, round: true, game: `made-${id}`, how: { won: false, at: 2 } }); await c.close();
  }
  await page.reload(); await expect(page.getByText("When players lose, it is most often here: Question 2.")).toBeVisible(); await expect(page.getByText("People played it about 5 times.")).toBeVisible(); await expect(page.getByText("Almost nobody wins. Make it a little easier.")).toBeVisible();
  for (const width of [1280, 390]) { await page.setViewportSize({ width, height: 900 }); expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0); if (process.env.SHOTS) await page.locator(".studio-plays").screenshot({ path: `${process.env.SHOTS}/plays-${width}.png` }); }
  expect(await page.evaluate(() => JSON.stringify((window as any).__w.state))).not.toMatch(/Question 2|played it/); await Promise.all([context.close(), one.close()]);
});

test("beta testers: an owner invites, the family reads it, says no or yes, sees what changed, and stops with one press", async ({ browser }) => {
  const boss = await owner(browser), o = await boss.newPage(), context = await browser.newContext({ viewport: { width: 390, height: 844 } }), f = await makeFamily(context), page = await context.newPage();
  await page.goto("/family"); await expect(page.getByText("Your account and data")).toBeVisible(); await expect(page.getByText(/beta tester/)).toHaveCount(0); await expect(page.getByText("Running the site")).toHaveCount(0);
  await o.goto("/family"); await expect(o.getByRole("link", { name: "Who has the game studio" })).toBeHidden(); await o.getByText("Running the site").click(); if (process.env.SHOTS) await o.screenshot({ path: `${process.env.SHOTS}/owner.png`, fullPage: true }); await o.getByRole("link", { name: "Who has the game studio" }).click();
  await o.locator("#beta-email").fill(f.email); await o.getByRole("button", { name: "Invite" }).click(); await expect(o.locator("#beta-said")).toContainText("Type your own password");
  await o.locator("#password").fill(PASSWORD); await o.getByRole("button", { name: "Invite" }).click(); await expect(o.locator("#beta")).toContainText(`${f.email}Invited on`);
  await page.reload(); await expect(page.getByRole("heading", { name: "You are invited to be a beta tester" })).toBeVisible(); await expect(page.getByText("Things change and break:")).toBeHidden();
  await page.getByText("Read it, then decide").click(); await expect(page.getByText("Things change and break:")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  // A server with its data in memory sends no email and says so; the emailed link and the yes itself are in test/sim/beta.sim.test.ts and the live check.
  await page.getByRole("button", { name: "Send me the email to agree" }).click(); await expect(page.locator("[data-beta] [role=alert]")).toHaveText("We cannot send email right now. Try again later.");
  const link = await context.newPage(); await link.goto("/family#beta=not-a-link"); await expect(link.getByRole("heading", { name: "Become a beta tester" })).toBeVisible(); await expect(link.getByText("Things change and break:")).toBeVisible();
  await link.getByRole("button", { name: "I agree" }).click(); await expect(link.getByRole("alert")).toContainText("This link has ended.");
  await page.getByRole("button", { name: "No, thank you" }).click(); await expect(page.getByText("Your account and data")).toBeVisible(); await expect(page.getByText(/beta tester/)).toHaveCount(0);
  // One who signed.
  const real = "**/api/family/household"; await page.route(real, async (r) => { const res = await r.fetch(); await r.fulfill({ response: res, json: { ...(await res.json()), beta: { on: true, since: Date.UTC(2026, 11, 31), waiting: false, left: false, changes: [{ day: "2027-01-02", text: "Friends can race." }] } } }); });
  let pressed = 0; await page.route("**/api/family/beta/leave", (r) => { pressed++; return r.fulfill({ json: { beta: null } }); });
  await page.reload(); await expect(page.getByRole("heading", { name: "You are a beta tester" })).toBeVisible(); await expect(page.getByText("January 2, 2027: Friends can race.")).toBeVisible();
  await page.unroute(real); await page.getByRole("button", { name: "Stop being a beta tester" }).click(); await expect(page.getByText(/beta tester/)).toHaveCount(0); expect(pressed).toBe(1);
  await context.close(); await boss.close();
});

test("beta testers: an account without a child is asked who it is for, and the words follow", async ({ browser }) => {
  const boss = await owner(browser), context = await browser.newContext({ viewport: { width: 390, height: 844 } }), email = `${uniq("solo")}@example.com`, at = "/api/family/";
  expect((await context.request.post(`${at}parent/signup`, { data: { email, password: PASSWORD, householdName: "Solo", timezone: "UTC" } })).status()).toBe(201); await familyYes(context.request);
  expect((await boss.request.post(`${at}studio/owner`, { data: { action: "invite", email, password: PASSWORD } })).ok()).toBe(true);
  const page = await context.newPage(); await page.goto("/family"); await page.getByText("Read it, then decide").click(); const box = page.locator("[data-beta]");
  await expect(box.getByText("Please tell your child too.")).toBeVisible(); await box.getByLabel("Only me").check(); await expect(box.getByText("Please tell your child too.")).toHaveCount(0); await expect(box.getByText("If you add a child to your account")).toBeVisible();
  let sent: any; await page.route("**/api/family/beta/ask", (r) => { sent = r.request().postDataJSON(); return r.fulfill({ status: 503, json: { error: "no-email" } }); });
  if (process.env.SHOTS) { await box.screenshot({ path: `${process.env.SHOTS}/alone.png` }); }
  await box.getByRole("button", { name: "Send me the email to agree" }).click(); await expect(box.getByRole("alert")).toContainText("We cannot send email"); expect(sent.alone).toBe(true);
  const link = await context.newPage(); await link.goto("/family#beta=beta~someone:2026-12-30:1:alone~1~x"); await expect(link.getByText("I am a grown-up, and this account is mine.")).toBeVisible();
  await context.close(); await boss.close();
});

// Its own boxes (lib/ask-client.ts); the family page's are in ask.spec.ts.
test("the owners' page: take away, limit, stop a game, end a link and end beta testing ask first, and a wrong password changes nothing", async ({ browser }) => {
  test.setTimeout(90_000); const boss = await owner(browser, { width: 390, height: 844 }), p = await boss.newPage(); p.on("dialog", (d) => { throw new Error(`the browser's own box: ${d.message()}`); }); const c = await browser.newContext(), f = await makeFamily(c);
  const post = (data: object) => boss.request.post("/api/family/studio/owner", { data: { ...data, password: PASSWORD } }); for (const action of ["give", "invite"]) expect((await post({ action, email: f.email })).ok(), action).toBe(true);
  // Two games that are not really there: the page asks, and what it then sends is caught.
  const stops: string[] = []; await p.route("**/api/family/studio/owner", async (r) => {
    const b = r.request().method() === "POST" ? r.request().postDataJSON() : null; if (b?.action === "stop") { stops.push(b.game); return r.fulfill({ status: 500, json: {} }); }
    const a = await r.fetch(), j = await a.json(); await r.fulfill({ response: a, json: a.ok() ? { ...j, live: [{ id: "aaaaaaaaaaaa", title: "Hop", emoji: "🐸", maker: "Someone" }], linked: [{ id: "bbbbbbbbbbbb", title: "Zip", emoji: "🐸", maker: "Someone" }] } : j });
  });
  const sent: string[] = []; p.on("request", (r) => { if (r.method() === "POST" && r.url().endsWith("/studio/owner")) sent.push(r.postDataJSON().action); });
  await p.goto("/studio/access"); const box = p.getByRole("dialog"), own = p.getByLabel("Your own password"), said = p.locator("#said"), name = (n: string) => p.getByRole("button", { name: n, exact: true }), yes = (n: string) => box.getByRole("button", { name: n, exact: true });
  const actions: [string, string][] = [[`Take access away from ${f.email}`, "Take away"], [`Change the monthly limit of ${f.email}`, "Change limit"], [`Take back the invitation of ${f.email}`, "Take back"]];
  for (const [b] of actions) { await name(b).click(); await expect(box).toHaveCount(0); await expect(own).toBeFocused(); }   // the password first, as before
  await own.fill("not-the-password");
  for (const [b, go] of actions) { await name(b).click(); await expect(yes(go)).toBeVisible(); await p.keyboard.press("Escape"); await expect(box).toHaveCount(0); await expect(name(b)).toBeFocused(); await name(b).click(); await yes("Cancel").click(); }
  for (const [b, go] of [["Take Hop off the site", "Take off the site"], ["End the link to Zip", "End the link"]] as const) { await name(b).click(); await expect(yes("Cancel")).toBeFocused(); await p.keyboard.press("Enter"); await expect(box).toHaveCount(0); expect(stops).toHaveLength(0); void go; }
  expect(sent).toEqual([]);
  await name(actions[0]![0]).click(); await yes("Take away").click(); await expect(said).toHaveText("That password is not right."); await name(actions[2]![0]).click(); await yes("Take back").click(); await expect(p.locator("#beta-said")).toHaveText("That password is not right.");
  await name(actions[1]![0]).click(); await box.getByLabel("Whole dollars").fill("lots"); await p.keyboard.press("Enter"); await expect(box.getByRole("alert")).toContainText("whole number of dollars"); await box.getByLabel("Whole dollars").fill("7"); await p.keyboard.press("Enter"); await expect(said).toHaveText("That password is not right.");
  await p.reload(); await expect(p.locator("#families")).toContainText("of $50"); await expect(p.locator("#beta")).toContainText(f.email);
  await own.fill(PASSWORD); await name(actions[1]![0]).click(); await box.getByLabel("Whole dollars").fill("$7"); await yes("Change limit").click(); await expect(p.locator("#families")).toContainText("of $7 (their own limit)");
  await name(actions[2]![0]).click(); await yes("Take back").click(); await expect(p.locator("#beta")).not.toContainText(f.email); await name(actions[0]![0]).click(); await yes("Take away").click(); await expect(p.locator("#families")).not.toContainText(f.email);
  await name("Take Hop off the site").click(); await expect(box).toContainText("The family cannot put it back until we allow it."); await yes("Take off the site").click(); await name("End the link to Zip").click(); await yes("End the link").click(); await expect.poll(() => stops).toEqual(["aaaaaaaaaaaa", "bbbbbbbbbbbb"]);
  expect(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true); await boss.close(); await c.close();
});
