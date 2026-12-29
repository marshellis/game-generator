/**
 * A RELEASE is a game's folder at one moment, named by what is in it: change one byte and the name changes. An `isolated` game (game.json) is
 * served from /arcade/_r/<bundle>/<release>/, which never changes and so may be cached for ever. Which release is live is a pointer the
 * server holds (game-state.ts), so going back is one write, not a deploy.
 *
 * Only isolated games: they keep nothing in the browser under their own address (they save through the page, mg.save()). A game that does
 * would lose its saves if its address changed, above all Unity ones, which name their storage after it.
 * Plain types and node: imports only: Node runs this file as it is (scripts/releases.mjs, vite.shared.mjs).
 */
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

export const RELEASE = /^[a-f0-9]{64}$/;
/** One deployment holds this many releases of a game: the current one and the ones it can go back to. */
export const KEEP = 4;
export type Files = Map<string, Buffer>;

export function readFolder(dir: string): Files {
  const out: Files = new Map();
  for (const e of fs.readdirSync(dir, { recursive: true, withFileTypes: true })) {
    if (e.isSymbolicLink()) throw new Error(`${e.name} is a link: a game holds files only`);
    if (e.isFile()) { const at = path.join(e.parentPath, e.name); out.set(path.relative(dir, at).split(path.sep).join("/"), fs.readFileSync(at)); }
  }
  return out;
}
/** The name of these files: their paths and contents, in a fixed order. */
export function releaseOf(files: Files): string {
  return releaseNamed(new Map([...files].map(([p, f]) => [p, createHash("sha256").update(f).digest("hex")])));
}
/** The same name, from each file's own SHA-256. */
export function releaseNamed(hashes: Map<string, string>): string {
  const h = createHash("sha256");
  for (const p of [...hashes.keys()].sort()) h.update(`${p}\0${hashes.get(p)!}\n`);
  return h.digest("hex");
}
/** What was built, without game.json, which is written here: `source.files` in it (scripts/label.mjs). */
export function builtFiles(files: Files): string {
  const built = new Map(files); built.delete("game.json");
  return releaseOf(built).slice(0, 16);
}
export const releasePath = (bundle: string, release: string) => `/arcade/_r/${bundle}/${release}`;
/** /arcade/_r/index.json: every release a deployment holds, newest first, with its files. The next build brings the older ones along. */
export type ReleaseIndex = Record<string, { release: string; files: string[] }[]>;
