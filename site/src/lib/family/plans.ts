// Free vs paid is DATA, not code. Ellis and Marshall are researching the right split; until they
// report, these rows are placeholders chosen to be generous. Edit the table (or load it from
// config later) - nothing else needs to change.
import type { KV } from "./kv";

export interface PlanFeatures {
  label: string;
  maxProfiles: number;
  /** Learning questions served per profile per day (Infinity = unlimited). */
  dailyQuestions: number;
  progressReports: boolean;
  /** Publish games into the store. */
  publishing: boolean;
}

export const PLANS: Record<string, PlanFeatures> = {
  free: { label: "Free", maxProfiles: 2, dailyQuestions: 15, progressReports: false, publishing: false },
  family: { label: "Family", maxProfiles: 8, dailyQuestions: Infinity, progressReports: true, publishing: true },
};

export type EntitlementSource = "none" | "stripe" | "apple" | "google" | "manual";

export interface Entitlement {
  plan: keyof typeof PLANS | string;
  status: "active" | "trialing" | "past_due" | "canceled" | "none";
  source: EntitlementSource;
  /** End of the paid period; access continues to here even after cancel. */
  currentPeriodEnd?: number;
  /** User asked to cancel; stays active until currentPeriodEnd, does not renew. */
  cancelAtPeriodEnd?: boolean;
  price?: { amountCents: number; interval: "month" | "year"; currency: string };
  stripeCustomerId?: string;
  stripeSubscriptionId?: string;
  updatedAt: number;
  /** When the store says the last event we used happened, so a late one cannot undo a newer one. */
  eventAt?: number;
  /** The same family's subscriptions from the other places it can buy one. Each place only ever writes its own. */
  others?: Entitlement[];
}

export const entKey = (householdId: string) => `ent:${householdId}`;

export async function getEntitlement(kv: KV, householdId: string): Promise<Entitlement | null> {
  return kv.get<Entitlement>(entKey(householdId));
}

/** Does this one subscription give its plan RIGHT NOW? Canceled-but-paid-through stays paid until the period ends. */
export function isLive(e: Entitlement, nowMs: number): boolean {
  if (!PLANS[e.plan]) return false;
  const over = !!e.currentPeriodEnd && e.currentPeriodEnd < nowMs;
  if (e.status === "active" || e.status === "trialing") return !over;
  // Stripe tells us when it stops trying to charge. A store tells us until when it is still trying: that is the period end we keep.
  if (e.status === "past_due") return e.source === "stripe" || e.source === "manual" || !over;
  return e.status === "canceled" && !!e.currentPeriodEnd && e.currentPeriodEnd > nowMs;
}
/** Will it charge again? */
export const isRenewing = (e: Entitlement, nowMs: number) => isLive(e, nowMs) && e.source !== "manual" && e.status !== "canceled" && !e.cancelAtPeriodEnd;

/** Every subscription a family has, one for each place it was bought. */
export const subscriptions = (e: Entitlement | null): Entitlement[] => (e ? [e, ...(e.others ?? [])].map(({ others: _o, ...one }) => one) : []);
/** The one that counts now: live before ended, renewing before cancelled, then the one that lasts longest. */
export function bestOf(all: Entitlement[], nowMs: number): Entitlement | null {
  const rank = (e: Entitlement) => (isLive(e, nowMs) ? 2 : 0) + (isRenewing(e, nowMs) ? 1 : 0);
  return [...all].sort((a, b) => rank(b) - rank(a) || (b.currentPeriodEnd ?? Infinity) - (a.currentPeriodEnd ?? Infinity) || 0)[0] ?? null;
}
/** Save one place's subscription next to the others. Call it inside the family's lock. */
export async function putSubscription(kv: KV, householdId: string, next: Entitlement, nowMs: number): Promise<Entitlement> {
  const all = [next, ...subscriptions(await getEntitlement(kv, householdId)).filter((e) => e.source !== next.source)];
  const best = bestOf(all, nowMs)!, others = all.filter((e) => e !== best), saved = others.length ? { ...best, others } : best;
  await kv.set(entKey(householdId), saved);
  return saved;
}

/** The plan a household gets RIGHT NOW, from any of its subscriptions. */
export function effectivePlan(e: Entitlement | null, nowMs: number): string {
  return subscriptions(e).find((s) => isLive(s, nowMs))?.plan ?? "free";
}

export async function featuresFor(kv: KV, householdId: string, nowMs: number): Promise<PlanFeatures & { plan: string }> {
  const plan = effectivePlan(await getEntitlement(kv, householdId), nowMs);
  return { ...PLANS[plan], plan };
}
