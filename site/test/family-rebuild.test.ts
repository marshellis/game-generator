// What families bought, read back from fake shops: Stripe and RevenueCat with their own paging, ids and odd cases.
import { beforeEach, describe, expect, it } from "vitest";
import { memoryKV } from "../src/lib/family/kv";
import { householdKey } from "../src/lib/family/accounts";
import { revenueCatWebhook, setFetch } from "../src/lib/family/billing";
import { entKey, isLive, purchases } from "../src/lib/family/purchases";
import { rebuild } from "../src/lib/family/rebuild";
import { sell } from "./strategies";

const NOW = Date.UTC(2026, 11, 26), DAY = 86400_000, sec = (ms: number) => Math.floor(ms / 1000);
let kv: ReturnType<typeof memoryKV>, subs: any[], pays: any[], disputes: any[], rc: Record<string, { subscriptions: any[]; purchases: any[] }>, past: Record<string, any[]>, down: string, asked: string[];

/** Two on a page, so every list has to be followed. */
const page = (all: any[], url: URL, next: (i: number) => string) => { const i = Number(url.searchParams.get("from") ?? 0); return { items: all.slice(i, i + 2), next_page: i + 2 < all.length ? next(i + 2) : null }; };
beforeEach(async () => {
  kv = memoryKV(); subs = []; pays = []; disputes = []; rc = {}; past = {}; down = ""; asked = [];
  sell("subscription"); process.env.REVENUECAT_API_KEY = "rck"; process.env.REVENUECAT_PROJECT_ID = "proj";
  for (const h of ["ann", "bob"]) await kv.set(householdKey(h), { id: h });
  setFetch((async (href: string, init: any) => {
    const url = new URL(href), ok = (j: unknown) => ({ ok: true, json: async () => j });
    asked.push(`${init?.method ?? "GET"} ${url.pathname}`);
    if (down && href.includes(down)) return { ok: false, status: 503, json: async () => ({}) };
    if (url.host === "api.stripe.com") {
      const all = url.pathname.endsWith("/subscriptions") ? subs : url.pathname.endsWith("/payment_intents") ? pays : disputes;
      const i = url.searchParams.has("starting_after") ? all.findIndex((x) => x.id === url.searchParams.get("starting_after")) + 1 : 0;
      return ok({ data: all.slice(i, i + 2), has_more: i + 2 < all.length });
    }
    expect(init.headers.authorization).toBe("Bearer rck");
    const p = url.pathname.replace("/v2/projects/proj", ""), next = (i: number) => `${url.pathname}?from=${i}`;
    if (p === "/products") return ok(page([{ id: "prod_y", store_identifier: "family.year" }, { id: "prod_x", store_identifier: "other" }, { id: "prod_m", store_identifier: "family.month" }, { id: "prod_g", store_identifier: "family.month:base" }], url, next));
    if (p === "/customers") return ok(page(Object.keys(rc).map((id) => ({ id })), url, next));
    const tx = /^\/subscriptions\/(.+)\/transactions$/.exec(p); if (tx) return ok(page(past[tx[1]!] ?? [], url, next));
    const [, who, what] = /^\/customers\/(.+)\/(subscriptions|purchases)$/.exec(decodeURIComponent(p))!;
    return ok(page(rc[who!]![what as "purchases"], url, next));
  }) as never);
});
const sub = (id: string, household: string | undefined, over: object = {}) => ({ id, customer: "cus", status: "active", metadata: { household, product: "family-month" }, items: { data: [{ current_period_end: sec(NOW + 20 * DAY), price: { lookup_key: "family-month", unit_amount: 599, currency: "usd", recurring: { interval: "month" } } }] }, ...over });
const store = (id: string, who: string, over: object = {}) => ({ object: "subscription", id, customer_id: who, product_id: "prod_m", store: "app_store", environment: "production", ends_at: NOW + 9 * DAY, gives_access: true, status: "active", auto_renewal_status: "will_renew", store_subscription_identifier: "30003", ...over });
const has = (h: string) => purchases(kv, h, NOW);

describe("what families bought, read back from the shops", () => {
  it("an empty list is filled again, from every page; looking alone writes nothing", async () => {
    subs = [sub("s1", "ann"), sub("s2", "bob", { status: "canceled", ended_at: sec(NOW - 5 * DAY) }), sub("s3", "ann", { cancel_at_period_end: true })];
    rc = { x1: { subscriptions: [], purchases: [] }, x2: { subscriptions: [], purchases: [] }, bob: { subscriptions: [store("r1", "bob")], purchases: [] } };
    past.r1 = [{ id: "30003", purchased_at: 3 }, { id: "30002", purchased_at: 2 }, { id: "10001", purchased_at: 1 }];
    const look = await rebuild(kv, NOW, false);
    expect(look).toMatchObject({ ok: false, wrote: false, stripe: { read: 3, changed: 3, failed: 0 }, stores: { read: 1, changed: 1 } });
    expect(await kv.keys("ent:")).toEqual([]);
    expect(await rebuild(kv, NOW, true)).toMatchObject({ ok: false, wrote: true, stripe: { changed: 3 }, stores: { changed: 1 } });
    expect((await has("ann")).map((p) => [p.id, p.status, !!p.cancelAtPeriodEnd])).toEqual([["s1", "active", false], ["s3", "active", true]]);
    const bob = await has("bob");
    expect(bob.find((p) => p.id === "s2")).toMatchObject({ status: "canceled", currentPeriodEnd: NOW - 5 * DAY });
    expect(bob.find((p) => p.source === "apple")).toMatchObject({ id: "10001", product: "family-month", status: "active", currentPeriodEnd: NOW + 9 * DAY });
    expect(await rebuild(kv, NOW + 60_000, true)).toMatchObject({ ok: true, stripe: { changed: 0, onlyOurs: 0 }, stores: { changed: 0, onlyOurs: 0 } });
    expect(asked.every((a) => a.startsWith("GET "))).toBe(true); // it only reads there
  });

  it("a later message about a purchase that was read back finds it, and does not make a second one", async () => {
    rc = { ann: { subscriptions: [store("r1", "ann", { store: "play_store", product_id: "prod_g" })], purchases: [] } };
    past.r1 = [{ id: "GPA.1-2..0", purchased_at: 2 }, { id: "GPA.1-2", purchased_at: 1 }];
    await rebuild(kv, NOW, true);
    const r = await revenueCatWebhook({ headers: { authorization: "Bearer rc" }, body: { event: { id: "e", type: "EXPIRATION", store: "PLAY_STORE", environment: "PRODUCTION", app_user_id: "ann", product_id: "family.month", original_transaction_id: "GPA.1-2", event_timestamp_ms: NOW + DAY, expiration_at_ms: NOW + DAY } } } as never, { kv, now: NOW + DAY } as never);
    expect(r).toMatchObject({ status: 200, json: { ok: true } });
    expect(await has("ann")).toMatchObject([{ id: "GPA.1-2", status: "canceled" }]);
  });

  it("a purchase we have under another number stays that one record", async () => {
    await kv.set(entKey("ann"), { v: 2, all: [{ id: "apple-family-month", product: "family-month", source: "apple", kind: "subscription", gives: { reports: true }, status: "active", currentPeriodEnd: NOW + DAY, updatedAt: 0 }] });
    rc = { ann: { subscriptions: [store("r1", "ann")], purchases: [] } }; past.r1 = [{ id: "10001", purchased_at: 1 }];
    await rebuild(kv, NOW, true);
    expect(await has("ann")).toMatchObject([{ id: "apple-family-month", currentPeriodEnd: NOW + 9 * DAY }]);
  });

  it("money back, late payments, the store's extra days and an end", async () => {
    sell("once and a bundle");
    const pay = (id: string, charge: object) => ({ id, status: "succeeded", amount: 900, currency: "usd", metadata: { household: "ann", product: "reports" }, latest_charge: charge });
    pays = [pay("p1", {}), pay("p2", { refunded: true }), pay("p3", { disputed: true }), { ...pay("p4", {}), status: "canceled" }]; disputes = [{ id: "d", status: "lost" }];
    rc = { bob: { subscriptions: [], purchases: [{ object: "purchase", id: "o", customer_id: "bob", product_id: "prod_r", store: "app_store", environment: "production", status: "owned", store_purchase_identifier: "7" }] } };
    expect(await rebuild(kv, NOW, true)).toMatchObject({ stores: { unknown: 1, changed: 0 } }); // RevenueCat has a product our file does not name
    expect(Object.fromEntries((await has("ann")).map((p) => [p.id, p.status]))).toEqual({ p1: "active", p2: "none", p3: "none" });
    sell("subscription");
    rc = { bob: { subscriptions: [store("g", "bob", { status: "in_grace_period", ends_at: NOW - DAY })], purchases: [] } };
    await rebuild(kv, NOW, true);
    expect(isLive((await has("bob"))[0]!, NOW + DAY)).toBe(true);
    expect((await rebuild(kv, NOW + DAY, true)).stores).toMatchObject({ changed: 0 });
    rc.bob!.subscriptions = [store("g", "bob", { status: "in_billing_retry", ends_at: NOW - DAY, gives_access: false })];
    await rebuild(kv, NOW, true);
    expect(isLive((await has("bob"))[0]!, NOW)).toBe(false);
  });

  it("never takes away what a shop does not mention, never touches a gift, and says so", async () => {
    const mine = (id: string, source: string) => ({ id, product: "family-month", source, kind: "subscription", gives: { reports: true }, status: "active", currentPeriodEnd: NOW + DAY, updatedAt: 0 });
    await kv.set(entKey("ann"), { v: 2, all: [mine("s9", "stripe"), mine("g1", "gift")] });
    expect(await rebuild(kv, NOW, true)).toMatchObject({ ok: false, stripe: { onlyOurs: 1 }, stores: { onlyOurs: 0 } });
    expect((await has("ann")).filter((p) => isLive(p, NOW))).toHaveLength(2);
  });

  it("counts who pays without a family here, and keeps nothing about them", async () => {
    subs = [sub("s1", "gone"), sub("s2", "gone", { status: "canceled" }), sub("s3", undefined, { metadata: {} })];
    const buyer = (id: string) => ({ [id]: { subscriptions: [store("r", id)], purchases: [] } });
    rc = { ...buyer("deleted"), ...buyer("$RCAnonymousID:1") }; // the second bought in a game's own app, which has no accounts
    expect(await rebuild(kv, NOW, true)).toMatchObject({ ok: false, stripe: { read: 2, noFamily: 1, changed: 0 }, stores: { noFamily: 1 } });
    expect(await kv.keys("ent:")).toEqual([]);
  });

  it("test purchases count only for our testers, as in the messages", async () => {
    rc = { ann: { subscriptions: [store("r", "ann", { environment: "sandbox" })], purchases: [] } };
    expect(await rebuild(kv, NOW, true)).toMatchObject({ stores: { read: 0 } });
    process.env.REVENUECAT_TEST_HOUSEHOLDS = "ann";
    try { expect(await rebuild(kv, NOW, true)).toMatchObject({ stores: { changed: 1 } }); } finally { delete process.env.REVENUECAT_TEST_HOUSEHOLDS; }
  });

  it("a shop that does not answer changes nothing and is not taken for an empty one; out of time says so", async () => {
    await kv.set(entKey("ann"), { v: 2, all: [{ id: "s1", product: "family-month", source: "stripe", kind: "subscription", gives: {}, status: "active", currentPeriodEnd: NOW + DAY, updatedAt: 0 }] });
    down = "api.stripe.com";
    expect(await rebuild(kv, NOW, true)).toMatchObject({ ok: false, stripe: "failed", stores: { read: 0 } });
    expect((await has("ann"))[0]!.status).toBe("active");
    down = ""; subs = [sub("s1", "ann")];
    expect(await rebuild(kv, NOW, true, -1)).toMatchObject({ ok: false, unfinished: true, stripe: { read: 0, onlyOurs: 0 } });
  });

  it("with no shop set up there is nothing to do", async () => {
    delete process.env.STRIPE_SECRET_KEY; delete process.env.REVENUECAT_API_KEY;
    expect(await rebuild(kv, NOW, true)).toEqual({ ok: true, wrote: true, stripe: "not-set-up", stores: "not-set-up", unfinished: false });
    expect(asked).toEqual([]);
  });
});
