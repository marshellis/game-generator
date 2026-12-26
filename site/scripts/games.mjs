// The files of our big games are not in git: a game.json says which build it is ("source.files", written by `npm run label`), and the build
// itself is a download on this repository's GitHub release "game-builds". This puts them in public/arcade/<game>/. `npm ci` runs it, and so
// does `npm run build`; by hand after pulling: `npm run games`. A download is used only if its files are the ones the label names.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { builtFiles, readFolder } from "../src/lib/arcade-release.ts";

const SITE = fileURLToPath(new URL("..", import.meta.url));
export const RELEASE_TAG = "game-builds", assetOf = (game, files) => `${game}-${files}.tar.gz`;
const FROM = `https://github.com/marshellis/game-generator/releases/download/${RELEASE_TAG}`;

async function download(url, get) {
  for (let i = 1; ; i++) {
    try {
      const r = await get(url, { signal: AbortSignal.timeout(120_000) });
      if (r.ok) return Buffer.from(await r.arrayBuffer());
      if (r.status === 404 || i === 3) throw Object.assign(new Error(`${url}: ${r.status}`), { final: true });
    } catch (e) { if (e.final || i === 3) throw e; }
    await new Promise((r) => setTimeout(r, 1000 * i));
  }
}

/** Returns the games it fetched. `state` remembers what it put where, so that a build somebody just copied in is never written over. */
export async function fetchGames({ dir = path.join(SITE, "public/arcade"), state = path.join(SITE, ".games.json"), get = fetch, log = console.log } = {}) {
  let put = {}; try { put = JSON.parse(fs.readFileSync(state, "utf8")); } catch { /* the first time */ }
  const wanted = [];
  for (const game of fs.readdirSync(dir)) {
    const at = path.join(dir, game), file = path.join(at, "game.json");
    if (!fs.existsSync(file)) continue;
    const files = JSON.parse(fs.readFileSync(file, "utf8")).source?.files;
    if (!files) continue;
    const here = readFolder(at), is = builtFiles(here);
    if (is === files) { put[game] = files; continue; }
    if (here.size > 1 && is !== put[game]) throw new Error(`${game}: the files here are not the build its game.json names. A new build: npm run label ${game} <checkout>. Not meant: empty the folder except game.json, and npm run games`);
    wanted.push({ game, at, files });
  }
  const one = async ({ game, at, files }) => {
    const data = await download(`${FROM}/${assetOf(game, files)}`, get), tmp = fs.mkdtempSync(path.join(os.tmpdir(), "game-"));
    try {
      execFileSync("tar", ["-xzf", "-", "-C", tmp], { input: data, maxBuffer: 1 << 30 });
      const got = readFolder(tmp);
      if (got.has("game.json") || builtFiles(got) !== files) throw new Error(`${game}: the download is not the build its game.json names`);
      for (const e of fs.readdirSync(at)) if (e !== "game.json") fs.rmSync(path.join(at, e), { recursive: true });
      for (const [p, d] of got) { fs.mkdirSync(path.dirname(path.join(at, p)), { recursive: true }); fs.writeFileSync(path.join(at, p), d); }
      put[game] = files; log(`games: ${game} ${files}`);
    } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
  };
  const queue = [...wanted];
  try { await Promise.all([1, 2, 3, 4].map(async () => { for (let w; (w = queue.shift());) await one(w); })); } finally { fs.writeFileSync(state, JSON.stringify(put)); }
  return wanted.map((w) => w.game).sort();
}

/** Packs a labelled game for the release. Returns the file. */
export function pack(game, files, to, dir = path.join(SITE, "public/arcade")) {
  const out = path.join(to, assetOf(game, files)), names = fs.readdirSync(path.join(dir, game)).filter((n) => n !== "game.json").sort();
  execFileSync("tar", ["-czf", out, "-C", path.join(dir, game), ...names]);
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try { const got = await fetchGames(); if (!got.length) console.log("games: all here"); } catch (e) { console.error(`games: ${e.message}`); process.exit(1); }
}
