// Hands out a studio game's files, only on the host that serves games: /arcade/_g/d/<token>/<path> is a draft (the token is signed and ends),
// /arcade/_g/p/<id>/<release>/<path> the version that is on the site at this moment, asked every time, so taking it down works at once.
// The browser gets the same policy as for every other game, and treats the files as belonging to no site at all.
import { MADE_POLICY, PLAY_HOST, POLICY_HEADER, SITE } from "../arcade-policy";
import type { KV } from "../family/kv";
import { signToken, verifyToken } from "../family/token";
import { getFiles, typeOf } from "./files";
import { getGame, liveVersion } from "./games";

export const FOLDER = "/arcade/_g", DRAFT_SEC = 2 * 3600;
const KIND = "studiodraft";
export const draftToken = (id: string, release: string, d: { secret: string; now: number }) => signToken(KIND, `${id}.${release}`, d.secret, Math.floor(d.now / 1000));
export const publishedPath = (id: string, release: string, file: string) => `${FOLDER}/p/${id}/${release}/${file}`;
/** Tells the studio page what the browser said while a draft ran. Only in drafts: a published game is served as it was checked. */
const WATCH = '<script src="/arcade/_sdk/studio-try.js"></script>';
export const watched = (html: string) => (/<head(?:\s[^>]*)?>/i.test(html) ? html.replace(/<head(?:\s[^>]*)?>/i, (m) => m + WATCH) : /^\s*<!doctype[^>]*>/i.test(html) ? html.replace(/^\s*<!doctype[^>]*>/i, (m) => m + WATCH) : WATCH + html);

export interface Served { status: number; body: string; headers: Record<string, string> }
const gone = (): Served => ({ status: 404, body: "Not here", headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
export async function serve(path: string, d: { kv: KV; secret: string; now: number; framedBy?: string }): Promise<Served> {
  const [kind, a = "", ...rest] = path.split("/");
  let id: string, release: string, file: string;
  if (kind === "d") {
    const t = verifyToken(KIND, a, d.secret, Math.floor(d.now / 1000), DRAFT_SEC);
    if (!t) return gone();
    [id, release] = t.split(".") as [string, string]; file = rest.join("/");
    if (!(await getGame(d.kv, id))) return gone();
  } else if (kind === "p") {
    id = a; release = rest[0] ?? ""; file = rest.slice(1).join("/");
    if (liveVersion(await getGame(d.kv, id))?.release !== release) return gone();
  } else return gone();
  const type = typeOf(file), f = type && file !== "game.json" && (await getFiles(d.kv, id, release))?.find((x) => x.path === file);
  if (!type || !f) return gone();
  return {
    status: 200, body: kind === "d" && type.startsWith("text/html") ? watched(f.text) : f.text,
    headers: {
      "content-type": type, "cache-control": "no-store", "access-control-allow-origin": "*", "x-content-type-options": "nosniff", "x-robots-tag": "noindex", "referrer-policy": "no-referrer",
      [POLICY_HEADER]: d.framedBy ? MADE_POLICY.replace(SITE, d.framedBy) : MADE_POLICY,
    },
  };
}
/** Never on the site's own host, where the family's cookies are; and never as a page by itself. */
export const servedHere = (host: string | null, dest: string | null, local: boolean) => (local || host === PLAY_HOST) && dest !== "document";
