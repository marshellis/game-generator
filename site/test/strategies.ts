// The ways of selling we want to be able to try, as settings files. All of them know the same products, so a purchase made under one
// means the same under the others. `live` is the file the site runs with.
import fs from "node:fs";
import path from "node:path";
import { useStrategy, type Product, type Strategy } from "../src/lib/family/money";

export const live = JSON.parse(fs.readFileSync(path.join(__dirname, "../src/config/money.json"), "utf8")) as Strategy;
const p = (id: string, x: Omit<Product, "on" | "name" | "in">): Product => ({ on: false, name: id, ...x, in: { web: { stripe: id }, games: { apple: id, google: id }, ...(x.kind === "download" ? { web: undefined } : {}) } }) as Product;
const FAMILY = ["children", "questions", "reports", "publishing"];
const products: Record<string, Product> = {
  ...live.products,
  trial: p("trial", { kind: "subscription", every: "month", trialDays: 7, unlocks: FAMILY }),
  reports: p("reports", { kind: "once", unlocks: ["reports"] }),
  bundle: p("bundle", { kind: "once", unlocks: ["reports", "tower"] }),
  tower: { on: false, name: "Tower: 5 more games", kind: "once", unlocks: ["tower"], in: { web: { stripe: "tower" }, tower: { apple: "tower.premium", google: "tower.premium" } } },
};
const with_ = (on: string[]): Strategy => ({ selling: on.length > 0, things: { ...live.things, tower: { name: "Tower: 5 more games" } }, products: Object.fromEntries(Object.entries(products).map(([id, x]) => [id, { ...x, on: on.includes(id) }])) });

export const WAYS = {
  "all free": with_([]),
  "free part and one unlock": with_(["tower"]),
  subscription: with_(["family-month", "family-year"]),
  "subscription with a free start": with_(["trial"]),
  "once and a bundle": with_(["reports", "tower", "bundle"]),
};
/** Sell like this, with shops that are set up. */
export function sell(way: keyof typeof WAYS | Strategy | object): void {
  process.env.STRIPE_SECRET_KEY = "sk"; process.env.STRIPE_WEBHOOK_SECRET = "whsec"; process.env.REVENUECAT_WEBHOOK_SECRET = "rc";
  useStrategy(typeof way === "string" ? WAYS[way] : way);
}
export function sellNothing(): void {
  for (const k of ["STRIPE_SECRET_KEY", "STRIPE_WEBHOOK_SECRET", "REVENUECAT_WEBHOOK_SECRET"]) delete process.env[k];
  useStrategy();
}
