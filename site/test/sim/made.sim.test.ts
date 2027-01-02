// A family account we prepared because somebody asked us to (lib/family/made.ts): one email, one press, and nothing about a child before it.
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { createWorld, type World } from "./world";
import { Parent, PASSWORD } from "./actors";
import { setMailer } from "../../src/lib/mail";
import { admin, make, unmake, waiting } from "../../src/lib/family/made";
import { CONSENT_VERSION } from "../../src/lib/family/consent";
import { GET, POST } from "../../src/pages/api/admin/families";

const F = "/api/family/", START = `${F}parent/start`, EMAIL = "gran@example.com", DAY = 86400e3;
let w: World, sent: { to: string; subject: string; text: string }[], up: boolean;
beforeEach(() => { w = createWorld(); sent = []; up = true; setMailer(async (m) => { if (up) sent.push(m); return up; }); });
afterEach(() => { setMailer(undefined); delete process.env.REPORT_TOKEN; });
const link = (kind = "start") => new RegExp(`#${kind}=(\\S+)`).exec([...sent].reverse().find((m) => m.text.includes(`#${kind}=`))!.text)![1];
const ask = (children: unknown = [2014, 2017], email = EMAIL) => make({ email, children }, w.deps());
const yes = (more: object = {}, b = w.browser()) => b.post(START, { token: link(), version: CONSENT_VERSION, password: PASSWORD, ...more });
const keys = () => Object.keys(w.kv.dump());
/** What is written about the account itself; counters and locks are not. */
const records = () => keys().filter((k) => /^(parent|parentid|hh|made|profile):/.test(k));

describe("a family account we prepared", () => {
  it("one email, a password and one press: the account, the children, logged in, and a second email that says what they agreed to", async () => {
    expect(await make({ email: " Gran@Example.com ", name: "The Greens", timezone: "Europe/Paris", children: [2014, 2017] }, w.deps())).toMatchObject({ status: 201, json: { email: EMAIL, account: "new", children: [2014, 2017] } });
    expect(sent.map((m) => m.to)).toEqual([EMAIL]); expect(sent[0].text).toContain("born in 2014"); expect(keys().some((k) => k.startsWith("profile:"))).toBe(false);
    const b = w.browser();
    expect((await b.post(START, { token: link() })).json).toEqual({ email: EMAIL, isNew: true, agreed: false, children: [2014, 2017] });
    const r = await yes({}, b); expect(r.status).toBe(200); expect(r.json.children).toHaveLength(2);
    const home = (await b.get(`${F}household`)).json; expect(home).toMatchObject({ household: { name: "The Greens", timezone: "Europe/Paris" }, consent: { agreed: true, method: "email-plus" } });
    expect(home.profiles.map((p: { birthYear: number }) => p.birthYear).sort()).toEqual([2014, 2017]);
    expect(sent).toHaveLength(2); expect(sent[1].subject).toContain("is verified"); expect(await waiting(w.deps())).toEqual([]);
    expect((await new Parent(w, w.browser(), EMAIL).login()).ok).toBe(true);
    w.advance(30 * DAY); expect((await new Parent(w, w.browser(), EMAIL).login()).ok).toBe(true);   // the week was only for the waiting
  });
  it("opening the link changes nothing: a mail program that opens links agrees to nothing", async () => {
    await ask(); const before = JSON.stringify(w.kv.dump()); for (let i = 0; i < 3; i++) expect((await w.browser().post(START, { token: link() })).ok).toBe(true);
    expect(JSON.stringify(w.kv.dump())).toBe(before); expect(sent).toHaveLength(1);
  });
  it("works once; a newer email ends the older link; a changed link, another kind of link and an old notice do not work", async () => {
    await ask([2014]); const first = link(); w.advance(1000); await ask([2015]);
    expect((await yes({ token: first })).status).toBe(410); expect((await yes({ token: `${link()}x` })).status).toBe(410); expect((await w.browser().post(`${F}parent/consent`, { token: link() })).status).toBe(410);
    expect((await yes({ version: "2020-01-01" })).status).toBe(409); expect((await yes({ password: "short" })).json.error).toBe("weak-password");
    expect(keys().some((k) => k.startsWith("profile:"))).toBe(false);
    expect((await yes()).ok).toBe(true); expect((await yes({ password: "another password" })).status).toBe(410); expect((await new Parent(w, w.browser(), EMAIL).login("another password")).status).toBe(401);
  });
  it("two presses at once make one family", async () => {
    await ask([2014]); const both = await Promise.all([yes(), yes()]); expect(both.map((r) => r.status).sort()).toEqual([200, 410]);
    expect(keys().filter((k) => k.startsWith("profile:"))).toHaveLength(1);
  });
  it("a second email can be answered right after the first", async () => {
    await ask([2014]); await yes(); w.advance(5000); await ask([2018]); expect((await yes()).status).toBe(200);
    expect(keys().filter((k) => k.startsWith("profile:"))).toHaveLength(2);
  });
  it("the grown-up can leave a child out", async () => {
    await ask(); const r = await yes({ children: [1, 9, "0"] }); expect(r.json.children).toHaveLength(1);
    expect(((await w.kv.get(`profile:${r.json.children[0]}`)) as { birthYear: number }).birthYear).toBe(2017);
  });
  it("nobody can log in before the yes, whatever password they try", async () => {
    await ask(); for (const p of ["", " ", "undefined", PASSWORD]) expect((await new Parent(w, w.browser(), EMAIL).login(p)).status).toBe(401);
  });
  it("without an answer it is all gone after a week, and a new email starts a new week", async () => {
    const ttl = new Map<string, number | undefined>(), set = w.kv.set.bind(w.kv); w.kv.set = async (k, v, o) => { const done = await set(k, v, o); if (done) ttl.set(k, o?.ttlSec); return done; };
    for (let i = 0; i < 2; i++) { ttl.clear(); await ask(); expect(records()).toHaveLength(4); for (const k of records()) expect(ttl.get(k), k).toBe(7 * 86400); w.advance(5 * DAY); }
    expect((await w.browser().post(START, { token: link() })).ok).toBe(true); w.advance(3 * DAY); expect((await yes()).status).toBe(410); expect(await waiting(w.deps())).toEqual([]);
    await ask(); await yes(); for (const k of records()) expect(ttl.get(k), k).toBeUndefined();   // and after the yes nothing ends by itself
  });
  it("an email that cannot be sent leaves nothing behind, and a yes that cannot be confirmed is not one", async () => {
    up = false; expect((await ask()).json).toEqual({ error: "email-failed" }); expect(records()).toEqual([]);
    up = true; await ask(); up = false; expect((await yes()).json.error).toBe("email-failed"); expect(keys().some((k) => k.startsWith("profile:"))).toBe(false);
    up = true; expect((await yes()).ok).toBe(true);
    setMailer(null as never); expect((await ask([2014], "other@example.com")).json).toEqual({ error: "no-email" });
  });
  it("a family that is there, with an older yes, and no children to add: refused, nothing sent", async () => {
    const mum = await Parent.signup(w, "mum@example.com"), id = (await w.kv.get<string>(`parent:${mum.email}`))!; await w.browser().post(`${F}parent/verify`, { token: link("verify") });
    const p = (await w.kv.get<any>(`parentid:${id}`)); await w.kv.set(`parentid:${id}`, { ...p, consent: { ts: 5, textVersion: "2026-10-30-draft", method: "attestation" } });
    const n = sent.length; expect((await ask([], mum.email)).json).toEqual({ error: "has-an-account" }); expect(sent).toHaveLength(n); expect((await ask([2018], mum.email)).json).toMatchObject({ account: "there" });
  });
  it("children for a family that is there: their password stays, and nothing is added before the yes", async () => {
    const mum = await Parent.signup(w, "mum@example.com"); await w.browser().post(`${F}parent/verify`, { token: link("verify") }); await mum.addChild("ava");
    expect((await ask([], mum.email)).json).toEqual({ error: "has-an-account" }); expect((await ask([2018], mum.email)).json).toMatchObject({ account: "there" });
    expect(sent.at(-1)!.text).not.toMatch(/delete this address|password/); const b = w.browser();
    expect((await b.post(START, { token: link() })).json).toMatchObject({ isNew: false, agreed: true });
    expect((await yes({ password: "a stranger's password" }, b)).ok).toBe(true); expect(mum.b.cookie("mg_parent")).toBeTruthy(); expect(b.cookie("mg_parent")).toBeUndefined();
    expect((await mum.login("a stranger's password")).status).toBe(401); expect((await mum.login()).ok).toBe(true); expect((await mum.household()).json.profiles).toHaveLength(2);
  });
  it("a family whose yes is an older one keeps its password and gets no end date", async () => {
    const mum = await Parent.signup(w, "mum@example.com"); await w.browser().post(`${F}parent/verify`, { token: link("verify") }); await mum.addChild("ava");
    const id = (await w.kv.get(`parent:${mum.email}`)) as string, p = (await w.kv.get(`parentid:${id}`)) as { consent: object };
    await w.kv.set(`parentid:${id}`, { ...p, consent: { ...p.consent, textVersion: "2026-01-01", method: "attestation" } });
    expect((await ask([2018], mum.email)).status).toBe(201); await unmake({ email: mum.email }, w.deps()); w.advance(30 * DAY);
    expect((await mum.login()).ok).toBe(true); expect((await mum.household()).json.profiles).toHaveLength(1);
    await ask([2018], mum.email); expect((await w.browser().post(START, { token: link() })).json).toMatchObject({ isNew: false, agreed: false }); expect((await yes({ password: undefined })).ok).toBe(true);
    await mum.login(); expect((await mum.household()).json).toMatchObject({ consent: { agreed: true } }); expect((await mum.household()).json.profiles).toHaveLength(2);
  });
  it("somebody else signed up with this address first: their password ends when the person with the mailbox says yes", async () => {
    const stranger = await Parent.signup(w, EMAIL, "the stranger's password"); expect((await ask()).json).toMatchObject({ account: "waiting" });
    expect((await yes()).ok).toBe(true); expect((await stranger.login("the stranger's password")).status).toBe(401); expect((await stranger.login(PASSWORD)).ok).toBe(true);
  });
  it("'Forgot your password' before the yes does not skip it", async () => {
    await ask(); await w.browser().post(`${F}parent/forgot`, { email: EMAIL }); const b = w.browser(); expect((await b.post(`${F}parent/reset`, { token: link("reset"), password: PASSWORD })).ok).toBe(true);
    expect((await b.post(`${F}profiles`, { nickname: "ava", birthYear: 2016 })).json.error).toBe("consent-needed"); expect((await yes()).json.children).toHaveLength(2);
  });
  it("refuses a wrong address, a wrong year and more children than a family can have, and leaves nothing", async () => {
    for (const e of ["", "x", "a b@c.de", undefined, `${"a".repeat(120)}@example.com`]) expect((await make({ email: e }, w.deps())).json).toEqual({ error: "invalid-email" });
    for (const y of [1990, 2030, "x", 2014.5, null]) expect((await ask([y])).json).toEqual({ error: "invalid-birth-year" });
    expect((await ask(Array(21).fill(2014))).json).toEqual({ error: "profile-limit" }); expect(records()).toEqual([]); expect(sent).toEqual([]);
  });
  it("can be taken back before the yes, never after", async () => {
    await ask(); expect((await unmake({ email: EMAIL }, w.deps())).status).toBe(200); expect(records()).toEqual([]); expect((await yes()).status).toBe(410);
    await ask(); await yes(); expect((await unmake({ email: EMAIL }, w.deps())).status).toBe(404); expect((await new Parent(w, w.browser(), EMAIL).login()).ok).toBe(true);
  });
  it("deleting the account deletes what waited for it", async () => {
    await ask([2014]); const b = w.browser(); await yes({}, b); await ask([2018]); expect((await b.get(`${F}household/export`)).json.prepared).toMatchObject({ children: [2018] });
    expect((await b.request("DELETE", `${F}household`, { password: PASSWORD })).ok).toBe(true); expect(records()).toEqual([]);
  });
});

describe("who may ask", () => {
  it("only our own machines, and the list says what waits", async () => {
    process.env.REPORT_TOKEN = "t".repeat(40); const at = "https://games.marshellis.com/api/admin/families";
    for (const headers of [{}, { authorization: "Bearer wrong" }, { cookie: "mg_parent=x" }] as Record<string, string>[]) { expect((await GET({ request: new Request(at, { headers }) } as never)).status).toBe(401); expect((await POST({ request: new Request(at, { method: "POST", headers, body: JSON.stringify({ action: "make", email: EMAIL }) }) } as never)).status).toBe(401); }
    expect((await admin({ action: "make", email: EMAIL, children: [2014] }, w.deps())).json).toMatchObject({ waiting: [{ email: EMAIL, children: [2014], account: "waiting" }] });
    expect((await admin({ action: "dance" }, w.deps())).status).toBe(400); expect((await admin({}, w.deps())).json).toMatchObject({ waiting: [{ email: EMAIL }] });
    expect((await admin({ action: "unmake", email: EMAIL }, w.deps())).json).toEqual({ ok: true, waiting: [] });
  });
});
