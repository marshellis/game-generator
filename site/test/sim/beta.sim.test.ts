// Beta testers, by what a parent, a child and an owner can do: who may sign, what the yes carries them through, and what still asks.
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { createWorld, type Browser, type World } from "./world";
import { Parent, PASSWORD } from "./actors";
import { fakeCanopy, make, owner, publish } from "./studio";
import { setMailer, type Mail } from "../../src/lib/mail";
import { AGREEMENTS, CHANGES, FIRST, mayTry, type Change } from "../../src/lib/family/changes";
import { BETA_SIGN, BETA_SIGN_ALONE, BETA_TEXT, BETA_TEXT_ALONE, BETA_VERSION, setBetaOpen } from "../../src/lib/family/beta";
import { agreed, agreedTo, CONSENT_VERSION, SAME_PRACTICE } from "../../src/lib/family/consent";
import { NOTICE, NOTICE_VERSION } from "../../src/lib/studio/notice";
import { changeAccess } from "../../src/lib/studio/access";
import { admin } from "../../src/lib/studio/admin";
import { setLine } from "../../src/lib/studio/canopy";

const F = "/api/family/", OLD = SAME_PRACTICE[0]!;
let w: World, sent: Mail[], up: boolean;
const log = [...CHANGES], same = [...SAME_PRACTICE], agreements = structuredClone(AGREEMENTS);
beforeEach(async () => { w = createWorld(); sent = []; up = true; setMailer(async (m) => { if (up) sent.push(m); return up; }); setBetaOpen(true); fakeCanopy(); await owner(w); await w.browser().post(`${F}parent/verify`, { token: link("verify") }); });
afterEach(() => { CHANGES.splice(0, 99, ...log); SAME_PRACTICE.splice(0, 99, ...same); Object.assign(AGREEMENTS, agreements); FIRST.splice(0); setMailer(undefined); setBetaOpen(); setLine(undefined); });

const link = (word: string) => new RegExp(`#${word}=(\\S+)`).exec(sent.at(-1)!.text)![1]!;
async function parent(email: string): Promise<Parent> { const p = await Parent.signup(w, email); expect((await w.browser().post(`${F}parent/verify`, { token: link("verify") })).ok).toBe(true); return p; }
const ofOwner = async (action: string, email: string, more: object = {}) => (await owner(w)).b.post(`${F}studio/owner`, { action, email, password: PASSWORD, ...more });
const ask = (b: Browser, more: object = {}) => b.post(`${F}beta/ask`, { version: BETA_VERSION, ...more });
/** Long enough for the next email (the storage has a clock of its own). */
const minute = async () => { w.advance(61e3); for (const k of await w.kv.keys("near:mail:")) await w.kv.del(k); };
/** Invited by an owner, and signed the way a parent does it. */
async function sign(p: Parent, alone?: true): Promise<void> {
  if (!(await view(p)).beta) expect((await ofOwner("invite", p.email)).status).toBe(200);
  await minute(); expect((await ask(p.b, { alone })).status).toBe(200); expect((await w.browser().post(`${F}beta/confirm`, { token: link("beta") })).status).toBe(200);
}
const view = async (p: Parent) => (await p.b.get(`${F}household`)).json;
const record = async (p: Parent) => (await w.kv.get<any>(`parentid:${await w.kv.get<string>(`parent:${p.email}`)}`));
/** They said yes to the family's own notice when it was still that version. */
const yesTo = async (p: Parent, textVersion: string) => { const r = await record(p); await w.kv.set(`parentid:${r.id}`, { ...r, consent: { ...r.consent, textVersion } }); };
const isNew = (practice?: Change["practice"], where: Change["in"] = "family", version = CONSENT_VERSION): Change => ({ version, in: where, text: `Something about ${practice}.`, ...(practice && { practice }) });
/** The site brings out a new text that everybody has to agree to again. */
const newText = (c: Change) => { SAME_PRACTICE.splice(0); CHANGES.push(c); };

describe("who may sign", () => {
  it("nobody hears of it without an invitation, and only an owner invites, with the password", async () => {
    const mum = await parent("mum@x.com"); expect((await view(mum)).beta).toBeUndefined(); expect((await ask(mum.b)).status).toBe(404); expect((await mum.b.post(`${F}beta/leave`)).status).toBe(404);
    expect((await mum.b.post(`${F}studio/owner`, { action: "invite", email: mum.email, password: PASSWORD })).status).toBe(404);
    expect((await ofOwner("invite", mum.email, { password: "wrong" })).ok).toBe(false); expect((await view(mum)).beta).toBeUndefined();
    expect((await ofOwner("invite", "nobody@x.com")).json.error).toBe("no-such-account");
    const r = await ofOwner("invite", mum.email); expect(r.json.beta).toEqual([{ email: mum.email, invited: w.now, since: null, alone: false, left: null }]); expect((await view(mum)).beta).toMatchObject({ on: false, waiting: false, changes: [] });
  });
  it("an account that has not said yes to anything yet cannot be invited, and still ends by itself", async () => {
    const p = await Parent.signup(w, "new@x.com"); expect((await ofOwner("invite", p.email)).json.error).toBe("not-confirmed"); expect((await record(p)).beta).toBeUndefined();
  });
  it("by email plus: the first email holds every word, nothing counts before the button, and the second says how to stop", async () => {
    const mum = await parent("mum@x.com"); await ofOwner("invite", mum.email); await minute();
    expect((await ask(mum.b, { version: "2020-01-01" })).json.error).toBe("notice-changed");
    const n = sent.length; expect((await ask(mum.b)).json.beta).toMatchObject({ on: false, waiting: true }); expect(sent).toHaveLength(n + 1); expect(sent.at(-1)!.to).toBe(mum.email);
    for (const t of BETA_TEXT) expect(sent.at(-1)!.text).toContain(t); expect((await ask(mum.b)).json.error).toBe("email-just-sent");
    const token = link("beta"), phone = w.browser(); expect((await phone.post(`${F}beta/confirm`, { token: `${token}x` })).status).toBe(410); expect((await phone.post(`${F}parent/consent`, { token })).status).toBe(410);
    up = false; expect((await phone.post(`${F}beta/confirm`, { token })).json.error).toBe("email-failed"); expect((await view(mum)).beta.on).toBe(false); up = true;
    expect((await phone.post(`${F}beta/confirm`, { token })).status).toBe(200); expect((await view(mum)).beta).toMatchObject({ on: true, waiting: false, since: w.now }); expect(sent.at(-1)!.text).toContain("Stop being a beta tester");
    expect((await record(mum)).beta.yes).toEqual({ ts: w.now, textVersion: BETA_VERSION });
    await mum.b.post(`${F}beta/leave`); expect((await phone.post(`${F}beta/confirm`, { token })).status).toBe(410); expect((await view(mum)).beta.on).toBe(false);   // an old email signs nothing again
  });
  it("the link ends after 7 days, when a newer one is sent, and when the invitation is taken back", async () => {
    const mum = await parent("mum@x.com"); await ofOwner("invite", mum.email); await minute(); await ask(mum.b); const first = link("beta"); await minute(); await ask(mum.b); const second = link("beta");
    const press = (token: string) => w.browser().post(`${F}beta/confirm`, { token }); expect((await press(first)).status).toBe(410);
    await ofOwner("uninvite", mum.email); expect((await press(second)).status).toBe(410); await ofOwner("invite", mum.email); expect((await press(second)).status).toBe(410);
    await minute(); expect((await ask(mum.b)).ok).toBe(true); w.advance(7 * 86400e3 + 1000); expect((await press(link("beta"))).status).toBe(410); expect((await record(mum)).beta.yes).toBeUndefined();
  });
  it("a child never can: not on their own device, and not on the parent's without the password", async () => {
    const mum = await parent("mum@x.com"), kid = await mum.addChild("wise-yeti-56", 2017); await ofOwner("invite", mum.email); await minute(); const n = sent.length;
    expect((await ask(kid.b)).json.error).toBe("parent-required"); expect((await kid.b.post(`${F}beta/leave`)).json.error).toBe("parent-required");
    const shared = w.browser(); shared.adopt(mum.b); shared.adopt(kid.b); expect((await ask(shared)).ok).toBe(false); expect((await ask(shared, { password: "guess" })).ok).toBe(false); expect(sent).toHaveLength(n);
    expect((await ask(shared, { password: PASSWORD })).ok).toBe(true); expect(sent.at(-1)!.to).toBe(mum.email);
  });
  it("an account made alone with a PIN has no way to sign or to be invited; a grown-up's account without children has", async () => {
    const alone = w.browser(); await alone.post("/api/auth/signup", { username: "brave-fox-12", pin: "739154" }); expect((await ask(alone)).json.error).toBe("parent-required"); expect((await ofOwner("invite", "brave-fox-12")).json.error).toBe("no-such-account");
    const uncle = await parent("uncle@x.com"); expect((await view(uncle)).profiles).toEqual([]); await sign(uncle); expect((await view(uncle)).beta.on).toBe(true);
  });
  it("before the owner of the site opens it, only our own test family can be invited, by anybody and by any way", async () => {
    setBetaOpen(false); const mum = await parent("mum@x.com"), test = await parent("test@x.com"); await changeAccess("give", mum.email, w.deps()); await changeAccess("give", test.email, w.deps(), true);
    expect((await ofOwner("invite", mum.email)).json.error).toBe("not-open-yet"); expect(await admin({ action: "invite", email: mum.email }, w.deps())).toMatchObject({ status: 409 }); expect((await view(mum)).beta).toBeUndefined();
    expect((await admin({ action: "invite", email: test.email }, w.deps())).status).toBe(200); await minute(); await ask(test.b); const token = link("beta");
    await changeAccess("give", test.email, w.deps()); expect((await w.browser().post(`${F}beta/confirm`, { token })).status).toBe(410); expect((await ask(test.b)).json.error).toBe("not-open-yet");   // it became a real one meanwhile
    setBetaOpen(); expect((await ofOwner("invite", mum.email)).json.error).toBe("not-open-yet");   // and this is how the site is today
  });
});

describe("a grown-up who signs only for themself", () => {
  const child = { nickname: "leo", birthYear: 2016 };
  it("gets the words that fit in both emails, and the page behind the link can tell which", async () => {
    const uncle = await parent("uncle@x.com"); await sign(uncle, true); expect((await record(uncle)).beta.yes).toEqual({ ts: w.now, textVersion: BETA_VERSION, alone: true });
    const two = sent.slice(-2); for (const m of two) { for (const t of BETA_TEXT_ALONE) expect(m.text).toContain(t); expect(m.text).not.toMatch(/your child|your family (?!page)|for your family/i); }
    expect(/#beta=beta~[^~]*:alone~/.test(two[0]!.text)).toBe(true); expect((await uncle.b.get(`${F}beta`)).json.alone).toEqual({ text: BETA_TEXT_ALONE, sign: BETA_SIGN_ALONE });
    await yesTo(uncle, OLD); newText(isNew("friends")); expect((await view(uncle)).consent.agreed).toBe(true);
  });
  it("whose account gets a child: the yes ends, nothing is lost, and only a yes as the parent brings it back", async () => {
    for (const how of ["new", "claimed"]) {
      const uncle = await parent(`${how}@x.com`); await sign(uncle, true); await yesTo(uncle, OLD);
      if (how === "claimed") await w.browser().post("/api/auth/signup", { username: "brave-fox-12", pin: "739154" });
      expect((await uncle.b.post(how === "new" ? `${F}profiles` : `${F}profiles/claim`, how === "new" ? child : { username: "brave-fox-12", pin: "739154", birthYear: 2016 })).status, how).toBe(201);
      expect((await view(uncle)).beta).toMatchObject({ on: false, grew: true, left: false }); expect((await view(uncle)).profiles).toHaveLength(1);
      CHANGES.push(isNew("friends")); SAME_PRACTICE.splice(0); expect((await view(uncle)).consent.agreed).toBe(false); CHANGES.pop(); SAME_PRACTICE.push(...same);
      await minute(); expect((await ask(uncle.b, { alone: true })).json.error).toBe("has-children"); await sign(uncle); expect((await view(uncle)).beta).toMatchObject({ on: true, grew: false }); expect((await record(uncle)).beta.yes.alone).toBeUndefined();
    }
  });
  it("a child who joins between the email and the button ends that link", async () => {
    const uncle = await parent("uncle@x.com"); await ofOwner("invite", uncle.email); await minute(); await ask(uncle.b, { alone: true }); const token = link("beta");
    await uncle.b.post(`${F}profiles`, child); expect((await w.browser().post(`${F}beta/confirm`, { token })).status).toBe(410); expect((await view(uncle)).beta.on).toBe(false);
  });
  it("a child who joins meanwhile does not end a link the parent asked for as a parent", async () => {
    const mum = await parent("mum@x.com"); await ofOwner("invite", mum.email); await minute(); await ask(mum.b); const token = link("beta"); await mum.b.post(`${F}profiles`, child); expect((await w.browser().post(`${F}beta/confirm`, { token })).status).toBe(200);
  });
  it("a parent can sign for the family before the first child, and adding one changes nothing", async () => {
    const mum = await parent("mum@x.com"); await sign(mum); expect((await mum.b.post(`${F}profiles`, child)).status).toBe(201); expect((await view(mum)).beta).toMatchObject({ on: true, grew: false });
  });
});

describe("a change, for a beta parent and an ordinary one", () => {
  let mum: Parent, dad: Parent;
  beforeEach(async () => { mum = await parent("mum@x.com"); dad = await parent("dad@x.com"); await sign(mum); w.advance(86400e3); await mum.login(); await dad.login(); });
  const child = { nickname: "leo", birthYear: 2016 }, consent = async (p: Parent) => (await view(p)).consent;
  it("in the terms, or a new feature: nobody is asked, and the beta parent sees it in the list", async () => {
    const day = new Date(w.now).toISOString().slice(0, 10); CHANGES.push(isNew(undefined, "terms", day), { ...isNew(undefined, "site", day), text: "Friends can race." });
    for (const p of [mum, dad]) expect(await consent(p)).toMatchObject({ agreed: true, news: [] });
    expect((await view(mum)).beta.changes.slice(0, 2).map((c: any) => c.text)).toEqual(["Friends can race.", "Something about undefined."]); expect((await view(dad)).beta).toBeUndefined();
  });
  it("in what we do with something the agreement names: the ordinary parent is asked, the beta parent is not and nothing stops", async () => {
    expect((await view(mum)).beta.changes[0].text).toMatch(/are in those totals/); expect(JSON.stringify((await view(mum)).beta)).not.toContain("If you agree");
    await yesTo(mum, OLD); await yesTo(dad, OLD); newText(isNew("friends"));
    expect(await consent(dad)).toMatchObject({ agreed: false, news: ["Something about friends."] }); expect((await dad.b.post(`${F}profiles`, child)).json.error).toBe("consent-needed");
    expect(await consent(mum)).toMatchObject({ agreed: true, news: [] }); expect((await mum.b.post(`${F}profiles`, { ...child, nickname: "ava" })).status).toBe(201);
    expect((await view(mum)).beta.changes[0].text).toBe("Something about friends.");
  });
  it("in something the agreement does not name: both are asked, once, and only their own yes ends it", async () => {
    await yesTo(mum, OLD); newText(isNew("new")); expect(await consent(mum)).toMatchObject({ agreed: false, news: ["Something about new."] }); expect((await mum.b.post(`${F}profiles`, child)).json.error).toBe("consent-needed");
    expect((await view(mum)).beta.on).toBe(true); await minute(); await mum.b.post(`${F}parent/agree`, { version: CONSENT_VERSION }); expect((await consent(mum)).agreed).toBe(false);
    expect((await w.browser().post(`${F}parent/consent`, { token: link("yes") })).ok).toBe(true); expect(await consent(mum)).toMatchObject({ agreed: true, news: [] }); expect((await view(mum)).beta.on).toBe(true);
  });
  it("the same when the older yes goes on counting for the rest: only the new thing waits", async () => {
    await yesTo(mum, OLD); CHANGES.push(isNew("new")); await changeAccess("give", dad.email, w.deps());   // a real family has the studio, so there is something to ask about
    expect(await consent(mum)).toMatchObject({ agreed: true, news: ["Something about new."] }); expect(agreedTo(await record(mum), CONSENT_VERSION)).toBe(false);
    CHANGES.pop(); CHANGES.push(isNew("checks")); expect(await consent(mum)).toMatchObject({ agreed: true, news: [] }); expect(agreedTo(await record(mum), CONSENT_VERSION)).toBe(true);
    await yesTo(dad, OLD); expect((await consent(dad)).news).toHaveLength(1); expect(agreedTo(await record(dad), CONSENT_VERSION)).toBe(false);
  });
  it("that nobody wrote down, or since a yes too old to tell: the beta parent is asked too", async () => {
    await yesTo(mum, OLD); SAME_PRACTICE.splice(0); expect(agreed(await record(mum))).toBe(false); CHANGES.push(isNew("friends")); expect(agreed(await record(mum))).toBe(true);
    await yesTo(mum, "2026-10-30-draft"); expect(agreed(await record(mum))).toBe(false);
  });
  it("two changes, one of them not named: asked about that one only", async () => {
    await yesTo(mum, OLD); CHANGES.push(isNew("new"), isNew("plays")); await changeAccess("give", dad.email, w.deps()); expect((await consent(mum)).news).toEqual(["Something about new."]);
  });
  it("an older agreement goes on covering only what it named", async () => {
    AGREEMENTS[BETA_VERSION] = { names: ["studio"], studio: NOTICE_VERSION }; await yesTo(mum, OLD); newText(isNew("friends")); expect((await consent(mum)).agreed).toBe(false);
  });
  it("in the studio's notice: the ordinary family waits for its grown-up, the beta family goes on", async () => {
    const games: Record<string, { id: string; release: string }> = {};
    for (const p of [mum, dad]) { await changeAccess("give", p.email, w.deps()); if (p === dad) await p.b.post(`${F}studio/agree`, { version: NOTICE_VERSION }); games[p.email] = await make(p.b); }
    const older = async (p: Parent) => { const k = `studio:family:${(await record(p)).householdId}`, f = await w.kv.get<any>(k); await w.kv.set(k, { ...f, ...(f.agreed && { agreed: { ...f.agreed, textVersion: "2026-12-30c" } }) }); };
    AGREEMENTS[BETA_VERSION] = { ...AGREEMENTS[BETA_VERSION]!, studio: "2026-12-30c" }; await older(dad); await older(mum); CHANGES.push(isNew("studio", "studio", NOTICE_VERSION));
    const st = async (p: Parent) => (await p.b.get(`${F}studio`)).json, out = async (p: Parent) => (await publish(p.b, games[p.email]!.id, games[p.email]!.release)).json;
    expect(await st(dad)).toMatchObject({ chat: { why: "agree-first" }, notice: { agreed: false } }); expect((await out(dad)).why ?? (await out(dad)).error).toBe("agree-first");
    expect(await st(mum)).toMatchObject({ chat: { ok: true }, notice: { agreed: true } }); expect((await out(mum)).waiting).toBeTruthy();
    CHANGES.pop(); expect((await st(mum)).chat.why).toBe("agree-first");                       // a new notice that nobody wrote down
    CHANGES.push(isNew("new", "studio", NOTICE_VERSION)); expect((await st(mum)).chat.why).toBe("agree-first"); await mum.b.post(`${F}studio/agree`, { version: NOTICE_VERSION }); expect((await st(mum)).chat.ok).toBe(true);
  });
  it("the beta yes gives nobody the studio, the leaderboard or the site: those keep their own yes", async () => {
    expect((await mum.b.get(`${F}studio`)).status).toBe(404); const kid = await mum.addChild("wise-yeti-56", 2017); await kid.b.post("/api/scores", { game: "flappy", score: 7 });
    expect(JSON.stringify((await w.browser().get("/api/leaderboard?game=flappy")).json)).not.toContain("wise-yeti-56");
    await changeAccess("give", mum.email, w.deps()); const { id, release } = await make(mum.b); expect((await publish(mum.b, id, release)).json.waiting).toBeTruthy(); expect((await w.browser().get(`/api/made?id=${id}`)).ok).toBe(false);
  });
  it("features come to beta testers first, and then to everybody", async () => {
    FIRST.push("races"); expect(mayTry(await record(mum), "races")).toBe(true); expect(mayTry(await record(dad), "races")).toBe(false); expect(mayTry(null, "races")).toBe(false); FIRST.pop(); expect(mayTry(null, "races")).toBe(true);
  });
});

describe("leaving", () => {
  it("one press: the ordinary questions are back, nothing is lost, and they can come back", async () => {
    const mum = await parent("mum@x.com"), kid = await mum.addChild("wise-yeti-56", 2017); await kid.b.post(`${F}save`, { game: "dungeon-crawler", value: "{}", base: 0 }); await changeAccess("give", mum.email, w.deps());
    await sign(mum); const { id } = await make(mum.b), before = w.kv.dump(); await yesTo(mum, OLD); newText(isNew("friends")); expect((await view(mum)).consent.agreed).toBe(true);
    expect((await mum.b.post(`${F}beta/leave`)).json.beta).toMatchObject({ on: false, left: true }); expect((await view(mum)).consent).toMatchObject({ agreed: false, news: ["Something about friends."] });
    expect((await mum.b.get(`${F}studio`)).json).toMatchObject({ chat: { why: "agree-first" }, games: [{ id }] }); expect((await kid.status()).ok).toBe(true);
    const after = w.kv.dump(); for (const k of Object.keys(before)) if (!/lock|near|parentid|seen/.test(k)) expect(after[k], k).toEqual(before[k]);
    expect((await record(mum)).beta.was).toHaveLength(1); expect((await ofOwner("invite", mum.email)).json.beta[0]).toMatchObject({ since: null, left: w.now });
    CHANGES.pop(); SAME_PRACTICE.push(...same); await sign(mum); expect((await view(mum)).beta.on).toBe(true);
  });
  it("an owner can end it too; \"No, thank you\" takes the invitation away", async () => {
    const mum = await parent("mum@x.com"); await sign(mum); expect((await ofOwner("uninvite", mum.email)).json.beta).toEqual([]); expect((await view(mum)).beta).toBeUndefined(); expect((await ofOwner("uninvite", mum.email)).status).toBe(404);
    await ofOwner("invite", mum.email); expect((await mum.b.post(`${F}beta/leave`, { forget: true })).json.beta).toBeNull(); expect((await view(mum)).beta).toBeUndefined(); expect(await w.kv.get("beta:families")).toEqual([]);
  });
  it("taking back the family's yes deletes the beta yes with everything else", async () => {
    const mum = await parent("mum@x.com"); await sign(mum); const { id } = await record(mum); expect((await mum.b.get(`${F}household/export`)).json.parent.beta.yes.textVersion).toBe(BETA_VERSION);
    expect((await mum.b.request("DELETE", `${F}household`, { password: PASSWORD })).ok).toBe(true); expect(JSON.stringify(w.kv.dump())).not.toContain(id); expect((await (await owner(w)).b.get(`${F}studio/owner`)).json.beta).toEqual([]);
  });
});

describe("the words", () => {
  it("for one grown-up speak of no child of theirs, and name the same things in the same order", () => {
    expect(BETA_TEXT_ALONE.map((t) => t.split(/[:,]/)[0]!.replace("you make", "your family makes"))).toEqual(BETA_TEXT.map((t) => t.split(/[:,]/)[0])); expect(BETA_TEXT_ALONE.join(" ")).not.toMatch(/your child|your family(?! page)/i); expect(BETA_SIGN_ALONE).toMatch(/grown-up/); expect(BETA_SIGN_ALONE).not.toMatch(/child/);
  });
  const all = BETA_TEXT.join(" ");
  it("name what beta testers try, what is still asked, and how to stop", () => {
    for (const must of [/game studio/, /computer program \(AI\), not a person/, /Canopy/, /Anthropic/, /Play totals/, /Playing with friends/, /a robot plays/, /an AI of ours/, /stop working/, /saved games can get lost/, /What we still ask you: a new kind of information about your child, a new use of it, or somebody new who gets it/, /leaderboard keeps its own yes/, /nothing ever costs money/, /one press/]) expect(all).toMatch(must);
    expect(BETA_SIGN).toMatch(/grown-up.*parent or guardian/); for (const t of BETA_TEXT) expect(t).toMatch(/^[A-Z][^:]{5,60}: \S/);
  });
  it("this version is in the list of agreements, and holds the studio's notice of today", () => { expect(AGREEMENTS[BETA_VERSION]!.studio).toBe(NOTICE_VERSION); expect(all).toContain(NOTICE.find((n) => n.startsWith("What not to type"))!); });
  it("every change of the texts that made people be asked again is in the log", () => {
    const last = [CONSENT_VERSION, ...SAME_PRACTICE].sort()[0]!; if (last !== "2026-12-25") expect(CHANGES.some((c) => c.in === "family" && c.version === last)).toBe(true);
    if (NOTICE_VERSION !== "2026-12-30d") expect(CHANGES.some((c) => c.in === "studio" && c.version === NOTICE_VERSION)).toBe(true);
    for (const c of CHANGES) { expect(c.version).toMatch(/^20\d\d-\d\d-\d\d[a-z]?$/); expect(c.text.length).toBeGreaterThan(20);
      if (c.practice !== "new") expect(c.told ?? c.text, "a beta tester is told, not asked: write `told`").not.toMatch(/if you agree|until you agree|your yes/i); }
  });
});
