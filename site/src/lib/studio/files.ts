// A studio game's text files, packed small, and with its pictures and sounds (assets.ts) named by what is in them (arcade-release.ts), so a version can never change.
import { createHash } from "node:crypto";
import { gunzipSync, gzipSync } from "node:zlib";
import { checkBundle, type Finding } from "../bundle-check";
import { RELEASE, releaseNamed, type Files } from "../arcade-release";
import { parseManifest, type ArcadeGame } from "../arcade-manifest";
import type { KV } from "../family/kv";
import type { Limits } from "./access";
import { assetType, getAsset, type Asset } from "./assets";
import { FREE_WORDS, known, sameManifest, type Home } from "./ours";

export interface TextFile { path: string; text: string }
export const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const TYPE: Record<string, string> = {
  html: "text/html; charset=utf-8", js: "text/javascript; charset=utf-8", mjs: "text/javascript; charset=utf-8", css: "text/css; charset=utf-8", json: "application/json",
  txt: "text/plain; charset=utf-8", svg: "image/svg+xml", gltf: "model/gltf+json", fnt: "text/plain; charset=utf-8", atlas: "text/plain; charset=utf-8",
};
export const typeOf = (path: string) => TYPE[/\.([a-z0-9]+)$/i.exec(path)?.[1]?.toLowerCase() ?? ""];

const key = (game: string, release: string) => `studio:files:${game}:${release}`;
const sha = (text: string) => createHash("sha256").update(text, "utf8").digest("hex");
export const nameOf = (list: TextFile[], assets: Asset[]) => releaseNamed(new Map([...list.map((f) => [f.path, sha(f.text)] as const), ...assets.map((a) => [a.path, a.sha] as const)]));
/** The game as the check sees it. Null when a picture or a sound of it is gone. */
export async function whole(kv: KV, game: string, list: TextFile[], assets: Asset[]): Promise<Files | null> {
  const got = await Promise.all(assets.map((a) => getAsset(kv, game, a)));
  return got.some((b) => !b) ? null : new Map([...list.map((f) => [f.path, Buffer.from(f.text, "utf8")] as const), ...assets.map((a, i) => [a.path, got[i]!] as const)]);
}

/** Only the shape and the size: whether it is a good game is the check's business. A string is what is wrong, in words for Game Maker. */
export function readList(v: unknown, l: Limits): TextFile[] | string {
  if (!Array.isArray(v) || !v.length) return "files: give the whole game, as a list of {path, text}";
  if (v.length > l.files) return `${v.length} files; at most ${l.files}`;
  const out: TextFile[] = [], seen = new Set<string>(); let bytes = 0;
  for (const f of v as Partial<TextFile>[]) {
    if (typeof f?.path !== "string" || typeof f.text !== "string" || !f.path || f.path.length > 120) return "every file needs a path and a text";
    if (assetType(f.path.toLowerCase())) return `${f.path.slice(0, 80)}: pictures, sounds, fonts and models do not go in here. The maker adds them on the page, and they stay with the game`;
    if (seen.has(f.path)) return `${f.path} is in the list twice`;
    seen.add(f.path); bytes += Buffer.byteLength(f.text); out.push({ path: f.path, text: f.text });
  }
  if (bytes > l.bytes) return `the game is ${Math.ceil(bytes / 1000)} KB; at most ${Math.floor(l.bytes / 1000)} KB in all`;
  return out;
}
export interface Change { edits?: unknown; files?: unknown; remove?: unknown; /** The text stays: a picture or a sound was changed. */ same?: unknown }
/** Whole files first (new ones, or in place of what was there), then what goes, then the edits. Every `old` is in its file exactly once, or nothing changes. */
export function applyChange(files: TextFile[], { edits = [], files: whole = [], remove = [], same }: Change): TextFile[] | string {
  if (!Array.isArray(edits) || edits.length > 200) return "edits: a list of {path, old, new}, at most 200";
  if (!Array.isArray(whole) || !Array.isArray(remove)) return "files: a list of {path, text}; remove: a list of paths";
  if (!edits.length && !whole.length && !remove.length && same !== true) return "nothing to change: give edits (a list of {path, old, new}), files or remove";
  let next = files.map((f) => ({ ...f }));
  for (const f of whole as Partial<TextFile>[]) {
    if (typeof f?.path !== "string" || typeof f.text !== "string") return "every file needs a path and a text";
    const had = next.find((x) => x.path === f.path);
    if (had) had.text = f.text; else next.push({ path: f.path, text: f.text });
  }
  for (const p of remove) if (!next.some((f) => f.path === p)) return `remove: there is no ${String(p).slice(0, 80)}`;
  next = next.filter((f) => !remove.includes(f.path));
  for (const [i, e] of (edits as { path?: unknown; old?: unknown; new?: unknown }[]).entries()) {
    if (typeof e?.path !== "string" || typeof e.old !== "string" || typeof e.new !== "string" || !e.old) return `edit ${i + 1}: needs path, old and new`;
    const f = next.find((x) => x.path === e.path);
    if (!f) return `edit ${i + 1}: there is no ${e.path.slice(0, 80)}. To add a file, give it in "files"`;
    const parts = f.text.split(e.old);
    if (parts.length !== 2) return `edit ${i + 1}: "old" is in ${f.path} ${parts.length - 1} times, and must be there exactly once. Nothing was changed`;
    f.text = parts.join(e.new);
  }
  return next;
}

/** What Game Maker gets to read: a big game would fill its head, so past this many characters a file comes as its name and size, to be asked for by path. */
export const READ = { all: 200_000, asked: 1_000_000 };
export function forReading(files: TextFile[], paths: unknown): ({ path: string; text: string } | { path: string; bytes: number })[] {
  const asked = Array.isArray(paths) && paths.length ? paths : null; let room = asked ? READ.asked : READ.all;
  const out = new Map<string, string | null>();
  // Small ones first, so that one big file does not hide all the others.
  for (const f of files.filter((x) => !asked || asked.includes(x.path)).sort((a, b) => a.text.length - b.text.length)) { const fits = f.text.length <= room; if (fits) room -= f.text.length; out.set(f.path, fits ? f.text : null); }
  return files.filter((f) => out.has(f.path)).map((f) => { const text = out.get(f.path)!; return text === null ? { path: f.path, bytes: Buffer.byteLength(f.text) } : { path: f.path, text }; });
}

const say = (f: Finding) => `${[f.file, f.line].filter(Boolean).join(":")}${f.file ? ": " : ""}${f.why}`;
export interface Checked { release: string; errors: string[]; look: string[]; entry: ArcadeGame | null }
/** The site's own check, the one every game from outside gets, and what only the studio asks. */
export function check(files: Files, slug: string, home?: Home): Checked {
  const r = checkBundle(files, slug), errors = r.refused.filter((f) => !home?.known.includes(known(f))).map(say);
  if (home && !errors.length && !sameManifest(home, files.get("game.json")!.toString("utf8"))) errors.push(`game.json: in this game only ${FREE_WORDS} can change here. Leave the rest as it was`);
  let entry: ArcadeGame | null = null;
  if (!errors.length) {
    const b = parseManifest(JSON.parse(files.get("game.json")!.toString("utf8")), slug);
    entry = b.entries[0]!;
    if (home) return { release: r.release, errors, look: [...new Set(r.look.map(say))].slice(0, 30), entry };
    if (b.entries.length > 1) errors.push("game.json: one game here has one entry");
    if (entry.players?.online && !entry.together) errors.push('game.json: a game made here is played online with "together" and mg.playTogether() only');
    if (entry.boards.length > 4 || entry.boards.some((x) => x.pairs)) errors.push("game.json: a game made here has at most 4 boards, and none for pairs");
    if (entry.path !== "index.html") errors.push('game.json: "path" is "index.html" for a game made here');   // so an open page can go to a new version
    for (const p of files.keys()) if (!typeOf(p) && !assetType(p)) errors.push(`${p}: a game made here cannot have this kind of file`);
  }
  return { release: r.release, errors: errors.slice(0, 30), look: [...new Set(r.look.map(say))].slice(0, 30), entry };
}

export async function putFiles(kv: KV, game: string, list: TextFile[], assets: Asset[]): Promise<string> {
  const release = nameOf(list, assets);
  await kv.set(key(game, release), { z: gzipSync(JSON.stringify(list), { level: 9 }).toString("base64") }, { nx: true });
  return release;
}
/** Null when they are not there, or are not (with that version's pictures and sounds) what their name says. */
export async function getFiles(kv: KV, { id: game, held }: { id: string; held?: Record<string, Asset[]> }, release: string | undefined): Promise<TextFile[] | null> {
  if (!release || !RELEASE.test(release)) return null;
  const v = await kv.get<{ z: string }>(key(game, release));
  if (!v) return null;
  const list = JSON.parse(gunzipSync(Buffer.from(v.z, "base64")).toString("utf8")) as TextFile[];
  return nameOf(list, held?.[release] ?? []) === release ? list : null;
}
export const dropFiles = (kv: KV, game: string, release: string) => kv.del(key(game, release));
