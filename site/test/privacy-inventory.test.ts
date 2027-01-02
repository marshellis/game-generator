// The privacy policy's list against the code. A new stored field, cookie or outside address fails here until lib/privacy/inventory.ts names it.
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { createWorld, SITE_ORIGIN } from "./sim/world";
import { Kid, Parent, PASSWORD } from "./sim/actors";
import { loadBundles } from "../src/lib/arcade-manifest";
import { CONSENT_VERSION, NOTICE } from "../src/lib/family/consent";
import { NOTICE_VERSION } from "../src/lib/family/learner";
import { admin } from "../src/lib/studio/admin";
import { make as prepare } from "../src/lib/family/made";
import { setLine } from "../src/lib/studio/canopy";
import { NOTICE_VERSION as STUDIO_VERSION } from "../src/lib/studio/notice";
import { setTellReview } from "../src/lib/studio/review";
import { setTell } from "../src/lib/studio/wishes";
import { gitHome, send, usedOnce, at, fakeCanopy, make, MAKER, PICTURE, publish, say, SESSION } from "./sim/studio";
import { setMailer } from "../src/lib/mail";
import { COOKIES, HOSTS, STORED } from "../src/lib/privacy/inventory";
import { TABLES, withTables } from "../src/lib/privacy/tables";
import { noteSeen } from "../src/lib/privacy/retention";
import { COOKIES as SET } from "../src/lib/cookies";

const SITE = path.join(__dirname, ".."), LEGAL = path.join(SITE, "../docs/legal");
const files = (dir: string, ok: RegExp): string[] => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(path.join(dir, e.name), ok) : ok.test(e.name) ? [path.join(dir, e.name)] : []));
const source = files(path.join(SITE, "src"), /\.(ts|astro|mjs)$/).filter((f) => !f.includes("/content/")).map((f) => ({ f: path.relative(SITE, f), t: fs.readFileSync(f, "utf8") }));
afterEach(() => setMailer(undefined));

describe("what is stored", () => {
  it("a week of everything the site can do writes only what the list names, field by field, with the timers it promises", async () => {
    const w = createWorld(), ttl = new Map<string, number | undefined>(), set = w.kv.set.bind(w.kv), incr = w.kv.incr.bind(w.kv), cookies = new Set<string>();
    w.kv.set = async (k, v, o) => { if (!ttl.has(k) || !o?.nx) ttl.set(k, o?.ttlSec); return set(k, v, o); };
    w.kv.incr = async (k, s) => { ttl.set(k, s); return incr(k, s); };
    const spy = (b: any) => { const s = b.setCookie.bind(b); b.setCookie = (n: string, ...a: unknown[]) => { cookies.add(n); return s(n, ...a); }; return b; };
    const kept = new Map<string, unknown>(), look = () => { for (const [k, v] of Object.entries(w.kv.dump())) kept.set(k, v); };
    const own = w.browser.bind(w); w.browser = (o?: string) => { const b = spy(own(o)); b.place = "home"; return b; };

    const guest = w.browser(); await guest.get("/api/family/play/status"); await guest.post("/api/family/play/tick", { seconds: 10 });
    const solo = w.browser(); await solo.post("/api/auth/signup", { username: "brave-fox-12", pin: "739154" });
    const lone = new Kid(w, solo, "brave-fox-12"); await lone.play(60); await solo.post("/api/auth/login", { username: "brave-fox-12", pin: "000000" });
    await solo.post("/api/scores", { game: "flappy", score: 3 }); await solo.post("/api/me/completions", { game: "maze", puzzleId: "maze-1", grade: "g3" }); look();
    const mail: string[] = []; setMailer(async (m) => !!mail.push(m.text));
    const mum = await Parent.signup(w); look(); await mum.b.post("/api/family/parent/verify", { token: /#verify=(\S+)/.exec(mail[0])![1] }); await mum.b.post("/api/family/parent/agree", { version: CONSENT_VERSION });
    const kid = await mum.addChild("wise-yeti-56", 2017), child = "/api/family/profiles/wise-yeti-56"; await mum.b.patch(child, { pin: "4821" }); await mum.b.post("/api/family/switch", { username: "wise-yeti-56", pin: "1111" });
    await kid.b.post("/api/family/save", { game: "dungeon-crawler", value: "{}", base: 0 }); await mum.b.patch(`${child}/learner`, { on: true, textVersion: NOTICE_VERSION, interests: ["space"] }); await mum.b.patch(child, { settings: { leaderboard: true } });
    for (let day = 0; day < 7; day++) {
      await kid.play(60); const { items } = (await kid.b.get("/api/family/learn/next?count=2")).json;
      for (const it of items) await kid.b.post("/api/family/learn/answer", { id: it.id, token: it.token, choice: it.choices[0] });
      await kid.b.post("/api/family/learn/report", { game: "maze", puzzleId: `maze-${day}` }); await kid.b.post("/api/scores", { game: "flappy", score: 10 + day }); look(); w.advance(86400e3);
    }
    await mum.login(); expect((await mum.b.patch(child, { settings: { leaderboard: false } })).ok).toBe(true); await mum.b.post("/api/family/profiles/claim", { username: "brave-fox-12", pin: "739154", birthYear: 2016, leaderboard: true });
    const own2 = w.browser(), asked = (await own2.post("/api/family/device/ask")).json; look(); await mum.b.post("/api/family/device/give", { code: asked.code, username: "wise-yeti-56" }); look(); await own2.post("/api/family/device/take", { token: asked.token });
    await mum.b.post("/api/family/device/offer", { username: "wise-yeti-56" }); await own2.post("/api/family/parent/forgot", { email: mum.email }); look();
    await noteSeen("player:wise-yeti-56", w, w.now); await mum.b.post("/api/family/parent/login", { email: mum.email, password: PASSWORD + "x" }); look();
    // A family account that we were asked to prepare, up to the yes.
    await prepare({ email: "asked@example.com", children: [2016] }, w.deps()); look(); expect((await w.browser().post("/api/family/parent/start", { token: /#start=(\S+)/.exec(mail.at(-1)!)![1], version: CONSENT_VERSION, password: PASSWORD })).ok).toBe(true); look();
    // The game studio, from the first yes to a game on the site.
    fakeCanopy(); await admin({ action: "owners", emails: [mum.email] }, w.deps()); await admin({ action: "give", email: mum.email }, w.deps()); await admin({ action: "limits", limits: { games: 9 } }, w.deps()); await mum.login();
    await mum.b.post("/api/family/studio/agree", { version: STUDIO_VERSION }); const { id, release } = await make(kid.b); await kid.b.post(at(id, "chat"), { session: SESSION });
    await kid.b.post("/api/family/studio/pass"); await usedOnce(w.deps()); setTellReview(async () => {}); expect((await publish(mum.b, id, release)).ok).toBe(true); look();
    // Our agent looks, we say no, and then yes to the next one; meanwhile the family passes on a link.
    await admin({ action: "found", game: id, release, said: ["It starts."] }, w.deps()); await mum.b.post(at(id, "share"), { on: true, release, maker: MAKER }); look(); expect((await say(w, id, "no", { why: "The words are too small." }, mum)).ok).toBe(true); look();
    const better = await send(kid.b, id, { slug: "star-catcher", edits: [{ path: "index.html", old: "spiky", new: "round" }] }); await publish(mum.b, id, better); expect((await say(w, id, "yes", { minAge: 7 }, mum)).ok).toBe(true); look();
    // One of the games that were on the site, changed there.
    const git = gitHome(); await admin({ action: "own", email: mum.email, games: ["flappy"] }, w.deps()); look(); const opened = (await mum.b.post("/api/family/studio/ours", { bundle: "flappy" })).json; look();
    const mine = await send(mum.b, opened.id, { slug: "flappy", edits: [{ path: "index.html", old: "<title>", new: "<title>My " }] }); expect((await publish(mum.b, opened.id, mine)).ok).toBe(true); expect((await say(w, opened.id, "yes", {}, mum)).ok).toBe(true); look(); git.done();
    await mum.b.post(at(id, "door"), { open: true }); setTell(async () => {}); await admin({ action: "take", email: mum.email }, w.deps()); await admin({ action: "give", email: mum.email, test: true }, w.deps()); expect((await admin({ action: "invite", email: mum.email }, w.deps())).status).toBe(200); look();
    await kid.b.post("/api/family/studio/wish", { about: "sound", wish: "Music that gets faster when the time runs out" }); look();
    await kid.b.post(at(id, "assets"), PICTURE); look(); await kid.b.post(at(id, "try"), { slug: "star-catcher", edits: [{ path: "index.html", old: "round", new: "pointy" }] }); look(); await admin({ action: "stop", game: id }, w.deps()); look(); fakeCanopy().down = true; await mum.b.post("/api/family/studio/forget", { password: PASSWORD }); look(); setLine(undefined);
    // The accounts themselves live in the other store.
    for (const u of ["brave-fox-12", "wise-yeti-56"]) kept.set(`user:${u}`, await w.store.getUser(u));

    expect(kept.size).toBeGreaterThan(25);
    for (const [k, v] of kept) {
      const named = STORED.filter((s) => s.keys.test(k));
      expect(named, `"${k}" must be in STORED exactly once`).toHaveLength(1);
      if (v && typeof v === "object" && !Array.isArray(v) && named[0].fields) for (const f of Object.keys(v)) expect(named[0].fields, `new field "${f}" in ${k}`).toContain(f);
      if (named[0].ttl) { expect(ttl.get(k), `${k} needs a timer`).toBeGreaterThan(0); expect(ttl.get(k), `${k} is kept longer than the policy says`).toBeLessThanOrEqual(named[0].ttl); }
    }
    // Every line about accounts, guests and families was really exercised, so the check above cannot pass by being empty.
    for (const s of STORED.filter((x) => !/ent|gift|store|rep|leaderboard|completions|plock\|slock/.test(x.keys.source))) expect([...kept.keys()].some((k) => s.keys.test(k)), `nothing tested ${s.keys}`).toBe(true);
    for (const c of cookies) expect(COOKIES.map((x) => x.name)).toContain(c);
  });
  it("records with typed-out fields have them all on the list", () => {
    const fieldsOf = (file: string, name: string) => { const t = source.find((s) => s.f === file)!.t, body = new RegExp(`export interface ${name} \\{([\\s\\S]*?)\\n\\}`).exec(t)![1]; return [...body.matchAll(/^  ([a-zA-Z]+)\??:/gm)].map((m) => m[1]); };
    for (const [file, name, key] of [["src/lib/profile/types.ts", "UserRecord", "user:x"], ["src/lib/family/types.ts", "ParentRecord", "parentid:x"], ["src/lib/family/types.ts", "Household", "hh:x"], ["src/lib/family/types.ts", "ProfileRecord", "profile:x"], ["src/lib/family/purchases.ts", "Purchase", "ent:x"], ["src/lib/studio/access.ts", "StudioFamily", "studio:family:x"]] as const) {
      expect([...STORED.find((s) => s.keys.test(key))!.fields!].sort(), name).toEqual(fieldsOf(file, name).sort());
    }
  });
  it("no other database key prefix is written anywhere in the code", () => {
    for (const { f, t } of source) for (const m of t.matchAll(/["`]([a-z][a-z-]*):(?=\$\{|["`])/g)) {
      if (/games\.json|node$|https?$|wss?$|player|parent$|guest|mailto|data|theme|astro|virtual/.test(m[1]) || !f.startsWith("src/lib") || /learner|questions|bank|report\/|arcade|games\/|-client\.ts$/.test(f)) continue;
      expect(STORED.some((s) => s.keys.test(`${m[1]}:x`) || s.keys.source.includes(m[1])), `key "${m[1]}:" in ${f}`).toBe(true);
    }
  });
});

describe("cookies and the device", () => {
  it("the cookies we can set are the ones on the list, with the same lives", () => {
    expect(COOKIES.map((c) => c.name).sort()).toEqual(Object.keys(SET).sort());
    const days = (long: string) => { const [, n, u] = /(\d+) (minute|day|year)/.exec(long)!; return Number(n) * { minute: 60, day: 86400, year: 365 * 86400 }[u as "day"]; };
    for (const c of COOKIES) expect(days(c.long), c.name).toBe(SET[c.name]);
  });
  it("only cookies.ts sets one, and no page or game does it by itself", () => {
    for (const { f, t } of source) { expect(t, f).not.toMatch(/document\.cookie|set-cookie/i); if (f !== "src/lib/cookies.ts") expect(t, f).not.toMatch(/cookies\.set\(/); }
    for (const f of files(path.join(SITE, "public"), /\.(js|mjs|html)$/)) if (fs.statSync(f).size < 3e6) expect(/document\.cookie\s*=/.test(fs.readFileSync(f, "utf8")), f).toBe(false);
  });
});

describe("outside addresses", () => {
  const known = (h: string) => HOSTS.some((x) => x.host.test(h));
  it("every address in the site's own code is on the list", () => {
    // Written in the code but never contacted: licences, and links a person may follow.
    const LINKS = /^(www\.w3\.org|www\.sitemaps\.org|opensource\.org|github\.com|en\.wikipedia\.org|localhost|127\.0\.0\.1|server\.com|.*example\.com|play\.google\.com|apps\.apple\.com|schema\.org|www\.ftc\.gov)$/;
    for (const { f, t } of source) for (const m of t.matchAll(/(?:https?|wss?):\/\/([a-z0-9.-]+[a-z0-9])/gi)) expect(known(m[1]) || LINKS.test(m[1]), `${m[1]} in ${f}`).toBe(true);
  });
  it("every address a game may contact is on the list (the browser refuses the rest: game.json, vercel.json)", () => {
    for (const b of loadBundles(path.join(SITE, "public/arcade"))) {
      for (const u of b.capabilities.connect) expect(known(new URL(u).hostname), `${u} in ${b.id}`).toBe(true);
      expect(b.capabilities.peer, `${b.id} connects players' browsers to each other, which shows them each other's internet address: use _sdk/peer-relay.js`).toBe(false);
    }
  });
});

describe("the policy text", () => {
  it("has the list's tables word for word (UPDATE_POLICY=1 writes them)", () => {
    const f = path.join(LEGAL, "privacy-policy.md"), now = fs.readFileSync(f, "utf8"), want = withTables(now);
    if (process.env.UPDATE_POLICY) fs.writeFileSync(f, want); else expect(now).toBe(want);
    for (const k of ["stored", "cookies", "hosts"]) expect(want).toContain(TABLES[k]);
  });
  it("is finished and dated: nothing to fill in, no draft, no claim of a review or a certificate", () => {
    for (const n of ["privacy-policy.md", "terms-of-service.md"]) {
      const t = fs.readFileSync(path.join(LEGAL, n), "utf8").replace(/\]\([^)]*\)/g, "]"); 
      expect(t).not.toMatch(/draft|\[(date|address|X\b|privacy contact|contact|within|lawyer)/i); expect(t).not.toMatch(/lawyer|attorney|certified|certif|COPPA[- ]compliant/i); expect(t).toMatch(/Last changed: \w+ \d+, 20\d\d/);
    }
  });
  it("the text a parent agrees to is as new as what we keep", () => {
    // If this fails you changed the list or the notice. Would the change SURPRISE a parent (a new kind of information, somebody new who gets it, a
    // new use)? Then raise CONSENT_VERSION, empty SAME_PRACTICE, add a line to CHANGES in family/changes.ts (every parent is asked again, and sees that line first) and change the
    // policy's date. Better words, or an ordinary part of a games site? Raise CONSENT_VERSION and add the old one to SAME_PRACTICE. Then put the new code here.
    const about = createHash("sha256").update(JSON.stringify([STORED.map((s) => [s.keys.source, s.fields, s.what]), HOSTS.map((h) => [h.who, h.sees]), NOTICE])).digest("hex").slice(0, 12);
    expect([CONSENT_VERSION, about]).toEqual(["2026-12-31", "b579138f6a8b"]);
  });
});
