// A parent's yes: with email (two messages, a button, a way back) and without; agreeing again when the text changes; taking it all back.
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { createWorld, type World } from "./world";
import { Kid, Parent, PASSWORD } from "./actors";
import { setMailer, type Mail } from "../../src/lib/mail";
import { CONSENT_VERSION, NOTICE } from "../../src/lib/family/consent";
import { admin } from "../../src/lib/family/made";
import { signToken } from "../../src/lib/family/token";
import { entKey } from "../../src/lib/family/purchases";

const F = "/api/family/", who = "mum@example.com";
const signup = { email: who, password: PASSWORD };
const child = { nickname: "leo", birthYear: 2016 };
const record = (w: World) => w.kv.get<string>(`parent:${who}`).then((id) => w.kv.get<any>(`parentid:${id}`));
afterEach(() => setMailer(undefined));

describe("without an email sender (today)", () => {
  beforeEach(() => setMailer(null));
  it("signing up is not a yes, whatever it says; the yes is the button under the notice, with its version and time", async () => {
    const w = createWorld(), b = w.browser(), ttl = new Map<string, number | undefined>(), set = w.kv.set.bind(w.kv); w.kv.set = async (k, v, o) => { ttl.set(k, o?.ttlSec); return set(k, v, o); };
    expect((await b.post(`${F}parent/signup`, { ...signup, consent: true, version: CONSENT_VERSION })).status).toBe(201);
    expect((await record(w)).consent.method).toBe("waiting"); expect(ttl.size).toBe(3); expect([...ttl.values()]).toEqual([7 * 86400, 7 * 86400, 7 * 86400]);
    expect((await b.get(`${F}household`)).json.consent).toMatchObject({ agreed: false, waiting: false, news: [] });   // so the page shows the notice, not "check your email"
    for (const [at, body] of [["profiles", child], ["profiles/claim", { username: "leo", pin: "7391", birthYear: 2016 }]] as const) expect((await b.post(`${F}${at}`, body)).json.error).toBe("consent-needed");
    expect((await b.request("PATCH", `${F}household`, { name: "The Foxes" })).json.error).toBe("consent-needed");
    w.advance(5000); expect((await b.post(`${F}parent/agree`, { version: "2020-01-01" })).json.error).toBe("notice-changed");
    expect((await b.post(`${F}parent/agree`, { version: CONSENT_VERSION })).json.consent.agreed).toBe(true); expect([...ttl.values()]).toEqual([undefined, undefined, undefined]);
    expect((await record(w)).consent).toEqual({ ts: w.now, textVersion: CONSENT_VERSION, method: "attestation" });
    expect((await b.post(`${F}profiles`, child)).status).toBe(201);
  });
  it("a family from before the new text plays on, and agrees before adding another child", async () => {
    const w = createWorld(), mum = await Parent.signup(w, who), kid = await mum.addChild("ava", 2017), p = await record(w);
    const then = { ts: 5, textVersion: "2026-10-30-draft", method: "attestation" };
    await w.kv.set(`parentid:${p.id}`, { ...p, consent: then });
    expect((await kid.status()).ok).toBe(true);
    expect((await mum.b.post(`${F}profiles`, child)).json.error).toBe("consent-needed");
    expect((await mum.b.post(`${F}parent/agree`, { version: "2026-10-30-draft" })).json.error).toBe("notice-changed");
    expect((await mum.b.post(`${F}parent/agree`, { version: CONSENT_VERSION })).json.consent.agreed).toBe(true);
    expect((await record(w)).consent).toMatchObject({ textVersion: CONSENT_VERSION, ts: w.now, before: [then] });
    expect((await mum.b.post(`${F}profiles`, child)).status).toBe(201);
  });
  it("does not ask again for better words, or for saving games, which every notice since 2026-12-25 named", async () => {
    const w = createWorld(), mum = await Parent.signup(w, who), p = await record(w);
    const view = async (textVersion: string) => { await w.kv.set(`parentid:${p.id}`, { ...p, consent: { ts: 5, textVersion, method: "attestation" } }); return (await mum.b.get(`${F}household`)).json.consent; };
    expect(await view("2026-12-26")).toMatchObject({ agreed: true, news: [] });                                       // the same in other words
    expect(await view("2026-12-25")).toMatchObject({ agreed: true, news: [] });
    expect(await view("2026-10-30-draft")).toMatchObject({ agreed: false, news: [] });                                // too long ago: all of it is new
  });
});

describe("the family's name", () => {
  it("is chosen after the yes, by the parent, and stays with the family", async () => {
    setMailer(null); const w = createWorld(), mum = await Parent.signup(w, who), kid = await mum.addChild("ava", 2017), put = (b: typeof mum.b, name: unknown) => b.request("PATCH", `${F}household`, { name });
    expect((await put(mum.b, "  The Foxes  ")).json.household.name).toBe("The Foxes"); expect((await mum.household()).json).toMatchObject({ household: { name: "The Foxes" }, profiles: [{ username: "ava" }] });
    for (const bad of ["", "   ", undefined, 7, {}]) expect((await put(mum.b, bad)).status).toBe(400); expect((await put(mum.b, "x".repeat(90))).json.household.name).toHaveLength(40);
    expect((await put(kid.b, "Mine")).status).toBe(401); expect((await put(w.browser(), "Mine")).status).toBe(401);
  });
});

describe("the notice itself", () => {
  const all = NOTICE.join(" ");
  it("holds what 312.4(c)(1) asks for, in the notice and not behind a link", () => {
    for (const must of [/birth year/, /scores/, /play time/, /typed in a game/, /We use it to:/, /Who sees it:/, /companies that run our computers/, /Leaderboards are a separate choice/, /If you say no: we make no profile/, /delete everything/]) expect(all).toMatch(must);
  });
  it("is short enough to read: six labelled lines, at most 160 words, no long sentences", () => {
    expect(NOTICE).toHaveLength(6); expect(all.split(/\s+/).length).toBeLessThanOrEqual(160);
    for (const n of NOTICE) { expect(n).toMatch(/^[A-Z][a-z ]{4,25}: \S/); for (const s of n.split(/(?<=\.) /)) expect(s.split(" ").length, s).toBeLessThanOrEqual(36); }
  });
});

describe("with an email sender", () => {
  let sent: Mail[], up: boolean;
  beforeEach(() => { sent = []; up = true; setMailer(async (m) => { if (up) sent.push(m); return up; }); });
  const token = () => /#(?:yes|verify)=(\S+)/.exec(sent.at(-1)!.text)![1];
  it("nothing about a child until the emailed yes; then a second email says how to take it back", async () => {
    const w = createWorld(), b = w.browser();
    expect((await b.post(`${F}parent/signup`, signup)).json.emailed).toBe(true);
    expect(sent).toHaveLength(1); expect(sent[0].subject).toBe("Verify your Marshellis Games account"); expect(sent[0].text).toContain("/privacy"); expect(sent[0].text).toMatch(/By verifying, you say that you are a parent or guardian and agree/);
    const [top, print] = sent[0].text.split("The small print:"); for (const n of NOTICE) { expect(top).not.toContain(n); expect(print).toContain(n); } expect(top!.replace(/https:\S+/g, "").split(/\s+/).length).toBeLessThanOrEqual(45);   // one thing to do; the notice they say yes to is in the same email, below it
    expect((await b.get(`${F}notice`)).json.text).toEqual(NOTICE);
    expect((await b.post(`${F}profiles`, child)).json.error).toBe("consent-needed");
    expect((await b.post(`${F}profiles/claim`, { username: "leo", pin: "7391", birthYear: 2016 })).json.error).toBe("consent-needed");
    const phone = w.browser(), yes = token(); // the link opens wherever the parent reads email
    expect((await phone.post(`${F}parent/verify`, { token: yes.slice(0, -2) + "xx" })).status).toBe(410);
    up = false; expect((await phone.post(`${F}parent/verify`, { token: yes })).json.error).toBe("email-failed"); expect((await record(w)).consent.method).toBe("waiting"); up = true;
    expect((await record(w)).consent.method).toBe("waiting"); expect((await phone.post(`${F}parent/verify`, { token: yes })).json).toEqual({ ok: true, email: who });
    expect((await phone.get(`${F}household`)).json.email).toBe(who); // and is where the kids are added, wherever it was opened
    expect(sent).toHaveLength(2); expect(sent[1].to).toBe(who); expect(sent[1].text).toMatch(/take this back at any time/i); for (const n of NOTICE) expect(sent[1].text).toContain(n);
    expect((await record(w)).consent).toEqual({ ts: w.now, textVersion: CONSENT_VERSION, method: "email-plus" });
    expect((await phone.post(`${F}parent/verify`, { token: yes })).status).toBe(200); expect(sent).toHaveLength(2); // pressing twice sends nothing more
    const later = w.browser(); await later.post(`${F}parent/verify`, { token: yes }); expect((await later.get(`${F}household`)).status).toBe(401); // it logs in once: an old email is not a key to the account
    expect((await b.post(`${F}profiles`, child)).status).toBe(201);
  });
  it("the link ends after 7 days, a parent cookie is not a link, and the address waits no longer than that", async () => {
    const w = createWorld(), ttl: Record<string, number | undefined> = {}, set = w.kv.set.bind(w.kv);
    w.kv.set = async (k, v, o) => { ttl[k.split(":")[0]] = o?.ttlSec; return set(k, v, o); };
    const b = w.browser(); await b.post(`${F}parent/signup`, signup);
    expect(ttl).toMatchObject({ parent: 7 * 86400, parentid: 7 * 86400, hh: 7 * 86400 });
    expect((await b.post(`${F}parent/verify`, { token: b.cookie("mg_parent") })).status).toBe(410);
    const t = token(); expect((await b.post(`${F}parent/verify`, { token: t })).status).toBe(200);
    expect(ttl.parent ?? ttl.parentid ?? ttl.hh).toBeUndefined();
    w.advance(8 * 86400e3); expect((await b.post(`${F}parent/verify`, { token: t })).status).toBe(410);
  });
  it("an email that cannot be sent leaves no account; asking again is limited", async () => {
    const w = createWorld(), b = w.browser(); up = false;
    expect((await b.post(`${F}parent/signup`, signup)).status).toBe(502); expect(await w.kv.keys("parent")).toEqual([]); expect(await w.kv.keys("hh:")).toEqual([]);
    up = true; await b.post(`${F}parent/signup`, signup);
    expect((await b.post(`${F}parent/agree`, { version: CONSENT_VERSION })).status).toBe(200); expect(sent).toHaveLength(2);
    expect((await b.post(`${F}parent/agree`, { version: CONSENT_VERSION })).json.error).toBe("email-just-sent");
  });
  it("we can send it again to somebody who still waits: same password, a new week; never to anybody else, and once a minute", async () => {
    const w = createWorld(), b = w.browser(), again = (email = who) => admin({ action: "resend", email }, w.deps()); await b.post(`${F}parent/signup`, signup); const first = token(); w.advance(5 * 86400e3);
    expect((await again()).status).toBe(200); expect(sent).toHaveLength(2); expect(sent[1].subject).toBe(sent[0].subject); expect(token()).not.toBe(first); expect((await again()).json).toEqual({ error: "email-just-sent" });
    expect((await again("nobody@example.com")).json).toEqual({ error: "nothing-waits" });
    w.advance(3 * 86400e3); expect((await b.post(`${F}parent/verify`, { token: first })).status).toBe(410); expect((await b.post(`${F}parent/verify`, { token: token() })).status).toBe(200);
    expect((await w.browser().post(`${F}parent/login`, signup)).ok).toBe(true); w.advance(61e3); expect((await again()).status).toBe(404); expect(sent).toHaveLength(3);
    await admin({ action: "make", email: "gran@example.com", children: [2014] }, w.deps()); expect((await again("gran@example.com")).status).toBe(404);   // `make` again is for those
  });
  it("never over somebody else's login, and never to words that changed after the email: those come in a new one", async () => {
    const w = createWorld(), other = await (async () => { setMailer(null); const p = await Parent.signup(w, "other@example.com"); setMailer(async (m) => !!sent.push(m)); return p; })();
    await w.browser().post(`${F}parent/signup`, signup);
    expect((await other.b.post(`${F}parent/verify`, { token: token() })).json).toEqual({ ok: true, email: who }); expect((await other.b.get(`${F}household`)).json.email).toBe("other@example.com");
    const late = createWorld(); await late.browser().post(`${F}parent/signup`, signup); const p = await record(late), d = late.deps(), at = Math.floor(d.now / 1000), old = signToken("verify", `${p.id}.2020-01-01`, d.secret, at); late.advance(61e3); const had = sent.length;
    expect((await late.browser().post(`${F}parent/verify`, { token: old })).json.error).toBe("newer-email"); expect(sent).toHaveLength(had + 1); expect((await record(late)).consent.method).toBe("waiting");
    expect((await late.browser().post(`${F}parent/verify`, { token: signToken("consent", p.id, d.secret, at) })).status).toBe(410);   // the other link opens a page with a button
  });
  it("a family that ticked the box plays on, and says yes by email before adding a child", async () => {
    const w = createWorld(); setMailer(null); const mum = await Parent.signup(w, who), kid = await mum.addChild("ava", 2017);
    setMailer(async (m) => !!sent.push(m)); expect((await kid.status()).ok).toBe(true);
    expect((await mum.b.post(`${F}profiles`, child)).json.error).toBe("consent-needed");
    expect((await mum.b.post(`${F}parent/agree`, { version: CONSENT_VERSION })).json.consent).toMatchObject({ agreed: false, waiting: true });
    expect(sent.at(-1)!.text).toMatch(/goes on as before/); expect(sent.at(-1)!.text).not.toMatch(/delete|did not sign up/);   // theirs is a real account: it does not end
    await mum.b.post(`${F}parent/consent`, { token: token() });
    expect((await record(w)).consent).toMatchObject({ method: "email-plus", before: [{ method: "attestation" }] }); expect((await record(w)).consent.asked).toBeUndefined();
    expect((await mum.b.post(`${F}profiles`, child)).status).toBe(201);
  });
});

describe("taking back the yes", () => {
  beforeEach(() => setMailer(null));
  it("the download has the whole family and no secrets; the password deletes all of it", async () => {
    const w = createWorld(), other = await Parent.signup(w, "other@example.com"); await other.addChild("zed-other", 2015);
    const untouched = JSON.stringify([...Object.entries(w.kv.dump())]);
    const mum = await Parent.signup(w, who), leo = await mum.addChild("leo-q", 2016, { leaderboard: true }), ava = await mum.addChild("ava-q", 2018);
    await leo.b.post("/api/scores", { game: "flappy", score: 9 }); await ava.b.post("/api/scores", { game: "flappy", score: 4 }); await leo.play(60);
    expect((await w.kv.get<any>("profile:leo-q")).publicYes).toEqual({ ts: expect.any(Number), textVersion: CONSENT_VERSION });
    const out = (await mum.b.get(`${F}household/export`)).json;
    expect(Object.keys(out.children)).toEqual(["leo-q", "ava-q"]); expect(out.children["leo-q"].leaderboards.flappy).toBe(9); expect(out.parent.email).toBe(who); expect(JSON.stringify(out)).not.toContain("scrypt");
    expect((await leo.b.delete(`${F}household`, { password: PASSWORD })).status).toBe(401); // a child's device cannot
    expect((await mum.b.delete(`${F}household`, { password: "wrong password" })).status).toBe(403);
    expect((await mum.b.delete(`${F}household`, { password: PASSWORD })).status).toBe(200);
    expect(JSON.stringify([...Object.entries(w.kv.dump())])).toBe(untouched);
    expect(await w.store.getUser("leo-q")).toBeNull(); expect(w.store.boards.get("flappy")?.size ?? 0).toBe(0);
    expect((await mum.b.get(`${F}household`)).status).toBe(401); expect((await new Kid(w, leo.b, "leo-q").status()).guest).toBe(true);
    expect((await mum.b.post(`${F}parent/signup`, signup)).status).toBe(201); // and may come back
  });
  it("a subscription that would go on charging is cancelled first", async () => {
    const w = createWorld(), mum = await Parent.signup(w, who), hh = (await mum.household()).json.household.id;
    await w.kv.set(entKey(hh), { plan: "family", status: "active", source: "stripe", currentPeriodEnd: w.now + 9e8, updatedAt: w.now });
    expect((await mum.b.delete(`${F}household`, { password: PASSWORD })).json.error).toBe("cancel-first");
    await w.kv.set(entKey(hh), { plan: "family", status: "active", source: "stripe", currentPeriodEnd: w.now + 9e8, cancelAtPeriodEnd: true, updatedAt: w.now });
    expect((await mum.b.delete(`${F}household`, { password: PASSWORD })).status).toBe(200); expect(await w.kv.keys("ent:")).toEqual([]);
  });
});
