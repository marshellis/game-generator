// Hands out a studio game's files, only on the host that serves games: /arcade/_g/d/<token>/<path> is a draft (the token is signed and ends),
// /arcade/_g/p/<id>/<release>/<path> the version that is on the site at this moment, /arcade/_g/l/<id>.<word>/<release>/<path> the one the family's
// link plays. Both are asked every time, so taking it down or ending the link works at once.
// The browser gets the same policy as for every other game, and treats the files as belonging to no site at all.
import { MADE_POLICY, PLAY_HOST, POLICY_HEADER, SITE } from "../arcade-policy";
import type { KV } from "../family/kv";
import { signToken, verifyToken } from "../family/token";
import { assetType, getAsset } from "./assets";
import { getFiles, typeOf } from "./files";
import { getGame, linkVersion, liveVersion } from "./games";

export const FOLDER = "/arcade/_g", DRAFT_SEC = 2 * 3600;
const KIND = "studiodraft";
export const draftToken = (id: string, release: string, d: { secret: string; now: number }) => signToken(KIND, `${id}.${release}`, d.secret, Math.floor(d.now / 1000));
/** The pictures and sounds of the game now, in a version or not yet: `d/<token>/<path>`, like a draft. */
export const NOW = "now";
export const publishedPath = (id: string, release: string, file: string) => `${FOLDER}/p/${id}/${release}/${file}`;
export const linkPath = (id: string, word: string, release: string, file: string) => `${FOLDER}/l/${id}.${word}/${release}/${file}`;
/** Tells the studio page what the browser said while a draft ran. Only in drafts: a published game is served as it was checked. */
const WATCH = '<script src="/arcade/_sdk/studio-try.js"></script>';
export const watched = (html: string) => (/<head(?:\s[^>]*)?>/i.test(html) ? html.replace(/<head(?:\s[^>]*)?>/i, (m) => m + WATCH) : /^\s*<!doctype[^>]*>/i.test(html) ? html.replace(/^\s*<!doctype[^>]*>/i, (m) => m + WATCH) : WATCH + html);
/**
 * Safari says only "Script error." about a script inside the page of a locked-in game, and Game Maker could not mend anything with that. So in a
 * draft for Safari each such script comes as a file of its own (`index.html~0.js`), which it does speak about. Same scripts, same order.
 */
const INLINE = /<script((?:\s[^>]*)?)>([\s\S]*?)<\/script\s*>/gi, CODE = /^(?:|module|text\/javascript|application\/javascript)$/i;
const isCode = (attrs: string) => !/\ssrc\s*=/i.test(attrs) && CODE.test(/\stype\s*=\s*["']?([^"'\s>]*)/i.exec(attrs)?.[1] ?? "");
export const spokenAbout = (html: string, file: string) => { let n = 0; return html.replace(INLINE, (all, attrs: string) => (isCode(attrs) ? `<script${attrs} src="${file.split("/").at(-1)}~${n++}.js" crossorigin></script>` : all)); };
const scriptOf = (html: string, n: number) => [...html.matchAll(INLINE)].filter((m) => isCode(m[1]!))[n]?.[2];
export const hidesErrors = (agent: string | null) => /AppleWebKit\//.test(agent ?? "") && !/Chrom(?:e|ium)\//.test(agent ?? "");

/** Safari plays a sound only from a server that can send a part of it. */
function piece(b: Buffer, headers: Record<string, string>, range?: string | null): Served {
  const m = /^bytes=(\d*)-(\d*)$/.exec(range ?? ""), all = b.length;
  if (!m || (!m[1] && !m[2])) return { status: 200, body: new Uint8Array(b), headers };
  const from = m[1] ? Number(m[1]) : Math.max(0, all - Number(m[2])), to = m[1] && m[2] ? Math.min(Number(m[2]), all - 1) : all - 1;
  if (from > to) return { status: 416, body: "", headers: { ...headers, "content-range": `bytes */${all}` } };
  return { status: 206, body: new Uint8Array(b.subarray(from, to + 1)), headers: { ...headers, "content-range": `bytes ${from}-${to}/${all}` } };
}

export interface Served { status: number; body: string | Uint8Array<ArrayBuffer>; headers: Record<string, string> }
const gone = (): Served => ({ status: 404, body: "Not here", headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
export async function serve(path: string, d: { kv: KV; secret: string; now: number; framedBy?: string; hidesErrors?: boolean; range?: string | null }): Promise<Served> {
  const [kind, a = "", ...rest] = path.split("/");
  let id: string, release: string, file: string, g;
  if (kind === "d") {
    const t = verifyToken(KIND, a, d.secret, Math.floor(d.now / 1000), DRAFT_SEC);
    if (!t) return gone();
    [id, release] = t.split(".") as [string, string]; file = rest.join("/");
    if (!(g = await getGame(d.kv, id))) return gone();
  } else if (kind === "p") {
    id = a; release = rest[0] ?? ""; file = rest.slice(1).join("/");
    if (liveVersion(g = await getGame(d.kv, id))?.release !== release) return gone();
  } else if (kind === "l") {
    const [who = "", word] = a.split("."); id = who; release = rest[0] ?? ""; file = rest.slice(1).join("/"); g = await getGame(d.kv, id);
    if (!word || g?.link?.word !== word || (await linkVersion(g, d.kv))?.release !== release) return gone();
  } else return gone();
  const headers = { "access-control-allow-origin": "*", "x-content-type-options": "nosniff", "x-robots-tag": "noindex", "referrer-policy": "no-referrer", [POLICY_HEADER]: d.framedBy ? MADE_POLICY.replace(SITE, d.framedBy) : MADE_POLICY };
  const asset = (release === NOW ? g!.assets : g!.held?.[release])?.find((x) => x.path === file), bytes = asset && (await getAsset(d.kv, id, asset));
  if (asset) return bytes ? piece(bytes, { ...headers, "content-type": assetType(file)!, "cache-control": "private, max-age=3600", "accept-ranges": "bytes" }, d.range) : gone();
  const part = kind === "d" && /^(.+\.html)~(\d{1,3})\.js$/.exec(file);
  if (part) file = part[1]!;
  const type = part ? typeOf("x.js") : typeOf(file), f = type && (file !== "game.json" || (g!.bundle && kind === "p")) && (await getFiles(d.kv, g!, release))?.find((x) => x.path === file);
  const body = !f ? undefined : part ? scriptOf(f.text, Number(part[2])) : kind === "d" && type.startsWith("text/html") ? watched(d.hidesErrors ? spokenAbout(f.text, file) : f.text) : f.text;
  if (!type || body === undefined) return gone();
  return {
    status: 200, body,
    headers: { ...headers, "content-type": type, "cache-control": "no-store" },
  };
}
/** Never on the site's own host, where the family's cookies are; and never as a page by itself. */
export const servedHere = (host: string | null, dest: string | null, local: boolean) => (local || host === PLAY_HOST) && dest !== "document";
