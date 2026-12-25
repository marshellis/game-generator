// "From one place": a limit on wrong sign-ins and new accounts per internet connection, without keeping an address. What is stored is a
// keyed fingerprint that changes every day and cannot be turned back into the address, and it expires by itself.
import { createHmac } from "node:crypto";
import type { KV } from "../family/kv";
import { TRIES_TTL_SEC, type Tries } from "./tries";

/** One home is one place: an IPv6 home has a whole block of addresses, told apart by its first four groups. */
export function network(address: string): string {
  const a = address.trim().toLowerCase().replace(/^::ffff:(?=\d+\.)/, "");
  if (!a.includes(":")) return a;
  const [head, tail] = a.split("::"), h = head ? head.split(":") : [], t = tail ? tail.split(":") : [];
  const full = a.includes("::") ? [...h, ...Array(Math.max(0, 8 - h.length - t.length)).fill("0"), ...t] : h;
  return full.slice(0, 4).map((x) => x.replace(/^0+(?=.)/, "")).join(":");
}
export function placeOf(address: string | undefined, secret: string, nowMs: number): string | undefined {
  if (!address || !secret) return undefined;
  return createHmac("sha256", secret).update(`place|${new Date(nowMs).toISOString().slice(0, 10)}|${network(address)}`).digest("hex").slice(0, 24);
}

/** Wrong PINs and passwords from one place, over all names together. Room for a whole family's slips. */
export const WRONG_PER_PLACE = 30;
export const NEW_PER_PLACE = 10;
export function placeTries(place: string | undefined, kv: KV | undefined): Tries[] {
  if (!place || !kv) return [];
  const key = `near:tries:${place}`;
  return [{ max: WRONG_PER_PLACE, get: async () => Number((await kv.get<number>(key)) ?? 0), add: () => kv.incr(key, TRIES_TTL_SEC), giveBack: () => kv.decr(key) }];
}
/** Makes an account unless this place made too many today. `make` says whether one was really made; only those count. */
export async function newFromPlace<T>(place: string | undefined, kv: KV | undefined, make: () => Promise<{ made: boolean; result: T }>): Promise<T | "too-many"> {
  if (!place || !kv) return (await make()).result;
  const key = `near:new:${place}`;
  if ((await kv.incr(key, 86400)) > NEW_PER_PLACE) { await kv.decr(key); return "too-many"; }
  const { made, result } = await make();
  if (!made) await kv.decr(key);
  return result;
}
