// The game studio in the simulation: a family that has it, Game Maker's side of the page, and canopy as far as the site can tell.
import fs from "node:fs";
import path from "node:path";
import { routeKeys } from "../../src/lib/family/router";
import { NOTICE_VERSION } from "../../src/lib/studio/notice";
import type { FamilyDeps } from "../../src/lib/family/accounts";
import { readUsage } from "../../src/lib/studio/usage";
import { line, setLine, type Line } from "../../src/lib/studio/canopy";
import type { Used } from "../../src/lib/studio/usage";
import { changeAccess, setOwners } from "../../src/lib/studio/access";
import type { TextFile } from "../../src/lib/studio/files";
import { our, OURS, setHome } from "../../src/lib/studio/ours";
import { readFolder, releaseOf } from "../../src/lib/arcade-release";
import { Parent, PASSWORD } from "./actors";
import type { Browser, World } from "./world";

const DIR = path.join(__dirname, "../fixtures/studio-game");
/** Star Catcher, the game Game Maker starts from (its skill's starter.md). */
export const starGame = (): TextFile[] => ["index.html", "game.json", "cover.svg"].map((p) => ({ path: p, text: fs.readFileSync(path.join(DIR, p), "utf8") }));
export const SLUG = "star-catcher", SESSION = "11111111-2222-4333-8444-555555555555", MAKER = "brave-fox-12";

/** Canopy, with what each person typed: `typed.push(time)`. */
export function fakeCanopy() {
  const c = { subs: [] as string[], typed: [] as number[], other: {} as Record<string, number[]>, forgot: [] as string[], whileAsked: null as null | (() => Promise<unknown>), down: false, used: [] as Used[], asked: [] as string[][] };
  const l: Line = {
    async forget(subs) { if (c.down) return null; c.forgot.push(...subs); return subs; },
    async usage(after) { if (c.down) return null; const i = Number(after || 0), records = c.used.slice(i, i + 2); return { records, next_cursor: String(i + records.length), more: c.used.length > i + 2 }; },
    async pass(sub, now) { if (c.down) return null; c.subs.push(sub); return { token: `pass-${c.subs.length}`, expires_at: new Date(now + 1800e3).toISOString() }; },
    async typed(_t, sessions, since) { c.asked.push(sessions); await c.whileAsked?.(); return c.down ? null : sessions.flatMap((s) => c.other[s] ?? (s === SESSION ? c.typed : [])).filter((t) => t >= since); },
  };
  setLine(l); return c;
}
/** A family with the studio, whose grown-up said yes to it. */
export async function studioParent(w: World, email = "maker@x.com", yes = true): Promise<Parent> {
  const mum = await Parent.signup(w, email);
  await changeAccess("give", email, w.deps());
  if (yes) await mum.b.post("/api/family/studio/agree", { version: NOTICE_VERSION });
  return mum;
}
const at = (id: string, what = "") => `/api/family/studio/games/${id}${what && `/${what}`}`;
/** What the page does when Game Maker sends a whole game that runs. */
export async function make(b: Browser, files = starGame(), slug = SLUG): Promise<{ id: string; release: string }> {
  const { id } = (await b.post("/api/family/studio/games")).json;
  return { id, release: await send(b, id, { slug, files }) };
}
export async function send(b: Browser, id: string, body: object): Promise<string> {
  const t = await b.post(at(id, "try"), body);
  if (!t.json.ok) throw new Error(JSON.stringify(t));
  await b.post(at(id, "keep"), { release: t.json.release }); return t.json.release;
}
export const change = (b: Browser, id: string, old: string, now: string, slug = SLUG) => send(b, id, { slug, edits: [{ path: "index.html", old, new: now }] });
export const publish = (b: Browser, id: string, release: string, more: object = {}) => b.post(at(id, "publish"), { release, maker: MAKER, ...more });
const bosses = new WeakMap<World, Parent>();
/** The owner of the site, logged in just now. */
export async function owner(w: World): Promise<Parent> {
  let boss = bosses.get(w);
  if (!boss) { boss = await Parent.signup(w, "owner@x.com"); await setOwners(w.kv, ["owner@x.com"]); bosses.set(w, boss); } else await boss.login();
  return boss;
}
/** Our word on the version that waits, the way the owner's page sends it. */
export async function say(w: World, game: string, word: "yes" | "no" = "yes", more: object = {}, boss?: Parent) {
  const b = (boss ?? (await owner(w))).b, it = (await b.get("/api/family/studio/owner/waiting")).json.waiting?.find((x: { id: string }) => x.id === game);
  return b.post("/api/family/studio/owner/decide", { game, release: it?.release, say: word, password: PASSWORD, ...more });
}
/** Published by the family, and our yes to it: now everybody can play it. */
export async function putOn(w: World, b: Browser, id: string, release: string, more: object = {}, boss?: Parent) {
  const p = await publish(b, id, release, more); if (!p.ok || !p.json.waiting) return p;
  const y = await say(w, id, "yes", {}, boss); if (!y.ok) throw new Error(JSON.stringify(y.json)); return b.get(at(id));
}
/** Every studio route there is, from the router itself, so a new one is in the tests by being there. */
export const studioRoutes = (id: string) => routeKeys().filter((k) => k.includes(" studio")).map((k) => { const [method, p] = k.split(" "); return [method!, `/api/family/${p!.replace("*", id)}`] as [string, string]; });
export { at };
/** A real little picture (1 by 1), and any other bytes under a name. */
const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==", "base64");
export const PICTURE = { path: "dragon.png", data: PNG.toString("base64"), size: "1x1" };
export const picture = (path: string, more: string | Buffer = "") => ({ path, data: Buffer.concat([PNG, Buffer.from(more as string, "latin1")]).toString("base64") });
/** The site's own games come from the folder instead of the live host; `edits` is a change that came through git. */
export function gitHome(edits: Record<string, (text: string) => string> = {}) {
  const dir = path.join(__dirname, "../../public/arcade"), was = new Map(OURS.map((o) => [o.bundle, o.release]));
  const read = (bundle: string) => { const f = readFolder(path.join(dir, bundle)); for (const [p, e] of Object.entries(edits)) if (p.startsWith(`${bundle}/`)) { const at = p.slice(bundle.length + 1); f.set(at, Buffer.from(e(f.get(at)!.toString("utf8")))); } return f; };
  const relabel = () => { for (const o of OURS) if (o.release) o.release = releaseOf(read(o.bundle)); };
  relabel(); setHome(async (p) => { const [, bundle, , ...rest] = p.replace("/arcade/", "").split("/"); return read(bundle!).get(rest.map(decodeURIComponent).join("/")) ?? null; });
  return { change: (p: string, e: (t: string) => string) => { edits[p] = e; const b = p.split("/")[0]!; our(b)!.release = releaseOf(read(b)); }, done: () => { setHome(); for (const o of OURS) o.release = was.get(o.bundle); } };
}
/** One answer of Game Maker as canopy counts it. */
export const used = (id: number, sub: string, dollars: number | null, more: Partial<Used> = {}): Used => ({ id, sub, day: "2026-10-05", updated_at: "2026-10-05T12:00:00Z", model: "claude-x", messages: 2, input_tokens: 10, output_tokens: 20, cache_read_tokens: 300, cache_creation_tokens: 0, list_price_microusd: dollars === null ? null : dollars * 1e6, ...more });
export const usedOnce = async (d: FamilyDeps) => { const c = fakeCanopy(); c.used.push(used(1, Object.keys((await d.kv.get<object>("studio:payers"))!)[0]!, 1, { day: new Date(d.now).toISOString().slice(0, 10) })); await readUsage(line(), d); };
