// What is sold, how, where, and on or off: read from src/config/money.json (how to change it: docs/money.md).
//
// Three rules hold by the shape of this file, not by somebody remembering them:
//  - Code asks "may this family use X?" (may / limit). There is no plan to ask about.
//  - A thing nobody can buy right now is open to everybody. Nothing is ever locked without a door. So with selling off, with a settings file
//    that is missing or broken, or with a shop that is not set up, everything is free and nothing is offered.
//  - What a family bought is written with the purchase (purchases.ts), so no change here can take it away.
// A sale opens named things. There is no kind of sale for coins, packs or anything random, and no price: prices come from the shops.
import type { Purchase } from "./purchases";
import { givesNow, isLive } from "./purchases";

/** Something that can be free or paid. With `free` and `full` it is an amount (null: no limit); without, it is simply open or not. */
export interface Thing { name: string; free?: number; full?: number | null }
export type Kind = "once" | "subscription" | "download";
/** `download`: an app that costs money in the store before it is installed. We never offer it ourselves and it locks nothing here. */
export interface Product {
  on: boolean; name: string; kind: Kind; every?: "month" | "year"; trialDays?: number; unlocks: string[];
  /** Where it is sold, and its name in that shop. `web` is our website (Stripe's lookup key); every other place is one of our apps. */
  in: Record<string, { stripe?: string; apple?: string; google?: string }>;
}
export interface Strategy { selling: boolean; things: Record<string, Thing>; products: Record<string, Product> }

export const CLOSED: Strategy = { selling: false, things: {}, products: {} };

type Obj = Record<string, unknown>;
const NAME = /^[a-z0-9]+([.-][a-z0-9]+)*$/, STORE_ID = /^[A-Za-z0-9][A-Za-z0-9._-]{1,99}$/;
function obj(v: unknown, where: string, keys?: string[]): Obj {
  if (typeof v !== "object" || v === null || Array.isArray(v)) throw new Error(`${where} must be an object`);
  const extra = keys && Object.keys(v).find((k) => !keys.includes(k));
  if (extra) throw new Error(`${where}: "${extra}" is not a setting (${keys!.join(", ")})`);
  return v as Obj;
}
const named = (v: unknown, where: string) => Object.entries(obj(v, where)).map(([k, x]) => { if (!NAME.test(k)) throw new Error(`${where}: "${k}" must be small letters and digits, joined by "-" or "."`); return [k, x] as const; });
const bool = (v: unknown, where: string) => { if (typeof v !== "boolean") throw new Error(`${where} must be true or false`); return v; };
const text = (v: unknown, where: string) => { if (typeof v !== "string" || !v.trim() || v.length > 80) throw new Error(`${where} must be 1 to 80 letters`); return v; };
const whole = (v: unknown, where: string, lo: number, hi: number) => { if (!Number.isInteger(v) || (v as number) < lo || (v as number) > hi) throw new Error(`${where} must be a whole number from ${lo} to ${hi}`); return v as number; };

/** Reads the settings. Throws an Error that says what is wrong. */
export function readStrategy(raw: unknown): Strategy {
  const s = obj(raw, "money.json", ["selling", "things", "products"]);
  const things: Strategy["things"] = {}, products: Strategy["products"] = {}, taken = new Map<string, string>();
  for (const [id, v] of named(s.things, "things")) {
    const t = obj(v, id, ["name", "free", "full"]);
    if (("free" in t) !== ("full" in t)) throw new Error(`${id}: an amount needs both "free" and "full"`);
    things[id] = { name: text(t.name, `${id}: name`) };
    if (!("free" in t)) continue;
    const free = whole(t.free, `${id}: free`, 0, 100_000), full = t.full === null ? null : whole(t.full, `${id}: full`, 1, 100_000);
    if (full !== null && full <= free) throw new Error(`${id}: "full" must be more than "free"`);
    Object.assign(things[id], { free, full });
  }
  for (const [id, v] of named(s.products, "products")) {
    const p = obj(v, id, ["on", "name", "kind", "every", "trialDays", "unlocks", "in"]), kind = p.kind;
    if (kind !== "once" && kind !== "subscription" && kind !== "download") throw new Error(`${id}: kind must be "once", "subscription" or "download". Coins, packs and random things cannot be sold`);
    if (kind === "subscription" ? p.every !== "month" && p.every !== "year" : p.every !== undefined || p.trialDays !== undefined) throw new Error(`${id}: a subscription needs "every" ("month" or "year"); nothing else may have "every" or "trialDays"`);
    const unlocks = p.unlocks as string[];
    if (!Array.isArray(unlocks) || !unlocks.length || new Set(unlocks).size !== unlocks.length || unlocks.some((t) => typeof t !== "string" || !Object.hasOwn(things, t))) throw new Error(`${id}: "unlocks" must name one or more of the things, each once`);
    const places: Product["in"] = {};
    for (const [place, w] of named(p.in, `${id}: in`)) {
      const shops = obj(w, `${id} in ${place}`, place === "web" ? ["stripe"] : ["apple", "google"]);
      if (!Object.keys(shops).length) throw new Error(`${id} in ${place}: say its name in the shop`);
      for (const [shop, name] of Object.entries(shops)) {
        if (typeof name !== "string" || !STORE_ID.test(name)) throw new Error(`${id} in ${place}: "${shop}" is not a shop's product name`);
        // One name in a shop means one product, for ever: a receipt has to say what was bought.
        if ((taken.get(`${shop}:${name}`) ?? id) !== id) throw new Error(`${id}: ${shop} already uses "${name}" for ${taken.get(`${shop}:${name}`)}`);
        taken.set(`${shop}:${name}`, id);
      }
      places[place] = shops;
    }
    if (kind === "download" && places.web) throw new Error(`${id}: a download is sold by a store, not on the website`);
    products[id] = {
      on: bool(p.on, `${id}: on`), name: text(p.name, `${id}: name`), kind, unlocks, in: places,
      ...(kind === "subscription" ? { every: p.every as "month" } : {}), ...(p.trialDays === undefined ? {} : { trialDays: whole(p.trialDays, `${id}: trialDays`, 3, 90) }),
    };
    if (products[id].on && !Object.keys(places).length) throw new Error(`${id} is on, but sold nowhere`);
  }
  return { selling: bool(s.selling, "selling"), things, products };
}

/** The same, for the running site: anything wrong means nothing is for sale. A test keeps a broken file from being merged. */
export function safeStrategy(json: string | undefined): Strategy {
  try { return readStrategy(JSON.parse(json ?? "")); } catch { return CLOSED; }
}
// A glob, not an import: a file that is not there is then "nothing is for sale", not a site that does not start.
const file = import.meta.glob("../../config/money.json", { query: "?raw", import: "default", eager: true }) as Record<string, string>;
const LIVE = safeStrategy(Object.values(file)[0]);
let now: Strategy = LIVE;
export const strategy = () => now;
/** Tests only: another strategy, or back to the file's. */
export function useStrategy(raw?: unknown): void { now = raw === undefined ? LIVE : readStrategy(raw); }

const env = (k: string) => !!process.env[k];
/** Can a purchase in this place be made AND reach us? If not, the place sells nothing. */
export const shopReady = (place: string) => (place === "web" ? env("STRIPE_SECRET_KEY") && env("STRIPE_WEBHOOK_SECRET") : env("REVENUECAT_WEBHOOK_SECRET"));
/** What is on sale now in one place. */
export const onSale = (place: string): [string, Product][] => (now.selling && shopReady(place) ? Object.entries(now.products).filter(([, p]) => p.on && Object.hasOwn(p.in, place)) : []);
/** Is anything on sale anywhere? */
export const anySale = () => [...new Set(Object.values(now.products).flatMap((p) => Object.keys(p.in)))].some((place) => onSale(place).length > 0);
/** Can anybody buy this thing now, anywhere? If not it is open. */
const hasDoor = (thing: string) => now.selling && Object.values(now.products).some((p) => p.on && p.kind !== "download" && p.unlocks.includes(thing) && Object.keys(p.in).some(shopReady));

/** May somebody with these purchases (a guest: none) use this thing now? */
export const may = (bought: Purchase[], thing: string, at: number): boolean => !hasDoor(thing) || bought.some((p) => isLive(p, at) && thing in givesNow(p));
/** How much of it. Infinity: no limit. */
export function limit(bought: Purchase[], thing: string, at: number): number {
  const t = now.things[thing], n = (v: number | null | undefined | true) => (typeof v === "number" ? v : Infinity);
  if (!t || t.free === undefined || !hasDoor(thing)) return Math.max(n(t?.full), ...bought.filter((p) => isLive(p, at) && thing in givesNow(p)).map((p) => n(givesNow(p)[thing])));
  return Math.max(t.free, ...bought.filter((p) => isLive(p, at) && thing in givesNow(p)).map((p) => n(givesNow(p)[thing])));
}
/** What a product gives if it is bought now, as it is written with the purchase. */
export const grantOf = (p: Product): Purchase["gives"] => Object.fromEntries(p.unlocks.map((t) => [t, now.things[t]?.free === undefined ? true : now.things[t].full ?? null]));
/** Which product a shop's own name means. Also products that are off: people go on renewing them. Google writes "product:plan". */
export function productFor(shop: "stripe" | "apple" | "google", name: unknown): [string, Product] | undefined {
  const plain = String(name ?? "").split(":")[0];
  return plain ? Object.entries(now.products).find(([, p]) => Object.values(p.in).some((w) => w[shop] === plain)) : undefined;
}
