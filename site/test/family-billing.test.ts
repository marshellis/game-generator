import { describe, it, expect, beforeEach } from "vitest";
import { createHmac } from "node:crypto";
import { memoryKV } from "../src/lib/family/kv";
import * as A from "../src/lib/family/accounts";
import "../src/lib/family/register";
import { handle, type Req } from "../src/lib/family/router";
import { setFetch, verifyStripeSignature } from "../src/lib/family/billing";
import { may } from "../src/lib/family/money";
import { entKey, purchases, type Purchase } from "../src/lib/family/purchases";
import { sell } from "./strategies";

/** Everything the family has bought, and "family" when that opens the progress reports. */
const has = (kv: any, id: string, at = d.now) => purchases(kv, id, at);
const effectivePlan = (all: Purchase[], at: number) => (may(all, "reports", at) ? "family" : "free");
const first = async (kv: any, id: string) => (await has(kv, id)).find((p) => p.status !== "none") ?? null;

const users = new Map<string, any>();
const store: any = { async getUser(u: string) { return users.get(u) ?? null; }, async createUser(u: string, r: any) { if (users.has(u)) return false; users.set(u, r); return true; } };
let d: A.FamilyDeps, parent: A.Tokens, hid: string, stripeCalls: { url: string; body: string; method: string }[];
const call = (method: string, path: string, body: object = {}, over: Partial<Req> = {}) =>
  handle({ method, path: path.split("/"), body: body as never, tokens: parent, query: {}, ...over }, d);

beforeEach(async () => {
  users.clear(); stripeCalls = [];
  sell("subscription");
  d = { kv: memoryKV(), store, secret: "sec", now: Date.UTC(2026, 9, 30), anyName: true };
  const s = await A.signupParent({ email: "m@x.com", password: "correct horse battery", consent: true }, d);
  parent = { parent: s.cookies![0].value, household: s.cookies![1].value };
  hid = ((s.json as any).household.id);
  setFetch((async (url: string, init: any) => {
    stripeCalls.push({ url, body: String(init?.body ?? ""), method: init?.method });
    if (url.includes("/prices?")) return { ok: true, json: async () => ({ data: [["family-month", "price_m", 599, "month"], ["family-year", "price_y", 5900, "year"]].map(([lookup_key, id, unit_amount, interval]) => ({ lookup_key, id, unit_amount, currency: "usd", recurring: { interval } })) }) };
    if (url.includes("/checkout/sessions")) return { ok: true, json: async () => ({ url: "https://checkout.stripe.test/s1" }) };
    return { ok: true, json: async () => ({ id: "sub_1", customer: "cus_1", status: "active", current_period_end: 1_900_000_000, cancel_at_period_end: false, items: { data: [{ price: { lookup_key: "family-month", unit_amount: 599, currency: "usd", recurring: { interval: "month" } } }] } }) };
  }) as never);
});

const signed = (raw: string, t = Math.floor(d.now / 1000)) => ({ "stripe-signature": `t=${t},v1=${createHmac("sha256", "whsec").update(`${t}.${raw}`).digest("hex")}` });
const stripeEvent = (type: string, object: object, id = "evt_" + Math.random()) => JSON.stringify({ id, type, data: { object } });

describe("plans", () => {
  it("free by default; paid only while the period or status says so", () => {
    expect(effectivePlan([], 1)).toBe("free");
    const e: Purchase = { id: "s", product: "family-month", kind: "subscription", gives: { reports: true }, status: "active", source: "stripe", currentPeriodEnd: 100, updatedAt: 0 };
    expect(effectivePlan([e], 50)).toBe("family");
    expect(effectivePlan([e], 200)).toBe("free");
    expect(effectivePlan([{ ...e, status: "canceled" }], 50)).toBe("family"); // paid through the period
    expect(effectivePlan([{ ...e, status: "canceled" }], 200)).toBe("free");
  });
});

describe("checkout + webhooks", () => {
  it("creates a Stripe Checkout session tagged with the household", async () => {
    const r: any = await call("POST", "billing/checkout", { product: "family-year" });
    expect(r.json.url).toMatch(/checkout/);
    expect(stripeCalls[1].body).toContain("price_y");
    expect(decodeURIComponent(stripeCalls[1].body)).toContain(`client_reference_id=${hid}`);
  });
  it("needs a parent and configuration", async () => {
    expect((await call("POST", "billing/checkout", {}, { tokens: {} })).status).toBe(401);
    delete process.env.STRIPE_SECRET_KEY;
    expect((await call("POST", "billing/checkout", {})).status).toBe(503);
  });
  it("rejects unsigned, wrongly signed and stale webhooks", async () => {
    const raw = stripeEvent("customer.subscription.updated", {});
    expect((await call("POST", "billing/webhook/stripe", {}, { raw, headers: {} })).status).toBe(400);
    expect((await call("POST", "billing/webhook/stripe", {}, { raw, headers: { "stripe-signature": "t=1,v1=bad" } })).status).toBe(400);
    expect(verifyStripeSignature(raw, signed(raw, 1)["stripe-signature"], "whsec", Math.floor(d.now / 1000))).toBe(false);
  });
  it("checkout.session.completed grants the family plan; duplicates are ignored", async () => {
    const raw = stripeEvent("checkout.session.completed", { subscription: "sub_1", client_reference_id: hid }, "evt_1");
    expect((await call("POST", "billing/webhook/stripe", {}, { raw, headers: signed(raw) })).status).toBe(200);
    const e = await first(d.kv, hid);
    expect(e).toMatchObject({ product: "family-month", status: "active", source: "stripe", price: { amountCents: 599, interval: "month" } });
    expect(((await call("POST", "billing/webhook/stripe", {}, { raw, headers: signed(raw) })) as any).json.duplicate).toBe(true);
    // the paid plan now lifts the free profile limit
    for (const n of ["kida", "kidb", "kidc"]) expect((await A.addProfile(parent, { nickname: n, birthYear: 2017 }, d)).status).toBe(201);
  });
  it("subscription deleted/updated events flow through by household metadata", async () => {
    await d.kv.set(entKey(hid), { plan: "family", status: "active", source: "stripe", stripeSubscriptionId: "sub_1", updatedAt: 0 });
    const raw = stripeEvent("customer.subscription.deleted", { id: "sub_1", customer: "cus_1", status: "canceled", current_period_end: 1, metadata: { household: hid }, items: { data: [] } });
    await call("POST", "billing/webhook/stripe", {}, { raw, headers: signed(raw) });
    expect((await first(d.kv, hid))!.status).toBe("canceled");
  });
});

it("a Stripe event whose work failed is done when Stripe sends it again", async () => {
  const raw = stripeEvent("checkout.session.completed", { subscription: "sub_1", client_reference_id: hid }, "evt_again"), send = () => call("POST", "billing/webhook/stripe", {}, { raw, headers: signed(raw) });
  const sub = { id: "sub_1", customer: "cus_1", status: "active", current_period_end: 1_900_000_000, metadata: { product: "family-month" }, items: { data: [] } };
  setFetch((async () => { throw new Error("network"); }) as never);
  await expect(send()).rejects.toThrow("network");
  setFetch((async () => ({ ok: true, json: async () => sub })) as never);
  expect((await send()).json).toEqual({ ok: true });
  expect(effectivePlan(await has(d.kv, hid), d.now)).toBe("family");
});

describe("cancel + resume", () => {
  beforeEach(async () => { await d.kv.set(entKey(hid), { plan: "family", status: "active", source: "stripe", stripeSubscriptionId: "sub_1", currentPeriodEnd: Date.UTC(2026, 10, 30), updatedAt: 0 }); });
  it("one call cancels at period end and keeps access until then", async () => {
    const r: any = await call("POST", "billing/cancel", { password: "correct horse battery" });
    expect(r.status).toBe(200);
    expect(stripeCalls[0].body).toContain("cancel_at_period_end=true");
    expect(r.json.entitlement.cancelAtPeriodEnd).toBe(true);
    expect(effectivePlan([r.json.entitlement], d.now)).toBe("family");
  });
  it("can be undone", async () => {
    await call("POST", "billing/cancel", { password: "correct horse battery" });
    const r: any = await call("POST", "billing/resume");
    expect(r.json.entitlement.cancelAtPeriodEnd).toBe(false);
    expect(stripeCalls[1].body).toContain("cancel_at_period_end=false");
  });
  it("store-billed subscriptions point to the store instead of pretending", async () => {
    await d.kv.set(entKey(hid), { plan: "family", status: "active", source: "apple", updatedAt: 0 });
    expect(((await call("POST", "billing/cancel", { password: "correct horse battery" })) as any).json).toMatchObject({ error: "managed-by-store", source: "apple" });
  });
  it("no subscription -> 404; needs a parent", async () => {
    await d.kv.del(entKey(hid));
    expect((await call("POST", "billing/cancel", { password: "correct horse battery" })).status).toBe(404);
    expect((await call("POST", "billing/cancel", {}, { tokens: {} })).status).toBe(401);
  });
});

describe("RevenueCat (Apple + Google)", () => {
  const DAY = 86400e3;
  let n = 0;
  const post = (event: object, auth = "Bearer rc") => call("POST", "billing/webhook/revenuecat", { event }, { headers: { authorization: auth } }) as Promise<{ status: number; json: any }>;
  /** One event as RevenueCat sends it, `at` ms after the start of the test. */
  const ev = (type: string, at: number, over: object = {}) => ({ id: `ev-${++n}`, type, event_timestamp_ms: T + at, app_user_id: hid, store: "APP_STORE", product_id: "family.month", original_transaction_id: "t1", environment: "PRODUCTION", expiration_at_ms: T + 30 * DAY, ...over });
  const rc = (type: string, at: number, over: object = {}) => post(ev(type, at, over));
  const ent = () => first(d.kv, hid);
  const plan = async (at = d.now) => effectivePlan(await has(d.kv, hid, at), at);
  const T = Date.UTC(2026, 9, 30);
  const secondFamily = async () => ((await A.signupParent({ email: `n${++n}@x.com`, password: "correct horse battery", consent: true }, d)).json as any).household.id as string;
  beforeEach(() => { delete process.env.REVENUECAT_TEST_HOUSEHOLDS; });

  it("requires the shared secret, and an unset secret lets nobody in", async () => {
    expect((await post(ev("RENEWAL", 0), "Bearer nope")).status).toBe(401);
    delete process.env.REVENUECAT_WEBHOOK_SECRET;
    expect((await post(ev("RENEWAL", 0), "Bearer ")).status).toBe(401);
    expect(await ent()).toBeNull();
  });
  it("purchase -> active, cancellation -> paid through period, expiration -> free", async () => {
    await rc("INITIAL_PURCHASE", 0);
    expect(await ent()).toMatchObject({ status: "active", source: "apple", cancelAtPeriodEnd: false });
    await rc("CANCELLATION", 1000, { cancel_reason: "UNSUBSCRIBE" });
    expect(await plan()).toBe("family");
    expect((await ent())!.cancelAtPeriodEnd).toBe(true);
    await rc("EXPIRATION", 30 * DAY + 1000);
    expect(await plan(T + 30 * DAY + 2000)).toBe("free");
  });
  it("something else bought in the same RevenueCat project is not the Family plan, and does not end it", async () => {
    const other = { product_id: "onemorefloor.premium", original_transaction_id: "t2", entitlement_ids: ["one-more-floor-premium"] };
    expect((await rc("INITIAL_PURCHASE", 0, other)).status).toBe(503); // money.json does not know it: RevenueCat keeps it and tries again
    expect(await ent()).toBeNull();
    await rc("INITIAL_PURCHASE", 1000, { entitlement_ids: ["family"] });
    expect((await rc("EXPIRATION", 2000, other)).status).toBe(503);
    expect(await plan()).toBe("family");
  });
  it("a renewal moves the end; without one the plan stops at the end by itself", async () => {
    await rc("INITIAL_PURCHASE", 0);
    expect(await plan(T + 31 * DAY)).toBe("free");
    await rc("RENEWAL", 30 * DAY, { expiration_at_ms: T + 60 * DAY });
    expect(await plan(T + 31 * DAY)).toBe("family");
  });
  it("the same event twice changes nothing the second time, even after a newer one", async () => {
    const buy = ev("INITIAL_PURCHASE", 0);
    await post(buy); await rc("CANCELLATION", 0, { cancel_reason: "UNSUBSCRIBE" }); // the same millisecond: only the id tells them apart
    expect((await post(buy)).json).toEqual({ duplicate: true });
    expect((await ent())!.cancelAtPeriodEnd).toBe(true);
  });
  it("a late event cannot undo a newer one", async () => {
    await rc("RENEWAL", 30 * DAY, { expiration_at_ms: T + 60 * DAY });
    expect((await rc("EXPIRATION", 29 * DAY)).json).toEqual({ ignored: "older" });
    expect(await plan(T + 31 * DAY)).toBe("family");
    await rc("EXPIRATION", 61 * DAY);
    expect((await rc("CANCELLATION", 40 * DAY)).json).toEqual({ ignored: "older" });
    expect(await plan(T + 62 * DAY)).toBe("free");
  });
  it("an event that failed half way is done when it comes again", async () => {
    const buy = ev("INITIAL_PURCHASE", 0), set = d.kv.set;
    d.kv.set = async (k, v, o) => { if (k.startsWith("ent:")) throw new Error("storage down"); return set(k, v, o); };
    await expect(post(buy)).rejects.toThrow("storage down");
    d.kv.set = set;
    expect((await post(buy)).json).toEqual({ ok: true });
    expect(await plan()).toBe("family");
  });
  it("a failed charge keeps the plan for the store's grace period and no longer", async () => {
    await rc("INITIAL_PURCHASE", 0);
    const at = 30 * DAY;
    // They come together, in either order.
    for (const order of [["BILLING_ISSUE", "CANCELLATION"], ["CANCELLATION", "BILLING_ISSUE"]]) {
      await d.kv.del(entKey(hid));
      for (const type of order) await rc(type, at, type === "BILLING_ISSUE" ? { grace_period_expiration_at_ms: T + 46 * DAY } : { cancel_reason: "BILLING_ERROR" });
      expect(await plan(T + 40 * DAY), order.join()).toBe("family");
      expect(await plan(T + 47 * DAY), order.join()).toBe("free");
    }
    await d.kv.del(entKey(hid));
    await rc("BILLING_ISSUE", at, { grace_period_expiration_at_ms: null });
    expect(await plan(T + 31 * DAY)).toBe("free");
  });
  it("a refund ends the plan now", async () => {
    await rc("INITIAL_PURCHASE", 0);
    await rc("CANCELLATION", 5 * DAY, { cancel_reason: "CUSTOMER_SUPPORT", expiration_at_ms: T + 5 * DAY - 1 });
    expect(await plan(T + 5 * DAY)).toBe("free");
  });
  it("a test purchase gives nothing, except to a family on the list", async () => {
    expect((await rc("INITIAL_PURCHASE", 0, { environment: "SANDBOX" })).json).toEqual({ ignored: "sandbox" });
    expect((await rc("INITIAL_PURCHASE", 0, { store: "TEST_STORE" })).json).toEqual({ ignored: "store" });
    expect(await ent()).toBeNull();
    process.env.REVENUECAT_TEST_HOUSEHOLDS = ` other , ${hid}`;
    await rc("INITIAL_PURCHASE", 1, { environment: "SANDBOX" });
    expect(await plan()).toBe("family");
  });
  it("keeps nothing about a family that does not exist, or that was deleted", async () => {
    for (const id of ["$RCAnonymousID:abc", "nobody", ""]) expect((await rc("INITIAL_PURCHASE", 0, { app_user_id: id })).json).toEqual({ ignored: "unknown-household" });
    await rc("INITIAL_PURCHASE", 0); await rc("CANCELLATION", 1);
    expect((await call("DELETE", "household", { password: "correct horse battery" })).status).toBe(200);
    await rc("EXPIRATION", 31 * DAY);
    expect(await d.kv.keys("ent:")).toEqual([]);
  });
  it("never makes a subscription without an end, and does not use event types it does not know", async () => {
    expect((await rc("INITIAL_PURCHASE", 0, { expiration_at_ms: null })).json).toEqual({ ignored: "no-end" });
    await rc("INITIAL_PURCHASE", 1);
    expect((await rc("SUBSCRIPTION_PAUSED", 2)).json).toEqual({ ignored: "type" });
    expect(await plan()).toBe("family");
  });

  it("a restore in another family moves the subscription there, and only there", async () => {
    const other = await secondFamily();
    await rc("INITIAL_PURCHASE", 0);
    const move = { ...ev("TRANSFER", 1000), app_user_id: undefined, expiration_at_ms: undefined, transferred_from: ["$RCAnonymousID:x", hid], transferred_to: [other] };
    expect((await post(move)).json).toEqual({ ok: true });
    expect(await plan()).toBe("free");
    expect(await first(d.kv, other)).toMatchObject({ status: "active", source: "apple", currentPeriodEnd: T + 30 * DAY });
    // a purchase event from before the move arrives late: it does not give the first family the plan back
    expect((await rc("RENEWAL", 500)).json).toEqual({ ignored: "older" });
    expect(await plan()).toBe("free");
  });
  it("a move that failed half way is finished when it comes again", async () => {
    const other = await secondFamily(), set = d.kv.set;
    await rc("INITIAL_PURCHASE", 0);
    const move = { ...ev("TRANSFER", 1000), transferred_from: [hid], transferred_to: [other] };
    for (const broken of [other, hid]) {
      d.kv.set = async (k, v, o) => { if (k === entKey(broken)) throw new Error("storage down"); return set(k, v, o); };
      await expect(post(move)).rejects.toThrow("storage down");
    }
    d.kv.set = set;
    await post(move);
    expect(await plan()).toBe("free");
    expect(effectivePlan(await has(d.kv, other), d.now)).toBe("family");
  });
  it("a moved test purchase does not become a real one", async () => {
    const other = await secondFamily();
    process.env.REVENUECAT_TEST_HOUSEHOLDS = hid;
    await rc("INITIAL_PURCHASE", 0, { environment: "SANDBOX" });
    await post({ ...ev("TRANSFER", 1, { environment: "SANDBOX" }), transferred_from: [hid], transferred_to: [other] });
    expect(await first(d.kv, other)).toBeNull();
  });

  describe("next to a subscription bought on the website", () => {
    const web = { plan: "family", status: "active", source: "stripe", stripeCustomerId: "cus_1", stripeSubscriptionId: "sub_1", currentPeriodEnd: T + 20 * DAY, updatedAt: 0 } as const;
    beforeEach(async () => { await d.kv.set(entKey(hid), web); });
    it("the store's events never touch it", async () => {
      await rc("INITIAL_PURCHASE", 0); await rc("EXPIRATION", 1000);
      expect(await ent()).toMatchObject({ source: "stripe", status: "active", stripeSubscriptionId: "sub_1" });
      expect(await plan()).toBe("family");
    });
    it("when the website's ends, the store's still counts, and the other way round", async () => {
      await rc("INITIAL_PURCHASE", 0);
      const raw = stripeEvent("customer.subscription.deleted", { id: "sub_1", customer: "cus_1", status: "canceled", current_period_end: 1, metadata: { household: hid }, items: { data: [] } });
      await call("POST", "billing/webhook/stripe", {}, { raw, headers: signed(raw) });
      expect(await ent()).toMatchObject({ source: "apple" });
      expect(await plan()).toBe("family");
      expect(await plan(T + 31 * DAY)).toBe("free");
    });
    it("a parent who pays twice is told, can stop the website's here, and cannot delete the family while either will charge again", async () => {
      await rc("INITIAL_PURCHASE", 0);
      expect(((await call("GET", "billing/subscription")).json as any)).toMatchObject({ active: true, entitlement: { source: "apple" }, alsoPaying: ["stripe"] });
      const password = "correct horse battery";
      expect((await call("DELETE", "household", { password })).json).toEqual({ error: "cancel-first" });
      expect((await call("POST", "billing/cancel", { password })).status).toBe(200);
      expect(((await call("GET", "billing/subscription")).json as any).alsoPaying).toEqual([]);
      expect((await call("DELETE", "household", { password })).json).toEqual({ error: "cancel-first" });
      await rc("CANCELLATION", 1000);
      expect((await call("DELETE", "household", { password })).status).toBe(200);
    });
  });
  it("the website does not sell a second plan to a family that pays a store", async () => {
    await rc("INITIAL_PURCHASE", 0);
    expect((await call("POST", "billing/checkout", { product: "family-month" })).json).toEqual({ error: "already-have" });
    await rc("CANCELLATION", 1);
    expect((await call("POST", "billing/checkout", { product: "family-month" })).status).toBe(200);
  });
});

describe("parent progress report", () => {
  it("is a paid feature that returns skills and the last days of activity", async () => {
    await d.kv.set(entKey(hid), { plan: "family", status: "active", source: "manual", updatedAt: 0 });
    await A.addProfile(parent, { nickname: "kida", birthYear: 2017 }, d);
    await d.kv.set(A.dataKey("kida", "day:2026-10-30"), { spentSec: 600, earnedSec: 300, asked: 4, questions: 4, correct: 3, rounds: 2, lastTick: 0 });
    await d.kv.set(A.dataKey("kida", "mastery"), { "math.add": { p: 0.96, n: 9, last: 1, v: 2 }, "math.sub": { p: 0.9, n: 6, last: 1 } });
    const r: any = await call("GET", "profiles/kida/progress");
    expect(r.json.skills[0]).toMatchObject({ id: "math.add", mastered: true });
    expect(r.json.skills[1]).toMatchObject({ id: "math.sub", mastered: false }); // an estimate from before knowledge tracing is a head start, not a verdict
    expect(r.json.days[0]).toMatchObject({ day: "2026-10-30", correct: 3, playMin: 10, earnedMin: 5 });
  });
});
