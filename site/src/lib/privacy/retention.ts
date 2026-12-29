// Nothing is kept for ever (docs/data-retention.md). Once a day this looks at every key and
//   1. gives a timer to anything the inventory says is short-lived and has none, so the database deletes it itself;
//   2. takes anybody off the leaderboards who has no parent's yes to be there (there should be nobody);
//   3. finds accounts and families nobody has used for 12 months. It only COUNTS them, unless the setting RETENTION_DELETE is "on".
// A family is written to first and gets 30 more days; with no way to send email a family is never deleted by this, only counted.
import type { KV } from "../family/kv";
import type { Household, ParentRecord } from "../family/types";
import type { Store } from "../profile/types";
import { householdKey, parentIdKey } from "../family/accounts";
import { deleteFamily } from "../family/consent";
import { isLive, purchases } from "../family/purchases";
import { deletePlayer, onlyYesOnBoards } from "../profile/records";
import type { Mailer } from "../mail";
import { STORED } from "./inventory";

export const IDLE_MONTHS = 12, NOTICE_DAYS = 30;
/** We did not write down when an account was last used before this day, so everybody's 12 months start here at the earliest. */
export const STARTED = Date.UTC(2026, 11, 25);
const SEEN_TTL = 500 * 86400, LAST = "rep:retention";
export const seenKey = (who: string) => `seen:${who}`;
const month = (ms: number) => new Date(ms).toISOString().slice(0, 7);

const noted = new Map<string, string>();
export const forgetNoted = () => noted.clear();
/** Notes the month an account was used: at most one write a month, one read per server process, and never for a guest or a deleted account. */
export async function noteSeen(who: string | null, d: { kv: KV; store: Store }, nowMs: number): Promise<void> {
  if (!who || who.startsWith("guest:")) return;
  const now = month(nowMs), id = who.slice(who.indexOf(":") + 1);
  if (noted.get(who) === now) return;
  if ((await d.kv.get(seenKey(who))) !== now) {
    if (!(who.startsWith("player:") ? await d.store.getUser(id) : await d.kv.get(parentIdKey(id)))) return;
    await d.kv.set(seenKey(who), now, { ttlSec: SEEN_TTL });
  }
  if (noted.size > 5000) noted.clear();
  noted.set(who, now);
}

export interface Timers { /** Seconds left; -1 = no timer, -2 = no such key. */ ttl(key: string): Promise<number>; expire(key: string, sec: number): Promise<unknown> }
export interface Report {
  ts: number; deleting: boolean; keys: number;
  /** Short-lived things that had no timer and got one now. */ timers_set: number;
  /** Keys the inventory does not name: a mistake in our code. */ unnamed: number;
  /** Taken off the leaderboards: no parent's yes. */ off_boards: number;
  accounts: number; accounts_idle: number; accounts_deleted: number;
  families: number; families_idle: number; families_told: number; families_deleted: number;
  /** Idle families we cannot write to, because no email sender is set up. */ families_waiting_for_email: number;
}
interface Deps { kv: KV; store: Store; now: number; timers?: Timers; mail: Mailer | null; deleting: boolean }

export async function retention(d: Deps, run: boolean): Promise<Report> {
  const keys = await d.kv.keys(""), names = (p: string) => keys.filter((k) => k.startsWith(p)).map((k) => k.slice(p.length));
  const out: Report = { ts: d.now, deleting: run && d.deleting, keys: keys.length, timers_set: 0, unnamed: 0, off_boards: 0, accounts: 0, accounts_idle: 0, accounts_deleted: 0, families: 0, families_idle: 0, families_told: 0, families_deleted: 0, families_waiting_for_email: 0 };
  for (const k of keys) {
    const kind = STORED.find((s) => s.keys.test(k));
    if (!kind) out.unnamed++;
    else if (kind.ttl && d.timers && (await d.timers.ttl(k)) === -1) { out.timers_set++; if (run) await d.timers.expire(k, kind.ttl); }
  }
  if (run) out.off_boards = await onlyYesOnBoards(d);
  const edge = new Date(d.now); edge.setUTCMonth(edge.getUTCMonth() - IDLE_MONTHS);
  /** The end of the last month it was used, so nobody goes early. */
  const lastUse = async (who: string, made: number) => {
    const m = await d.kv.get<string>(seenKey(who)), [y, mo] = (m ?? "").split("-").map(Number);
    return Math.max(STARTED, made, m ? Date.UTC(y, mo, 1) : 0);
  };
  const idle = (last: number) => last < edge.getTime();

  const managed = new Set(names("profile:"));
  for (const u of names("user:").filter((x) => !managed.has(x))) {
    out.accounts++;
    const user = await d.store.getUser(u);
    if (!user || !idle(await lastUse(`player:${u}`, user.createdAt))) continue;
    out.accounts_idle++;
    if (out.deleting) { await deletePlayer(u, d); out.accounts_deleted++; }
  }
  for (const id of names("hh:")) {
    out.families++;
    const hh = (await d.kv.get<Household>(householdKey(id)))!, parents = (await Promise.all(hh.parentIds.map((p) => d.kv.get<ParentRecord>(parentIdKey(p))))).filter(Boolean) as ParentRecord[];
    const uses = await Promise.all([...hh.parentIds.map((p) => lastUse(`parent:${p}`, hh.createdAt)), ...hh.profiles.map((u) => lastUse(`player:${u}`, hh.createdAt))]);
    const last = Math.max(...uses, hh.createdAt);
    if (!idle(last) || (await purchases(d.kv, id, d.now)).some((p) => isLive(p, d.now))) continue;
    out.families_idle++;
    if (!d.mail) { out.families_waiting_for_email++; continue; }
    if (!out.deleting || !parents.length) continue;
    if (!hh.noticeAt || hh.noticeAt < last) {
      const told = await Promise.all(parents.map((p) => d.mail!({
        to: p.email, subject: "Your Marshellis Games family will be deleted in 30 days",
        text: `Hello,\n\nNobody in your family has used Marshellis Games for 12 months, so we will delete the account and everything in it in ${NOTICE_DAYS} days.\n\nTo keep it, log in at https://games.marshellis.com/family before then.\n\nTo delete it now, do nothing, or press "Take back my yes and delete everything" on that page.\n`,
      })));
      if (told.every(Boolean)) { await d.kv.set(householdKey(id), { ...hh, noticeAt: d.now }); out.families_told++; }
    } else if (d.now - hh.noticeAt >= NOTICE_DAYS * 86400_000) {
      for (const p of parents) await deleteFamily(p, hh, d as never);
      out.families_deleted++;
    }
  }
  if (run) await d.kv.set(LAST, out, { ttlSec: 40 * 86400 });
  return out;
}
export const lastRun = (kv: KV) => kv.get<Report>(LAST);
