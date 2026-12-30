// The site's own games in the studio: one game, one history (docs/studio.md).
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { answerFor, forgetGameState, gameState, head } from "../../src/lib/game-state";
import { admin } from "../../src/lib/studio/admin";
import { setLine } from "../../src/lib/studio/canopy";
import { shelf } from "../../src/lib/studio/games";
import { OURS, our, together } from "../../src/lib/studio/ours";
import { serve } from "../../src/lib/studio/serve";
import { at, fakeCanopy, gitHome, send, studioParent } from "./studio";
import type { Parent } from "./actors";
import { createWorld, type World } from "./world";

let w: World, git: ReturnType<typeof gitHome>, mum: Parent;
beforeEach(async () => { w = createWorld(); fakeCanopy(); git = gitHome(); forgetGameState(); mum = await studioParent(w); await admin({ action: "own", email: mum.email, games: ["flappy", "hoop-heat", "bedfire"] }, w.deps()); });
afterEach(() => { git.done(); setLine(undefined); forgetGameState(); });
const open = async (bundle = "flappy") => (await mum.b.post("/api/family/studio/ours", { bundle })).json;
const edit = (id: string, old: string, now: string, path = "index.html") => send(mum.b, id, { slug: "flappy", edits: [{ path, old, new: now }] });
const put = async (id: string, release: string) => mum.b.post(at(id, "publish"), { release });
const playing = async () => { forgetGameState(); return answerFor("flappy", await gameState(w.kv, w.deps().now)); };
const TITLE = "<title>";

it("every web game that has no server of its own and is not built elsewhere can be opened, and comes back byte for byte", async () => {
  const can = OURS.filter((o) => !o.why); expect(can.length).toBeGreaterThan(12);
  await admin({ action: "own", email: mum.email, games: can.map((o) => o.bundle) }, w.deps());
  for (const o of can) { const g = await open(o.bundle); expect([o.bundle, g.draft?.release, g.changed, g.own?.moved]).toEqual([o.bundle, o.release, false, false]); const t = await mum.b.post(at(g.id, "try"), { slug: o.bundle, change: { same: true } }); expect([o.bundle, t.json.errors, t.json.release]).toEqual([o.bundle, undefined, o.release]); }
  expect((await mum.b.post("/api/family/studio/games")).status).toBe(201);   // they do not count to how many a family may make
}, 60_000);
it("only the family whose games they are sees them; the ones the studio cannot open say why", async () => {
  const two = await studioParent(w, "two@x.com");
  expect((await two.b.get("/api/family/studio")).json.ours).toEqual([]); expect((await two.b.post("/api/family/studio/ours", { bundle: "flappy" })).status).toBe(404);
  const mine = (await mum.b.get("/api/family/studio")).json.ours; expect(mine.map((o: any) => [o.bundle, o.why])).toEqual(expect.arrayContaining([["flappy", undefined], ["bedfire", "engine"]]));
  expect((await mum.b.post("/api/family/studio/ours", { bundle: "bedfire" })).json).toEqual({ error: "cannot-open" });
  const g = await open(); expect(await open()).toMatchObject({ id: g.id }); expect((await mum.b.get("/api/family/studio")).json.ours.map((o: any) => o.bundle)).not.toContain("flappy");
});
it("a change is on the game's own page once a grown-up publishes it, with its maker's name, and can be taken back", async () => {
  const g = await open(), kid = await mum.addChild("kid", 2016), mine = await edit(g.id, TITLE, `${TITLE}New `);
  expect(await playing()).toEqual({}); expect((await kid.b.post(at(g.id, "publish"), { release: mine })).status).toBe(401);
  const p = await put(g.id, mine); expect(p.json).toMatchObject({ maker: "Marshall", changed: false, own: { mine: true, moved: false } });
  const now = await playing(); expect(now).toEqual({ release: mine, at: `/arcade/_g/p/${g.id}/${mine}` });
  expect((await serve(`${now!.at!.replace("/arcade/_g/", "")}/index.html`, w.deps())).body).toContain(`${TITLE}New `);
  expect(await shelf(w.kv)).toEqual([]);   // not a second time on the front page
  const next = await edit(g.id, `${TITLE}New `, `${TITLE}Newer `); expect((await put(g.id, next)).ok).toBe(true); expect((await playing())!.release).toBe(next);
  await mum.b.post(at(g.id, "down")); expect(await playing()).toEqual({});
  await put(g.id, next); await admin({ action: "stop", game: g.id }, w.deps()); expect(await playing()).toEqual({});
});
it("game.json: words can change, who made it and its boards and ages cannot; and nothing new that the check refuses comes in", async () => {
  const g = await open(), go = async (path: string, old: string, now: string) => (await mum.b.get(at(g.id, "files"))) && (await mum.b.post(at(g.id, "try"), { slug: "flappy", edits: [{ path, old, new: now }] })).json;
  expect(await go("game.json", '"author": "', '"author": "Not ')).toMatchObject({ ok: false, errors: [expect.stringMatching(/only title, short/)] });
  expect(await go("game.json", '"title": "', '"title": "The ')).toMatchObject({ ok: true });
  expect((await go("index.html", "</body>", '<script src="https://evil.example/x.js"></script></body>')).errors.join()).toMatch(/another site/);
});
describe("it changed through git meanwhile", () => {
  it("nothing is written over: publishing waits, both changes come together, and then it goes", async () => {
    const g = await open(), mine = await edit(g.id, TITLE, `${TITLE}Mine `);
    git.change("flappy/index.html", (t) => t.replace("</body>", "<!-- theirs --></body>"));
    expect((await mum.b.get(at(g.id))).json.own.moved).toBe(true); expect((await put(g.id, mine)).json).toEqual({ error: "moved" }); expect(await playing()).toEqual({});
    const r = (await mum.b.post(at(g.id, "newest"))).json; expect(r).toMatchObject({ ok: true, together: true });
    await mum.b.post(at(g.id, "keep"), { release: r.release }); const p = await put(g.id, r.release); expect(p.ok).toBe(true);
    const body = (await serve(`p/${g.id}/${r.release}/index.html`, w.deps())).body; expect(body).toContain(`${TITLE}Mine `); expect(body).toContain("<!-- theirs -->");
  });
  it("both changed the same line: the newest is open, and their own version is still in the list", async () => {
    const g = await open(), mine = await edit(g.id, TITLE, `${TITLE}Mine `); git.change("flappy/index.html", (t) => t.replace(TITLE, `${TITLE}Theirs `));
    const r = (await mum.b.post(at(g.id, "newest"))).json; expect(r).toMatchObject({ together: false, game: { draft: { release: our("flappy")!.release }, own: { moved: false }, changed: false } });
    expect(r.game.drafts.map((x: any) => x.release)).toContain(mine);
    await mum.b.post(at(g.id, "back"), { release: mine }); expect((await put(g.id, mine)).json).toEqual({ error: "moved" });
  });
  it("a published version stays on the site until git has taken it in; from then on git's newest is", () => {
    const a = { flappy: { id: "a".repeat(12), release: "P" } };
    expect(head("flappy", "G", a, {})).toBe("P"); expect(head("flappy", "G2", a, {})).toBe("P"); expect(head("flappy", "G3", a, { flappy: "P" })).toBe("G3"); expect(head("flappy", "G", {}, {})).toBe("G");
  });
});
it("together: what only one side changed is taken, also files that came and went", () => {
  const s = (t: Record<string, string>, a: [string, string][] = []) => ({ text: new Map(Object.entries(t)), assets: a.map(([path, sha]) => ({ path, sha, bytes: 1 })) }), base = s({ a: "1\n2\n3\n4\n5", b: "x" }, [["p.png", "1"]]);
  const r = together(s({ a: "0\n2\n3\n4\n5", b: "x", c: "new" }, [["p.png", "2"]]), base, s({ a: "1\n2\n3\n4\n9" }, [["p.png", "1"], ["q.png", "3"]]))!;
  expect(Object.fromEntries(r.text)).toEqual({ a: "0\n2\n3\n4\n9", c: "new" }); expect(r.assets.map((x) => x.path + x.sha)).toEqual(["p.png2", "q.png3"]);
  expect(together(s({ a: "7", b: "x" }), base, s({ a: "8", b: "x" }))).toBeNull(); expect(together(s({ b: "x" }, [["p.png", "5"]]), base, s({ a: "1\n2\n3\n4\n5", b: "x" }, [["p.png", "6"]]))).toBeNull();
});
