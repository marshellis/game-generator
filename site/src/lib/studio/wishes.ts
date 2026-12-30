// What a maker wanted and the studio cannot do yet. Game Maker writes it down in one sentence about the game, never about the person, and it is
// kept without saying whose it was. canopy only hears that there is one, and on which subject (docs/logging.md: closed words, never what was typed).
import { randomBytes } from "node:crypto";
import type { FamilyDeps, FamilyResult } from "../family/accounts";
import { locked } from "../family/lock";
import type { KV } from "../family/kv";
import { remember, type Kind } from "../report/errors";
import { isOurCheck } from "../report/observe";
import { reportStore } from "../report/store";
import { err, type Member } from "./access";

export const ABOUT = ["online", "graphics", "sound", "controls", "library", "engine", "saving", "learning", "other"] as const;
export interface Wish { id: string; at: number; about: (typeof ABOUT)[number]; wish: string }
const LIST = "studio:wishes", MOST = 200, A_DAY = 5, TTL = 180 * 86400;
export const wishes = async (kv: KV): Promise<Wish[]> => (await kv.get<Wish[]>(LIST)) ?? [];
const change = (d: FamilyDeps, f: (w: Wish[]) => Wish[]) => locked("lock:studio:wishes", d, async () => { const was = await wishes(d.kv), now = f(was).slice(-MOST); if (now.length) await d.kv.set(LIST, now, { ttlSec: TTL }); else await d.kv.del(LIST); return now.length !== was.length; });
export const dropWish = (id: string, d: FamilyDeps) => change(d, (w) => w.filter((x) => x.id !== id));
/** An address, a number to call, a name on another site: whatever it is, it is not about a game. */
const PERSONAL = /@|https?:|www\.|\d[\d\s().-]{6,}\d/i;
const kind = (about: string): Kind => { const at = { file: "site/src/lib/studio/wishes.ts", function: about, line: 0 }; return { type: "StudioWish", ...at, frames: [at] }; };
let tell = async (about: string, now: number): Promise<void> => remember(kind(about), now, reportStore());
export const setTell = (f: typeof tell) => { tell = f; };

export async function wish(m: Member, b: Record<string, unknown>, d: FamilyDeps, userAgent?: string): Promise<FamilyResult> {
  const about = ABOUT.find((x) => x === b.about) ?? "other", text = typeof b.wish === "string" ? b.wish.replace(/\s+/g, " ").trim() : "";
  if (text.length < 10 || text.length > 200 || PERSONAL.test(text)) return err(400, "wish-words");
  if ((await d.kv.incr(`studio:builds:${m.hid}:wishes-${new Date(d.now).toISOString().slice(0, 10)}`, 86400)) > A_DAY) return err(429, "enough-today");
  await change(d, (w) => [...w, { id: randomBytes(4).toString("hex"), at: d.now, about, wish: text }]);
  if (!isOurCheck(userAgent)) try { await tell(about, d.now); } catch { /* it is on the list all the same */ }
  return { status: 200, json: { ok: true } };
}
