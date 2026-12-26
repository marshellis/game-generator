// Buying, and what the shops tell us about it afterwards. What is sold: money.ts. What a family has: purchases.ts.
//   - Stripe: bought on the website (Checkout), cancelled on /family
//   - RevenueCat's webhook, which carries Apple App Store and Google Play purchases
//   - gift codes we give away (gifts.ts)
// One family, one list of purchases: bought anywhere, it counts everywhere.
//
// Cancelling is ONE call and keeps access to the end of the paid period (no calls, no surveys, no retention maze).
import { createHmac, timingSafeEqual } from "node:crypto";
import type { FamilyDeps, FamilyResult } from "./accounts";
import { childHousehold, confirmPassword, householdIdFrom, householdKey, parentFrom } from "./accounts";
import { isApp } from "../in-app";
import { locked } from "./lock";
import { anySale, grantOf, limit, may, onSale, productFor, shopReady, strategy, type Product } from "./money";
import { givesNow, isLive, isRenewing, purchases, putPurchase, type Purchase } from "./purchases";
import { register, type Req } from "./router";

const err = (status: number, error: string): FamilyResult => ({ status, json: { error } });
const STRIPE = "https://api.stripe.com/v1";
export type Fetch = typeof fetch;
let fetchImpl: Fetch = (...a) => fetch(...a);
/** Tests inject a fake network. */
export function setFetch(f: Fetch): void { fetchImpl = f; priced = null; }

const env = (k: string) => process.env[k] ?? "";

/** Any shop's address, through the same network the tests replace. */
export const shopFetch: Fetch = (...a) => fetchImpl(...a);
export async function stripe(path: string, params: Record<string, string> = {}, method = "POST"): Promise<any> {
  const r = await fetchImpl(`${STRIPE}${path}`, {
    method, headers: { authorization: `Bearer ${env("STRIPE_SECRET_KEY")}`, "content-type": "application/x-www-form-urlencoded" },
    body: method === "GET" ? undefined : new URLSearchParams(params).toString(),
  });
  const j: any = await r.json();
  if (!r.ok) throw new Error(j?.error?.message ?? `stripe ${r.status}`);
  return j;
}

// ---- what is for sale ----------------------------------------------------------------------------
interface Price { id: string; amountCents: number; currency: string }
let priced: { at: number; keys: string; by: Record<string, Price> } | null = null;
/** Prices as Stripe has them now. A product without a price there, or with one of another kind (monthly for yearly), is not offered. */
async function webPrices(now: number): Promise<Record<string, Price>> {
  const sold = onSale("web"), keys = sold.map(([, p]) => p.in.web.stripe!).sort().join();
  if (!sold.length) return {};
  if (priced && priced.keys === keys && now - priced.at < 10 * 60_000 && now >= priced.at) return priced.by;
  const list = await stripe(`/prices?active=true&limit=100&${sold.map(([, p]) => `lookup_keys[]=${encodeURIComponent(p.in.web.stripe!)}`).join("&")}`, {}, "GET");
  const by: Record<string, Price> = {};
  for (const [id, p] of sold) {
    const x = (list.data ?? []).find((y: any) => y.lookup_key === p.in.web.stripe);
    if (x && Number.isInteger(x.unit_amount) && (x.recurring?.interval ?? undefined) === p.every && (x.recurring?.interval_count ?? 1) === 1) by[id] = { id: x.id, amountCents: x.unit_amount, currency: x.currency };
  }
  priced = { at: now, keys, by };
  return by;
}

/** Would buying this be paying for something they already have, for good or for as long as it renews? */
const covered = (p: Product, has: Purchase[], now: number) =>
  p.unlocks.every((t) => has.some((h) => isLive(h, now) && (isRenewing(h, now) || h.currentPeriodEnd === undefined) && t in givesNow(h)));
const names = (things: string[]) => things.map((t) => strategy().things[t]?.name ?? t);
const facts = (id: string, p: Product) => ({ id, name: p.name, kind: p.kind, ...(p.every ? { every: p.every } : {}), ...(p.trialDays ? { trialDays: p.trialDays } : {}), opens: names(p.unlocks) });
const PLACE = /^[a-z0-9-]{1,40}$/;

/**
 * What one of our apps may offer: no account, nothing about who asks. The app asks it behind its question for grown-ups, and offers only what
 * it finds here AND knows itself. No answer means: offer nothing, and everything is open.
 */
export function shop(r: Req): FamilyResult {
  const app = r.query.app ?? "";
  if (!PLACE.test(app) || app === "web") return err(400, "which-app");
  const sold = onSale(app);
  return { status: 200, json: { selling: sold.length > 0, products: sold.map(([id, p]) => ({ ...facts(id, p), unlocks: p.unlocks, ...p.in[app] })) } };
}

/** What this family may use, for a page or a game: true, false, or an amount (null: no limit). Never what is for sale: a child reads this. */
export async function access(r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const hid = (await childHousehold(r.childToken, d)) ?? (await householdIdFrom(r.tokens, d)), has = hid ? await purchases(d.kv, hid, d.now) : [];
  const one = (id: string, amount: boolean) => { if (!amount) return may(has, id, d.now); const n = limit(has, id, d.now); return Number.isFinite(n) ? n : null; };
  return { status: 200, json: { may: Object.fromEntries(Object.entries(strategy().things).map(([id, t]) => [id, one(id, t.free !== undefined)])) } };
}

/** For the parent: what they have, what they can buy here, and whether two places are charging them. */
export async function subscription(r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const p = await parentFrom(r.tokens, d);
  if (!p) return err(401, "parent-required");
  const all = await purchases(d.kv, p.householdId, d.now), e = all.find((x) => x.status !== "none") ?? null, live = all.filter((x) => isLive(x, d.now));
  const place = isApp(r.headers?.["user-agent"]) ? (PLACE.test(r.query.app ?? "") && r.query.app !== "web" ? r.query.app : "games") : "web";
  // Stripe not answering must not hide from a parent what they have.
  const prices = place === "web" ? await webPrices(d.now).catch(() => ({} as Record<string, Price>)) : {};
  const offers = onSale(place).filter(([id, x]) => !covered(x, all, d.now) && x.kind !== "download" && (place !== "web" || prices[id]))
    .map(([id, x]) => ({ ...facts(id, x), ...(place === "web" ? { price: { amountCents: prices[id].amountCents, currency: prices[id].currency } } : x.in[place]) }));
  const amounts = (has: Purchase[]) => { const n = (t: string) => { const v = limit(has, t, d.now); return Number.isFinite(v) ? v : null; }; return { maxProfiles: n("children"), dailyQuestions: n("questions"), progressReports: may(has, "reports", d.now) }; };
  const plan = strategy().products["family-month"], whole: Purchase[] = plan ? [{ id: "", product: "family-month", source: "manual", kind: "once", gives: grantOf(plan), status: "active", updatedAt: 0 }] : [];
  return {
    status: 200,
    json: {
      bought: live.map((x) => ({ id: x.id, name: strategy().products[x.product]?.name ?? x.product, kind: x.kind, source: x.source, status: x.status, until: x.currentPeriodEnd ?? null, renews: isRenewing(x, d.now), price: x.price ?? null, opens: names(Object.keys(givesNow(x))) })),
      offers,
      selling: anySale(),
      // `active`: something they bought counts now. `alsoPaying`: a second place that will charge too, so a parent can stop one of them.
      entitlement: e, active: live.length > 0, alsoPaying: [...new Set(all.filter((x) => x.source !== e?.source && isRenewing(x, d.now)).map((x) => x.source))],
      plans: { free: { label: "Free", ...amounts([]) }, family: { label: "Family", ...amounts(whole) } },
    },
  };
}

export async function checkout(r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const p = await parentFrom(r.tokens, d);
  if (!p) return err(401, "parent-required");
  if (isApp(r.headers?.["user-agent"])) return err(403, "buy-in-app"); // the stores' rule: inside the app, only their own purchase
  if (!shopReady("web")) return err(503, "billing-not-configured");
  const id = String(r.body.product ?? ""), found = onSale("web").find(([x]) => x === id);
  if (!found) return err(404, "not-for-sale");
  const [, product] = found, all = await purchases(d.kv, p.householdId, d.now);
  if (covered(product, all, d.now)) return err(409, "already-have"); // never charge a family twice
  const price = (await webPrices(d.now))[id];
  if (!price) return err(503, "no-price");
  const site = env("SITE_URL") || "https://games.marshellis.com", sub = product.kind === "subscription", customer = all.find((x) => x.stripeCustomerId)?.stripeCustomerId;
  // Copied by Stripe onto the subscription or the payment, so every later message says whose it is and what it was.
  const tag = sub ? "subscription_data" : "payment_intent_data";
  const hadOne = all.some((x) => x.kind === "subscription" && x.source !== "gift" && x.source !== "manual"); // one free start for each family
  const s = await stripe("/checkout/sessions", {
    mode: sub ? "subscription" : "payment", "line_items[0][price]": price.id, "line_items[0][quantity]": "1",
    client_reference_id: p.householdId, "metadata[product]": id, [`${tag}[metadata][household]`]: p.householdId, [`${tag}[metadata][product]`]: id,
    ...(sub && product.trialDays && !hadOne ? { "subscription_data[trial_period_days]": String(product.trialDays) } : {}),
    success_url: `${site}/family?subscribed=1`, cancel_url: `${site}/family`,
    ...(customer ? { customer } : { customer_email: p.email }),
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
  // Which one: the one named, else the one we can stop ourselves.
  const all = (await purchases(d.kv, p.householdId, d.now)).filter((x) => x.kind === "subscription" && x.status !== "none" && (!r.body.id || x.id === r.body.id));
  const e = all.find((x) => x.source === "stripe" && isLive(x, d.now) && !!x.cancelAtPeriodEnd !== cancelIt) ?? all.find((x) => x.source === "stripe" && isLive(x, d.now)) ?? all[0];
  if (!e || !isLive(e, d.now) || e.source === "gift" || e.source === "manual" || (e.status === "canceled" && !cancelIt)) return err(404, "no-subscription");
  if (e.source !== "stripe") {
    // Apple/Google subscriptions can only be cancelled inside the store that billed them.
    return { status: 409, json: { error: "managed-by-store", source: e.source, help: e.source === "apple" ? "https://apps.apple.com/account/subscriptions" : "https://play.google.com/store/account/subscriptions" } };
  }
  if (!e.stripeSubscriptionId) return err(409, "no-subscription-id");
  if (!env("STRIPE_SECRET_KEY")) return err(503, "billing-not-configured"); // stopping must work also when nothing is for sale
  await stripe(`/subscriptions/${e.stripeSubscriptionId}`, { cancel_at_period_end: String(cancelIt) });
  const next: Purchase = { ...e, cancelAtPeriodEnd: cancelIt, updatedAt: d.now };
  await locked(`lock:ent:${p.householdId}`, d, () => putPurchase(d.kv, p.householdId, next));
  return { status: 200, json: { entitlement: next } };
}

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

/**
 * Write one message about one purchase, in the family's lock. `next` gets what we knew about it. Returns why it was not used, or null.
 * A message older than the last one used changes nothing.
 */
export const note = (hid: string, id: string, at: number, d: FamilyDeps, next: (prev: Purchase | undefined, all: Purchase[]) => Purchase | string) => locked(`lock:ent:${hid}`, d, async () => {
  const all = await purchases(d.kv, hid, d.now), prev = all.find((p) => p.id === id);
  if ((prev?.eventAt ?? 0) > at) return "older";
  const p = next(prev, all);
  if (typeof p === "string") return p;
  await putPurchase(d.kv, hid, { ...p, id, eventAt: at, updatedAt: d.now });
  return null;
});
/** What this purchase gives: the product as it is today, and for the same product never less than before. A product we no longer list keeps what it gave. */
export function given(id: string | undefined, product: Product | undefined, prev: Purchase | undefined): Pick<Purchase, "product" | "gives"> | null {
  if (!product || !id) return prev ? { product: prev.product, gives: prev.gives } : null;
  if (prev?.product !== id) return { product: id, gives: grantOf(product) };
  return { product: id, gives: givesNow(prev) };
}
/** Somebody paid for something we do not know. Failing makes the shop send it again, and shows in its list: better than money for nothing. */
export class UnknownProduct extends Error {}

export async function stripeSub(sub: any, hid: string, at: number, d: FamilyDeps): Promise<void> {
  const item = sub.items?.data?.[0], price = item?.price, end = sub.current_period_end ?? item?.current_period_end; // newer Stripe versions keep it with the item
  // "unpaid": Stripe has stopped trying. If they pay after all, it says "active" again.
  const status = ({ active: "active", trialing: "trialing", past_due: "past_due", unpaid: "canceled", canceled: "canceled" } as Record<string, Purchase["status"]>)[sub.status] ?? "none";
  const id = sub.metadata?.product ?? productFor("stripe", price?.lookup_key)?.[0];
  await note(hid, sub.id, at, d, (prev) => {
    // Stripe counts in seconds. In the same second: an ended one never starts again, and "not paid yet" comes before "paid".
    if (prev && prev.eventAt === at && (prev.status === "canceled" || status === "none")) return "older";
    const what = given(id, strategy().products[id], prev);
    if (!what) throw new UnknownProduct();
    return {
      ...what, id: sub.id, source: "stripe", kind: "subscription", status, stripeCustomerId: sub.customer, stripeSubscriptionId: sub.id,
      // Over is over: a subscription stopped at once does not run on to the end it had.
      currentPeriodEnd: status === "canceled" ? Math.min(sub.ended_at ? sub.ended_at * 1000 : at, end ? end * 1000 : at) : end ? end * 1000 : prev?.currentPeriodEnd,
      cancelAtPeriodEnd: !!sub.cancel_at_period_end || !!sub.cancel_at,
      price: price ? { amountCents: price.unit_amount, interval: price.recurring?.interval === "year" ? "year" : "month", currency: price.currency } : prev?.price, updatedAt: d.now,
    };
  });
}
/** A payment made once: `over` when it was paid back or taken back by the bank. That can arrive before the payment itself. */
export async function stripeOnce(payment: string, meta: any, over: boolean, more: Partial<Purchase>, at: number, d: FamilyDeps): Promise<void> {
  const hid = meta?.household;
  if (!hid || !payment || !(await d.kv.get(householdKey(hid)))) return;
  await note(hid, payment, at, d, (prev) => {
    if (prev?.status === "none") return "older";
    const what = given(meta.product, strategy().products[meta.product], prev);
    if (!what) throw new UnknownProduct();
    return { ...prev, ...what, ...more, id: payment, source: "stripe", kind: "once", status: over ? "none" : "active", updatedAt: d.now };
  });
}

export async function stripeWebhook(r: Req, d: FamilyDeps): Promise<FamilyResult> {
  if (!verifyStripeSignature(r.raw ?? "", r.headers?.["stripe-signature"], env("STRIPE_WEBHOOK_SECRET"), Math.floor(d.now / 1000))) return err(400, "bad-signature");
  let ev: any;
  try { ev = JSON.parse(r.raw ?? "{}"); } catch { return err(400, "bad-json"); }
  if (!ev || typeof ev.id !== "string") return err(400, "bad-event");
  if (!(await d.kv.set(`stripe-ev:${ev.id}`, 1, { nx: true, ttlSec: 7 * 86400 }))) return { status: 200, json: { duplicate: true } };
  try {
    const obj = ev.data?.object ?? {}, at = Number(ev.created) * 1000 || d.now;
    if (ev.type === "checkout.session.completed" && obj.subscription && obj.client_reference_id) {
      const sub = await stripe(`/subscriptions/${obj.subscription}`, {}, "GET");
      if (await d.kv.get(householdKey(obj.client_reference_id))) await stripeSub({ ...sub, metadata: { product: obj.metadata?.product, ...sub.metadata } }, obj.client_reference_id, at, d);
    } else if ((ev.type === "checkout.session.completed" || ev.type === "checkout.session.async_payment_succeeded") && obj.mode === "payment" && obj.payment_status === "paid") {
      await stripeOnce(obj.payment_intent, { household: obj.client_reference_id, product: obj.metadata?.product }, false,
        { price: { amountCents: obj.amount_total, currency: obj.currency }, ...(obj.customer ? { stripeCustomerId: obj.customer } : {}) }, at, d);
    } else if (ev.type === "charge.refunded" && obj.refunded) { // all of it; a part paid back takes nothing away
      await stripeOnce(obj.payment_intent, obj.metadata, true, {}, at, d);
    } else if (ev.type === "charge.dispute.closed" && obj.status === "lost") {
      const charge = await stripe(`/charges/${obj.charge}`, {}, "GET");
      await stripeOnce(charge.payment_intent, charge.metadata, true, {}, at, d);
    } else if (ev.type?.startsWith("customer.subscription.")) {
      const hid = obj.metadata?.household;
      if (hid && (await d.kv.get(householdKey(hid)))) await stripeSub(obj, hid, at, d);
    }
  } catch (e) {
    await d.kv.del(`stripe-ev:${ev.id}`); // Stripe sends it again: that one must not be taken for a copy, or a paid plan is lost
    throw e;
  }
  return { status: 200, json: { ok: true } };
}

const STORES: Record<string, "apple" | "google"> = { APP_STORE: "apple", MAC_APP_STORE: "apple", PLAY_STORE: "google" };
/** Families whose TEST purchases count: ours, and the one a store's reviewer signs in with. Everybody else's test purchase gives nothing. */
export const testers = () => env("REVENUECAT_TEST_HOUSEHOLDS").split(",").map((s) => s.trim()).filter(Boolean);

/**
 * RevenueCat -> Apple/Google. The Authorization header must equal REVENUECAT_WEBHOOK_SECRET; app_user_id is the household id.
 * Events can come twice, late or in the wrong order, so each purchase keeps the time of the last one used (`eventAt`).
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
    why = (await counts(hid)) ? await fromStore(ev, hid, source, at, d) : ev.environment === "SANDBOX" ? "sandbox" : "unknown-household";
  }
  if (why === "unknown-product") return err(503, why); // somebody paid for it: RevenueCat tries again, and shows it as failed
  // Marked only now: if anything above failed, RevenueCat's next try does the work.
  await d.kv.set(seen, 1, { ttlSec: 7 * 86400 });
  return why ? ignored(why) : { status: 200, json: { ok: true } };
}

/** One store event about one purchase. Returns why it was not used, or null. */
function fromStore(ev: any, hid: string, source: "apple" | "google", at: number, d: FamilyDeps): Promise<string | null> {
  const [pid, product] = productFor(source, ev.product_id) ?? [];
  // The first receipt's number stays the same through every renewal. Without one, a family has each product once from each store.
  const id = String(ev.original_transaction_id ?? `${source}-${pid ?? ev.product_id}`);
  return note(hid, id, at, d, (prev) => {
    const change = ev.type === "PRODUCT_CHANGE" && !!prev; // names the old product; the new one comes with its own purchase or renewal
    const what = change ? { product: prev!.product, gives: prev!.gives } : given(pid, product, prev);
    if (!what) return "unknown-product";
    const kind: Purchase["kind"] = ev.type === "NON_RENEWING_PURCHASE" ? "once" : prev?.kind ?? (product?.kind === "once" ? "once" : "subscription");
    const base = { ...what, id, source, kind, updatedAt: d.now };
    if (kind === "once") {
      if (ev.type === "NON_RENEWING_PURCHASE" || ev.type === "REFUND_REVERSED") return { ...base, status: "active" };
      if (ev.type === "CANCELLATION" || ev.type === "EXPIRATION") return { ...base, status: "none" }; // for something bought once, this is a refund
      return "type";
    }
    const end = Number(ev.expiration_at_ms) || prev?.currentPeriodEnd;
    if (!end) return "no-end"; // a subscription without an end would never stop
    const put = (e: Pick<Purchase, "status"> & Partial<Purchase>): Purchase => ({ ...base, currentPeriodEnd: end, cancelAtPeriodEnd: false, ...e });
    switch (ev.type) {
      case "INITIAL_PURCHASE": case "RENEWAL": case "UNCANCELLATION": case "PRODUCT_CHANGE": case "REFUND_REVERSED":
        return put({ status: ev.period_type === "TRIAL" ? "trialing" : "active" });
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
  });
}

/**
 * Somebody pressed "Restore purchases" while signed in to another family: what they bought in that store moves there, and leaves the first.
 * Given first and taken after: if this stops half way, RevenueCat's next try finds it still there to move.
 */
async function transfer(from: string[], to: string | undefined, source: "apple" | "google", at: number, d: FamilyDeps): Promise<string | null> {
  const had: { hid: string; p: Purchase }[] = [];
  for (const hid of from) if (hid !== to) for (const p of await purchases(d.kv, hid, d.now)) if (p.source === source && p.status !== "none" && (p.eventAt ?? 0) <= at) had.push({ hid, p });
  if (!had.length) return "nothing-to-move";
  // Without `to` it went to somebody who is not a family here: it only leaves.
  if (to) for (const { p } of had) await note(to, p.id, at, d, () => p);
  for (const { hid, p } of had) await note(hid, p.id, at, d, (prev) => ({ ...(prev ?? p), status: "none" }));
  return null;
}

register({
  "GET shop": shop,
  "GET access": access,
  "GET billing/subscription": subscription,
  "POST billing/checkout": checkout,
  "POST billing/cancel": cancel,
  "POST billing/resume": resume,
  "POST billing/webhook/stripe": stripeWebhook,
  "POST billing/webhook/revenuecat": revenueCatWebhook,
});
