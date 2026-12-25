// Subscriptions. One household entitlement (see plans.ts) fed by several sources:
//   - Stripe, bought on the marshellis website (Checkout), managed + cancelled on /family
//   - RevenueCat webhooks, which carry Apple App Store and Google Play purchases
// Apps and web only ever read the entitlement, so a subscription bought anywhere works everywhere.
//
// Cancelling is ONE call and keeps access to the end of the paid period (no calls, no surveys, no
// retention maze). Not configured (no keys) => billing endpoints answer 503 and everyone stays on free.
import { createHmac, timingSafeEqual } from "node:crypto";
import type { FamilyDeps, FamilyResult } from "./accounts";
import { householdKey, parentFrom, confirmPassword } from "./accounts";
import { isApp } from "../in-app";
import { locked } from "./lock";
import { bestOf, getEntitlement, isLive, isRenewing, PLANS, putSubscription, subscriptions, type Entitlement } from "./plans";
import { register, type Req } from "./router";

const err = (status: number, error: string): FamilyResult => ({ status, json: { error } });
const STRIPE = "https://api.stripe.com/v1";
export type Fetch = typeof fetch;
let fetchImpl: Fetch = (...a) => fetch(...a);
/** Tests inject a fake network. */
export function setFetch(f: Fetch): void { fetchImpl = f; }

const env = (k: string) => process.env[k] ?? "";
const configured = () => !!env("STRIPE_SECRET_KEY") && !!env("STRIPE_PRICE_FAMILY_MONTHLY");

async function stripe(path: string, params: Record<string, string> = {}, method = "POST"): Promise<any> {
  const r = await fetchImpl(`${STRIPE}${path}`, {
    method, headers: { authorization: `Bearer ${env("STRIPE_SECRET_KEY")}`, "content-type": "application/x-www-form-urlencoded" },
    body: method === "GET" ? undefined : new URLSearchParams(params).toString(),
  });
  const j: any = await r.json();
  if (!r.ok) throw new Error(j?.error?.message ?? `stripe ${r.status}`);
  return j;
}

/** What the subscription page shows: plan, price, renewal date, and whether it is set to cancel. */
export async function subscription(r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const p = await parentFrom(r.tokens, d);
  if (!p) return err(401, "parent-required");
  const all = subscriptions(await getEntitlement(d.kv, p.householdId)), e = bestOf(all, d.now);
  return {
    status: 200,
    json: {
      // `active`: the family has the plan now. `alsoPaying`: a second place that will charge too, so a parent can stop one of them.
      entitlement: e, active: !!e && isLive(e, d.now), alsoPaying: all.filter((x) => x.source !== e?.source && isRenewing(x, d.now)).map((x) => x.source), plans: Object.fromEntries(Object.entries(PLANS).map(([k, v]) => [k, { ...v, dailyQuestions: Number.isFinite(v.dailyQuestions) ? v.dailyQuestions : null }])),
      billingEnabled: configured(),
      prices: { month: env("PRICE_LABEL_MONTHLY") || null, year: env("PRICE_LABEL_YEARLY") || null },
    },
  };
}

export async function checkout(r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const p = await parentFrom(r.tokens, d);
  if (!p) return err(401, "parent-required");
  if (isApp(r.headers?.["user-agent"])) return err(403, "buy-in-app"); // the stores' rule: inside the app, only their own purchase
  if (!configured()) return err(503, "billing-not-configured");
  const interval = r.body.interval === "year" ? "year" : "month";
  const price = interval === "year" ? env("STRIPE_PRICE_FAMILY_YEARLY") : env("STRIPE_PRICE_FAMILY_MONTHLY");
  if (!price) return err(503, "billing-not-configured");
  const site = env("SITE_URL") || "https://games.marshellis.com";
  const all = subscriptions(await getEntitlement(d.kv, p.householdId)), e = all.find((x) => x.source === "stripe");
  if (all.some((x) => isRenewing(x, d.now))) return err(409, "already-subscribed"); // never charge a family twice
  const s = await stripe("/checkout/sessions", {
    mode: "subscription", "line_items[0][price]": price, "line_items[0][quantity]": "1",
    client_reference_id: p.householdId, "subscription_data[metadata][household]": p.householdId,
    success_url: `${site}/family?subscribed=1`, cancel_url: `${site}/family`,
    ...(e?.stripeCustomerId ? { customer: e.stripeCustomerId } : { customer_email: p.email }),
  });
  return { status: 200, json: { url: s.url } };
}

/** One-step cancel: stops renewal, keeps access until the period ends. */
export async function cancel(r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const denied = await confirmPassword(r.tokens, r.body.password, d);
  if (denied) return denied;
  return setCancel(r, d, true);
}
export async function resume(r: Req, d: FamilyDeps): Promise<FamilyResult> {
  return setCancel(r, d, false);
}
async function setCancel(r: Req, d: FamilyDeps, cancelIt: boolean): Promise<FamilyResult> {
  const p = await parentFrom(r.tokens, d);
  if (!p) return err(401, "parent-required");
  // Paying in two places: the one we can stop ourselves comes first.
  const all = subscriptions(await getEntitlement(d.kv, p.householdId)), e = all.find((x) => x.source === "stripe" && isLive(x, d.now)) ?? bestOf(all, d.now);
  if (!e || e.status === "none" || e.status === "canceled" && !cancelIt) return err(404, "no-subscription");
  if (e.source !== "stripe") {
    // Apple/Google subscriptions can only be cancelled inside the store that billed them.
    return { status: 409, json: { error: "managed-by-store", source: e.source, help: e.source === "apple" ? "https://apps.apple.com/account/subscriptions" : "https://play.google.com/store/account/subscriptions" } };
  }
  if (!e.stripeSubscriptionId) return err(409, "no-subscription-id");
  if (!configured()) return err(503, "billing-not-configured");
  await stripe(`/subscriptions/${e.stripeSubscriptionId}`, { cancel_at_period_end: String(cancelIt) });
  const next: Entitlement = { ...e, cancelAtPeriodEnd: cancelIt, updatedAt: d.now };
  await save(p.householdId, next, d);
  return { status: 200, json: { entitlement: next } };
}

const save = (hid: string, next: Entitlement, d: FamilyDeps) => locked(`lock:ent:${hid}`, d, () => putSubscription(d.kv, hid, next, d.now));

// ---- webhooks ----------------------------------------------------------------------------------
export function verifyStripeSignature(raw: string, header: string | undefined, secret: string, nowSec: number): boolean {
  if (!header || !secret) return false;
  const parts = Object.fromEntries(header.split(",").map((kv) => kv.split("=") as [string, string]));
  const t = Number(parts.t);
  if (!Number.isFinite(t) || Math.abs(nowSec - t) > 300 || !parts.v1) return false;
  const want = createHmac("sha256", secret).update(`${parts.t}.${raw}`).digest("hex");
  const a = Buffer.from(want), b = Buffer.from(parts.v1);
  return a.length === b.length && timingSafeEqual(a, b);
}

function fromStripeSub(sub: any, prev: Entitlement | null, now: number): Entitlement {
  const item = sub.items?.data?.[0]?.price;
  const status = ({ active: "active", trialing: "trialing", past_due: "past_due", unpaid: "past_due", canceled: "canceled" } as Record<string, Entitlement["status"]>)[sub.status] ?? "none";
  return {
    plan: "family", status, source: "stripe", stripeCustomerId: sub.customer, stripeSubscriptionId: sub.id,
    currentPeriodEnd: sub.current_period_end ? sub.current_period_end * 1000 : prev?.currentPeriodEnd,
    cancelAtPeriodEnd: !!sub.cancel_at_period_end,
    price: item ? { amountCents: item.unit_amount, interval: item.recurring?.interval === "year" ? "year" : "month", currency: item.currency } : prev?.price,
    updatedAt: now,
  };
}

export async function stripeWebhook(r: Req, d: FamilyDeps): Promise<FamilyResult> {
  if (!verifyStripeSignature(r.raw ?? "", r.headers?.["stripe-signature"], env("STRIPE_WEBHOOK_SECRET"), Math.floor(d.now / 1000))) return err(400, "bad-signature");
  let ev: any;
  try { ev = JSON.parse(r.raw ?? "{}"); } catch { return err(400, "bad-json"); }
  if (!ev || typeof ev.id !== "string") return err(400, "bad-event");
  if (!(await d.kv.set(`stripe-ev:${ev.id}`, 1, { nx: true, ttlSec: 7 * 86400 }))) return { status: 200, json: { duplicate: true } };
  try {
    const obj = ev.data?.object ?? {};
    if (ev.type === "checkout.session.completed" && obj.subscription && obj.client_reference_id) {
      const sub = await stripe(`/subscriptions/${obj.subscription}`, {}, "GET");
      await save(obj.client_reference_id, fromStripeSub(sub, null, d.now), d);
    } else if (ev.type?.startsWith("customer.subscription.")) {
      const hid = obj.metadata?.household;
      if (hid) await save(hid, fromStripeSub(obj, subscriptions(await getEntitlement(d.kv, hid)).find((x) => x.source === "stripe") ?? null, d.now), d);
    }
  } catch (e) {
    await d.kv.del(`stripe-ev:${ev.id}`); // Stripe sends it again: that one must not be taken for a copy, or a paid plan is lost
    throw e;
  }
  return { status: 200, json: { ok: true } };
}

const STORES: Record<string, "apple" | "google"> = { APP_STORE: "apple", MAC_APP_STORE: "apple", PLAY_STORE: "google" };
/** Families whose TEST purchases count: ours, and the one a store's reviewer signs in with. Everybody else's test purchase gives nothing. */
const testers = () => env("REVENUECAT_TEST_HOUSEHOLDS").split(",").map((s) => s.trim()).filter(Boolean);

/**
 * RevenueCat -> Apple/Google. The Authorization header must equal REVENUECAT_WEBHOOK_SECRET; app_user_id is the household id.
 * Events can come twice, late or in the wrong order, so each store's own record keeps the time of the last one used (`eventAt`).
 * An event we do not use is answered with 200 and the reason: anything else makes RevenueCat send it five more times.
 */
export async function revenueCatWebhook(r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const secret = env("REVENUECAT_WEBHOOK_SECRET");
  const got = r.headers?.authorization ?? "";
  const a = Buffer.from(got), b = Buffer.from(`Bearer ${secret}`);
  if (!secret || a.length !== b.length || !timingSafeEqual(a, b)) return err(401, "unauthorized");
  const ev: any = (r.body as any).event ?? {}, at = Number(ev.event_timestamp_ms);
  if (typeof ev.id !== "string" || !(at > 0)) return err(400, "bad-event");
  const ignored = (why: string): FamilyResult => ({ status: 200, json: { ignored: why } });
  const source = STORES[ev.store];
  if (!source) return ignored("store"); // also RevenueCat's own pretend store
  const seen = `rc-ev:${ev.id}`;
  if (await d.kv.get(seen)) return { status: 200, json: { duplicate: true } };

  const counts = async (hid: string) => (ev.environment !== "SANDBOX" || testers().includes(hid)) && !!(await d.kv.get(householdKey(hid)));
  let why: string | null;
  if (ev.type === "TRANSFER") {
    const known = async (ids: unknown) => { const out: string[] = []; for (const id of Array.isArray(ids) ? ids.map(String) : []) if (await counts(id)) out.push(id); return out; };
    why = await transfer(await known(ev.transferred_from), (await known(ev.transferred_to))[0], source, at, d);
  } else {
    const hid = String(ev.app_user_id ?? "");
    // No such family (deleted, or never one of ours): keep nothing about it.
    why = (await counts(hid)) ? await locked(`lock:ent:${hid}`, d, () => fromStore(ev, hid, source, at, d)) : ev.environment === "SANDBOX" ? "sandbox" : "unknown-household";
  }
  // Marked only now: if anything above failed, RevenueCat's next try does the work.
  await d.kv.set(seen, 1, { ttlSec: 7 * 86400 });
  return why ? ignored(why) : { status: 200, json: { ok: true } };
}

const ofStore = async (hid: string, source: string, d: FamilyDeps) => subscriptions(await getEntitlement(d.kv, hid)).find((e) => e.source === source);

/** One store event about one family. Returns why it was not used, or null. */
async function fromStore(ev: any, hid: string, source: "apple" | "google", at: number, d: FamilyDeps): Promise<string | null> {
  // Our games can also be apps of their own (marshellis/game-apps) and share this RevenueCat project. What they sell is not the Family plan.
  if (Array.isArray(ev.entitlement_ids) && !ev.entitlement_ids.includes("family")) return "not-family";
  const prev = await ofStore(hid, source, d);
  if (prev?.eventAt && prev.eventAt > at) return "older";
  const end = Number(ev.expiration_at_ms) || prev?.currentPeriodEnd;
  if (!end) return "no-end"; // a subscription without an end would never stop
  const put = async (e: Pick<Entitlement, "status"> & Partial<Entitlement>) => {
    await putSubscription(d.kv, hid, { plan: "family", source, currentPeriodEnd: end, cancelAtPeriodEnd: false, updatedAt: d.now, eventAt: at, ...e }, d.now);
    return null;
  };
  switch (ev.type) {
    case "INITIAL_PURCHASE": case "RENEWAL": case "UNCANCELLATION": case "PRODUCT_CHANGE": case "REFUND_REVERSED":
      return put({ status: "active" });
    case "SUBSCRIPTION_EXTENDED":
      return put({ status: "active", cancelAtPeriodEnd: prev?.cancelAtPeriodEnd ?? false });
    case "CANCELLATION":
      // A failed charge sends this together with BILLING_ISSUE. The parent cancelled nothing, and the store may still be trying.
      if (ev.cancel_reason === "BILLING_ERROR") return put({ status: "past_due", currentPeriodEnd: Math.max(end, prev?.status === "past_due" ? prev.currentPeriodEnd ?? 0 : 0) });
      return put({ status: "active", cancelAtPeriodEnd: true }); // paid through period end; a refund comes with an end in the past
    case "BILLING_ISSUE":
      return put({ status: "past_due", currentPeriodEnd: Number(ev.grace_period_expiration_at_ms) || end });
    case "EXPIRATION":
      return put({ status: "canceled", currentPeriodEnd: Math.min(end, at) });
  }
  return "type"; // among them SUBSCRIPTION_PAUSED: they have paid until EXPIRATION comes
}

/**
 * Somebody pressed "Restore purchases" while signed in to another family: the subscription moves there, and leaves the first.
 * Given first and taken after: if this stops half way, RevenueCat's next try finds it still there to move.
 */
async function transfer(from: string[], to: string | undefined, source: "apple" | "google", at: number, d: FamilyDeps): Promise<string | null> {
  const had: { hid: string; e: Entitlement }[] = [];
  for (const hid of from) {
    const e = hid === to ? undefined : await ofStore(hid, source, d);
    if (e && e.status !== "none" && (e.eventAt ?? 0) <= at) had.push({ hid, e });
  }
  const it = bestOf(had.map((h) => h.e), d.now);
  if (!it) return "nothing-to-move";
  // Without `to` it went to somebody who is not a family here: it only leaves.
  if (to) await locked(`lock:ent:${to}`, d, async () => {
    if (((await ofStore(to, source, d))?.eventAt ?? 0) <= at) await putSubscription(d.kv, to, { ...it, eventAt: at, updatedAt: d.now }, d.now);
  });
  for (const { hid } of had) await locked(`lock:ent:${hid}`, d, async () => {
    const e = await ofStore(hid, source, d);
    if (e && (e.eventAt ?? 0) <= at) await putSubscription(d.kv, hid, { plan: e.plan, source, status: "none", eventAt: at, updatedAt: d.now }, d.now);
  });
  return null;
}

register({
  "GET billing/subscription": subscription,
  "POST billing/checkout": checkout,
  "POST billing/cancel": cancel,
  "POST billing/resume": resume,
  "POST billing/webhook/stripe": stripeWebhook,
  "POST billing/webhook/revenuecat": revenueCatWebhook,
});
