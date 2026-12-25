// Gift and promo codes: a code we made that gives a family a product for free, for good or for some days. Made with POST /api/admin/gifts
// (docs/money.md), used by a parent on /family. Only on the website: inside an app Apple allows no codes but its own.
// We keep the code scrambled, so nobody who sees the database can use it. A gift is not a sale: it works with selling off.
import { createHash, randomInt } from "node:crypto";
import { isApp } from "../in-app";
import { limited, TRIES_TTL_SEC } from "../profile/tries";
import type { FamilyDeps, FamilyResult } from "./accounts";
import { parentFrom } from "./accounts";
import type { KV } from "./kv";
import { locked } from "./lock";
import { grantOf, strategy } from "./money";
import { purchases, putPurchase } from "./purchases";
import { register, type Req } from "./router";

interface Gift { product: string; days?: number; left: number; ends: number }
const err = (status: number, error: string): FamilyResult => ({ status, json: { error } });
const DAY = 86400_000, LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // none that look alike
const tidy = (code: unknown) => String(code ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "");
const hash = (code: string) => createHash("sha256").update(`gift:${code}`).digest("hex").slice(0, 32);
const giftKey = (h: string) => `gift:${h}`;
const count = (v: unknown, lo: number, hi: number, d: number) => (v === undefined ? d : Number.isInteger(v) && (v as number) >= lo && (v as number) <= hi ? (v as number) : NaN);

/** `days`: how long it lasts once used (none: for good). `uses`: how many families. `endsInDays`: how long the code itself works. */
export async function makeGift(input: { product?: unknown; days?: unknown; uses?: unknown; endsInDays?: unknown }, kv: KV, now: number): Promise<FamilyResult> {
  const product = String(input.product ?? ""), days = input.days === undefined ? undefined : count(input.days, 1, 3650, NaN), uses = count(input.uses, 1, 10_000, 1), ends = count(input.endsInDays, 1, 365, 90);
  if (!Object.hasOwn(strategy().products, product)) return err(400, "unknown-product");
  if (Number.isNaN(days) || Number.isNaN(uses) || Number.isNaN(ends)) return err(400, "bad-number");
  const code = Array.from({ length: 12 }, () => LETTERS[randomInt(LETTERS.length)]).join("");
  const gift: Gift = { product, ...(days ? { days } : {}), left: uses, ends: now + ends * DAY };
  await kv.set(giftKey(hash(code)), gift, { ttlSec: ends * 86400 });
  return { status: 201, json: { code: code.match(/.{4}/g)!.join("-"), ...gift } };
}

export async function redeem(r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const p = await parentFrom(r.tokens, d);
  if (!p) return err(401, "parent-required");
  if (isApp(r.headers?.["user-agent"])) return err(403, "use-website");
  const h = hash(tidy(r.body.code)), key = giftKey(h), id = `gift-${h}`, tries = `giftlock:${p.id}`;
  let out: FamilyResult = err(404, "no-such-code");
  const known = !!(await d.kv.get<Gift>(key));
  const tried = await limited([{ max: 10, get: async () => Number((await d.kv.get<number>(tries)) ?? 0), add: () => d.kv.incr(tries, TRIES_TTL_SEC), giveBack: () => d.kv.decr(tries) }], () => known);
  if (tried === "locked") return err(429, "locked");
  if (tried === "wrong") return out;
  // One use at a time, so the last one cannot be used twice. The family gets it first: if this stops half way, the code has a use too many, not a family too few.
  await locked(`lock:gift:${h}`, d, async () => {
    const g = await d.kv.get<Gift>(key), product = g && strategy().products[g.product];
    if (!g || !product || g.left < 1 || g.ends < d.now) return void (out = err(410, "code-used-up"));
    out = await locked(`lock:ent:${p.householdId}`, d, async () => {
      if ((await purchases(d.kv, p.householdId, d.now)).some((x) => x.id === id)) return err(409, "already-used");
      const until = g.days ? d.now + g.days * DAY : undefined;
      await putPurchase(d.kv, p.householdId, { id, product: g.product, source: "gift", kind: "once", gives: grantOf(product), status: "active", ...(until ? { currentPeriodEnd: until } : {}), updatedAt: d.now });
      return { status: 200, json: { name: product.name, until: until ?? null } };
    });
    if (out.status === 200) await d.kv.set(key, { ...g, left: g.left - 1 }, { ttlSec: Math.max(1, Math.ceil((g.ends - d.now) / 1000)) });
  });
  return out;
}
register({ "POST billing/gift": redeem });
