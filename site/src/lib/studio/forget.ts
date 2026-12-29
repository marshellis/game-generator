// Deleting what a family typed to Game Maker, which canopy keeps for us. Asked for at once; when canopy cannot do it at that moment the request
// stays on a list and the daily clean-up asks again, so a deletion is never lost.
import type { FamilyDeps } from "../family/accounts";
import { locked } from "../family/lock";
import type { KV } from "../family/kv";
import { line } from "./canopy";

const LIST = "studio:forget";
type Waiting = Record<string, number>;
const waiting = async (kv: KV) => (await kv.get<Waiting>(LIST)) ?? {};
export const stillToForget = async (kv: KV): Promise<number> => Object.keys(await waiting(kv)).length;
const change = (d: FamilyDeps, f: (w: Waiting) => void) => locked("lock:studio:forget", d, async () => { const w = await waiting(d.kv); f(w); if (Object.keys(w).length) await d.kv.set(LIST, w); else await d.kv.del(LIST); });

/** Asks for everybody on the list. How many are left. */
export async function forgetWaiting(d: FamilyDeps): Promise<number> {
  const subs = Object.keys(await waiting(d.kv)).slice(0, 100);
  const gone = subs.length ? (await line()?.forget(subs, d.now)) ?? [] : [];
  if (gone.length) await change(d, (w) => { for (const s of gone) delete w[s]; });
  return stillToForget(d.kv);
}
/** True when they are gone now, false when it will be tried again. */
export async function forget(sub: string, d: FamilyDeps): Promise<boolean> {
  await change(d, (w) => { w[sub] ??= d.now; });
  await forgetWaiting(d);
  return !(sub in (await waiting(d.kv)));
}
