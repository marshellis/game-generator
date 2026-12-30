// The site's own games that a family changed in the studio (docs/studio.md "One game, one history"). Their newest version is on the site before
// it is in git, so whoever changes such a game here takes that version in first:
//   npm run studio                what is on the site from the studio and not in this checkout
//   npm run studio -- pull <game> puts it in the game's folder and writes down that git has it; then make your own change, and commit both
//   npm run studio -- check       (CI, with BASE=<commit>) refuses a change to such a game that has not taken it in
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readFolder, releaseOf } from "../src/lib/arcade-release.ts";

const ROOT = fileURLToPath(new URL("..", import.meta.url)), TAKEN = path.join(ROOT, "src/data/studio-merged.json");
const SITE = process.env.SITE_URL ?? "https://games.marshellis.com", PLAY = process.env.PLAY_URL ?? "https://play.marshellis.com";
const inside = (p) => typeof p === "string" && /^[A-Za-z0-9_][A-Za-z0-9_ ./-]*$/.test(p) && !p.split("/").some((x) => x === "" || x.startsWith("."));

/** The games whose studio version this checkout has not taken in. */
export function missing(ahead, taken, releaseIn) { return Object.keys(ahead).filter((b) => taken[b] !== ahead[b].release && releaseIn(b) !== ahead[b].release); }
/** The studio's version of a game, whole and unchanged, or an error. */
export async function fetchVersion(a, get = fetch, play = PLAY) {
  if (!/^\/arcade\/_g\/p\/[a-f0-9]{12}\/[a-f0-9]{64}\/$/.test(a.at) || !Array.isArray(a.files) || a.files.length > 500 || !a.files.every(inside)) throw new Error("the site's answer is not what it should be");
  const files = new Map(await Promise.all(a.files.map(async (p) => {
    const r = await get(`${play}${a.at}${p.split("/").map(encodeURIComponent).join("/")}`, { signal: AbortSignal.timeout(20_000) });
    if (!r.ok) throw new Error(`${p}: ${r.status}`);
    return [p, Buffer.from(await r.arrayBuffer())];
  })));
  if (releaseOf(files) !== a.release) throw new Error("not the files it is named after");
  return files;
}
const folder = (b) => path.join(ROOT, "public/arcade", b), releaseIn = (b) => (fs.existsSync(folder(b)) ? releaseOf(readFolder(folder(b))) : null);
const git = (...a) => execFileSync("git", a, { cwd: ROOT, stdio: ["ignore", "pipe", "pipe"] }).toString();
const sameAs = (base, b) => { try { git("diff", "--quiet", base, "HEAD", "--", folder(b)); return true; } catch { return false; } };

async function main([what, game]) {
  let ahead;
  try { const r = await fetch(`${SITE}/api/studio-ahead`, { signal: AbortSignal.timeout(15_000) }); if (!r.ok) throw new Error(String(r.status)); ahead = await r.json(); }
  // Not a reason to stop anybody: the site goes on showing the studio's version until git has it, whatever is merged.
  catch (e) { console.log(`studio: the site did not say what it has (${e.message})`); process.exit(what === "pull" ? 1 : 0); }
  const taken = JSON.parse(fs.readFileSync(TAKEN, "utf8")), todo = missing(ahead, taken, releaseIn);
  if (what === "pull") {
    if (!ahead[game]) { console.log(`studio: ${game} has no version from the studio`); return; }
    if (!todo.includes(game)) { console.log(`studio: ${game}: this checkout has it already`); return; }
    if (git("status", "--porcelain", "--", folder(game)).trim() || releaseIn(game) !== ahead[game].inGit) { console.error(`studio: ${game} here is not the version the studio's came from (${ahead[game].inGit}). Start from the newest main with nothing changed in that folder, pull, then make your change.`); process.exit(1); }
    const files = await fetchVersion(ahead[game]);
    fs.rmSync(folder(game), { recursive: true });
    for (const [p, b] of files) { const at = path.join(folder(game), p); fs.mkdirSync(path.dirname(at), { recursive: true }); fs.writeFileSync(at, b); }
    fs.writeFileSync(TAKEN, JSON.stringify({ ...taken, [game]: ahead[game].release }, null, 2) + "\n");
    console.log(`studio: ${game} is now the version from the studio. Commit it (its folder and src/data/studio-merged.json) before your own change.`); return;
  }
  const bad = what === "check" ? todo.filter((b) => !process.env.BASE || !sameAs(process.env.BASE, b)) : todo;
  for (const b of bad) console.log(`studio: ${b} has a newer version from the studio on the site (${SITE}/arcade/${b}/play). Take it in first: npm run studio -- pull ${b}`);
  if (!bad.length) console.log("studio: nothing to take in"); else if (what === "check") process.exit(1);
}
if (process.argv[1] === fileURLToPath(import.meta.url)) await main(process.argv.slice(2));
