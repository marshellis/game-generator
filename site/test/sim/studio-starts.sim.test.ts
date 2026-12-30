// A new game that begins as one of our starting games (docs/studio.md "Starting from a game that works"): picked by the maker or by Game Maker,
// theirs from then on, and under the same rules as every other studio game.
import { afterEach, beforeEach, expect, it } from "vitest";
import { setLine } from "../../src/lib/studio/canopy";
import { changeAccess, setLimits } from "../../src/lib/studio/access";
import { getGame } from "../../src/lib/studio/games";
import { KINDS } from "../../src/lib/studio/start-kinds";
import { Parent, PASSWORD } from "./actors";
import { at, fakeCanopy, make, owner, putOn, publish, send, studioParent } from "./studio";
import { createWorld, type World } from "./world";

let w: World, mum: Parent, canopy: ReturnType<typeof fakeCanopy>;
beforeEach(async () => { w = createWorld(); canopy = fakeCanopy(); mum = await studioParent(w); });
afterEach(() => setLine(undefined));
const GAMES = "/api/family/studio/games", from = (kind: unknown, b = mum.b) => b.post(GAMES, { kind }), start = (id: string, kind: unknown, b = mum.b) => b.post(at(id, "start"), { kind });
const count = async () => (await mum.b.get("/api/family/studio")).json.games.length;

it("each kind is a game one can play at once", async () => {
  await setLimits(w.kv, { games: 20 });
  for (const { kind } of KINDS) {
    const r = await from(kind); expect(r.status, kind).toBe(201); expect(r.json).toMatchObject({ slug: kind, playable: true, live: false, draft: { untouched: true, played: null } }); expect(r.json.draft.src).toContain("/arcade/_g/d/");
    const f = (await mum.b.get(at(r.json.id, "files"))).json; expect(f.files.map((x: any) => x.path)).toEqual(expect.arrayContaining(["index.html", "game.js", "base.js", "game.json", "cover.svg"])); expect(f.kit.starts).toBeUndefined();
  }
  expect(await count()).toBe(KINDS.length);
});
it("Game Maker is told of them on an empty page only, and begins there with one", async () => {
  const { id } = (await mum.b.post(GAMES)).json, empty = (await mum.b.get(at(id, "files"))).json; expect(empty.kit.starts.kinds).toEqual(KINDS);
  expect((await start(id, "racer")).json).toMatchObject({ slug: "racer", draft: { untouched: true } });
  // Never over a game that is there: not the start again, and not a game of their own.
  expect((await start(id, "quiz")).status).toBe(409); const own = await make(mum.b); expect((await start(own.id, "quiz")).json.error).toBe("started-already"); expect((await getGame(w.kv, own.id))!.draft).toBe(own.release);
  // Also not over one that did not run yet.
  const { id: two } = (await mum.b.post(GAMES)).json; await mum.b.post(at(two, "try"), { slug: "mine", files: [{ path: "index.html", text: "<!doctype html>" }] }); expect((await start(two, "quiz")).status).toBe(409);
});
it("changing it makes it theirs, another family's copy stays as it was, and one can go back", async () => {
  const gran = await studioParent(w, "gran@x.com"), a = (await from("quiz")).json, b = (await from("quiz", gran.b)).json; expect(a.draft.release).toBe(b.draft.release);
  const next = await send(mum.b, a.id, { slug: "quiz", edits: [{ path: "game.json", old: '"title": "Animal Quiz"', new: '"title": "Dragon Quiz"' }] });
  const now = (await mum.b.get(at(a.id))).json; expect(now).toMatchObject({ title: "Dragon Quiz", draft: { release: next } }); expect(now.draft.untouched).toBeUndefined();
  expect((await gran.b.get(at(b.id))).json).toMatchObject({ title: "Animal Quiz", draft: { untouched: true } });
  expect((await mum.b.post(at(a.id, "back"), { release: a.draft.release })).json.draft.untouched).toBe(true);
});
it("only who may make a new game may, and nothing half made is left behind", async () => {
  for (const bad of ["nothing", "", null, 7, "../quiz", ["quiz"], "constructor"]) expect((await from(bad)).status, String(bad)).toBe(400); expect(await count()).toBe(0);
  const { id } = (await mum.b.post(GAMES)).json; expect((await start(id, "nothing")).status).toBe(400); expect((await start(id, undefined)).status).toBe(400);
  const other = await studioParent(w, "other@x.com"), out = await Parent.signup(w, "out@x.com"); expect((await start(id, "quiz", other.b)).status).toBe(404); expect((await from("quiz", out.b)).status).toBe(404); expect((await start(id, "quiz", out.b)).status).toBe(404); expect((await getGame(w.kv, id))!.slug).toBeUndefined();
  await setLimits(w.kv, { games: 1 }); expect((await from("quiz")).json.error).toBe("too-many-games"); expect(await count()).toBe(1);
  await changeAccess("take", "maker@x.com", w.deps()); expect((await start(id, "quiz")).ok).toBe(false); expect((await from("quiz")).ok).toBe(false);
  expect(canopy.typed).toEqual([]);
});
it("deleting it leaves nothing, and the owner is told when nothing was changed", async () => {
  const g = (await from("platformer")).json; await publish(mum.b, g.id, g.draft.release);
  const waits = async () => (await (await owner(w)).b.get("/api/family/studio/owner/waiting")).json.waiting[0]; expect((await waits()).look[0]).toContain("nothing in it was changed"); await mum.b.post(at(g.id, "down"), { only: "asking" });
  const mine = await send(mum.b, g.id, { slug: "platformer", edits: [{ path: "game.json", old: '"title": "Hop to the Flag"', new: '"title": "Frog Hop"' }] }); await publish(mum.b, g.id, mine); expect((await waits()).look.join()).not.toContain("nothing in it was changed");
  await mum.b.post(at(g.id, "down"), { only: "asking" }); expect((await putOn(w, mum.b, g.id, mine)).json.live).toBe(true);
  expect((await mum.b.request("DELETE", at(g.id), { password: PASSWORD })).ok).toBe(true); expect(await getGame(w.kv, g.id)).toBeNull();
});
