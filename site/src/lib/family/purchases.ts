// What a family has bought, one record for each purchase, wherever it was bought: website (Stripe), Apple, Google, or a gift from us.
// Each record keeps what it gave when it was bought, so changing what we sell never takes anything from a family that paid.
import type { KV } from "./kv";
import { grantOf, strategy } from "./money";

export type Source = "stripe" | "apple" | "google" | "gift" | "manual";
export interface Purchase {
  /** The shop's own number for it, so every later message about it finds it. */
  id: string;
  product: string;
  source: Source;
  kind: "once" | "subscription";
  /** What it opens: true, or an amount (null: no limit). */
  gives: Record<string, true | number | null>;
  /** "canceled": over, once currentPeriodEnd is past. "none": it went to another family, or was paid back. */
  status: "active" | "trialing" | "past_due" | "canceled" | "none";
  /** End of the paid time. None: for good. */
  currentPeriodEnd?: number;
  /** It stops at currentPeriodEnd and does not charge again. */
  cancelAtPeriodEnd?: boolean;
  price?: { amountCents: number; interval?: "month" | "year"; currency: string };
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
  updatedAt: number;
  /** When the shop says the last message we used happened, so a late one cannot undo a newer one. */
  eventAt?: number;
}

export const entKey = (householdId: string) => `ent:${householdId}`;

/** Does this purchase count right now? Cancelled but paid for still counts, until the paid time is over. */
export function isLive(p: Purchase, now: number): boolean {
  if (p.status === "none") return false;
  const over = p.currentPeriodEnd !== undefined && p.currentPeriodEnd < now;
  if (p.status === "canceled") return p.currentPeriodEnd !== undefined && !over;
  // Stripe tells us when it stops trying to charge. A store tells us until when it is still trying: that is the end we keep.
  return p.status === "past_due" && p.source === "stripe" ? true : !over;
}
/** Will it charge again? */
export const isRenewing = (p: Purchase, now: number) => p.kind === "subscription" && p.source !== "manual" && p.source !== "gift" && isLive(p, now) && p.status !== "canceled" && !p.cancelAtPeriodEnd;

/** What it gives today: what it gave when bought, and what the same product has gained since. Never less. */
export function givesNow(p: Purchase): Purchase["gives"] {
  const today = strategy().products[p.product], more = today ? grantOf(today) : {}, out: Purchase["gives"] = { ...p.gives };
  for (const [t, v] of Object.entries(more)) out[t] = !(t in out) ? v : out[t] === null || v === null ? null : typeof v === "number" && typeof out[t] === "number" ? Math.max(v, out[t]) : out[t];
  return out;
}

/** Everything a family has bought. The most useful one first: live before ended, renewing before stopping, then the longest. */
export async function purchases(kv: KV, householdId: string, now: number): Promise<Purchase[]> {
  const rank = (p: Purchase) => (isLive(p, now) ? 2 : 0) + (isRenewing(p, now) ? 1 : 0);
  return read(await kv.get(entKey(householdId))).sort((a, b) => rank(b) - rank(a) || (b.currentPeriodEnd ?? Infinity) - (a.currentPeriodEnd ?? Infinity) || 0);
}
/** Save one purchase next to the others. Call it inside the family's lock. */
export async function putPurchase(kv: KV, householdId: string, next: Purchase): Promise<void> {
  const others = read(await kv.get(entKey(householdId))).filter((p) => p.id !== next.id);
  await kv.set(entKey(householdId), { v: 2, all: [next, ...others] });
}

/** Records from before there was more than one product: one Family plan, and `others` from the other shops. */
interface Old { plan: string; status: Purchase["status"]; source: Purchase["source"]; stripeSubscriptionId?: string; price?: Purchase["price"]; updatedAt: number; others?: Old[] }
const FAMILY: Purchase["gives"] = { children: 8, questions: null, reports: true, publishing: true };
function read(saved: unknown): Purchase[] {
  const s = saved as { v: 2; all: Purchase[] } | Old | null;
  if (!s) return [];
  if ("all" in s) return [...s.all];
  return [s, ...(s.others ?? [])].filter((o) => o.plan === "family").map(({ plan: _p, others: _o, ...o }) => ({
    ...o, id: o.stripeSubscriptionId ?? `${o.source}-family`, product: o.price?.interval === "year" ? "family-year" : "family-month", kind: "subscription" as const, gives: FAMILY,
  }));
}
