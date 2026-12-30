// What Game Maker's work comes to: read from canopy into our own records, shown to the owner, and stopped at the owner's limit (docs/studio.md).
import { generateKeyPairSync, verify } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { setOwners } from "../../src/lib/studio/access";
import { admin } from "../../src/lib/studio/admin";
import { canopyLine, line, setLine } from "../../src/lib/studio/canopy";
import { exportStudio } from "../../src/lib/studio/games";
import { forgetWaiting } from "../../src/lib/studio/forget";
import { month, readUsage, spentIn } from "../../src/lib/studio/usage";
import { setMailer } from "../../src/lib/mail";
import { fakeCanopy, make, SESSION, studioParent, used } from "./studio";
import { Parent, PASSWORD } from "./actors";
import { createWorld, type World } from "./world";

let w: World, canopy: ReturnType<typeof fakeCanopy>;
beforeEach(() => { w = createWorld(); w.setTime(Date.parse("2026-10-05T15:00:00Z")); canopy = fakeCanopy(); });
afterEach(() => { setLine(undefined); setMailer(undefined); });
const read = () => readUsage(line(), w.deps()), pass = (p: Parent) => p.b.post("/api/family/studio/pass"), chat = async (p: Parent) => (await p.b.get("/api/family/studio")).json.chat;
const rows = async () => (await admin({}, w.deps())).json as any;
const later = (n: number) => ({ updated_at: `2026-10-05T13:${String(n).padStart(2, "0")}:00Z` });
/** A family that has chatted, and its random id at canopy. */
async function talker(email = "maker@x.com"): Promise<{ mum: Parent; sub: string }> { const mum = await studioParent(w, email); expect((await pass(mum)).ok).toBe(true); return { mum, sub: canopy.subs.at(-1)! }; }

describe("reading what was used", () => {
  it("asks canopy nothing before anybody has chatted", async () => { await studioParent(w); let asked = 0; setLine({ ...line()!, usage: async () => { asked++; return null; } }); expect(await read()).toBe("nobody"); expect(asked).toBe(0); });
  it("page after page, each family its own, and goes on from where it stopped", async () => {
    const a = await talker("a@x.com"), b = await talker("b@x.com");
    canopy.used.push(used(1, a.sub, 1), used(2, b.sub, 2), used(3, a.sub, 0.5), used(4, a.sub, null), used(5, "family-of-nobody", 9));
    expect(await read()).toBe("done"); const f = (await rows()).families;
    expect(f.map((x: any) => [x.email, x.month.usd, x.month.messages, x.month.unpriced])).toEqual([["a@x.com", 1.5e6, 6, 2], ["b@x.com", 2e6, 2, 0]]); expect((await rows()).usageRead).toBe(w.now);
    canopy.used.push(used(6, b.sub, 1)); await read(); expect((await rows()).families[1].month.usd).toBe(3e6);
  });
  it("a record that grew replaces the old one, one that came to nothing goes, and an older copy changes nothing", async () => {
    const { sub } = await talker(), usd = async () => (await rows()).families[0].month.usd / 1e6;
    canopy.used.push(used(1, sub, 1), used(1, sub, 4, later(5))); await read(); expect(await usd()).toBe(4);
    canopy.used.push(used(1, sub, 2, later(1))); await read(); expect(await usd()).toBe(4);
    canopy.used.push(used(1, sub, 0, { ...later(9), messages: 0 })); await read(); expect(await usd()).toBe(0);
  });
  it("reading everything again changes nothing", async () => {
    const { sub } = await talker(); canopy.used.push(used(1, sub, 1), used(2, sub, 2), used(3, sub, 3)); await read(); const was = w.kv.dump();
    await w.kv.del("studio:usage"); await read(); expect(w.kv.dump()).toEqual(was);
  });
  it("no answer: the old numbers stand, and it goes on from the same place", async () => {
    const { sub } = await talker(); canopy.used.push(used(1, sub, 1)); await read(); const at = (await rows()).usageRead; w.advance(3600e3);
    canopy.used.push(used(2, sub, 1)); canopy.down = true; expect(await read()).toBe("no-answer"); expect(await rows()).toMatchObject({ usageRead: at, families: [{ month: { usd: 1e6 } }] });
    canopy.down = false; expect(await read()).toBe("done"); expect((await rows()).families[0].month.usd).toBe(2e6);
  });
  it("nonsense in an answer is left out", async () => {
    const { sub } = await talker(); canopy.used.push({ ...used(1, sub, 1), day: "2026" }, null as never, { ...used(2, sub, 1), updated_at: "soon" }, { ...used(3, sub, 1), list_price_microusd: -5, messages: 1.5 } as never); expect(await read()).toBe("done");
    expect((await rows()).families[0].month).toMatchObject({ usd: 0, messages: 0 });
  });
  it("the request is the one canopy's contract asks for", async () => {
    const { privateKey, publicKey } = generateKeyPairSync("ed25519"), sent: [string, any][] = []; let answer: object = { records: [], next_cursor: "9_1", more: false };
    const l = canopyLine(privateKey, (async (u: string, i: any) => { sent.push([u, i]); return Response.json(answer); }) as never), now = 1_800_000_000_000;
    expect(await l.usage("", now)).toEqual(answer); await l.usage("9_1", now); answer = { ok: true }; expect(await l.usage("", now)).toBeNull();
    const [url, init] = sent[0]!, [head, body, sig] = (init.body as string).split("."), open = (x: string) => JSON.parse(Buffer.from(x, "base64url").toString());
    expect([url, init.method, init.headers["content-type"]]).toEqual(["https://canopy.dimagi.com/api/sites/usage/records", "POST", "application/jwt"]); expect(open(head!)).toMatchObject({ typ: "canopy-usage-read+jwt", alg: "EdDSA" });
    expect(open(body!)).toEqual({ iss: "marshellis-games", aud: url, iat: now / 1000, exp: now / 1000 + 60, jti: expect.stringMatching(/.{16}/), canopy_workspace: "marshellis", query: { limit: 200 } });   // no `sub` at all: an empty one is refused
    expect(open(sent[1]![1].body.split(".")[1]).query).toEqual({ limit: 200, after: "9_1" }); expect(verify(null, Buffer.from(`${head}.${body}`), publicKey, Buffer.from(sig!, "base64url"))).toBe(true);
  });
});

describe("the monthly limit", () => {
  it("stops new messages at the limit, says so without a price, and starts again next month", async () => {
    const { mum, sub } = await talker(); await admin({ action: "limits", limits: { dollarsPerMonth: 3 } }, w.deps()); canopy.used.push(used(1, sub, 2.99)); await read(); expect(await chat(mum)).toMatchObject({ ok: true });
    canopy.used.push(used(2, sub, 0.01)); await read(); expect(await chat(mum)).toEqual({ ok: false, why: "enough-month" });
    const r = await pass(mum); expect([r.status, r.json]).toEqual([429, { error: "enough-month" }]); expect((await mum.b.post("/api/family/studio/games")).status).toBe(429);
    expect(JSON.stringify((await mum.b.get("/api/family/studio")).json)).not.toMatch(/usd|month":/);   // nothing of what was spent goes to the family's page
    w.setTime(Date.parse("2026-11-01T15:00:00Z")); await mum.login(); expect((await pass(mum)).ok).toBe(true);
  });
  it("a family's own limit goes before the one for everybody, and can be taken away again; 0 closes the chat", async () => {
    const a = await talker("a@x.com"), b = await talker("b@x.com"); canopy.used.push(used(1, a.sub, 10), used(2, b.sub, 10)); await read(); const cap = (dollars: unknown, email = "a@x.com") => admin({ action: "cap", email, dollars }, w.deps());
    expect((await cap(10)).json).toMatchObject({ families: [{ dollars: 10, own: true }, { dollars: 50, own: false }] }); expect(await chat(a.mum)).toEqual({ ok: false, why: "enough-month" }); expect((await chat(b.mum)).ok).toBe(true);
    await cap(0, "b@x.com"); expect((await chat(b.mum)).ok).toBe(false); await cap(null); expect((await chat(a.mum)).ok).toBe(true);
    for (const bad of [-1, 1.5, "5", 1e9, undefined]) expect((await cap(bad)).status, String(bad)).toBe(400); expect((await cap(5, "no@x.com")).status).toBe(400);
  });
  it("only the owner sets it, with the password", async () => {
    const { mum } = await talker(), boss = await Parent.signup(w, "boss@x.com"); await setOwners(w.kv, ["boss@x.com"]); const body = { action: "cap", email: "maker@x.com", dollars: 7 };
    expect((await mum.b.post("/api/family/studio/owner", body)).status).toBe(404); expect((await boss.b.post("/api/family/studio/owner", body)).ok).toBe(false);
    const r = await boss.b.post("/api/family/studio/owner", { ...body, password: PASSWORD }); expect(r.json).toMatchObject({ usageRead: null, families: [{ email: "maker@x.com", dollars: 7, own: true, month: { usd: 0 } }] });
    expect((await boss.b.post("/api/family/studio/owner", { ...body, dollars: "x", password: PASSWORD })).json).toEqual({ error: "bad-limit" });
  });
});

describe("the family's rights", () => {
  it("deleting the messages does not lift the limit; canopy's numbers without a name still find their family", async () => {
    const { mum, sub } = await talker(); await make(mum.b); canopy.used.push(used(1, sub, 60)); await read(); expect((await mum.b.post("/api/family/studio/forget", { password: PASSWORD })).ok).toBe(true);
    canopy.used.push(used(1, "", 61, later(3)), used(8, "", 5, later(4))); await read(); expect((await rows()).families[0].month.usd).toBe(61e6); expect((await chat(mum)).ok).toBe(false);
  });
  it("their own copy has the work in it, not the price; deleting the family takes it all, and it does not come back", async () => {
    const { mum, sub } = await talker(); await make(mum.b); canopy.used.push(used(1, sub, 1)); await read(); const hid = Object.values((await w.kv.get<Record<string, string>>("studio:payers"))!)[0]!;
    const copy = (await exportStudio(hid, w.deps())) as any; expect(copy.gameMakersWork).toEqual({ "2026-10-05": { answers: 2, tokens: 330 } });
    expect((await mum.b.delete("/api/family/household", { password: PASSWORD })).ok).toBe(true); canopy.used.push(used(1, sub, 2, later(7))); await read();
    expect((await spentIn(w.kv, hid, month(w.now))).usd).toBe(0); expect(Object.keys(w.kv.dump()).filter((k) => /^studio:(used|spent|payers)/.test(k))).toEqual([]);
  });
});

describe("deleting the messages counts the work first", () => {
  const MIN = 60_000, forget = (p: Parent) => p.b.post("/api/family/studio/forget", { password: PASSWORD }), left = async () => (await rows()).forgetting;
  const at = (ms: number) => ({ started_at: new Date(ms).toISOString(), updated_at: new Date(ms + MIN).toISOString() });
  /** What the five-minute call does. */
  const tick = async (minutes = 5) => { w.advance(minutes * MIN); await forgetWaiting(w.deps()); await read(); await forgetWaiting(w.deps()); };
  /** A family that typed `ago` minutes ago. */
  async function typed(ago: number) { const t = await talker(), { id } = await make(t.mum.b); await t.mum.b.post(`/api/family/studio/games/${id}/chat`, { session: SESSION }); canopy.typed.push(w.now - ago * MIN); return { ...t, id }; }

  it("the chat is gone at once and canopy is asked when the work of the last message is read, not before: then the limit has it", async () => {
    const { mum, sub, id } = await typed(1), began = w.now - MIN; canopy.used.push(used(1, sub, 5, at(began - 20 * MIN))); await read();
    expect((await forget(mum)).json).toEqual({ done: false }); expect(canopy.forgot).toEqual([]); expect(await left()).toBe(1);
    expect(await chat(mum)).toEqual({ ok: false, why: "deleting" }); expect((await pass(mum)).status).toBe(403); expect((await mum.b.post("/api/family/studio/games")).json.error).toBe("deleting"); expect((await mum.b.get(`/api/family/studio/games/${id}`)).json).toMatchObject({ session: null, playable: true });
    await tick(); expect(canopy.forgot).toEqual([]);   // only older work is read so far
    canopy.used.push(used(2, sub, 60, at(began + 7000))); await tick(); expect(canopy.forgot).toEqual([sub]); expect(await left()).toBe(0);
    expect((await rows()).families[0].month.usd).toBe(65e6); expect(await chat(mum)).toEqual({ ok: false, why: "enough-month" });
  });
  it("30 minutes after the last message it goes, whatever is not read", async () => {
    const { mum, sub } = await typed(10); await forget(mum); const real = line()!; setLine({ ...real, usage: async () => { throw new Error("no usage today"); }, typed: async () => null });
    for (let i = 0; i < 3; i++) { w.advance(5 * MIN); await forgetWaiting(w.deps()); await read().catch(() => {}); } expect(canopy.forgot).toEqual([]);
    w.advance(5 * MIN); await forgetWaiting(w.deps()); expect(canopy.forgot).toEqual([sub]); expect((await chat(mum)).ok).toBe(true);
  });
  it("nothing typed for half an hour, or its work read already: at once", async () => {
    const a = await typed(31); expect((await forget(a.mum)).json).toEqual({ done: true }); expect(canopy.forgot).toEqual([a.sub]); expect((await chat(a.mum)).ok).toBe(true);
    canopy.typed.length = 0; canopy.typed.push(w.now - 4 * MIN); canopy.used.push(used(1, a.sub, 1, at(w.now - 4 * MIN + 5000))); await read(); await pass(a.mum); const { id } = (await a.mum.b.get("/api/family/studio")).json.games[0]; await a.mum.b.post(`/api/family/studio/games/${id}/chat`, { session: SESSION });
    expect((await forget(a.mum)).json).toEqual({ done: true });
  });
  it("pressing it again and again changes nothing, and does not move the end", async () => {
    const { mum, sub } = await typed(0); await forget(mum); for (let i = 0; i < 5; i++) { w.advance(5 * MIN); expect((await forget(mum)).json).toEqual({ done: false }); expect((await pass(mum)).ok).toBe(false); }
    expect(canopy.forgot).toEqual([]); w.advance(5 * MIN); await forgetWaiting(w.deps()); expect(canopy.forgot).toEqual([sub]);
  });
  it("another page that was still open: what it types is waited for as well, never past the first end, and its conversation does not come back", async () => {
    const { mum, sub, id } = await typed(2), first = w.now - 2 * MIN; await forget(mum); w.advance(MIN); canopy.typed.push(w.now); expect((await mum.b.post(`/api/family/studio/games/${id}/chat`, { session: SESSION })).status).toBe(403);
    canopy.used.push(used(1, sub, 1, at(first + 5000))); await tick(); expect(canopy.forgot).toEqual([]);
    canopy.used.push(used(2, sub, 3, at(first + 3 * MIN + 5000))); await tick(); expect(canopy.forgot).toEqual([sub]); expect((await rows()).families[0].month.usd).toBe(4e6);
  });
  it("canopy does not say when they last typed: it can have been just now; and when it does not delete, there is no chat until it has", async () => {
    const { mum, sub } = await typed(20); canopy.down = true; expect((await forget(mum)).json).toEqual({ done: false }); await tick(29); expect(canopy.forgot).toEqual([]); await tick(5); expect(canopy.forgot).toEqual([]); expect((await chat(mum)).why).toBe("deleting");
    canopy.down = false; await tick(); expect(canopy.forgot).toEqual([sub]); expect((await chat(mum)).ok).toBe(true);
  });
  it("deleting the account waits for nothing, also while the messages wait", async () => {
    const { mum, sub } = await typed(0); await forget(mum); expect(canopy.forgot).toEqual([]); expect((await mum.b.delete("/api/family/household", { password: PASSWORD })).ok).toBe(true); expect(canopy.forgot).toEqual([sub]); expect(await left()).toBe(0);
    const b = await talker("b@x.com"); canopy.typed.push(w.now); expect((await b.mum.b.delete("/api/family/household", { password: PASSWORD })).ok).toBe(true); expect(canopy.forgot).toEqual([sub, b.sub]);
  });
});
