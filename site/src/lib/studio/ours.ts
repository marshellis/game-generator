// The site's own games in the studio (docs/studio.md "One game, one history"). Such a game lives in git. A family that made it can open it here:
// that makes a copy which remembers the release it started from. What they publish is on the site at once and waits to be brought into git
// (npm run studio:pull); a change that came through git meanwhile is never written over, and never lost: `base` and `head` have to be the same.
import { diff3Merge } from "node-diff3";
import type { FamilyDeps } from "../family/accounts";
import type { KV } from "../family/kv";
import { locked } from "../family/lock";
import { PLAY_HOST } from "../arcade-policy";
import { releaseOf, releasePath, type Files } from "../arcade-release";
import { checkBundle, type Finding } from "../bundle-check";
import { head, type Ahead } from "../game-state";
import type { Asset } from "./assets";

/** Every game on the site, from its game.json (vite.shared.mjs). `files`: only when the studio can open it; else `why` not. */
declare const __ARCADE_OURS__: Our[];
export interface Our { bundle: string; title: string; emoji: string; author: string; why?: "engine" | "server" | "built" | "older"; files?: string[]; release?: string }
export const OURS: Our[] = __ARCADE_OURS__;
export const our = (bundle: unknown) => OURS.find((o) => o.bundle === bundle);

// ---- whose they are: said by us (/api/admin/studio), kept in the database and never in git
const OWNED = "studio:ours", AHEAD = "studio:ahead";
type Owned = Record<string, string>;
const owned = async (kv: KV) => (await kv.get<Owned>(OWNED)) ?? {};
const changeOwned = (d: FamilyDeps, f: (o: Owned) => void) => locked("lock:studio:ours", d, async () => { const o = await owned(d.kv); f(o); if (Object.keys(o).length) await d.kv.set(OWNED, o); else await d.kv.del(OWNED); });
export const oursOf = async (hid: string, kv: KV): Promise<Our[]> => { const o = await owned(kv); return OURS.filter((x) => o[x.bundle] === hid); };
export const own = (hid: string, bundles: string[], d: FamilyDeps) => changeOwned(d, (o) => { for (const b of bundles) o[b] = hid; });
export const disown = (hid: string, d: FamilyDeps) => changeOwned(d, (o) => { for (const b of Object.keys(o)) if (o[b] === hid) delete o[b]; });

// ---- which version is on the site
export const aheadOf = async (kv: KV) => (await kv.get<Ahead>(AHEAD)) ?? {};
export const headOf = async (bundle: string, kv: KV) => head(bundle, our(bundle)?.release, await aheadOf(kv));
export const setAhead = (bundle: string, id: string, v: { release: string } | null, d: FamilyDeps) => locked("lock:studio:ahead", d, async () => {
  const all = await aheadOf(d.kv);
  if (v) all[bundle] = { id, release: v.release }; else if (all[bundle]?.id === id) delete all[bundle]; else return;
  if (Object.keys(all).length) await d.kv.set(AHEAD, all); else await d.kv.del(AHEAD);
});

// ---- its files, from the host that serves them
type Get = (path: string) => Promise<Buffer | null>;
const overTheNet: Get = async (p) => {
  const r = await fetch(((import.meta.env?.PUBLIC_ARCADE_ORIGIN as string | undefined) || `https://${PLAY_HOST}`).replace(/\/$/, "") + p, { signal: AbortSignal.timeout(15_000) });
  return r.ok ? Buffer.from(await r.arrayBuffer()) : null;
};
let get: Get = overTheNet;
export const setHome = (g?: Get) => { get = g ?? overTheNet; };
/** Null when a file did not come, or they are not the release they should be. */
export async function homeFiles(o: Our): Promise<Files | null> {
  if (!o.files || !o.release) return null;
  try {
    const got = await Promise.all(o.files.map(async (p) => [p, await get(`${releasePath(o.bundle, o.release!)}/${p.split("/").map(encodeURIComponent).join("/")}`)] as const));
    if (got.some(([, b]) => !b)) return null;
    const files: Files = new Map(got as [string, Buffer][]);
    return releaseOf(files) === o.release ? files : null;
  } catch { return null; }
}

// ---- what may change in it here
/** A game that was here before the check has things in it the check refuses. They may stay; nothing new of the kind may come in. */
export interface Home { known: string[]; manifest: string }
const FREE = ["title", "short", "description", "controls", "notes", "cover", "input", "phone"];
export const FREE_WORDS = FREE.join(", ");
const fixed = (text: string) => { const m = JSON.parse(text); return JSON.stringify({ ...m, entries: m.entries.map((e: object) => Object.fromEntries(Object.entries(e).filter(([k]) => !FREE.includes(k)))) }); };
export const known = (f: Finding) => [f.rule, f.rule === "own-storage" ? "" : f.file, f.what ?? "", f.rule === "game.json" ? f.why : ""].join("|");
export const homeOf = (files: Files, bundle: string): Home => ({ known: [...new Set(checkBundle(files, bundle).refused.map(known))], manifest: fixed(files.get("game.json")!.toString("utf8")) });
/** Who made it, its boards, for which ages, what it may connect to: not from here. */
export const sameManifest = (h: Home, text: string): boolean => { try { return fixed(text) === h.manifest; } catch { return false; } };

// ---- two changes at the same time
export interface Side { text: Map<string, string>; assets: Asset[] }
/** `mine` and `theirs` both came from `base`. Null when both changed the same place. */
export function together(mine: Side, base: Side, theirs: Side): Side | null {
  const pick = <T,>(m: T | undefined, b: T | undefined, t: T | undefined, same: (x: T | undefined, y: T | undefined) => boolean): { v: T | undefined } | null => (same(m, t) || same(b, t) ? { v: m } : same(m, b) ? { v: t } : null);
  const text = new Map<string, string>(), assets: Asset[] = [];
  for (const p of new Set([...base.text.keys(), ...mine.text.keys(), ...theirs.text.keys()])) {
    const m = mine.text.get(p), b = base.text.get(p), t = theirs.text.get(p), one = pick(m, b, t, (x, y) => x === y);
    if (one) { if (one.v !== undefined) text.set(p, one.v); continue; }
    if (m === undefined || t === undefined || b === undefined) return null;
    const parts = diff3Merge(m.split("\n"), b.split("\n"), t.split("\n"), { excludeFalseConflicts: true });
    if (parts.some((x) => x.conflict)) return null;
    text.set(p, parts.flatMap((x) => x.ok ?? []).join("\n"));
  }
  const of = (s: Side, p: string) => s.assets.find((a) => a.path === p);
  for (const p of new Set([base, mine, theirs].flatMap((s) => s.assets.map((a) => a.path)))) {
    const one = pick(of(mine, p), of(base, p), of(theirs, p), (x, y) => x?.sha === y?.sha);
    if (!one) return null;
    if (one.v) assets.push(one.v);
  }
  return { text, assets };
}
