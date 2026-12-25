/**
 * Who said yes to which files. A game from outside is played only from a release that somebody other than its maker approved, and a release is
 * named by its contents (arcade-release.ts): change one byte and it is a different release that nobody approved.
 *
 * NOT OPEN (docs/publishing.md): no route calls this and nothing can be handed in. It is here, with its tests, so that the rules are settled
 * before the store is. The caller says who is asking, from a signed-in parent account: never from the request's own words.
 */
import type { KV } from "./family/kv";
import { RELEASE, type Files } from "./arcade-release";
import { checkBundle, type Finding } from "./bundle-check";

/** Invited families first, then everybody. Each step is its own yes. */
export const STAGES = ["invited", "everyone"] as const;
export type Stage = (typeof STAGES)[number];
export interface HandedIn {
  bundle: string; release: string; /** The maker's household: nobody in it can approve. */ maker: string; at: number; look: Finding[];
  approved: { stage: Stage; by: string; at: number }[]; refused?: { by: string; at: number; why: string };
}
export type Who = { household: string; reviewer: boolean };
type Answer = { ok: true; it: HandedIn } | { ok: false; error: string; refused?: Finding[] };
const key = (bundle: string, release: string) => `store:bundle:${bundle}:${release}`, ownerKey = (bundle: string) => `store:bundle:${bundle}:maker`;
const find = async (kv: KV, bundle: string, release: string) => (RELEASE.test(release) ? kv.get<HandedIn>(key(bundle, release)) : null);
const no = (error: string, refused?: Finding[]): Answer => ({ ok: false, error, ...(refused && { refused }) });

/** `taken`: names of our own games. The files are checked and named here, so the name can only be theirs. */
export async function handIn(kv: KV, files: Files, bundle: string, who: Who, now: number, taken: (bundle: string) => boolean): Promise<Answer> {
  const owner = await kv.get<string>(ownerKey(bundle));
  if (taken(bundle) || (owner && owner !== who.household)) return no("name-taken");
  const r = checkBundle(files, bundle);
  if (r.refused.length) return no("check-failed", r.refused);
  const before = await kv.get<HandedIn>(key(bundle, r.release));
  if (before) return { ok: true, it: before }; // the same files again: what was decided about them stands
  const it: HandedIn = { bundle, release: r.release, maker: who.household, at: now, look: r.look, approved: [] };
  if (!owner && !(await kv.set(ownerKey(bundle), who.household, { nx: true })) && (await kv.get<string>(ownerKey(bundle))) !== who.household) return no("name-taken");
  await kv.set(key(bundle, r.release), it);
  return { ok: true, it };
}

/** `release` is the one the reviewer had open, in full. */
export async function decide(kv: KV, d: { bundle: string; release: string; decision: Stage | "refuse"; why?: string }, who: Who, now: number): Promise<Answer> {
  if (!who.reviewer) return no("not-a-reviewer");
  const it = await find(kv, d.bundle, d.release);
  if (!it) return no("no-such-release");
  if (it.maker === who.household) return no("own-game");
  if (d.decision === "refuse") {
    if (!d.why?.trim()) return no("say-why");
    const next = { ...it, refused: { by: who.household, at: now, why: d.why.trim().slice(0, 500) } };
    await kv.set(key(d.bundle, d.release), next); return { ok: true, it: next };
  }
  if (it.refused) return no("refused-before");
  if (!STAGES.includes(d.decision)) return no("no-such-stage");
  if (d.decision === "everyone" && !it.approved.some((a) => a.stage === "invited")) return no("invited-first");
  if (it.approved.some((a) => a.stage === d.decision)) return { ok: true, it };
  const next = { ...it, approved: [...it.approved, { stage: d.decision, by: who.household, at: now }] };
  await kv.set(key(d.bundle, d.release), next); return { ok: true, it: next };
}

/** May this release be played by this player? Asked for every start and every tick, so taking a yes back also ends a game being played. */
export async function mayPlay(kv: KV, bundle: string, release: string, invited: boolean): Promise<boolean> {
  const it = await find(kv, bundle, release);
  return !!it && !it.refused && it.approved.some((a) => a.stage === "everyone" || (a.stage === "invited" && invited));
}
