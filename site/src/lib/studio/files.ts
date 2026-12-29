// A studio game's files: text only, packed small, named by what is in them (arcade-release.ts), so a version can never change.
import { gunzipSync, gzipSync } from "node:zlib";
import { checkBundle, type Finding } from "../bundle-check";
import { releaseOf, RELEASE, type Files } from "../arcade-release";
import { parseManifest, type ArcadeGame } from "../arcade-manifest";
import type { KV } from "../family/kv";
import type { Limits } from "./access";

export interface TextFile { path: string; text: string }
export const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const TYPE: Record<string, string> = {
  html: "text/html; charset=utf-8", js: "text/javascript; charset=utf-8", mjs: "text/javascript; charset=utf-8", css: "text/css; charset=utf-8", json: "application/json",
  txt: "text/plain; charset=utf-8", svg: "image/svg+xml", gltf: "model/gltf+json", fnt: "text/plain; charset=utf-8", atlas: "text/plain; charset=utf-8",
};
export const typeOf = (path: string) => TYPE[/\.([a-z0-9]+)$/i.exec(path)?.[1]?.toLowerCase() ?? ""];

const key = (game: string, release: string) => `studio:files:${game}:${release}`;
export const asFiles = (list: TextFile[]): Files => new Map(list.map((f) => [f.path, Buffer.from(f.text, "utf8")]));

/** Only the shape and the size: whether it is a good game is the check's business. A string is what is wrong, in words for Game Maker. */
export function readList(v: unknown, l: Limits): TextFile[] | string {
  if (!Array.isArray(v) || !v.length) return "files: give the whole game, as a list of {path, text}";
  if (v.length > l.files) return `${v.length} files; at most ${l.files}`;
  const out: TextFile[] = [], seen = new Set<string>(); let bytes = 0;
  for (const f of v as Partial<TextFile>[]) {
    if (typeof f?.path !== "string" || typeof f.text !== "string" || !f.path || f.path.length > 120) return "every file needs a path and a text";
    if (seen.has(f.path)) return `${f.path} is in the list twice`;
    seen.add(f.path); bytes += Buffer.byteLength(f.text); out.push({ path: f.path, text: f.text });
  }
  if (bytes > l.bytes) return `the game is ${Math.ceil(bytes / 1000)} KB; at most ${Math.floor(l.bytes / 1000)} KB in all`;
  return out;
}
/** Every `old` is in its file exactly once, or nothing changes. */
export function applyEdits(files: TextFile[], edits: unknown): TextFile[] | string {
  if (!Array.isArray(edits) || !edits.length || edits.length > 200) return "edits: a list of {path, old, new}, at most 200";
  const next = files.map((f) => ({ ...f }));
  for (const [i, e] of (edits as { path?: unknown; old?: unknown; new?: unknown }[]).entries()) {
    if (typeof e?.path !== "string" || typeof e.old !== "string" || typeof e.new !== "string" || !e.old) return `edit ${i + 1}: needs path, old and new`;
    const f = next.find((x) => x.path === e.path);
    if (!f) return `edit ${i + 1}: there is no ${e.path.slice(0, 80)}. To add a file, send the whole game with page_tryGame`;
    const parts = f.text.split(e.old);
    if (parts.length !== 2) return `edit ${i + 1}: "old" is in ${f.path} ${parts.length - 1} times, and must be there exactly once. Nothing was changed`;
    f.text = parts.join(e.new);
  }
  return next;
}

const say = (f: Finding) => `${[f.file, f.line].filter(Boolean).join(":")}${f.file ? ": " : ""}${f.why}`;
export interface Checked { release: string; errors: string[]; look: string[]; entry: ArcadeGame | null }
/** The site's own check, the one every game from outside gets, and what only the studio asks. */
export function check(files: Files, slug: string): Checked {
  const r = checkBundle(files, slug), errors = r.refused.map(say);
  let entry: ArcadeGame | null = null;
  if (!errors.length) {
    const b = parseManifest(JSON.parse(files.get("game.json")!.toString("utf8")), slug);
    entry = b.entries[0]!;
    if (b.entries.length > 1) errors.push("game.json: one game here has one entry");
    if (entry.players?.online) errors.push("game.json: a game made here cannot be played online");
    if (entry.path !== "index.html") errors.push('game.json: "path" is "index.html" for a game made here');   // so an open page can go to a new version
    for (const p of files.keys()) if (!typeOf(p)) errors.push(`${p}: text files only (html, js, css, json, svg)`);
  }
  return { release: r.release, errors: errors.slice(0, 30), look: [...new Set(r.look.map(say))].slice(0, 30), entry };
}

export async function putFiles(kv: KV, game: string, list: TextFile[]): Promise<string> {
  const release = releaseOf(asFiles(list));
  await kv.set(key(game, release), { z: gzipSync(JSON.stringify(list), { level: 9 }).toString("base64") }, { nx: true });
  return release;
}
/** Null when they are not there, or are not what their name says. */
export async function getFiles(kv: KV, game: string, release: string | undefined): Promise<TextFile[] | null> {
  if (!release || !RELEASE.test(release)) return null;
  const v = await kv.get<{ z: string }>(key(game, release));
  if (!v) return null;
  const list = JSON.parse(gunzipSync(Buffer.from(v.z, "base64")).toString("utf8")) as TextFile[];
  return releaseOf(asFiles(list)) === release ? list : null;
}
export const dropFiles = (kv: KV, game: string, release: string) => kv.del(key(game, release));
