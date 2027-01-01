// The daily clean-up: what counts as unused, that a dry run changes nothing, that a family is told first, and that nobody goes early.
import { beforeEach, describe, expect, it } from "vitest";
import { createWorld, type World } from "./sim/world";
import { Parent } from "./sim/actors";
import { forgetNoted, noteSeen, retention, seenKey, STARTED } from "../src/lib/privacy/retention";
import { entKey } from "../src/lib/family/purchases";
import { posting, type Mail } from "../src/lib/mail";

const DAY = 86400e3, at = (iso: string) => Date.parse(iso);
beforeEach(forgetNoted);
const sent: Mail[] = [];
/** On the live site accounts and everything else share one database; here they are two, so the job is shown both. */
const both = (w: World) => ({ ...w.kv, keys: async (p: string) => [...(await w.kv.keys(p)), ...[...w.store.users.keys()].map((u) => `user:${u}`).filter((k) => k.startsWith(p))] });
const go = (w: World, o: { deleting?: boolean; mail?: boolean; run?: boolean } = {}) =>
  retention({ kv: both(w), store: w.store, now: w.now, deleting: o.deleting ?? false, mail: o.mail ? posting(async (m) => !!sent.push(m)) : null }, o.run ?? true);
const all = (w: World) => JSON.stringify(Object.entries(w.kv.dump()).filter(([k]) => !k.startsWith("rep:"))) + JSON.stringify([...w.store.boards].map(([g, m]) => [g, [...m]]));
const alone = async (w: World, username: string) => { await w.browser().post("/api/auth/signup", { username, pin: "7391" }); await noteSeen(`player:${username}`, w, w.now); };

describe("noting that an account was used", () => {
  it("keeps the month and nothing finer, once, and never for guests or accounts that are gone", async () => {
    const w = createWorld({ start: at("2027-03-09T10:00Z") }); await alone(w, "solo");
    expect(await w.kv.get(seenKey("player:solo"))).toBe("2027-03");
    await noteSeen("guest:abc", w, w.now); await noteSeen("player:ghost", w, w.now); await noteSeen("parent:ghost", w, w.now); await noteSeen(null, w, w.now);
    expect(await w.kv.keys("seen:")).toEqual(["seen:player:solo"]);
  });
});

describe("accounts without a family", () => {
  it("nothing is unused before December 2027: nobody's year started before we began to note it", async () => {
    const w = createWorld({ start: at("2024-01-01T00:00Z") }); await w.browser().post("/api/auth/signup", { username: "old", pin: "7391" });
    w.setTime(at("2027-12-24T00:00Z")); expect((await go(w)).accounts_idle).toBe(0);
    w.setTime(STARTED + 366 * DAY); expect((await go(w)).accounts_idle).toBe(1);
  });
  it("counts, and deletes only with the setting on; an account used in the last 12 months stays", async () => {
    const w = createWorld({ start: at("2027-01-10T00:00Z") }); await alone(w, "gone"); await alone(w, "stays");
    w.setTime(at("2027-06-30T00:00Z")); await noteSeen("player:stays", w, w.now);
    w.setTime(at("2028-01-31T23:00Z")); expect((await go(w, { deleting: true })).accounts_idle).toBe(0); // the whole last month counts as used
    w.setTime(at("2028-02-02T00:00Z")); const before = all(w);
    expect(await go(w)).toMatchObject({ accounts: 2, accounts_idle: 1, accounts_deleted: 0, deleting: false }); expect(all(w)).toBe(before);
    expect(await go(w, { deleting: true, run: false })).toMatchObject({ accounts_deleted: 0, deleting: false }); expect(all(w)).toBe(before); // looking never deletes
    expect(await go(w, { deleting: true })).toMatchObject({ accounts_deleted: 1 });
    expect(await w.store.getUser("gone")).toBeNull(); expect(await w.store.getUser("stays")).not.toBeNull(); expect(await w.kv.keys("seen:")).toEqual(["seen:player:stays"]);
  });
});

describe("families", () => {
  async function family(w: World) { const mum = await Parent.signup(w); await mum.addChild("leo", 2016); return (await mum.household()).json.household.id as string; }
  it("are told by email, get 30 days, and only then go; using the site in between keeps everything", async () => {
    sent.length = 0; const w = createWorld({ start: at("2027-01-10T00:00Z") }), hh = await family(w), on = { deleting: true, mail: true };
    w.setTime(at("2028-02-02T00:00Z")); expect(await go(w, { deleting: true })).toMatchObject({ families_idle: 1, families_waiting_for_email: 1, families_told: 0, families_deleted: 0 });
    expect(await go(w, { mail: true })).toMatchObject({ families_idle: 1, families_told: 0 }); expect(sent).toHaveLength(0);
    expect(await go(w, on)).toMatchObject({ families_told: 1, families_deleted: 0 }); expect(sent[0]).toMatchObject({ to: "parent@example.com", subject: expect.stringContaining("30 days") }); expect(sent[0].text).not.toContain("leo");
    w.advance(29 * DAY); expect(await go(w, on)).toMatchObject({ families_told: 0, families_deleted: 0 });
    await noteSeen("player:leo", w, w.now); w.advance(2 * DAY); expect(await go(w, on)).toMatchObject({ families_idle: 0 });
    w.setTime(at("2029-05-01T00:00Z")); expect(await go(w, on)).toMatchObject({ families_told: 1, families_deleted: 0 }); // a new notice, not the old one
    w.advance(30 * DAY); expect(await go(w, on)).toMatchObject({ families_deleted: 1 });
    expect(Object.keys(w.kv.dump()).filter((k) => !k.startsWith("rep:"))).toEqual([]); expect(await w.store.getUser("leo")).toBeNull(); void hh;
  });
  it("one that pays is not unused", async () => {
    const w = createWorld({ start: at("2027-01-10T00:00Z") }), hh = await family(w); w.setTime(at("2029-01-01T00:00Z"));
    await w.kv.set(entKey(hh), { plan: "family", status: "active", source: "stripe", updatedAt: 1 }); expect((await go(w)).families_idle).toBe(0);
  });
});

it("short-lived things without a timer get one, on a run only; a key nobody named is counted", async () => {
  const w = createWorld(), set: Record<string, number> = {}, timers = { ttl: async (k: string) => (k in set ? set[k] : -1), expire: async (k: string, s: number) => { set[k] = s; } };
  await w.kv.set("guest:a:day:2026-12-25", {}); await w.kv.set("data:leo:day:2026-12-25", {}); await w.kv.set("data:leo:mastery", {}); await w.kv.set("mystery:1", 1);
  const x = { kv: w.kv, store: w.store, now: w.now, timers, mail: null, deleting: false };
  expect(await retention(x, false)).toMatchObject({ timers_set: 2, unnamed: 1 }); expect(set).toEqual({});
  await retention(x, true); expect(set).toEqual({ "guest:a:day:2026-12-25": 3 * 86400, "data:leo:day:2026-12-25": 60 * 86400 });
  expect(await retention(x, false)).toMatchObject({ unnamed: 1 });
});
