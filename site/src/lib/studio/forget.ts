// Deleting what a family typed to Game Maker, which canopy keeps for us. A list of what is still to delete, asked for every five minutes and again
// by the daily clean-up, so a deletion is never lost.
//
// A family that deletes its messages and stays waits a little: with the messages canopy forgets whose work it was, and work we have not read yet
// (usage.ts) would then count for nobody, a way past the monthly limit. So we ask when the work of their last message has been read, and at
// `LATEST` after that message whatever happens: nothing holds a deletion back longer. Until canopy has done it there is no chat for them
// (chat.ts), or pressing it again and again would gain something. Deleting the account asks at once: there is no limit left to keep.
import type { FamilyDeps } from "../family/accounts";
import { locked } from "../family/lock";
import type { KV } from "../family/kv";
import { line } from "./canopy";
import { readSince } from "./usage";

const LIST = "studio:forget";
export const LATEST = 30 * 60_000;
/** A number: asked for then, and due at once. */
type Waits = number | { hid: string; at: number; /** Their last message. */ last: number; sessions: string[] };
const waiting = async (kv: KV) => (await kv.get<Record<string, Waits>>(LIST)) ?? {};
export const stillToForget = async (kv: KV): Promise<number> => Object.keys(await waiting(kv)).length;
export const forgetting = async (kv: KV, sub: string): Promise<boolean> => sub in (await waiting(kv));
const change = (d: FamilyDeps, f: (w: Record<string, Waits>) => void) => locked("lock:studio:forget", d, async () => { const w = await waiting(d.kv); f(w); if (Object.keys(w).length) await d.kv.set(LIST, w); else await d.kv.del(LIST); });

/** When they last typed something, as canopy says; null when it does not answer. */
async function lastTyped(sub: string, sessions: string[], d: FamilyDeps): Promise<number | null> {
  const l = line(), pass = l && (await l.pass(sub, d.now)), typed = pass && (await l.typed(pass.token, sessions, d.now - LATEST));
  return typed ? Math.max(0, ...typed) : null;
}
/** A page that was open somewhere else can still have typed something since, for as long as its pass was good. That is waited for too, and never past the first deadline. */
async function due(sub: string, w: Waits, d: FamilyDeps): Promise<boolean> {
  if (typeof w === "number" || d.now >= w.last + LATEST) return true;
  try { return await readSince(d.kv, w.hid, Math.max(w.last, (await lastTyped(sub, w.sessions, d)) ?? 0)); } catch { return false; }
}
/** Asks for everybody on the list whose time has come. How many are left. */
export async function forgetWaiting(d: FamilyDeps): Promise<number> {
  const all = Object.entries(await waiting(d.kv)), now = await Promise.all(all.map(([sub, w]) => due(sub, w, d))), subs = all.filter((_, i) => now[i]).map(([sub]) => sub).slice(0, 100);
  const gone = subs.length ? (await line()?.forget(subs, d.now)) ?? [] : [];
  if (gone.length) await change(d, (w) => { for (const s of gone) delete w[s]; });
  return stillToForget(d.kv);
}
/** True when they are gone now, false when it will be tried again. */
export async function forget(sub: string, d: FamilyDeps): Promise<boolean> {
  await change(d, (w) => { w[sub] = d.now; });
  await forgetWaiting(d);
  return !(await forgetting(d.kv, sub));
}
/** For a family that stays. Pressed twice, the first time counts. */
export async function forgetSoon(sub: string, hid: string, sessions: string[], d: FamilyDeps): Promise<boolean> {
  // On the list before anything is asked: no new pass from here on. If canopy does not say when they last typed, it may have been just now.
  await change(d, (w) => { w[sub] ??= { hid, at: d.now, last: d.now, sessions }; });
  const last = sessions.length ? await lastTyped(sub, sessions, d) : 0;
  if (last !== null) await change(d, (w) => { const x = w[sub]; if (typeof x === "object" && x.at === d.now) x.last = Math.min(last, d.now); });
  await forgetWaiting(d);
  return !(await forgetting(d.kv, sub));
}
