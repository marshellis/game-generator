// What families bought, read back from the shops that sold it. The shops know who paid; our list is a copy made from their messages, and a
// lost message or an old backup leaves it wrong. This reads what is true now and writes it through the same code the messages use.
// It runs every night (report/schedule.ts), so a lost message mends itself; after a restored backup, run it by hand (docs/money.md).
// Gifts and what we gave by hand are only in our list and only in the backup.
import type { FamilyDeps } from "./accounts";
import { householdKey } from "./accounts";
import { note, given, shopFetch, stripe, stripeOnce, stripeSub, testers, UnknownProduct } from "./billing";
import type { KV } from "./kv";
import { productFor } from "./money";
import { entKey, isLive, purchases, type Purchase } from "./purchases";

export interface Rebuilt {
  /** Purchases the shop told us about. */ read: number;
  /** Ours were missing or different. */ changed: number;
  /** Paid for and counting, by a family we do not have. Somebody pays and gets nothing: look into it. */ noFamily: number;
  /** Of a product we do not know. */ unknown: number;
  failed: number;
  /** Counting in our list, and the shop does not know them. We take nothing away for this. */ onlyOurs: number;
}
type Shop = Rebuilt | "not-set-up" | "failed";
export interface Rebuild { /** Our list was right, and complete. */ ok: boolean; wrote: boolean; stripe: Shop; stores: Shop; /** It ran out of time: what comes after was not looked at. */ unfinished: boolean }

/** The real records for reading, with every write kept aside. */
function aside(kv: KV): KV {
  const put = new Map<string, unknown>();
  return {
    get: async <T>(k: string) => (put.has(k) ? (structuredClone(put.get(k)) as T) : kv.get<T>(k)),
    set: async (k, v, o) => { if (o?.nx && put.get(k) != null) return false; put.set(k, structuredClone(v)); return true; },
    del: async (k) => { put.set(k, null); },
    incr: async () => 0, decr: async () => 0, keys: async () => [],
  };
}
/** What a purchase says, without when we last heard of it. */
const says = (all: Purchase[]) => JSON.stringify(all.map(({ updatedAt: _u, eventAt: _e, ...p }) => Object.entries(p).filter(([, v]) => v !== undefined && v !== false).sort()).sort((a, b) => (JSON.stringify(a) < JSON.stringify(b) ? -1 : 1)));

export async function rebuild(kv: KV, now: number, write: boolean, budgetMs = 45_000): Promise<Rebuild> {
  const until = performance.now() + budgetMs, late = () => performance.now() > until;
  const out: Rebuild = { ok: true, wrote: write, stripe: "not-set-up", stores: "not-set-up", unfinished: false };
  const seen = new Set<string>();
  const deps = (k: KV) => ({ kv: k, now }) as FamilyDeps;

  /** One purchase as the shop has it. First on paper; for real only if that changes something. `apply` returns the record's id. */
  async function one(r: Rebuilt, hid: string | undefined, counts: boolean, apply: (d: FamilyDeps) => Promise<string>): Promise<void> {
    r.read++;
    if (!hid || !(await kv.get(householdKey(hid)))) { if (counts) r.noFamily++; return; }
    try {
      const paper = aside(kv), before = says(await purchases(kv, hid, now));
      seen.add(`${hid} ${await apply(deps(paper))}`);
      if (says(await purchases(paper, hid, now)) === before) return;
      if (write) await apply(deps(kv));
      r.changed++;
    } catch (e) { if (e instanceof UnknownProduct) r.unknown++; else r.failed++; }
  }
  const shop = async (fn: (r: Rebuilt) => Promise<void>): Promise<Shop> => {
    const r: Rebuilt = { read: 0, changed: 0, noFamily: 0, unknown: 0, failed: 0, onlyOurs: 0 };
    try { await fn(r); return r; } catch { return "failed"; } // the shop did not answer: nothing is known, so nothing is said about it
  };

  if (process.env.STRIPE_SECRET_KEY) out.stripe = await shop(async (r) => {
    const pages = async (path: string, each: (x: any) => Promise<void>) => {
      for (let after = ""; ;) {
        const page = await stripe(`${path}&limit=100${after && `&starting_after=${after}`}`, {}, "GET");
        for (const x of page.data ?? []) { if (late()) { out.unfinished = true; return; } await each(x); }
        if (!page.has_more || !page.data?.length) return;
        after = page.data.at(-1).id;
      }
    };
    await pages("/subscriptions?status=all", async (sub) => {
      if (!sub.metadata?.household && !sub.metadata?.product) return; // not sold by this site
      await one(r, sub.metadata.household, ["active", "trialing", "past_due"].includes(sub.status), async (d) => { await stripeSub(sub, sub.metadata.household, now, d); return sub.id; });
    });
    await pages("/payment_intents?expand[]=data.latest_charge", async (pay) => {
      const charge = pay.latest_charge, hid = pay.metadata?.household;
      if (pay.status !== "succeeded" || !hid || !pay.metadata.product) return;
      const taken = charge?.disputed ? ((await stripe(`/disputes?payment_intent=${pay.id}`, {}, "GET")).data ?? []).some((x: any) => x.status === "lost") : false;
      const over = !!charge?.refunded || taken;
      await one(r, hid, !over, async (d) => {
        await stripeOnce(pay.id, pay.metadata, over, { price: { amountCents: pay.amount, currency: pay.currency }, ...(pay.customer ? { stripeCustomerId: pay.customer } : {}) }, now, d);
        return pay.id;
      });
    });
  });

  const key = process.env.REVENUECAT_API_KEY, project = process.env.REVENUECAT_PROJECT_ID;
  if (key && project) out.stores = await shop(async (r) => {
    const ask = async (url: string): Promise<any> => {
      const got = await shopFetch(new URL(url, "https://api.revenuecat.com").href, { headers: { authorization: `Bearer ${key}` } });
      if (!got.ok) throw new Error(`revenuecat ${got.status}`);
      return got.json();
    };
    const all = async (path: string): Promise<any[]> => { const items: any[] = []; for (let url: string | null = `/v2/projects/${project}${path}?limit=100`; url;) { const page: any = await ask(url); items.push(...(page.items ?? [])); url = page.next_page ?? null; } return items; };
    const names = new Map((await all("/products")).map((p) => [p.id, p.store_identifier]));
    for (let url: string | null = `/v2/projects/${project}/customers?limit=100`; url;) {
      const page: any = await ask(url);
      for (const { id: hid } of page.items ?? []) {
        if (late()) { out.unfinished = true; return; }
        if (hid.startsWith("$RCAnonymousID:")) continue; // bought in a game's own app: no accounts there, so nothing of ours to mend
        const at = `/customers/${encodeURIComponent(hid)}`;
        const ours = (x: any) => x.customer_id === hid && STORES[x.store] && (x.environment !== "sandbox" || testers().includes(hid));
        for (const s of (await all(`${at}/subscriptions`)).filter(ours)) await one(r, hid, s.gives_access, async (d) => {
          const past = await all(`/subscriptions/${encodeURIComponent(s.id)}/transactions`);
          return fromStore(s, hid, names.get(s.product_id), firstId(s, past), now, d);
        });
        for (const p of (await all(`${at}/purchases`)).filter(ours)) await one(r, hid, p.status === "owned", (d) => fromStore(p, hid, names.get(p.product_id), String(p.store_purchase_identifier), now, d));
      }
      url = page.next_page ?? null;
    }
  });

  if (!out.unfinished) for (const k of await kv.keys(entKey(""))) {
    const hid = k.slice(entKey("").length);
    for (const p of await purchases(kv, hid, now)) {
      const r = p.source === "stripe" ? out.stripe : p.source === "apple" || p.source === "google" ? out.stores : null;
      if (r && typeof r === "object" && isLive(p, now) && !seen.has(`${hid} ${p.id}`)) r.onlyOurs++;
    }
  }
  // A change here is a message from a shop that never reached us, so it is said out loud (the route answers 500, which canopy hears of).
  out.ok = !out.unfinished && [out.stripe, out.stores].every((r) => r === "not-set-up" || (r !== "failed" && r.changed + r.noFamily + r.unknown + r.failed + r.onlyOurs === 0));
  return out;
}

const STORES: Record<string, "apple" | "google"> = { app_store: "apple", mac_app_store: "apple", play_store: "google" };

/**
 * The number our record has: the store's FIRST receipt, as RevenueCat's messages call it (`original_transaction_id`). Its API gives the
 * latest one, so take it from the oldest transaction. Google's renewals are the first number with `..0`, `..1` behind it.
 */
function firstId(s: any, past: any[]): string {
  const first = past.reduce((a, b) => (!a || b.purchased_at < a.purchased_at ? b : a), null)?.id ?? s.store_subscription_identifier;
  return String(first).replace(/\.\.\d+$/, "");
}

/** One purchase from a store, as RevenueCat has it now. Returns the id of the record it is in. */
async function fromStore(x: any, hid: string, sold: string | undefined, first: string, now: number, d: FamilyDeps): Promise<string> {
  const source = STORES[x.store], [pid, product] = productFor(source, sold) ?? [], once = x.object === "purchase";
  const has = await purchases(d.kv, hid, now);
  // A record made without a receipt's number, or under another one, is still the same purchase: a store sells a family each product once.
  const id = (has.find((p) => p.id === first) ?? has.find((p) => p.source === source && p.product === pid && (once || isLive(p, now))))?.id ?? first;
  await note(hid, id, now, d, (prev) => {
    const what = given(pid, product, prev);
    if (!what) throw new UnknownProduct();
    const base = { ...what, id, source, updatedAt: now };
    if (once) return { ...base, kind: "once", status: x.status === "owned" ? "active" : "none" };
    let end = Number(x.ends_at ?? x.current_period_ends_at) || prev?.currentPeriodEnd || now;
    const waiting = x.status === "in_grace_period" || x.status === "in_billing_retry";
    if (!x.gives_access) end = Math.min(end, now);
    else if (end <= now) end = (prev?.currentPeriodEnd ?? 0) > now ? prev!.currentPeriodEnd! : now + 2 * 86400_000; // the store's extra days, of which the end is not told: until the next nights' runs
    return { ...base, kind: "subscription", status: waiting ? "past_due" : !x.gives_access ? "canceled" : x.status === "trialing" ? "trialing" : "active", currentPeriodEnd: end, cancelAtPeriodEnd: x.gives_access && x.auto_renewal_status === "will_not_renew" };
  });
  return id;
}
