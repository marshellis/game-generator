// A device joins a family (lib/family/device.ts) and a parent gets back in (reset.ts), as the people involved would do it.
import { afterEach, describe, expect, it } from "vitest";
import { createWorld } from "./world";
import { Parent, PASSWORD } from "./actors";
import { setMailer } from "../../src/lib/mail";
import { ASK_SEC, ASKS_PER_PLACE, OFFER_SEC } from "../../src/lib/family/device";
import { RESET_SEC, RESETS_A_DAY, RESETS_PER_PLACE } from "../../src/lib/family/reset";
import { WAIT_SEC } from "../../src/lib/family/consent";

const D = "/api/family/device/", me = async (b: any) => (await b.get("/api/me")).json?.username ?? null;
afterEach(() => setMailer(undefined));

describe("the child was first: their screen shows a code", () => {
  it("a parent with no account yet signs up, adds the child, and the child's device joins by itself", async () => {
    const w = createWorld(), kid = w.browser();
    const { code, token, qr } = (await kid.post(D + "ask")).json;
    expect(code).toMatch(/^[2-9BCDFGHJKMNPQRSTVWXYZ]{6}$/); expect(qr).toMatch(/^<svg/);
    expect((await kid.post(D + "take", { token })).json).toEqual({ waiting: true });
    const mum = await Parent.signup(w); await mum.b.post("/api/family/profiles", { nickname: "ava", birthYear: 2017 });
    expect((await mum.b.post(D + "give", { code: `${code.slice(0, 3)} ${code.slice(3).toLowerCase()}`, username: "ava" })).ok).toBe(true);
    expect((await kid.post(D + "take", { token })).json).toEqual({ username: "ava" });
    expect(await me(kid)).toBe("ava");
    expect((await kid.get("/api/family/household")).status).toBe(401);                    // the child's device is no parent
    expect((await kid.get("/api/family/picker")).json.profiles).toHaveLength(1);           // but it can ask "who's playing?"
    expect((await kid.get("/api/family/play/status")).json.guest).toBeUndefined();
    expect((await kid.post(D + "take", { token })).status).toBe(410);                      // once
  });
  it("the code alone opens nothing: not before a parent answered it, and not after", async () => {
    const w = createWorld(), kid = w.browser(), thief = w.browser(), mum = await Parent.signup(w); await mum.addChild("ava");
    const { code } = (await kid.post(D + "ask")).json;
    for (const give of [false, true]) {
      if (give) expect((await mum.b.post(D + "give", { code, username: "ava" })).ok).toBe(true);
      expect((await thief.post(D + "use", { code })).status).toBe(410);
      expect((await thief.post(D + "take", { token: code })).status).toBe(410);
      expect(await me(thief)).toBeNull();
    }
    expect((await mum.b.post(D + "give", { code, username: "ava" })).status).toBe(410);    // answered once
  });
  it("only a parent answers, only with their own child", async () => {
    const w = createWorld(), kid = w.browser(), mum = await Parent.signup(w), other = await Parent.signup(w, "other@example.com"), ava = await mum.addChild("ava");
    const { code } = (await kid.post(D + "ask")).json;
    expect((await kid.post(D + "give", { code, username: "ava" })).status).toBe(401);
    expect((await ava.b.post(D + "give", { code, username: "ava" })).status).toBe(401);     // a linked child's device is not enough
    expect((await other.b.post(D + "give", { code, username: "ava" })).status).toBe(404);
    expect((await other.b.post(D + "offer", { username: "ava" })).status).toBe(404); expect((await other.b.post(D + "here", { username: "ava" })).status).toBe(404);
  });
  it("one connection cannot make codes without end, and an answer for a child who was deleted lets nobody in", async () => {
    const w = createWorld(), kid = w.browser(); kid.place = "home";
    let last: any; for (let i = 0; i < ASKS_PER_PLACE; i++) last = await kid.post(D + "ask");
    expect(last.ok).toBe(true); expect((await kid.post(D + "ask")).status).toBe(429);
    const mum = await Parent.signup(w); await mum.addChild("ava");
    await mum.b.post(D + "give", { code: last.json.code, username: "ava" }); await mum.b.delete("/api/family/profiles/ava", { password: PASSWORD });
    expect((await kid.post(D + "take", { token: last.json.token })).status).toBe(410); expect(await me(kid)).toBeNull();
    w.advance((ASK_SEC + OFFER_SEC + 1) * 1000); expect((await kid.post(D + "take", { token: last.json.token })).status).toBe(410);
  });
});

describe("the parent was first", () => {
  it("their own device: the code works once, and brings the limits along", async () => {
    const w = createWorld(), mum = await Parent.signup(w), kid = w.browser(), second = w.browser(); await mum.addChild("ava", 2017, { allowance: { freePlayMin: 7, maxPlayMin: 30 } });
    const { code } = (await mum.b.post(D + "offer", { username: "ava" })).json;
    expect((await kid.post(D + "use", { code: code.toLowerCase() })).json).toEqual({ username: "ava" });
    expect((await kid.get("/api/family/play/status")).json.remainingSec).toBe(7 * 60);
    expect((await second.post(D + "use", { code })).status).toBe(410); expect(await me(second)).toBeNull();
  });
  it("guessing codes is stopped after 30 wrong ones from one place, even with the right one", async () => {
    const w = createWorld(), mum = await Parent.signup(w), bad = w.browser(); await mum.addChild("ava"); bad.place = "somewhere";
    const { code } = (await mum.b.post(D + "offer", { username: "ava" })).json;
    for (let i = 0; i < 30; i++) expect((await bad.post(D + "use", { code: "222222" })).status).toBe(410);
    expect((await bad.post(D + "use", { code })).status).toBe(429); expect(await me(bad)).toBeNull();
  });
  it("on the parent's own phone: playing as the child locks parent mode, PIN or not, and the parent gets back with the password", async () => {
    const w = createWorld(), mum = await Parent.signup(w); await mum.addChild("ava"); await mum.b.patch("/api/family/profiles/ava", { pin: "4821" });
    expect((await mum.b.post(D + "here", { username: "ava" })).ok).toBe(true);
    expect(await me(mum.b)).toBe("ava"); expect(mum.hasParentUnlock()).toBe(false); expect((await mum.household()).status).toBe(401);
    expect((await mum.b.post(D + "here", { username: "ava" })).status).toBe(401);
    expect((await mum.login()).ok).toBe(true); expect((await mum.household()).ok).toBe(true);
  });
  it("joining never leaves parent mode open on the device that joins", async () => {
    const w = createWorld(), mum = await Parent.signup(w); await mum.addChild("ava");
    const { code } = (await mum.b.post(D + "offer", { username: "ava" })).json;
    await mum.b.post(D + "use", { code }); expect(mum.hasParentUnlock()).toBe(false);
  });
});

describe("forgot my password", () => {
  const box = () => { const sent: { to: string; text: string }[] = []; setMailer(async (m) => !!sent.push(m)); return { sent, link: () => /#reset=(\S+)/.exec(sent.at(-1)!.text)![1] }; };
  const F = "/api/family/parent/forgot", R = "/api/family/parent/reset", NEW = "a brand new password";
  it("the link sets a new password once, logs in, and ends the lock-out and the old password", async () => {
    const w = createWorld(), mum = await Parent.signup(w), { sent, link } = box(), b = w.browser();
    for (let i = 0; i < 9; i++) await mum.login("wrong wrong wrong"); expect((await mum.login()).status).toBe(429);
    await b.post(F, { email: " Parent@Example.com " }); const first = link(); w.advance(60_000); await b.post(F, { email: mum.email });
    expect(sent.map((m) => m.to)).toEqual([mum.email, mum.email]); expect(sent[0].text).not.toMatch(/ava|child/i);
    expect((await b.post(R, { token: link(), password: "short" })).json.error).toBe("weak-password");
    expect((await b.post(R, { token: link(), password: NEW })).ok).toBe(true); expect((await b.get("/api/family/household")).ok).toBe(true);
    for (const t of [first, /#reset=(\S+)/.exec(sent[1].text)![1]]) expect((await b.post(R, { token: t, password: "another password" })).status).toBe(410);
    expect((await mum.login()).status).toBe(401); expect((await mum.login(NEW)).ok).toBe(true);
    expect(sent.at(-1)!.text).toContain("was just changed");
  });
  it("says the same for an address we do not know, and sends nothing", async () => {
    const w = createWorld(); await Parent.signup(w); const { sent } = box(), b = w.browser();
    const known = await b.post(F, { email: "parent@example.com" }), not = await b.post(F, { email: "nobody@example.com" });
    expect(not).toEqual(known); expect(sent).toHaveLength(1);
  });
  it("ends after an hour; a consent link or a cookie is not one", async () => {
    const w = createWorld(), mum = await Parent.signup(w), { link } = box(); await mum.b.post(F, { email: mum.email });
    expect((await mum.b.post(R, { token: mum.b.cookie("mg_parent"), password: NEW })).status).toBe(410);
    w.advance((RESET_SEC + 1) * 1000); expect((await mum.b.post(R, { token: link(), password: NEW })).status).toBe(410);
  });
  it("cannot fill a mailbox, or ask without end from one place", async () => {
    const w = createWorld(), mum = await Parent.signup(w), { sent } = box();
    for (let i = 0; i < 20; i++) await w.browser().post(F, { email: mum.email }); expect(sent).toHaveLength(RESETS_A_DAY);
    const b = w.browser(); b.place = "home"; for (let i = 0; i < RESETS_PER_PLACE; i++) expect((await b.post(F, { email: `x${i}@example.com` })).ok).toBe(true);
    expect((await b.post(F, { email: "y@example.com" })).status).toBe(429);
  });
  it("an account still waiting for its first yes keeps its end date", async () => {
    const w = createWorld(), { link } = box(), mum = await Parent.signup(w); w.advance(86400_000);
    let ttl: number | undefined; const set = w.kv.set.bind(w.kv); w.kv.set = async (k, v, o) => { if (k.startsWith("parentid:")) ttl = o?.ttlSec; return set(k, v, o); };
    await mum.b.post(F, { email: mum.email }); expect((await mum.b.post(R, { token: link(), password: NEW })).ok).toBe(true);
    expect(ttl).toBe(WAIT_SEC - 86400);
  });
  it("without an email sender it does not pretend", async () => {
    const w = createWorld(), mum = await Parent.signup(w); expect((await mum.b.post(F, { email: mum.email })).json.error).toBe("no-email");
  });
});
