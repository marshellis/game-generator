// How a family sees its game is played (docs/studio.md "How a game is played"): totals, rounded, only when enough different people played, and no way
// round that; and nothing about a player is kept. The attacker here is a maker who wants to know what one child did.
import { beforeEach, afterEach, expect, it } from "vitest";
import { setLine } from "../../src/lib/studio/canopy";
import { own } from "../../src/lib/studio/ours";
import { ENOUGH, setPlaysStore } from "../../src/lib/studio/plays";
import { playWords } from "../../src/lib/studio/plays-client";
import { forgetCaches } from "../../src/lib/report/count";
import { forgetGameState, GAMES } from "../../src/lib/game-state";
import { changeAccess, familyOf } from "../../src/lib/studio/access";
import { flush, openTab } from "./dom";
import { memoryReportStore } from "../../src/lib/report/store";
import { Parent, PASSWORD } from "./actors";
import { at, fakeCanopy, make, putOn, studioParent } from "./studio";
import { ARCADE_ORIGIN, createWorld, SITE_ORIGIN, type World } from "./world";
import { Browser } from "./world";

let w: World, mum: Parent, store: ReturnType<typeof memoryReportStore>, id: string, release: string;
beforeEach(async () => {
  w = createWorld(); fakeCanopy(); forgetCaches(); forgetGameState(); store = memoryReportStore(); setPlaysStore(store); mum = await studioParent(w); ({ id, release } = await make(mum.b)); await putOn(w, mum.b, id, release);
});
afterEach(() => { setLine(undefined); setPlaysStore(); });
const tick = (b: Browser, more: object = {}, game = `made-${id}`) => b.post("/api/family/play/tick", { seconds: 15, round: false, game, ...more });
/** Somebody without an account: their first request gives them the cookie. */
const guest = async () => { const b = w.browser(); await b.get(`/api/family/play/status?game=made-${id}`); return b; };
/** Plays for `min` minutes and loses in part `lost`, or wins. */
async function play(b: Browser, { min = 1, lost = 0, game = `made-${id}` } = {}) {
  for (let i = 1; i <= min * 4; i++) { w.advance(15e3); await tick(b, { ...(i === 1 && { first: true }), ...([4, 12, 40].includes(i) && { after: i / 4 }) }, game); }
  await tick(b, { seconds: 0, round: true, how: lost ? { won: false, at: lost } : { won: true } }, game);
}
const seen = async (b = mum.b, game = id) => (await b.get(at(game, "plays"))).json;
/** A child of another family whose parent agreed to the text as it is now. */
let made = 0; beforeEach(() => { made = 0; }); const child = async () => (await (await Parent.signup(w, `p${++made}@x.com`)).addChild(`shy-otter-${10 + made}`, 2016, { allowance: { freePlayMin: 600, maxPlayMin: 600 } })).b;
const kids = async (n: number, o = {}) => { for (let i = 0; i < n; i++) await play(await child(), o); };
/** The parent's yes is to the text of `version`. */
const yesTo = async (email: string, version: string) => { const id = await w.kv.get<string>(`parent:${email}`), p = await w.kv.get<any>(`parentid:${id}`); await w.kv.set(`parentid:${id}`, { ...p, consent: { ...p.consent, textVersion: version } }); };
const OLD = "2026-12-30d", news = async (p: Parent) => (await p.b.get("/api/family/household")).json.consent;

it("nothing is said until enough different people played, however often the few did", async () => {
  expect(await seen()).toEqual({ on: true, plays: null, stages: [] }); const one = await child(); for (let i = 0; i < 12; i++) await play(one, { lost: 2 });
  await kids(ENOUGH - 2, { lost: 2 }); const few = await seen(); expect(few).toEqual({ on: true, plays: null, stages: [] }); expect(playWords(few.plays).facts.join()).toContain("Not enough people");
  await kids(1, { lost: 2 }); expect((await seen()).plays).toMatchObject({ times: 15, minutes: 1, after: [10, 0, 0], won: 0, lost: 2 });
});
it("each week has to have enough by itself: a few each week never add up to something", async () => {
  for (let i = 0; i < 4; i++) { await kids(ENOUGH - 1); w.advance(7 * 86400e3); await mum.login(); } expect((await seen()).plays).toBeNull();
  await kids(ENOUGH); w.advance(7 * 86400e3); await kids(1, { min: 3 }); expect((await seen()).plays).toMatchObject({ times: 5, after: [10, 0, 0] });   // the one of this week is not in it
  w.advance(9 * 7 * 86400e3); expect((await seen()).plays).toBeNull();
});
it("where players lose is only said when enough different people lost there", async () => {
  const one = await child(); for (let i = 0; i < 20; i++) await play(one, { lost: 7 }); await kids(ENOUGH, { lost: 3 }); expect((await seen()).plays).toMatchObject({ lost: 3 });
});
it("the maker's own family is not counted: not signed in, not as a guest on their own device, and not on the link they gave out", async () => {
  const kid = await mum.addChild("wise-yeti-56", 2017); await play(kid.b); await play(mum.b); const link = (await mum.b.post(at(id, "share"), { on: true, release, maker: "brave-fox-12" })).json.link.path.split("key=")[1];
  for (let i = 0; i < ENOUGH; i++) await play(await child(), { game: `link-${id}` }); expect(link).toBeTruthy(); await kids(ENOUGH - 1); expect((await seen()).plays).toBeNull(); expect(JSON.stringify(store.dump())).not.toContain("link-");
});
it("only the family that made it can ask, and a robot, a draft and a game taken down count nothing", async () => {
  await kids(ENOUGH); const other = await studioParent(w, "other@x.com"); expect((await other.b.get(at(id, "plays"))).status).toBe(404); expect((await w.browser().get(at(id, "plays"))).status).toBe(404);
  const was = JSON.stringify(store.dump()), two = await make(mum.b); expect(await seen(mum.b, two.id)).toMatchObject({ on: false, plays: null }); await play(await guest(), { game: `made-${two.id}` }); await play(await guest(), { game: "made-000000000000" }); await play(await guest(), { game: "flappy" });
  const bot = await guest(); bot.agent = "Mozilla/5.0 MarshellisRobot/1"; await play(bot); await mum.b.post(at(id, "down"), {}); await play(await guest()); expect(JSON.stringify(store.dump())).toBe(was); expect(await seen()).toMatchObject({ on: false, plays: null });
});
it("what a page sends is numbers from a short list, and nothing about the player is kept", async () => {
  const kid = await (await Parent.signup(w, "dad@x.com")).addChild("shy-otter-31", 2016), rude = await guest();
  await play(kid.b, { lost: 2 }); await tick(rude, { first: true, seconds: 1e9, round: true, after: 99, how: { won: "yes", at: "shy-otter-31", name: "shy-otter-31", text: "I live here" } }); await tick(rude, { seconds: -5, round: true, how: { won: false, at: 21 } }); await tick(rude, { round: true, how: null }); await tick(rude, { round: true, how: { won: false, at: 1.5 } });
  const dump = store.dump(), all = JSON.stringify(dump, (_k, v) => (v instanceof Set ? [...v] : v)); expect(all).not.toMatch(/otter|live here|x\.com|yes/); const totals = Object.entries(dump).find(([k]) => k.endsWith(`made-${id}`))![1] as Record<string, string>;
  expect(Object.keys(totals).sort()).toEqual(["lost", "m1", "sec", "times"]); expect(Number(totals.sec)).toBeLessThanOrEqual(60 + 15 * 7); expect(Object.keys(dump).filter((k) => /:l\d+$/.test(k))).toEqual([expect.stringMatching(/:l2$/)]);
});
it("deleting the game deletes its numbers", async () => {
  await kids(ENOUGH, { lost: 1 }); expect(JSON.stringify(Object.keys(store.dump()))).toContain(id); await mum.login(); expect((await mum.b.request("DELETE", at(id), { password: PASSWORD })).ok).toBe(true); expect(JSON.stringify(Object.keys(store.dump()))).not.toContain(id);
});
it("the clock answers the same when counting goes wrong", async () => {
  setPlaysStore({ ...store, write: async () => { throw new Error("the store is away"); } }); expect((await tick(await guest(), { first: true })).ok).toBe(true);
});
it("the words fit the numbers", () => {
  const p = { times: 30, minutes: 4, after: [4, 2, 0] as [number, number, number], won: 1, lost: 2 }, { facts, tips } = playWords(p, ["The cave", "The lake"]);
  expect(facts.join("\n")).toContain("about 30 times"); expect(facts.join("\n")).toContain("most often here: The lake."); expect(tips).toHaveLength(3); expect(tips[1]).toContain("easier"); expect(playWords({ ...p, won: 10, after: [9, 7, 3], lost: null }).tips).toEqual([expect.stringContaining("harder")]); expect(playWords({ ...p, lost: 3 }).facts.at(-1)).toContain("part 3");
});

/** Eleven minutes with the real page around a game, as a guest or a child: every body the page sent to the play clock, and what the clock answered. */
async function realPlay(b: Browser, game: string) {
  const sent: any[] = [], said: any[] = [], request = b.request.bind(b); b.request = async (m, u, body, x) => { const r = await request(m, u, body, x); if (u.includes("/play/")) { said.push(r.json); if (u.endsWith("/play/tick")) sent.push(body); } return r; };
  const host = openTab(w, b, { url: `${SITE_ORIGIN}/arcade/x/play` }), inside = openTab(w, w.browser(ARCADE_ORIGIN), { url: `${ARCADE_ORIGIN}/arcade/x/index.html`, parent: host, crossOrigin: true });
  try {
    const page = host.sdk({ game, host: true, frame: inside.frame }); await flush(20); await page.gate(); const mg = inside.sdk({ game }); await flush(20);
    await host.fire(660); await mg.roundEnded({ won: false, at: 3 }); await flush(10);
  } finally { inside.close(); host.close(); }
  return { sent, said };
}
const keptKeys = () => Object.keys(w.kv.dump()).filter((k) => /plays/.test(k));
it("a game that belongs to no family with the studio: the page sends nothing new and nothing is kept, for a guest and for a child", async () => {
  const kid = await (await Parent.signup(w, "dad@x.com")).addChild("shy-otter-31", 2016, { allowance: { freePlayMin: 60, maxPlayMin: 60 } }), other = await studioParent(w, "other@x.com");
  await own((await familyOf(other.email, w.deps()))!, ["maze-muncher"], w.deps()); forgetGameState();   // some other game being a family's changes nothing for this one
  for (const b of [await guest(), kid.b]) {
    const { sent, said } = await realPlay(b, "flappy"); expect(sent.length).toBeGreaterThan(20); expect(sent.some((x) => x.round)).toBe(true);
    for (const x of sent) expect(Object.keys(x).sort()).toEqual(["game", "round", "seconds"]);
    expect(JSON.stringify(said)).not.toContain("counted");
  }
  expect(store.dump()).toEqual({}); expect(keptKeys()).toEqual([]);
  // The same play of the same game once it is theirs: so the test above can see it.
  await own((await familyOf(other.email, w.deps()))!, ["flappy"], w.deps()); forgetGameState(); const { sent } = await realPlay(await guest(), "flappy");
  expect(sent.filter((x) => x.first)).toHaveLength(1); expect(sent.map((x) => x.after).filter(Boolean)).toEqual([1, 3, 10]); expect(sent.at(-1).how).toEqual({ won: false, at: 3 }); expect(JSON.stringify(Object.keys(store.dump()))).toContain("flappy");
  // And not any more when the family no longer has the studio.
  await changeAccess("take", other.email, w.deps()); forgetGameState(); const was = JSON.stringify(store.dump()); for (const x of (await realPlay(await guest(), "flappy")).sent) expect(Object.keys(x).sort()).toEqual(["game", "round", "seconds"]); expect(JSON.stringify(store.dump())).toBe(was);
}, 60_000);
it("no game on the site is counted while no family with the studio owns one, even when a page sends the numbers by itself", async () => {
  expect(GAMES.length).toBeGreaterThan(20);
  for (const game of [...GAMES.map((g) => g.slug), "no-such-game"]) { const b = await guest(), r = await tick(b, { first: true, after: 1, round: true, how: { won: false, at: 2 } }, game); expect(r.ok, game).toBe(true); expect(JSON.stringify(r.json), game).not.toContain("counted"); }
  expect(store.dump()).toEqual({}); expect(keptKeys()).toEqual([]);
});

it("a child is counted only after their parent agreed to this, and nothing else changes for them meanwhile", async () => {
  const dad = await Parent.signup(w, "dad@x.com"), kid = await dad.addChild("wise-yeti-56", 2017, { leaderboard: true, allowance: { freePlayMin: 600, maxPlayMin: 600 } }); await yesTo("dad@x.com", OLD);
  for (const b of [kid.b, dad.b]) { const { sent, said } = await realPlay(b, `made-${id}`); expect(sent.length).toBeGreaterThan(20); for (const x of sent) expect(Object.keys(x).sort()).toEqual(["game", "round", "seconds"]); expect(JSON.stringify(said)).not.toContain("counted"); }
  await play(kid.b, { lost: 2 }); expect(store.dump()).toEqual({});   // also when the page sends it by itself
  expect((await kid.status()).ok).toBe(true); expect((await kid.b.post("/api/family/save", { game: `made-${id}`, value: "1", base: 0 })).status).toBe(200);
  expect((await kid.b.post("/api/scores", { game: "flappy", score: 7 })).ok).toBe(true); expect(await dad.addChild("brave-fox-12", 2015)).toBeTruthy();
  expect(await news(dad)).toMatchObject({ agreed: true, news: [expect.stringContaining("added to those totals")] });
  const { version } = (await dad.b.get("/api/family/notice")).json; expect((await dad.b.post("/api/family/parent/agree", { version })).json.consent).toMatchObject({ agreed: true, news: [] }); expect(await news(dad)).toMatchObject({ agreed: true, news: [] });
  const { sent } = await realPlay(kid.b, `made-${id}`); expect(sent.filter((x) => x.first)).toHaveLength(1); expect(Object.keys(store.dump()).some((k) => k.endsWith(":p"))).toBe(true);
}, 60_000);
it("no parent is asked while only our test family has the studio; the first real family brings the question, for everybody", async () => {
  const dad = await Parent.signup(w, "dad@x.com"); await yesTo("dad@x.com", OLD); await changeAccess("give", mum.email, w.deps(), true); expect(await news(dad)).toMatchObject({ agreed: true, news: [] });
  const real = await Parent.signup(w, "real@x.com"); expect(await news(dad)).toMatchObject({ news: [] }); await changeAccess("give", real.email, w.deps()); expect((await news(dad)).news).toHaveLength(1); expect((await news(real)).news).toEqual([]);
  await changeAccess("take", real.email, w.deps()); expect((await news(dad)).news).toEqual([]);
  // Families from before `real` was kept (only the test family had it then) are no real ones.
  const all = (await w.kv.get<any>("studio:access"))!; for (const a of Object.values<any>(all)) delete a.real; await w.kv.set("studio:access", all); expect((await news(dad)).news).toEqual([]);
});
it("somebody who is not signed in is in the totals and never told apart, and does not help to reach enough people", async () => {
  for (let i = 0; i < ENOUGH * 2; i++) await play(await guest(), { lost: 2 }); expect((await seen()).plays).toBeNull(); const dump = store.dump(); expect(Object.keys(dump)).toEqual([expect.stringMatching(new RegExp(`^rep:plays:[^:]+:made-${id}$`))]); expect(Object.values(dump)[0]).toMatchObject({ times: "10", lost: "10" });
  await kids(ENOUGH); expect((await seen()).plays).toMatchObject({ times: 15, lost: null });
});
it("a device of a family that has not agreed is not counted, also when nobody is signed in", async () => {
  const dad = await Parent.signup(w, "dad@x.com"); await yesTo("dad@x.com", OLD); await play(dad.b); expect(store.dump()).toEqual({}); await yesTo("dad@x.com", "2026-12-30e"); await play(dad.b); expect(Object.keys(store.dump())).toHaveLength(1);
});
