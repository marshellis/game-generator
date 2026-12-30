// Releases of isolated games: named after their contents, brought along from the live site only when they are what they say, pointed at by the
// server, and stopped by it. The page's side of it is in sim/game-state.sim.test.ts.
import { afterEach, describe, expect, it } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { KEEP, readFolder, releaseOf } from "../src/lib/arcade-release";
import { answerFor, changeGame, forgetGameState, gameState, listGames, type LiveGame } from "../src/lib/game-state";
import { memoryKV } from "../src/lib/family/kv";
import { build } from "../scripts/releases.mjs";

const files = (o: Record<string, string>) => new Map(Object.entries(o).map(([k, v]) => [k, Buffer.from(v)]));
const dirs: string[] = []; const temp = () => { const d = fs.mkdtempSync(path.join(os.tmpdir(), "rel-")); dirs.push(d); return d; };
afterEach(() => { forgetGameState(); dirs.splice(0).forEach((d) => fs.rmSync(d, { recursive: true })); });

describe("the name of a release", () => {
  it("changes with any byte, name or extra file, and not with the order", () => {
    const a = releaseOf(files({ "index.html": "x", "b.js": "y" }));
    expect(a).toMatch(/^[a-f0-9]{64}$/); expect(releaseOf(files({ "b.js": "y", "index.html": "x" }))).toBe(a);
    for (const o of [{ "index.html": "x ", "b.js": "y" }, { "index.html": "x", "c.js": "y" }, { "index.html": "x" }, { "index.html": "y", "b.js": "x" }]) expect(releaseOf(files(o as never))).not.toBe(a);
  });
  it("a link in a game's folder is refused: it could point anywhere", () => {
    const d = temp(); fs.writeFileSync(path.join(d, "a"), "1"); expect(readFolder(d).size).toBe(1);
    fs.symlinkSync("/etc/hostname", path.join(d, "b")); expect(() => readFolder(d)).toThrow(/link/);
  });
});

describe("a production build", () => {
  /** A site whose build output is `dir`. `lie` changes what it sends. */
  const site = (dir: string, lie: (p: string, b: Buffer) => Buffer = (_, b) => b) => async (u: string) => {
    const p = decodeURIComponent(new URL(u).pathname), f = path.join(dir, p);
    return fs.existsSync(f) ? new Response(new Uint8Array(lie(p, fs.readFileSync(f)))) : new Response("no", { status: 404 });
  };
  const game = (dir: string, text: string) => { fs.mkdirSync(path.join(dir, "blast/art"), { recursive: true }); fs.writeFileSync(path.join(dir, "blast/index.html"), text); fs.writeFileSync(path.join(dir, "blast/art/a.png"), "p"); };
  const bundles = [{ id: "blast", isolated: true }, { id: "old", isolated: false }] as never;
  const run = (dir: string, out: string, get: unknown, from = "https://play.example") => build({ from, out, dir, bundles, get: get as typeof fetch, log: () => {} });

  it("keeps the last releases by asking the live site, newest first, and no more than it should", async () => {
    let live = temp(); const seen: string[] = [];
    for (let i = 0; i < KEEP + 2; i++) {
      const src = temp(), out = temp(); game(src, `version ${i}`);
      const index = await run(src, out, site(live)); live = out; seen.unshift(index.blast[0].release);
      expect(index.blast.map((r: any) => r.release)).toEqual(seen.slice(0, KEEP)); expect(Object.keys(index)).toEqual(["blast"]);
    }
    for (const r of seen.slice(0, KEEP)) expect(releaseOf(readFolder(path.join(live, "arcade/_r/blast", r)))).toBe(r);
  });
  it("leaves out an older release that is not what its name says, or that names a file outside its folder", async () => {
    const one = temp(), src = temp(), src2 = temp(); game(src, "one"); game(src2, "two"); await run(src, one, site(temp()));
    const changed = site(one, (p, b) => (p.endsWith("a.png") ? Buffer.from("other") : b));
    expect((await run(src2, temp(), changed)).blast).toHaveLength(1);
    for (const bad of ["../../x", "/etc/passwd", "a/../../b", ".env", "a//b"]) {
      const evil = async (u: string) => (u.endsWith("index.json") ? Response.json({ blast: [{ release: "ab".repeat(32), files: [bad] }] }) : new Response("x"));
      expect((await run(src2, temp(), evil)).blast, bad).toHaveLength(1);
    }
  });
  it("still builds when the site does not answer or knows no releases", async () => {
    const src = temp(); game(src, "one");
    for (const get of [async () => { throw new Error("down"); }, async () => new Response("no", { status: 404 }), async () => Response.json({ blast: "x" })]) expect((await run(src, temp(), get)).blast).toHaveLength(1);
  });
});

describe("what the server says about a game", () => {
  const A = "aa".repeat(32), B = "bb".repeat(32);
  const games: LiveGame[] = [{ slug: "blast", bundle: "blast", releases: [B, A] }, { slug: "pack", bundle: "pack", releases: [] }, { slug: "one", bundle: "pack", releases: [] }];
  it("stops one game, or a whole folder, and starts it again", async () => {
    const kv = memoryKV(); const say = async (slug: string, now = 0) => answerFor(slug, await gameState(kv, now), games);
    expect(await say("one")).toEqual({}); expect(await say("nope")).toBeNull();
    await changeGame({ action: "stop", game: "one" }, kv, 5, games); expect(await say("one")).toEqual({ stopped: true }); expect(await say("pack")).toEqual({});
    await changeGame({ action: "stop", game: "pack" }, kv, 5, games); await changeGame({ action: "start", game: "one" }, kv, 5, games); expect(await say("one")).toEqual({ stopped: true });
    await changeGame({ action: "start", game: "pack" }, kv, 5, games); expect(await say("one")).toEqual({});
  });
  it("goes back to a release this deployment holds, and to nothing else", async () => {
    const kv = memoryKV(); const go = (release: unknown, game = "blast") => changeGame({ action: "live", game, release }, kv, 1, games);
    expect((await go(A)).status).toBe(200); expect(answerFor("blast", await gameState(kv, 0), games)).toEqual({ release: A }); expect(listGames(await gameState(kv, 0), games)[0].live).toBe(A);
    for (const bad of ["cc".repeat(32), "../x", 1, null, undefined]) expect((await go(bad)).status).toBe(400);
    expect((await go(A, "pack")).status).toBe(400); expect((await go(A, "zed")).status).toBe(400); expect((await changeGame({ action: "zed", game: "blast" }, kv, 1, games)).status).toBe(400);
    // a later deployment no longer holds it: the page gets the newest
    expect(answerFor("blast", await gameState(kv, 0), [{ ...games[0], releases: [B] }])).toEqual({});
    await go("newest"); expect(answerFor("blast", await gameState(kv, 0), games)).toEqual({});
  });
  it("another server hears of it within ten seconds, and a store that is down stops no game", async () => {
    const kv = memoryKV(); let down = false, reads = 0; const k = { ...kv, get: async <T,>(x: string) => { reads++; if (down) throw new Error("down"); return kv.get<T>(x); } };
    await gameState(k, 1000); await gameState(k, 9000); expect(reads).toBe(3);   // three records, each once
    await kv.set("games:state", { stopped: { one: 1 }, live: {} });
    expect(answerFor("one", await gameState(k, 11_500), games)).toEqual({ stopped: true });
    down = true; expect(answerFor("one", await gameState(k, 60_000), games)).toEqual({ stopped: true }); forgetGameState(); expect(answerFor("one", await gameState(k, 60_000), games)).toEqual({});
  });
});
