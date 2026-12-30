// What Game Maker's work for each family came to, as canopy counts it (its docs/architecture/analytics.md "Usage and metering"; wire: canopy_sdk
// usage.py). Read every five minutes into our own database, one record per answer, model and UTC day, so the owner can see it and set a limit
// (chat.ts asks `spentIn`). The price is Anthropic's list price in millionths of a dollar: what the same work costs there, not what anybody paid.
// Nobody is charged, and a family never sees a price.
import type { FamilyDeps } from "../family/accounts";
import { locked } from "../family/lock";
import type { KV } from "../family/kv";
import { log } from "../report/log";
import type { Line } from "./canopy";

/** One record as canopy sends it; a newer copy with the same id replaces it. */
export interface Used { id: number; day: string; /** When its turn began: just after the message it answers. */ started_at?: string; updated_at: string; sub: string; model: string; messages: number; input_tokens: number; output_tokens: number; cache_read_tokens: number; cache_creation_tokens: number; list_price_microusd: number | null }
export interface UsedPage { records: Used[]; next_cursor: string; more: boolean }
interface Kept { at: string; /** `started_at`, in milliseconds. */ from?: number; model: string; messages: number; tokens: [input: number, output: number, cacheRead: number, cacheWrite: number]; /** Null: this model has no list price yet. */ usd: number | null }
export interface Sum { usd: number; messages: number; tokens: number; /** Calls to a model without a list price: not in `usd`. */ unpriced: number }
const READ = "studio:usage", PAYERS = "studio:payers", KEEP = 400 * 86400, PAGES = 10;
const dayKey = (hid: string, day: string) => `studio:used:${hid}:${day}`, sumKey = (hid: string) => `studio:spent:${hid}`;
const payers = async (kv: KV) => (await kv.get<Record<string, string>>(PAYERS)) ?? {};
const LOCK = "lock:studio:usage";

/** Before a family's first pass: whose spending a random id of ours is. An id that is not here is nobody's, so what is deleted stays deleted. */
export async function payer(sub: string, hid: string, d: FamilyDeps): Promise<void> {
  if ((await payers(d.kv))[sub] === hid) return;
  await locked(LOCK, d, async () => { await d.kv.set(PAYERS, { ...(await payers(d.kv)), [sub]: hid }); });
}
const none = (): Sum => ({ usd: 0, messages: 0, tokens: 0, unpriced: 0 });
const add = (a: Sum, b: Sum): Sum => ({ usd: a.usd + b.usd, messages: a.messages + b.messages, tokens: a.tokens + b.tokens, unpriced: a.unpriced + b.unpriced });
const sum = (all: Iterable<Sum>) => [...all].reduce(add, none());
const days = async (kv: KV, hid: string) => (await kv.get<Record<string, Sum>>(sumKey(hid))) ?? {};
const count = (n: unknown) => (Number.isSafeInteger(n) && (n as number) >= 0 ? (n as number) : 0);
const fine = (r: Used) => Number.isSafeInteger(r?.id) && /^\d{4}-\d\d-\d\d$/.test(r.day) && typeof r.updated_at === "string" && Number.isFinite(Date.parse(r.updated_at)) && typeof r.sub === "string";

/** One page into our records. The same page twice changes nothing, and an older copy never replaces a newer one. */
async function take(records: Used[], d: FamilyDeps): Promise<void> {
  const whose = await payers(d.kv), homes = [...new Set(Object.values(whose))], open = new Map<string, Record<string, Kept>>(), changed = new Set<string>();
  const dayOf = async (hid: string, day: string) => { const k = `${hid} ${day}`; if (!open.has(k)) open.set(k, (await d.kv.get<Record<string, Kept>>(dayKey(hid, day))) ?? {}); return open.get(k)!; };
  for (const r of records.filter(fine)) {
    let hid: string | undefined = whose[r.sub];
    // The parent had the messages deleted: canopy keeps the numbers and forgets whose they were. We still know, by the record.
    if (!r.sub) for (const h of homes) if ((await dayOf(h, r.day))[r.id]) { hid = h; break; }
    if (!hid) continue;
    const day = await dayOf(hid, r.day), had = day[r.id];
    if (had && Date.parse(had.at) >= Date.parse(r.updated_at)) continue;
    const from = Date.parse(r.started_at ?? "");
    day[r.id] = { at: r.updated_at, ...(Number.isFinite(from) && { from }), model: String(r.model ?? "").slice(0, 60), messages: count(r.messages), tokens: [count(r.input_tokens), count(r.output_tokens), count(r.cache_read_tokens), count(r.cache_creation_tokens)], usd: r.list_price_microusd === null ? null : count(r.list_price_microusd) };
    changed.add(`${hid} ${r.day}`);
  }
  const oldest = new Date(d.now - KEEP * 1000).toISOString().slice(0, 10), sums = new Map<string, Record<string, Sum>>();
  for (const k of changed) {
    const [hid, day] = k.split(" ") as [string, string], all = open.get(k)!;
    await d.kv.set(dayKey(hid, day), all, { ttlSec: KEEP });
    if (!sums.has(hid)) sums.set(hid, await days(d.kv, hid));
    sums.get(hid)![day] = sum(Object.values(all).map((x) => ({ usd: x.usd ?? 0, messages: x.messages, tokens: x.tokens.reduce((a, b) => a + b, 0), unpriced: x.usd === null ? x.messages : 0 })));
  }
  for (const [hid, all] of sums) await d.kv.set(sumKey(hid), Object.fromEntries(Object.entries(all).filter(([day]) => day >= oldest)), { ttlSec: KEEP });
}

export interface LastRead { /** Where to go on. */ after: string; /** When canopy last answered. */ at: number }
export const lastRead = async (kv: KV): Promise<LastRead | null> => kv.get<LastRead>(READ);
/** Every five minutes, with the report to canopy. Says what came of it; goes on next time from where it stopped. */
export async function readUsage(line: Pick<Line, "usage"> | null, d: FamilyDeps): Promise<"nobody" | "not-configured" | "no-answer" | "more" | "done"> {
  if (!Object.keys(await payers(d.kv)).length) return "nobody";
  if (!line) return "not-configured";
  let after = (await lastRead(d.kv))?.after ?? "";
  for (let i = 0; i < PAGES; i++) {
    const page = await line.usage(after, d.now);
    // The old numbers stand. The owner's page says how old they are.
    if (!page) { log({ event: "report", level: "warning", route: "/api/admin/canopy-report", error: "studio-usage-not-read" }); return "no-answer"; }
    // The place to go on is saved after the records are: a stop in between reads them again, never past them.
    await locked(LOCK, d, async () => { await take(page.records, d); await d.kv.set(READ, { after: page.next_cursor, at: d.now }); });
    if (!page.more || page.next_cursor === after) return "done";
    after = page.next_cursor;
  }
  return "more";
}

/** The month canopy's days are counted in. */
export const month = (now: number) => new Date(now).toISOString().slice(0, 7);
export const spentIn = async (kv: KV, hid: string, m: string): Promise<Sum> => sum(Object.entries(await days(kv, hid)).filter(([day]) => day.startsWith(m)).map(([, s]) => s));
/** Has the work for a message typed at `t` been read? True when nothing was typed. */
export async function readSince(kv: KV, hid: string, t: number): Promise<boolean> {
  if (!t) return true;
  for (const at of new Set([t, t + 86400_000].map((x) => new Date(x).toISOString().slice(0, 10)))) if (Object.values((await kv.get<Record<string, Kept>>(dayKey(hid, at))) ?? {}).some((r) => (r.from ?? 0) >= t)) return true;
  return false;
}
/** For the family's own copy of their data: the work, not the price. */
export const workOf = async (kv: KV, hid: string) => Object.fromEntries(Object.entries(await days(kv, hid)).map(([day, { messages, tokens }]) => [day, { answers: messages, tokens }]));
export const forgetUsage = (hid: string, d: FamilyDeps) => locked(LOCK, d, async () => {
  const all = await payers(d.kv), left = Object.fromEntries(Object.entries(all).filter(([, h]) => h !== hid));
  for (const day of Object.keys(await days(d.kv, hid))) await d.kv.del(dayKey(hid, day));
  await d.kv.del(sumKey(hid));
  if (Object.keys(left).length) await d.kv.set(PAYERS, left); else await d.kv.del(PAYERS);
});
