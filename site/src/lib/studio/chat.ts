// `mayChat` is the ONE place that decides whether a family may start or go on with a chat now. A new game asks it, and so does the pass for
// the chat panel, which is asked for again about every half hour for as long as the panel is open.
// Two limits, both the owner's to set: messages a day, and what the month's work comes to at list price (usage.ts). canopy enforces neither, and its
// numbers come up to 15 minutes late, so a family can go a little over.
import { householdKey, parentIdKey, type FamilyDeps } from "../family/accounts";
import { studioYes } from "../family/changes";
import { agreed } from "../family/consent";
import { locked } from "../family/lock";
import type { Household, ParentRecord } from "../family/types";
import { limits, monthCap, type Member } from "./access";
import type { Line, Pass } from "./canopy";
import { forgetting } from "./forget";
import { gamesOf } from "./games";
import { NOTICE_VERSION } from "./notice";
import { month, payer, spentIn } from "./usage";

export type Why = "paused" | "agree-first" | "deleting" | "enough-today" | "enough-month";
export type May = { ok: true; left: number } | { ok: false; why: Why };
const TTL = 3 * 86400;
interface Today { day: string; since: number }
/** The family's calendar day, and when it began (to the minute is plenty). */
export function today(tz: string, now: number): Today {
  const fmt = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  const p = Object.fromEntries(fmt.formatToParts(now).map((x) => [x.type, x.value]));
  return { day: `${p.year}-${p.month}-${p.day}`, since: now - (Number(p.hour) * 60 + Number(p.minute) + 1) * 60_000 };
}
const dayOf = async (m: Member, d: FamilyDeps) => { const hh = await d.kv.get<Household>(householdKey(m.hid)); return { hh, ...today(hh?.timezone ?? "America/Denver", d.now) }; };
/** Today's messages of each conversation. A number here only ever goes up: a conversation that is put away was still typed. */
interface Chat { sessions: Record<string, number> }
const total = (c: Chat | null) => Object.values(c?.sessions ?? {}).reduce((a, b) => a + b, 0);
/** Adds to today's record. Under a lock: opening a conversation and asking for a pass happen at the same moment when the page loads. */
const note = (m: Member, day: string, seen: Record<string, number>, d: FamilyDeps) => locked(`lock:studio:chat:${m.hid}`, d, async () => {
  const was = (await d.kv.get<Chat>(chatKey(m.hid, day)))?.sessions ?? {}, next = { ...was };
  for (const [s, n] of Object.entries(seen)) if (Object.hasOwn(next, s) || Object.keys(next).length < 60) next[s] = Math.max(next[s] ?? 0, n);
  await d.kv.set(chatKey(m.hid, day), { sessions: next }, { ttlSec: TTL });
});
const chatKey = (hid: string, day: string) => `studio:chat:${hid}:${day}`, buildKey = (hid: string, day: string) => `studio:builds:${hid}:${day}`;

/** Given the studio, and their grown-up said yes to the words as they are today. Null when both hold. */
async function standing(m: Member, d: FamilyDeps): Promise<Why | null> {
  if (!m.access) return "paused";
  const { hh } = await dayOf(m, d), p = hh && (await d.kv.get<ParentRecord>(parentIdKey(hh.parentIds[0]!)));
  return p && agreed(p) && studioYes(p, m.family.agreed?.textVersion, NOTICE_VERSION) ? null : "agree-first";
}
export async function mayChat(m: Member, d: FamilyDeps): Promise<May> {
  const why = (await standing(m, d)) ?? ((await forgetting(d.kv, m.family.sub)) ? "deleting" : null);
  if (why) return { ok: false, why };
  const { day } = await dayOf(m, d), [l, chat, cap, spent] = await Promise.all([limits(d.kv), d.kv.get<Chat>(chatKey(m.hid, day)), monthCap(d.kv, m.hid), spentIn(d.kv, m.hid, month(d.now))]);
  if (spent.usd >= cap * 1e6) return { ok: false, why: "enough-month" };
  const left = l.messagesPerDay - total(chat);
  return left > 0 ? { ok: true, left } : { ok: false, why: "enough-today" };
}
/** May what they already asked for go on: reading and keeping a game (`more` 0), or one more version of it? The last message of the day gets its answer. */
export async function mayBuild(m: Member, more: 0 | 1, d: FamilyDeps): Promise<Why | null> {
  const why = await standing(m, d);
  if (why || !more) return why;
  const { day } = await dayOf(m, d), builds = Number((await d.kv.get<number>(buildKey(m.hid, day))) ?? 0);
  return builds < (await limits(d.kv)).buildsPerDay ? null : "enough-today";
}

/** One more version sent by Game Maker. */
export async function countBuild(m: Member, d: FamilyDeps): Promise<void> { await d.kv.incr(buildKey(m.hid, (await dayOf(m, d)).day), TTL); }
/** The panel opened this conversation: from now on its messages of today count. */
export async function chatOpened(m: Member, session: string, d: FamilyDeps): Promise<void> {
  await note(m, (await dayOf(m, d)).day, { [session]: 0 }, d);
}
/** The games' own conversations too, not only those opened today: a page left open over midnight does not say again which one it shows. */
export async function sessionsOf(m: Member, d: FamilyDeps): Promise<string[]> {
  const [c, games] = await Promise.all([d.kv.get<Chat>(chatKey(m.hid, (await dayOf(m, d)).day)), gamesOf(m.family, d.kv)]);
  return [...new Set([...Object.keys(c?.sessions ?? {}), ...games.flatMap((g) => g.session ?? [])])];
}
/**
 * A pass for the chat panel, or why not. The panel talks to canopy itself, so what was typed is counted here, when it asks for its next
 * pass: a family can go over by what it types in one half hour, never by more. If canopy cannot be read, the last count stands.
 */
export async function passFor(m: Member, line: Line, d: FamilyDeps): Promise<Pass | Why | "no-answer"> {
  const may = await mayChat(m, d);
  if (!may.ok) return may.why;
  await payer(m.family.sub, m.hid, d);
  const pass = await line.pass(m.family.sub, d.now);
  if (!pass) return "no-answer";
  const { day, since } = await dayOf(m, d), all = await sessionsOf(m, d);
  const counts = await Promise.all(all.map(async (s) => [s, (await line.typed(pass.token, [s], since))?.length ?? 0] as const));
  if (counts.length) await note(m, day, Object.fromEntries(counts), d);
  const now = await mayChat(m, d);
  return now.ok ? pass : now.why;
}
