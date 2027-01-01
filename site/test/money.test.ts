// One set of tests, run under every way of selling we may want to try, and while changing from any one to any other with things already bought.
import { signedUp } from "./parent";
import { createHmac } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { beforeEach, describe, expect, it } from "vitest";
import * as A from "../src/lib/family/accounts";
import { setFetch } from "../src/lib/family/billing";
import { makeGift } from "../src/lib/family/gifts";
import { memoryKV } from "../src/lib/family/kv";
import { limit, may, readStrategy, safeStrategy, strategy, useStrategy, CLOSED } from "../src/lib/family/money";
import { purchases, type Purchase } from "../src/lib/family/purchases";
import "../src/lib/family/register";
import { handle, type Req } from "../src/lib/family/router";
import { loadBundles } from "../src/lib/arcade-manifest";
import { live, sell, sellNothing, WAYS } from "./strategies";

const T = Date.UTC(2026, 11, 25), DAY = 86400e3, PW = "correct horse battery", APP = "Mozilla/5.0 MarshellisGamesApp/1.0.0";
let d: A.FamilyDeps, parent: A.Tokens, hid: string, sent: { path: string; body: string }[], n = 0, prices: Record<string, object>;
type R = { status: number; json: any };
const call = (method: string, p: string, body: object = {}, over: Partial<Req> = {}) => handle({ method, path: p.split("/"), body: body as never, tokens: parent, query: {}, ...over }, d) as Promise<R>;
const family = async () => { const s = await signedUp({ email: `p${++n}@x.com`, password: PW }, d); return { t: { parent: s.cookies![0].value, household: s.cookies![1].value }, id: (s.json as any).household.id as string }; };
const at = (ms: number) => { d = { ...d, now: ms }; };
const login = async (id = hid) => { const hh: any = await d.kv.get(A.householdKey(id)), p: any = await d.kv.get(A.parentIdKey(hh.parentIds[0])); const s = await A.loginParent({ email: p.email, password: PW }, d); return { parent: s.cookies![0].value, household: s.cookies![1].value }; };

beforeEach(async () => {
  const users = new Map<string, any>();
  d = { kv: memoryKV(), secret: "sec", now: T, anyName: true, store: { getUser: async (u: string) => users.get(u) ?? null, createUser: async (u: string, r: any) => (users.has(u) ? false : (users.set(u, r), true)) } as never };
  sent = []; prices = {};
  setFetch((async (url: string, init: any) => {
    const p = url.replace("https://api.stripe.com/v1", ""); sent.push({ path: p, body: decodeURIComponent(String(init?.body ?? "")) });
    const json = p.startsWith("/prices") ? { data: [...new URLSearchParams(p.split("?")[1]).getAll("lookup_keys[]")].map((k) => ({ id: `price-${k}`, lookup_key: k, unit_amount: 500, currency: "usd", recurring: strategy().products[Object.keys(strategy().products).find((x) => strategy().products[x].in.web?.stripe === k)!].every ? { interval: strategy().products[Object.keys(strategy().products).find((x) => strategy().products[x].in.web?.stripe === k)!].every } : null, ...prices[k] })) }
      : p === "/checkout/sessions" ? { url: "https://checkout.stripe.test/1" } : p.startsWith("/charges/") ? { payment_intent: p.slice(9).replace("ch-", ""), metadata: { household: hid, product: "reports" } } : { id: "x" };
    return { ok: true, json: async () => json };
  }) as never);
  sellNothing(); ({ t: parent, id: hid } = await family());
});

// ---- the shops, saying what they really say -------------------------------------------------------
const stripeSays = (type: string, object: object, when = d.now, id = `evt-${++n}`) => {
  const raw = JSON.stringify({ id, type, created: Math.floor(when / 1000), data: { object } }), t = Math.floor(d.now / 1000);
  return call("POST", "billing/webhook/stripe", {}, { raw, headers: { "stripe-signature": `t=${t},v1=${createHmac("sha256", "whsec").update(`${t}.${raw}`).digest("hex")}` } });
};
const storeSays = (type: string, product_id: string, over: object = {}, when = d.now) => call("POST", "billing/webhook/revenuecat", { event: { id: `rc-${++n}`, type, event_timestamp_ms: when, app_user_id: hid, store: "APP_STORE", environment: "PRODUCTION", product_id, original_transaction_id: `o-${product_id}`, expiration_at_ms: null, ...over } }, { headers: { authorization: "Bearer rc" } });
/** A family buys `id` on the website, all the way: the button, the payment, Stripe's message. */
async function buyOnWeb(id: string, end = d.now + 30 * DAY): Promise<void> {
  expect((await call("POST", "billing/checkout", { product: id })).status, `checkout ${id}`).toBe(200);
  const meta = { household: hid, product: id }, p = strategy().products[id];
  expect(sent.at(-1)!.body).toContain(`[household]=${hid}`);
  const r = p.kind === "subscription"
    ? await stripeSays("customer.subscription.created", { id: `sub-${id}`, customer: "cus", status: "active", current_period_end: end / 1000, metadata: meta, items: { data: [{ price: { unit_amount: 500, currency: "usd", recurring: { interval: p.every } } }] } })
    : await stripeSays("checkout.session.completed", { mode: "payment", payment_status: "paid", payment_intent: `pi-${id}`, client_reference_id: hid, metadata: { product: id }, amount_total: 500, currency: "usd" });
  expect(r).toMatchObject({ status: 200, json: { ok: true } });
}
/** The same in an app. */
async function buyInApp(id: string, end = d.now + 30 * DAY): Promise<void> {
  const p = strategy().products[id], name = Object.entries(p.in).find(([k]) => k !== "web")![1].apple!;
  expect((await storeSays(p.kind === "subscription" ? "INITIAL_PURCHASE" : "NON_RENEWING_PURCHASE", name, p.kind === "subscription" ? { expiration_at_ms: end } : {})).json).toEqual({ ok: true });
}
const mine = (id = hid) => purchases(d.kv, id, d.now);
const THINGS = ["children", "questions", "reports", "publishing", "tower"];
/** Everything a family may use now, as one comparable value. */
const can = (bought: Purchase[], when = d.now) => Object.fromEntries(THINGS.map((t) => [t, ["children", "questions"].includes(t) ? limit(bought, t, when) : may(bought, t, when)]));
/** Is `now` at least `before`, thing by thing? */
const noLess = (now: Record<string, any>, before: Record<string, any>) => THINGS.every((t) => Number(now[t]) >= Number(before[t]));
const OPEN = { children: 8, questions: Infinity, reports: true, publishing: true, tower: true };
const on = () => Object.entries(strategy().products).filter(([, p]) => p.on).map(([id]) => id);

describe.each(Object.keys(WAYS) as (keyof typeof WAYS)[])("selling: %s", (way) => {
  beforeEach(() => sell(way));

  it("nothing is locked unless something on sale opens it, and buying that opens it, on the web and in an app", async () => {
    const before = can([]), sold = on();
    for (const t of THINGS) expect(before[t] === (OPEN as any)[t], t).toBe(!sold.some((id) => strategy().products[id].unlocks.includes(t)));
    for (const id of sold) for (const buy of [buyOnWeb, buyInApp]) {
      const f = await family(); parent = f.t; hid = f.id;
      expect(can(await mine())).toEqual(before);
      await buy(id);
      for (const t of strategy().products[id].unlocks) expect(can(await mine())[t], `${id} opens ${t}`).toBe((OPEN as any)[t]);
      // the real pages agree with the rule
      const said = (await call("GET", "access")).json.may;
      for (const t of THINGS) { const v = can(await mine())[t]; expect(said[t]).toBe(v === Infinity ? null : v); }
    }
  });
  it("a parent is offered what is for sale, with Stripe's price; a child, a guest and an app's web page are not", async () => {
    const r = (await call("GET", "billing/subscription")).json;
    expect(r.selling).toBe(on().length > 0);
    expect(r.offers.map((o: any) => o.id).sort()).toEqual(on().sort());
    for (const o of r.offers) expect(o.price).toEqual({ amountCents: 500, currency: "usd" });
    for (const p of ["billing/subscription", "billing/checkout"]) for (const tokens of [{}, { household: parent.household }]) expect((await call(p.endsWith("checkout") ? "POST" : "GET", p, { product: on()[0] }, { tokens })).status).toBe(401);
    const child = JSON.stringify((await call("GET", "access", {}, { tokens: { household: parent.household } })).json);
    for (const id of Object.keys(strategy().products)) if (!THINGS.includes(id)) expect(child).not.toContain(id);
    expect(child).not.toMatch(/price|product|offer|sell|buy/i);
    if (on()[0]) expect((await call("POST", "billing/checkout", { product: on()[0] }, { headers: { "user-agent": APP } })).json).toEqual({ error: "buy-in-app" });
  });
  it("an app hears what it may offer, without saying who asks", async () => {
    for (const app of ["games", "tower"]) {
      const r = await call("GET", "shop", {}, { tokens: {}, query: { app } }), want = on().filter((id) => app in strategy().products[id].in);
      expect(r.json.products.map((p: any) => p.id)).toEqual(want); expect(r.json.selling).toBe(want.length > 0);
      for (const p of r.json.products) expect(p).toMatchObject({ apple: expect.any(String), google: expect.any(String), unlocks: expect.any(Array) });
      expect(JSON.stringify(r.json)).not.toMatch(/price|amount/i);
    }
    expect((await call("GET", "shop", {}, { query: { app: "no-such-app" } })).json).toEqual({ selling: false, products: [] });
    expect((await call("GET", "shop", {}, { query: { app: "web" } })).status).toBe(400);
  });
  it("the same thing is not sold twice to one family", async () => {
    for (const id of on()) {
      const f = await family(); parent = f.t; hid = f.id; await buyInApp(id);
      expect((await call("POST", "billing/checkout", { product: id })).json, id).toEqual({ error: "already-have" });
      expect((await call("GET", "billing/subscription")).json.offers.map((o: any) => o.id)).not.toContain(id);
    }
  });
  it("paid back: it closes again, for that purchase only", async () => {
    const before = can([]);
    for (const id of on()) {
      const f = await family(); parent = f.t; hid = f.id; const once = strategy().products[id].kind === "once";
      await buyInApp(id); await buyInApp(id);
      if (once) { await buyOnce2(id); expect(noLess(can(await mine()), before)).toBe(true); }
      at(d.now + 1000);
      await storeSays("CANCELLATION", Object.entries(strategy().products[id].in).find(([k]) => k !== "web")![1].apple!, { cancel_reason: "CUSTOMER_SUPPORT", ...(once ? {} : { expiration_at_ms: d.now - 1 }) });
      if (once) { for (const t of strategy().products[id].unlocks) expect(can(await mine())[t]).toBe((OPEN as any)[t]); await stripeSays("charge.refunded", { refunded: true, payment_intent: `pi-${id}`, metadata: { household: hid, product: id } }); }
      expect(can(await mine())).toEqual(before);
    }
  });
});
/** The payment message alone: the family has it already, so the button would refuse. */
const buyOnce2 = (id: string) => stripeSays("checkout.session.completed", { mode: "payment", payment_status: "paid", payment_intent: `pi-${id}`, client_reference_id: hid, metadata: { product: id }, amount_total: 500, currency: "usd" });

describe("changing how we sell, with things already bought", () => {
  const pairs = (Object.keys(WAYS) as (keyof typeof WAYS)[]).flatMap((a) => (Object.keys(WAYS) as (keyof typeof WAYS)[]).filter((b) => b !== a).map((b) => [a, b] as const));
  it.each(pairs)("%s -> %s takes nothing from anybody who paid", async (a, b) => {
    sell(a);
    for (const id of on()) for (const buy of [buyOnWeb, buyInApp]) {
      sell(a); const f = await family(); parent = f.t; hid = f.id; await buy(id);
      const paid = strategy().products[id].unlocks, had = can(await mine());
      sell(b);
      for (const t of paid) expect(Number(can(await mine())[t]), `${id}: ${t}`).toBeGreaterThanOrEqual(Number(had[t]));
      const seen = (await call("GET", "billing/subscription")).json;
      expect(seen.bought).toHaveLength(1); // a parent still sees it, and can still stop it
    }
  });
  it("a subscription goes on renewing after we stopped selling it, still gives what it gave, and can be cancelled with everything off", async () => {
    sell("subscription"); await buyOnWeb("family-month"); await buyInApp("family-month");
    for (const way of ["once and a bundle", "all free"] as const) {
      sell(way); at(d.now + 29 * DAY); parent = await login();
      expect((await storeSays("RENEWAL", "family.month", { expiration_at_ms: d.now + 31 * DAY })).json).toEqual({ ok: true });
      expect(can((await mine()).filter((p) => p.source === "apple")).reports).toBe(true);
    }
    sell({ ...WAYS.subscription, selling: false }); await stripeSays("customer.subscription.updated", { id: "sub-family-month", customer: "cus", status: "active", current_period_end: d.now / 1000 + 1e6, metadata: { household: hid, product: "family-month" }, items: { data: [] } });
    const r = await call("POST", "billing/cancel", { password: PW }); expect(r.status).toBe(200); expect(sent.at(-1)!.body).toBe("cancel_at_period_end=true");
  });
  it("a product that is changed, or taken out of the file, keeps what it gave; what is added is a present", async () => {
    sell("once and a bundle"); await buyOnWeb("bundle");
    const less = structuredClone(WAYS["once and a bundle"]); less.products.bundle.unlocks = ["publishing"];
    sell(less); expect(can(await mine())).toMatchObject({ reports: true, tower: true, publishing: true });
    const gone = structuredClone(WAYS["once and a bundle"]); delete (gone.products as any).bundle;
    sell(gone); expect(can(await mine())).toMatchObject({ reports: true, tower: true });
    // amounts too: they were promised 8 children
    sell("subscription"); await buyInApp("family-year"); const small = structuredClone(WAYS.subscription); small.things.children.full = 4; small.things.questions.full = 50;
    sell(small); expect(can(await mine())).toMatchObject({ children: 8, questions: Infinity });
  });
});

describe("one family, every shop", () => {
  it("bought twice in two stores: both are kept and shown, and one ending leaves the other", async () => {
    sell("subscription"); await buyInApp("family-month"); await storeSays("INITIAL_PURCHASE", "family.month:monthly", { store: "PLAY_STORE", original_transaction_id: "GPA.1", expiration_at_ms: d.now + 40 * DAY });
    const r = (await call("GET", "billing/subscription")).json;
    expect(r.bought.map((b: any) => b.source).sort()).toEqual(["apple", "google"]); expect(r.alsoPaying).toHaveLength(1);
    at(T + 35 * DAY); expect(can(await mine()).reports).toBe(true); at(T + 41 * DAY); expect(can(await mine()).reports).toBe(false);
  });
  it("Restore in another family moves everything bought in that store, once and subscription, and nothing from the website", async () => {
    sell("once and a bundle"); await buyInApp("reports"); await buyInApp("tower"); await buyOnce2("bundle"); const other = await family();
    at(T + 1000); await storeSays("TRANSFER", "", { app_user_id: undefined, transferred_from: [hid], transferred_to: [other.id] });
    expect((await mine(other.id)).map((p) => p.product).sort()).toEqual(["reports", "tower"]);
    expect((await mine()).filter((p) => p.status !== "none").map((p) => p.product)).toEqual(["bundle"]);
    expect((await storeSays("NON_RENEWING_PURCHASE", "reports", {}, T)).json).toEqual({ ignored: "older" });
  });
  it("messages in the wrong order: a refund before its payment, an end before its start", async () => {
    sell("once and a bundle");
    const pay = { mode: "payment", payment_status: "paid", payment_intent: "pi-1", client_reference_id: hid, metadata: { product: "reports" }, amount_total: 500, currency: "usd" };
    at(T + 5000); await stripeSays("charge.refunded", { refunded: true, payment_intent: "pi-1", metadata: { household: hid, product: "reports" } });
    await stripeSays("checkout.session.completed", pay, T); expect(can(await mine()).reports).toBe(false);
    await stripeSays("checkout.session.completed", { ...pay, payment_intent: "pi-2", payment_status: "unpaid" }); expect(can(await mine()).reports).toBe(false); // a slow bank
    await stripeSays("checkout.session.async_payment_succeeded", { ...pay, payment_intent: "pi-2" }); expect(can(await mine()).reports).toBe(true);
    await stripeSays("charge.refunded", { refunded: false, payment_intent: "pi-2", metadata: { household: hid, product: "reports" } }); expect(can(await mine()).reports).toBe(true); // a part of it
    await stripeSays("charge.dispute.closed", { status: "won", charge: "ch-pi-2" }); expect(can(await mine()).reports).toBe(true);
    await stripeSays("charge.dispute.closed", { status: "lost", charge: "ch-pi-2" }); expect(can(await mine()).reports).toBe(false);
  });
  it("Stripe's messages from one second, in any order, and a card that never works again", async () => {
    sell("subscription"); const sub = (status: string) => ({ id: "sub-1", customer: "cus", status, current_period_end: (d.now + 30 * DAY) / 1000, metadata: { household: hid, product: "family-month" }, items: { data: [] } });
    for (const s of ["active", "incomplete"]) await stripeSays("customer.subscription.updated", sub(s)); expect(can(await mine()).reports).toBe(true);
    at(d.now + DAY); await stripeSays("customer.subscription.updated", sub("past_due")); expect(can(await mine()).reports).toBe(true); // still trying
    at(d.now + DAY); await stripeSays("customer.subscription.updated", sub("unpaid")); at(d.now + 1000); expect(can(await mine()).reports).toBe(false);
    at(d.now + DAY); await stripeSays("customer.subscription.updated", sub("active")); expect(can(await mine()).reports).toBe(true); // they paid after all
  });
  it("a product we do not know is never the Family plan, and the shop is told to try again", async () => {
    sell("subscription");
    expect((await storeSays("INITIAL_PURCHASE", "somebody.elses", { expiration_at_ms: T + 30 * DAY })).status).toBe(503);
    await expect(stripeSays("customer.subscription.created", { id: "s", customer: "c", status: "active", current_period_end: 2e9, metadata: { household: hid, product: "nope" }, items: { data: [] } })).rejects.toThrow();
    expect(await mine()).toEqual([]);
    sell("once and a bundle"); await buyInApp("tower"); expect(can(await mine())).toMatchObject({ tower: true, reports: false });
  });
  it("in a single-game app nobody has an account: we store nothing, and the store keeps what was bought", async () => {
    sell("free part and one unlock");
    expect((await storeSays("NON_RENEWING_PURCHASE", "tower.premium", { app_user_id: "$RCAnonymousID:abc" })).json).toEqual({ ignored: "unknown-household" });
    expect(await d.kv.keys("ent:$RC")).toEqual([]);
  });
  it("a free start is given once for each family, and only when the product has one", async () => {
    sell("subscription with a free start"); await call("POST", "billing/checkout", { product: "trial" }); expect(sent.at(-1)!.body).toContain("trial_period_days]=7");
    await buyOnWeb("trial", T + 7 * DAY); at(T + 8 * DAY); parent = await login();
    await call("POST", "billing/checkout", { product: "trial" }); expect(sent.at(-1)!.body).not.toContain("trial_period_days");
  });
  it("a price that Stripe does not have, or has for something else, is not offered", async () => {
    sell("subscription"); prices["family-year"] = { recurring: { interval: "month" } }; prices["family-month"] = { lookup_key: "other" };
    expect((await call("GET", "billing/subscription")).json.offers).toEqual([]);
    expect((await call("POST", "billing/checkout", { product: "family-year" })).json).toEqual({ error: "no-price" });
  });
  it("a family that bought something for good is not cleaned away or refused deletion", async () => {
    sell("once and a bundle"); await buyOnWeb("reports");
    expect((await call("DELETE", "household", { password: PW })).status).toBe(200); expect(await d.kv.keys("ent:")).toEqual([]);
  });
  it("what was saved before there were several products still counts", async () => {
    sell("subscription"); await d.kv.set(`ent:${hid}`, { plan: "family", status: "active", source: "manual", updatedAt: 0, others: [{ plan: "family", status: "canceled", source: "stripe", stripeSubscriptionId: "s", currentPeriodEnd: 1, updatedAt: 0 }] });
    expect(can(await mine())).toMatchObject({ children: 8, questions: Infinity, reports: true }); await buyInApp("family-month"); expect(await mine()).toHaveLength(3);
  });
});

describe("gift codes", () => {
  const make = async (o: object) => ((await makeGift(o, d.kv, d.now)).json as any).code as string;
  const use = (code: string, over: Partial<Req> = {}) => call("POST", "billing/gift", { code }, over);
  it("gives a product for some days or for good, once to each family, as often as it says, and never in an app", async () => {
    sell("subscription"); const code = await make({ product: "family-month", days: 30, uses: 2 });
    expect(code).toMatch(/^[A-Z2-9]{4}(-[A-Z2-9]{4}){2}$/); expect(JSON.stringify((d.kv as any).dump())).not.toContain(code.replace(/-/g, ""));
    expect((await use(code, { headers: { "user-agent": APP } })).json).toEqual({ error: "use-website" });
    expect((await use(code, { tokens: { household: parent.household } })).status).toBe(401);
    expect((await use(` ${code.toLowerCase()} `)).json).toMatchObject({ name: "Family, monthly", until: T + 30 * DAY });
    expect(can(await mine()).reports).toBe(true); expect((await use(code)).json).toEqual({ error: "already-used" });
    expect((await call("GET", "billing/subscription")).json.offers.length).toBe(2); // they may still buy: the gift ends
    parent = (await family()).t; expect((await use(code)).status).toBe(200); parent = (await family()).t; expect((await use(code)).json).toEqual({ error: "code-used-up" });
    at(T + 31 * DAY); expect(can(await mine()).reports).toBe(false);
  });
  it("two families at once cannot both have the last use, and guessing is stopped", async () => {
    sell("subscription"); const code = await make({ product: "family-year" }), all = [parent, (await family()).t, (await family()).t];
    expect((await Promise.all(all.map((tokens) => use(code, { tokens })))).map((r) => r.status).sort()).toEqual([200, 410, 410]);
    for (let i = 0; i < 10; i++) expect((await use(`WRONG${i}`)).status).toBe(404);
    expect((await use(code)).json).toEqual({ error: "locked" });
  });
  it("refuses to make one for nothing, or with silly numbers", async () => {
    for (const o of [{}, { product: "nope" }, { product: "family-month", days: 0 }, { product: "family-month", uses: 1.5 }, { product: "family-month", endsInDays: 9999 }]) expect((await makeGift(o, d.kv, d.now)).status, JSON.stringify(o)).toBe(400);
  });
});

describe("nothing by accident", () => {
  const nothing = async () => {
    expect(can([])).toEqual({ ...OPEN, children: expect.any(Number) }); expect(can([]).children).toBeGreaterThanOrEqual(8);
    const r = (await call("GET", "billing/subscription")).json; expect(r).toMatchObject({ selling: false, offers: [] });
    for (const app of ["games", "tower"]) expect((await call("GET", "shop", {}, { query: { app } })).json).toEqual({ selling: false, products: [] });
    expect((await call("POST", "billing/checkout", { product: "family-month" })).status).toBeGreaterThanOrEqual(400);
  };
  it("the file as it is today: valid, every product off, everything open", async () => {
    expect(readStrategy(live)).toEqual(live); expect(live.selling).toBe(false); expect(Object.values(live.products).some((p) => p.on)).toBe(false);
    sell(live); await nothing();
  });
  it("one switch turns all selling off, and nobody loses anything", async () => {
    sell("subscription"); await buyOnWeb("family-month"); const had = can(await mine());
    sell({ ...WAYS.subscription, selling: false }); expect(noLess(can(await mine()), had)).toBe(true); await nothing();
  });
  it("a file that is missing, broken or half right sells nothing and locks nothing", async () => {
    sell("subscription"); await buyInApp("family-month"); const had = can(await mine());
    const half = structuredClone(WAYS.subscription) as any; half.products["family-year"].unlocks = ["typo"];
    for (const bad of [undefined, "", "{", "null", "[]", "{}", JSON.stringify(half), JSON.stringify({ ...WAYS.subscription, selling: "yes" })]) {
      expect(safeStrategy(bad), String(bad)).toEqual(CLOSED); useStrategy(CLOSED);
      expect(noLess(can(await mine()), had)).toBe(true); await nothing();
      expect((await A.addProfile(parent, { nickname: `kid${++n}`, birthYear: 2017 }, d)).status).toBe(201);
    }
    for (let i = 0; i < 20; i++) await A.addProfile(parent, { nickname: `kid${++n}`, birthYear: 2017 }, d);
    expect(((await d.kv.get(A.householdKey(hid))) as any).profiles).toHaveLength(20); // open, not endless
  });
  it("a shop that is not set up sells nothing, so nothing is locked behind it", async () => {
    sell("subscription"); for (const k of ["STRIPE_WEBHOOK_SECRET", "REVENUECAT_WEBHOOK_SECRET"]) delete process.env[k]; await nothing();
  });
  it("Stripe not answering hides the offers, not what they have", async () => {
    sell("subscription"); await buyInApp("family-month"); setFetch((async () => { throw new Error("network"); }) as never);
    expect((await call("GET", "billing/subscription")).json).toMatchObject({ active: true, offers: [] });
  });
  it("an app that costs money in the store locks nothing here, and we never sell it", async () => {
    const paid = structuredClone(WAYS["all free"]); paid.selling = true; paid.products.download = { on: true, name: "Tower", kind: "download", unlocks: ["tower"], in: { "tower-paid": { apple: "tower.paid" } } };
    sell(paid); expect(can([]).tower).toBe(true); expect((await call("POST", "billing/checkout", { product: "download" })).status).toBe(404);
    expect((await call("GET", "shop", {}, { query: { app: "tower-paid" } })).json.products[0]).toMatchObject({ kind: "download", unlocks: ["tower"] });
  });
  it("says no to what may not be sold, and to mistakes", () => {
    const with_ = (id: string, over: object) => ({ ...live, products: { ...live.products, [id]: { ...live.products["family-month"], in: { web: { stripe: "xx" } }, ...over } } });
    const once = { kind: "once", every: undefined };
    expect(() => readStrategy(JSON.parse(JSON.stringify(with_("ok", once))))).not.toThrow();
    for (const [why, over] of Object.entries({ "Coins, packs and random": { kind: "coins" }, 'not a setting': { ...once, amount: 100 }, '"random" is not': { ...once, random: true }, '"price" is not': { price: 5 }, "must name one or more": { unlocks: ["lucky-pack"] }, "whole number": { trialDays: 1 }, 'needs "every"': { every: "week" }, "already uses": { in: { web: { stripe: "family-month" } } }, "sold nowhere": { on: true, in: {} }, "say its name": { in: { web: {} } } }))
      expect(() => readStrategy(JSON.parse(JSON.stringify(with_("x", over)))), why).toThrow(why);
  });
  it("a game on the site that gives random things sells nothing", () => {
    const random = new Set(loadBundles().filter((b) => b.rewards.random || !b.rewards.purchases).map((b) => b.id));
    for (const [id, p] of Object.entries(live.products)) for (const t of p.unlocks) expect(random.has(t.split(".")[0]), `${id} sells ${t}`).toBe(false);
  });
  it("code never asks which plan a family is on, and every thing it asks about is in the file", () => {
    const src = (dir: string): string[] => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? src(path.join(dir, e.name)) : /\.(ts|astro)$/.test(e.name) ? [path.join(dir, e.name)] : []));
    const asked = new Set<string>();
    for (const f of [...src(path.join(__dirname, "../src/lib")), ...src(path.join(__dirname, "../src/pages"))]) {
      const t = fs.readFileSync(f, "utf8"); if (!f.endsWith("purchases.ts")) expect(/effectivePlan|\.plan === |STRIPE_PRICE|PRICE_LABEL/.test(t), f).toBe(false); // purchases.ts reads the old records
      for (const m of t.matchAll(/\b(?:may|limit)\([^"\n]*"([a-z.-]+)", d\.now\)/g)) asked.add(m[1]);
    }
    expect([...asked].sort()).toEqual(["children", "publishing", "questions", "reports"]); for (const t of asked) expect(live.things).toHaveProperty(t);
  });
});
