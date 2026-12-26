// The big games' files come from outside git (scripts/games.mjs).
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, expect, it } from "vitest";
import { loadBundles } from "../src/lib/arcade-manifest";
import { builtFiles, readFolder } from "../src/lib/arcade-release";
// @ts-expect-error plain JS
import { assetOf, fetchGames, pack } from "../scripts/games.mjs";

let top: string, dir: string, state: string, shop: Map<string, Buffer>, asked: string[];
const say = (files: string | null) => fs.writeFileSync(path.join(dir, "big/game.json"), JSON.stringify({ source: files ? { files } : undefined }));
const put = (o: Record<string, string>) => { for (const [p, v] of Object.entries(o)) { fs.mkdirSync(path.dirname(path.join(dir, "big", p)), { recursive: true }); fs.writeFileSync(path.join(dir, "big", p), v); } };
const empty = () => { for (const e of fs.readdirSync(path.join(dir, "big"))) if (e !== "game.json") fs.rmSync(path.join(dir, "big", e), { recursive: true }); };
const here = () => Object.fromEntries([...readFolder(path.join(dir, "big"))].filter(([p]) => p !== "game.json").map(([p, d]) => [p, d.toString()]));
/** Builds, uploads, and empties the folder again. */
const publish = (o: Record<string, string>) => { empty(); put(o); const files = builtFiles(readFolder(path.join(dir, "big"))); shop.set(assetOf("big", files), fs.readFileSync(pack("big", files, top, dir))); empty(); return files; };
const go = () => fetchGames({ dir, state, log: () => {}, get: async (u: string) => { asked.push(u); const d = shop.get(u.split("/").at(-1)!); return d ? new Response(new Uint8Array(d)) : new Response("", { status: 404 }); } });
beforeEach(() => { top = fs.mkdtempSync(path.join(os.tmpdir(), "games-")); dir = path.join(top, "arcade"); state = path.join(top, "state.json"); fs.mkdirSync(path.join(dir, "big"), { recursive: true }); say(null); shop = new Map(); asked = []; });
afterEach(() => fs.rmSync(top, { recursive: true, force: true }));

it("fetches the build the label names, once, and the next one when the label changes", async () => {
  const one = publish({ "index.html": "1", "Build/a.data": "aaa" }), two = publish({ "index.html": "2" });
  say(one); expect(await go()).toEqual(["big"]); expect(here()).toEqual({ "index.html": "1", "Build/a.data": "aaa" });
  expect(await go()).toEqual([]); expect(asked).toHaveLength(1);
  say(two); expect(await go()).toEqual(["big"]); expect(here()).toEqual({ "index.html": "2" }); // nothing of the old one stays
  say(one); await go(); expect(here()["index.html"]).toBe("1");                                  // and back
});
it("never writes over a build somebody just copied in", async () => {
  say(publish({ "index.html": "1" })); await go(); put({ "index.html": "new" });
  await expect(go()).rejects.toThrow(/npm run label big/); expect(here()["index.html"]).toBe("new");
});
it("takes nothing that is not what the label names, and says when there is nothing", async () => {
  const one = publish({ "index.html": "1" }), two = publish({ "index.html": "2" });
  shop.set(assetOf("big", one), shop.get(assetOf("big", two))!);
  say(one); await expect(go()).rejects.toThrow(/not the build/); expect(here()).toEqual({});
  say("0".repeat(16)); await expect(go()).rejects.toThrow(/404/);
});
it("of every Unity and Godot game only game.json is in git", () => {
  const SITE = path.join(__dirname, ".."), big = loadBundles(path.join(SITE, "public/arcade")).filter((b) => b.engine !== "web").map((b) => b.id);
  const kept = execFileSync("git", ["ls-files", ...big.map((g) => `public/arcade/${g}`)], { cwd: SITE, encoding: "utf8" }).trim().split("\n");
  expect(kept.filter((f) => !f.endsWith("/game.json")), "npm run label <game> <checkout> takes care of this").toEqual([]);
});
