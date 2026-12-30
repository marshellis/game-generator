// What the robot found when it played a family's game (_sdk/studio-play.js): kept with that version, for the maker, Game Maker, the owner and our agent.
// It comes from the family's own browser, so it is a help and never a gate. The robot itself: `npm run robot` and e2e/studio.spec.ts.
import { afterEach, beforeEach, expect, it } from "vitest";
import { admin } from "../../src/lib/studio/admin";
import { setLine } from "../../src/lib/studio/canopy";
import { getGame } from "../../src/lib/studio/games";
import { Parent } from "./actors";
import { at, change, fakeCanopy, make, owner, publish, say, studioParent } from "./studio";
import { createWorld, type World } from "./world";

let w: World, mum: Parent;
beforeEach(async () => { w = createWorld(); fakeCanopy(); mum = await studioParent(w); });
afterEach(() => setLine(undefined));
const FOUND = { fix: ["On a phone: the words are too small to read."], fine: ["It starts."], unknown: [] as string[] };
const tell = (id: string, release: string, played: unknown = FOUND, b = mum.b) => b.post(at(id, "played"), { release, played });
const seen = async (id: string) => (await mum.b.get(at(id))).json.draft.played;
const waiting = async () => (await (await owner(w)).b.get("/api/family/studio/owner/waiting")).json.waiting[0];

it("is kept with the version it played, and a new version starts without", async () => {
  const { id, release } = await make(mum.b); expect(await seen(id)).toBeNull();
  expect((await tell(id, release)).json.draft.played).toMatchObject(FOUND); expect(await seen(id)).toMatchObject({ ...FOUND, at: w.deps().now });
  const next = await change(mum.b, id, "</body>", "<!-- 2 --></body>"); expect(await seen(id)).toBeNull();
  // The robot was still busy with the old one: that says nothing about the new one.
  expect((await tell(id, release)).status).toBe(200); expect(await seen(id)).toBeNull();
  expect((await tell(id, "0".repeat(12))).status).toBe(409); expect((await tell(id, next)).ok).toBe(true); expect(await seen(id)).toMatchObject(FOUND);
});
it("the owner and our agent read the same, and it opens nothing by itself", async () => {
  const { id, release } = await make(mum.b); await tell(id, release, { fix: [], fine: ["It can be won."], unknown: [] }); await publish(mum.b, id, release);
  expect(await waiting()).toMatchObject({ id, played: { fix: [], fine: ["It can be won."] } }); expect((await getGame(w.kv, id))!.ok ?? null).toBeNull();
  expect(((await admin({ action: "look", game: id }, w.deps())) as any).json.played).toMatchObject({ fine: ["It can be won."] });
  await tell(id, release); expect((await waiting()).played).toMatchObject(FOUND);   // played once more while it waits
  expect((await say(w, id)).ok).toBe(true);   // a robot's complaint does not stop an owner's yes
});
it("takes only short plain lines, and few of them", async () => {
  const { id, release } = await make(mum.b);
  for (const bad of [null, "fine", { fix: "x" }, { fix: [1], fine: [], unknown: [] }, 7]) expect([bad, (await tell(id, release, bad)).status]).toEqual([bad, 400]);
  await tell(id, release, { fix: Array.from({ length: 500 }, () => "a\u0000\n" + "b".repeat(5000)), fine: [], unknown: [], more: "x".repeat(9000) });
  const kept = JSON.stringify(await seen(id)); expect(kept.length).toBeLessThan(9000); expect(kept).not.toMatch(/more|\\u0000|\\n/);
});
it("only the family whose game it is", async () => {
  const { id, release } = await make(mum.b), other = await studioParent(w, "other@x.com"), none = await Parent.signup(w, "none@x.com");
  for (const p of [other, none]) expect((await tell(id, release, FOUND, p.b)).status).toBe(404);
  expect(await seen(id)).toBeNull();
});
