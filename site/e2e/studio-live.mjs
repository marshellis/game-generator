// The game studio on the live site, from an idea to a published game and back (docs/testing.md "Live smoke"). It needs a TEST family whose
// account is confirmed, and leaves nothing of the studio behind: its games are deleted and the access taken away, also when a check fails.
//   node e2e/studio-live.mjs [stand-in|chat|together] [name of a kind to start from, like "Racing"] < secrets.json     {"email","password","reportToken","child"}: on stdin, never on the command line
// "stand-in": canopy's panel is replaced and this script does what Game Maker would. "chat": the real one is asked, in words; takes minutes.
// It cannot go as far as a game on the site: that takes the owner's own yes (docs/studio.md), which no script and no key can give. So it plays through the
// family's link, and checks that nobody else can.
// "together": only a game for friends (mg.playTogether), with the real rooms server: two windows in the studio, then two browsers on the site.
import fs from "node:fs";
import { chromium } from "playwright";

const mode = process.argv[2] ?? "stand-in", KIND = process.argv[3], BASE = process.env.SITE_URL ?? "https://games.marshellis.com", UA = "Mozilla/5.0 MarshellisRobot/1 (studio check)", SHOTS = process.env.SHOTS;
const s = JSON.parse(fs.readFileSync(0, "utf8")), FIX = new URL("../test/fixtures/studio-game/", import.meta.url), files = ["index.html", "game.json", "cover.svg"].map((p) => ({ path: p, text: fs.readFileSync(new URL(p, FIX), "utf8") }));
let failed = 0; const check = (ok, what, extra = "") => { console.log(`${ok ? "PASS" : "FAIL"}  ${what}${extra ? "  - " + String(extra).slice(0, 300) : ""}`); if (!ok) failed++; };
const admin = async (body) => (await fetch(`${BASE}/api/admin/studio`, { method: "POST", headers: { authorization: `Bearer ${s.reportToken}`, "content-type": "application/json", "user-agent": UA }, body: JSON.stringify(body) })).status;
const WIDGET = `window.canopy={init(o){const w={o,actions:{},opened:[],registerAction(n,f){this.actions[n]=f},setPageState(x){this.state=x},openSession(i){this.opened.push(i)},destroy(){}};window.__w=w;return w}}`;
const browser = await chromium.launch(), context = async (state) => { const c = await browser.newContext({ userAgent: UA, viewport: { width: 1280, height: 900 }, ...(state && { storageState: state }) }); if (mode !== "chat") await c.route("https://canopy.dimagi.com/embed/widget.js", (r) => r.fulfill({ contentType: "text/javascript", body: WIDGET })); return c; };
const shot = (p, name) => (SHOTS ? p.screenshot({ path: `${SHOTS}/${name}.png` }) : null);
const main = await context(), out = await context(), api = async (c, m, p, data) => { const r = await c.request.fetch(`${BASE}/api/family/${p}`, { method: m, headers: { origin: BASE }, ...(data && { data }) }); return { status: r.status(), json: await r.json().catch(() => null) }; };
const login = (c) => api(c, "POST", "parent/login", { email: s.email, password: s.password });
const act = (p, name, args = {}) => p.evaluate(([n, a]) => window.__w.actions[n](a), [name, args]);
let id;
/** Says something to Game Maker and waits for the version of the game after `was`. */
async function say(p, words, was) {
  const box = p.frameLocator('iframe[src*="canopy.dimagi.com"]').getByRole("textbox").first(); await box.waitFor({ timeout: 30_000 }); await box.fill(words); await box.press("Enter"); const t0 = Date.now();
  for (;;) { await p.waitForTimeout(3000); const g = (await api(main, "GET", `studio/games/${id}`)).json; if (g?.draft && g.draft.release !== was) { console.log(`      (${Math.round((Date.now() - t0) / 1000)} s)`); return g; } if (Date.now() - t0 > 480_000) throw new Error("no new version after 8 minutes"); }
}
/** Two pages play Tap Race in one room, to the end. */
async function race(a, b, frame, where) {
  const inGame = (p) => p.frameLocator(frame);
  for (const p of [a, b]) { await p.getByRole("button", { name: /Play/ }).first().click(); await inGame(p).getByRole("button", { name: "Play with friends" }).click(); }
  await a.getByRole("button", { name: "Make a room" }).click(); const code = (await a.locator(".mgt .code").innerText()).trim(); check(/^[A-Z2-9]{5}$/.test(code), `${where}: a room with a code`);
  await b.getByRole("button", { name: "I have a code" }).click(); const box = b.getByLabel("The code of the room"), join = b.getByRole("button", { name: "Join" });
  await box.fill(code === "ZZZZZ" ? "YYYYY" : "ZZZZZ"); await join.click(); await b.getByRole("alert").filter({ hasText: "There is no room with that code." }).waitFor(); check(true, "  a wrong code is refused");
  await box.fill(code); await join.click(); await b.getByRole("heading", { name: "You are in" }).waitFor(); await shot(a, `${where}-lobby`); await a.getByRole("button", { name: "Start", exact: true }).click();
  await inGame(b).getByText(/: 0$/).nth(1).waitFor(); await inGame(a).getByRole("button", { name: "Tap!" }).click(); await inGame(b).getByText(/: 1$/).waitFor(); check(true, "  a tap in one is seen in the other");
  for (let i = 0; i < 10; i++) await inGame(b).getByRole("button", { name: "Tap!" }).click();
  for (const p of [a, b]) await inGame(p).getByText(/ wins!$/).waitFor(); check(true, "  both see the same end"); await shot(b, `${where}-end`);
}
async function together() {
  const st = (await api(main, "GET", "studio")).json, dir = new URL("../test/fixtures/studio-together/", import.meta.url); await api(main, "POST", "studio/agree", { version: st.notice.version });
  id = (await api(main, "POST", "studio/games", {})).json.id; const at = `studio/games/${id}`, t = (await api(main, "POST", `${at}/try`, { slug: "tap-race", files: files.map(({ path }) => ({ path, text: fs.readFileSync(new URL(path, dir), "utf8") })) })).json;
  check(t.ok, "a game for friends arrives", t.errors?.join()); await api(main, "POST", `${at}/keep`, { release: t.release });
  const [one, two] = [await main.newPage(), await main.newPage()]; for (const p of [one, two]) await p.goto(`${BASE}/studio?g=${id}`);
  await one.waitForFunction(() => window.__w?.actions.readGame); const kit = (await act(one, "readGame")).kit; check(/playTogether/.test(JSON.stringify(kit)), "Game Maker is told about playing with friends");
  await race(one, two, "#studio-frame", "studio"); await two.close(); await one.close();
  const link = (await api(main, "POST", `${at}/share`, { on: true, release: t.release, maker: st.names[0], password: s.password })).json?.link?.path; check(!!link, "a link for friends");
  const other = await context(), a = await out.newPage(), b = await other.newPage(); for (const p of [a, b]) await p.goto(BASE + link); await race(a, b, "#game-frame", "link");
  await other.close();
}
journey: try {
  // nobody without it
  for (const c of [out, main]) { if (c === main) { const l = await login(c); check(l.status === 200, "the test family logs in", l.json?.error); }
    const p = await c.newPage(); check((await p.goto(`${BASE}/studio`)).status() === 404, `${c === main ? "a family without access" : "signed out"}: /studio is not there`);
    const none = await api(c, "GET", "no-such-thing"); for (const [m, a] of [["GET", "studio"], ["POST", "studio/games"], ["POST", "studio/pass"], ["GET", "studio/owner"]]) { const r = await api(c, m, a, m === "POST" ? {} : undefined); check(r.status === none.status && JSON.stringify(r.json) === JSON.stringify(none.json), `  ${m} ${a}: like an unknown address`, r.status); } await p.close(); }
  check((await admin({ action: "give", email: s.email, test: true })) === 200, "access given (as our test family: no parent is asked anything)");
  if (mode === "together") { await together(); break journey; }
  const page = await main.newPage(); await page.goto(`${BASE}/studio`); const yes = page.getByRole("button", { name: "I am their parent or guardian, and I agree" }), make = page.getByRole("link", { name: "Make a new game" }); await yes.or(make).first().waitFor(); if (await yes.isVisible()) await yes.click(); await make.click(); await page.getByRole("button", { name: KIND ?? /Something else/ }).click(); await page.waitForURL(/\?g=/); id = new URL(page.url()).searchParams.get("g");
  let g;
  if (mode === "chat") {
    g = await say(page, "Make a small game: a frog jumps to catch flies before the time is up. Please just build it, no questions.", undefined); check(true, "made from an idea", g.title); await shot(page, "1-made");
    g = await say(page, "Make the frog purple.", g.draft.release); check(true, "changed once", g.title);
  } else {
    await page.waitForFunction(() => window.__w?.actions.changeGame); const a = await act(page, "tryGame", { slug: "star-catcher", files }); check(a.ok, "a game arrives and runs", a.errors?.join());
    const kit = (await act(page, "readGame")).kit; check(/Leaderboards/.test(kit?.can.join()) && kit.libraries.length > 3, "Game Maker is told what a game here can use"); const b = await act(page, "changeGame", { slug: "star-catcher", edits: [{ path: "game.json", old: '"title": "Star Catcher"', new: '"title": "Star Catcher Two"' }] }); check(b.ok, "changed once", b.errors?.join());
    const bad = await act(page, "changeGame", { slug: "star-catcher", edits: [{ path: "index.html", old: "</body>", new: "<script>nothingHere.go()</script></body>" }] }); check(!bad.ok && /nothingHere/.test(bad.errors.join()), "a broken change comes back with its error", bad.errors?.join()); await act(page, "readGame");
    // a picture of their own: into the site, onto the games host, and into the next version
    const png = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", up = await api(main, "POST", `studio/games/${id}/assets`, { path: "dot.png", data: png, size: "1x1" }); check(up.status === 200 && up.json.assets?.some((x) => x.path === "dot.png"), "a picture is added", up.json?.error);
    const pic = up.json.assets?.[0]?.src; if (pic) { const r = await out.request.get(BASE.replace("games.", "play.") + pic); check(r.status() === 200 && /image\/png/.test(r.headers()["content-type"]), "  and the games host serves it", r.status()); }
    const withPic = await act(page, "changeGame", { slug: "star-catcher", edits: [{ path: "index.html", old: "</body>", new: '<img src="dot.png" alt="" onerror="missing()"></body>' }] }); check(withPic.ok, "  and the game shows it", withPic.errors?.join());
  }
  await page.close(); const two = await context(await main.storageState()), again = await two.newPage(); await again.goto(`${BASE}/studio`); await again.getByRole("link", { name: new RegExp((await api(main, "GET", `studio/games/${id}`)).json.title) }).click(); await again.waitForURL(/\?g=/);
  if (mode === "chat") { const talk = again.frameLocator('iframe[src*="canopy.dimagi.com"]').getByText("purple").first(); check(await talk.waitFor({ timeout: 45_000 }).then(() => true, () => false), "on another device the conversation is there"); g = (await api(main, "GET", `studio/games/${id}`)).json; g = await say(again, "Call it Purple Frog Feast.", g.draft.release); check(true, "changed twice, after coming back", g.title); }
  else { await again.waitForFunction(() => window.__w?.actions.changeGame); const c = await act(again, "changeGame", { slug: "star-catcher", edits: [{ path: "game.json", old: "Star Catcher Two", new: "Star Catcher Three" }] }); check(c.ok, "changed twice, after coming back on another device", c.errors?.join()); }
  // publishing: not by a child, then by the grown-up
  if (s.child) { const kid = await context(await main.storageState()); await api(kid, "POST", "parent/lock"); const sw = await api(kid, "POST", "switch", { username: s.child }); check(sw.status === 200, "the child is signed in", sw.json?.error); g = (await api(kid, "GET", `studio/games/${id}`)).json; const r = await api(kid, "POST", `studio/games/${id}/publish`, { release: g.draft.release, maker: "brave-fox-12", password: s.password }); check(r.status === 401, "a child's login cannot publish", `${r.status} ${r.json?.error}`); await kid.close(); await login(main); }
  const box = again.getByRole("dialog"), asks = async () => { await again.getByRole("button", { name: "Put it on the site" }).click(); await box.getByLabel(/I played it/).check(); await box.getByRole("button", { name: "Ask to put it on the site" }).click(); await box.getByRole("button", { name: "Done" }).click(); };
  const share = async (first) => { await again.getByRole("button", { name: first ? "Make a link to play" : "Let the link play this version" }).click(); await box.getByLabel(/I played it/).check(); await box.getByRole("button", { name: first ? "Make the link" : "Use this version" }).click(); await box.waitFor({ state: "detached" }); return (await again.locator(".studio-url").innerText()).trim(); };
  const now = async () => (await api(main, "GET", `studio/games/${id}`)).json, hidden = async () => { const r = await now(); for (const x of [...r.drafts, ...r.published]) if ((await out.request.get(`${BASE.replace("games.", "play.")}/arcade/_g/p/${id}/${x.release}/index.html`)).status() !== 404) return false; return (await out.request.get(`${BASE}/made/${id}`)).status() === 404 && !JSON.stringify(await (await out.request.get(`${BASE}/api/made`)).json()).includes(id) && !(await (await out.request.get(BASE)).text()).includes(id); };
  // Asked for, and nobody can play it before our yes. A key of ours cannot say it, and cannot make this family an owner.
  await again.reload(); await asks(); let mine = await now(); check(mine.waiting?.this === true && mine.live === false, "asked: the game waits for our yes"); check(await hidden(), "  and nobody else finds it: no page, no files, on no list"); await shot(again, "2-waiting");
  const seen = await fetch(`${BASE}/api/admin/studio`, { method: "POST", headers: { authorization: `Bearer ${s.reportToken}`, "content-type": "application/json", "user-agent": UA }, body: JSON.stringify({ action: "look", game: id }) }).then((r) => r.json()); check(seen.release === mine.draft.release && seen.files?.length > 1 && !JSON.stringify(seen).includes(s.email), "  our agent can read it, and not whose it is");
  check((await admin({ action: "found", game: id, release: seen.release, said: ["Live check: it starts."] })) === 200, "  and write down what it found"); check((await admin({ action: "owners", emails: [s.email] })) === 403, "  a key cannot name an owner");
  for (const action of ["decide", "yes", "start"]) await admin({ action, game: id, release: seen.release, say: "yes" }); check((await api(main, "POST", "studio/owner/decide", { game: id, release: seen.release, say: "yes", password: s.password })).status === 404, "  the family cannot say yes to its own game"); await api(main, "POST", `studio/games/${id}/put-back`, { n: mine.published[0].n, password: s.password }); check(await hidden(), "  after all that it is still not on the site");
  // The link, for people they choose.
  const link = await share(true), guest = await out.newPage(); await guest.goto(link); await guest.getByRole("button", { name: /Play/ }).first().click();
  let inside; for (let i = 0; i < 60 && !inside; i++) { await guest.waitForTimeout(250); inside = guest.frames().find((f) => f.url().includes("/arcade/_g/l/")); }
  check(!!inside && new URL(inside.url()).origin !== BASE, "signed out, with the family's link: the game plays, on the games host"); check((await inside.evaluate(() => origin)) === "null", "  and it is locked in"); await guest.waitForTimeout(1500); await shot(guest, "3-played");
  const file = inside.url(), head = await out.request.get(file); check(/sandbox allow-scripts/.test(head.headers()["content-security-policy"] ?? ""), "  its files carry the policy", head.headers()["content-security-policy"]?.slice(-60));
  for (const u of [file, file.replace("https://play.", "https://games.")]) { const r = await out.request.get(u, { headers: { "sec-fetch-dest": "document" }, maxRedirects: 0 }); check(r.status() !== 200, `  opened as a page it is not there (${new URL(u).host})`, r.status()); }
  check((await guest.goto(link.replace(/key=.*/, "key=guess"))).status() === 404, "  a wrong key opens nothing"); await guest.goto(link); const first = await guest.locator("h1").innerText();
  if (mode === "chat") g = await say(again, "Call it Purple Frog Party.", (await now()).draft.release); else { await again.waitForFunction(() => window.__w?.actions.changeGame); await act(again, "changeGame", { slug: "star-catcher", edits: [{ path: "game.json", old: "Star Catcher Three", new: "Star Catcher Four" }] }); }
  await guest.goto(link); check((await guest.locator("h1").innerText()) === first, "the link keeps its version while a new one is made", first); check((await now()).waiting?.this === false, "  and the new one is not the one we were asked about"); await share(false); await guest.goto(link); check((await guest.locator("h1").innerText()) !== first, "the link plays the new version when they say so", await guest.locator("h1").innerText());
  await again.getByRole("button", { name: "Stop asking" }).click(); await again.getByRole("button", { name: "Stop asking" }).waitFor({ state: "detached" }); check((await now()).waiting === null, "they can stop asking");
  await again.getByRole("button", { name: "End the link to play" }).click(); await again.locator(".studio-url").waitFor({ state: "detached" }); check((await guest.goto(link)).status() === 404 && (await out.request.get(file)).status() === 404, "the link ended: the page and its files are gone at once"); await shot(again, "4-studio");
} catch (e) { check(false, "stopped", e.message); for (const c of browser.contexts()) for (const p of c.pages()) await shot(p, `stopped-${Math.random().toString(36).slice(2, 6)}`); } finally {
  await login(main); for (const x of (await api(main, "GET", "studio")).json?.games ?? []) check((await api(main, "DELETE", `studio/games/${x.id}`, { password: s.password })).status === 200, `cleaned up: ${x.title}`);
  // The limit, and the numbers it goes by: a pass makes the family known, and canopy answers for what was used.
  const pass = async () => (await api(main, "POST", "studio/pass")), cap = (dollars) => admin({ action: "cap", email: s.email, dollars });
  if (mode === "together") { /* the other modes ask canopy */ } else if ((await pass()).status === 200) {
    const r = await fetch(`${BASE}/api/admin/canopy-report`, { method: "POST", headers: { authorization: `Bearer ${s.reportToken}`, "user-agent": UA } }), read = (await r.json()).usage; check(read === "done", "canopy says what was used", String(read));
    await cap(0); const shut = await pass(); check(shut.status === 429 && shut.json.error === "enough-month", "at the monthly limit the chat is closed"); await cap(null); check((await pass()).status === 200, "and open again after");
  } else { const no = await pass(); check(false, "canopy gives a pass for the chat", `${no.status} ${JSON.stringify(no.json).slice(0, 200)}`); }
  const gone = mode === "together" ? null : await api(main, "POST", "studio/forget", { password: s.password }); if (gone) check(gone.status === 200 && (gone.json.done === true || mode === "chat"), "canopy deletes the family's messages", JSON.stringify(gone.json));
  // Something was typed just now: its work is counted first (docs/studio.md), and there is no chat until all is gone.
  if (gone?.json?.done === false) { const no = await pass(); check(no.status === 403 && no.json.error === "deleting", "  and there is no chat until that is done", no.json?.error); for (let i = 0; i < 40 && (await pass()).json?.error === "deleting"; i++) await new Promise((r) => setTimeout(r, 30_000)); check((await pass()).status === 200, "  and there is one after it"); }
  check((await admin({ action: "take", email: s.email })) === 200, "access taken away"); check((await api(main, "GET", "studio")).status === 404, "and the studio is not there for them any more"); await browser.close();
}
console.log(failed ? `${failed} FAILED` : "all passed"); process.exit(failed ? 1 : 0);
