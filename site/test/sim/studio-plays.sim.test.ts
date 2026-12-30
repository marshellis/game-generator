// How a family sees its game is played (docs/studio.md "How a game is played"): totals, rounded, only when enough different people played, and no way
// round that; and nothing about a player is kept. The attacker here is a maker who wants to know what one child did.
import { beforeEach, afterEach, expect, it } from "vitest";
import { setLine } from "../../src/lib/studio/canopy";
import { own } from "../../src/lib/studio/ours";
import { ENOUGH, setPlaysStore } from "../../src/lib/studio/plays";
import { playWords } from "../../src/lib/studio/plays-client";
import { forgetCaches } from "../../src/lib/report/count";
import { forgetGameState } from "../../src/lib/game-state";
import { memoryReportStore } from "../../src/lib/report/store";
import { Parent, PASSWORD } from "./actors";
import { at, fakeCanopy, make, publish, putOn, say, studioParent } from "./studio";
import { createWorld, type World } from "./world";
import type { Browser } from "./world";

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
const guests = async (n: number, o = {}) => { for (let i = 0; i < n; i++) await play(await guest(), o); };

it("nothing is said until enough different people played, however often the few did", async () => {
  expect(await seen()).toEqual({ on: true, plays: null, stages: [] }); const one = await guest(); for (let i = 0; i < 12; i++) await play(one, { lost: 2 });
  await guests(ENOUGH - 2, { lost: 2 }); const few = await seen(); expect(few).toEqual({ on: true, plays: null, stages: [] }); expect(playWords(few.plays).facts.join()).toContain("Not enough people");
  await guests(1, { lost: 2 }); expect((await seen()).plays).toMatchObject({ times: 15, minutes: 1, after: [10, 0, 0], won: 0, lost: 2 });
});
it("each week has to have enough by itself: a few each week never add up to something", async () => {
  for (let i = 0; i < 4; i++) { await guests(ENOUGH - 1); w.advance(7 * 86400e3); } expect((await seen()).plays).toBeNull();
  await guests(ENOUGH); w.advance(7 * 86400e3); await guests(1, { min: 3 }); expect((await seen()).plays).toMatchObject({ times: 5, after: [10, 0, 0] });   // the one of this week is not in it
  w.advance(9 * 7 * 86400e3); expect((await seen()).plays).toBeNull();
});
it("where players lose is only said when enough different people lost there", async () => {
  const one = await guest(); for (let i = 0; i < 20; i++) await play(one, { lost: 7 }); await guests(ENOUGH, { lost: 3 }); expect((await seen()).plays).toMatchObject({ lost: 3 });
});
it("the maker's own family is not counted: not signed in, not as a guest on their own device, and not on the link they gave out", async () => {
  const kid = await mum.addChild("wise-yeti-56", 2017); await play(kid.b); await play(mum.b); const link = (await mum.b.post(at(id, "share"), { on: true, release, maker: "brave-fox-12" })).json.link.path.split("key=")[1];
  for (let i = 0; i < ENOUGH; i++) await play(await guest(), { game: `link-${id}` }); expect(link).toBeTruthy(); await guests(ENOUGH - 1); expect((await seen()).plays).toBeNull(); expect(JSON.stringify(store.dump())).not.toContain("link-");
});
it("only the family that made it can ask, and a robot, a draft and a game taken down count nothing", async () => {
  await guests(ENOUGH); const other = await studioParent(w, "other@x.com"); expect((await other.b.get(at(id, "plays"))).status).toBe(404); expect((await w.browser().get(at(id, "plays"))).status).toBe(404);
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
  await guests(ENOUGH, { lost: 1 }); expect(JSON.stringify(Object.keys(store.dump()))).toContain(id); await mum.login(); expect((await mum.b.request("DELETE", at(id), { password: PASSWORD })).ok).toBe(true); expect(JSON.stringify(Object.keys(store.dump()))).not.toContain(id);
});
it("the clock answers the same when counting goes wrong", async () => {
  setPlaysStore({ ...store, write: async () => { throw new Error("the store is away"); } }); expect((await tick(await guest(), { first: true })).ok).toBe(true); void own; void publish; void say;
});
it("the words fit the numbers", () => {
  const p = { times: 30, minutes: 4, after: [4, 2, 0] as [number, number, number], won: 1, lost: 2 }, { facts, tips } = playWords(p, ["The cave", "The lake"]);
  expect(facts.join("\n")).toContain("about 30 times"); expect(facts.join("\n")).toContain("most often here: The lake."); expect(tips).toHaveLength(3); expect(tips[1]).toContain("easier"); expect(playWords({ ...p, won: 10, after: [9, 7, 3], lost: null }).tips).toEqual([expect.stringContaining("harder")]); expect(playWords({ ...p, lost: 3 }).facts.at(-1)).toContain("part 3");
});
