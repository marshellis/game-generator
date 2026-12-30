// The game studio (docs/studio.md): who may use it. Off for every family until one of us gives it to them, and asked again on every request.
// A refusal reads like an address that does not exist, so nobody else can tell that there is a studio.
import { randomBytes } from "node:crypto";
import defaults from "../../data/studio.json";
import { EMAIL_RE, childHousehold, confirmPassword, householdIdFrom, householdKey, parentFrom, parentIdKey, parentKey, type FamilyDeps, type FamilyResult } from "../family/accounts";
import { agreed } from "../family/consent";
import { locked } from "../family/lock";
import type { Req } from "../family/router";
import type { Household, ParentRecord } from "../family/types";
import { verifySession } from "../profile/session";
import type { KV } from "../family/kv";
import { month, spentIn, type Sum } from "./usage";

export const err = (status: number, error: string, more: object = {}): FamilyResult => ({ status, json: { error, ...more } });
export const NOT_HERE = err(404, "not-found");

// ---- limits: data, not code. The file is the start; /api/admin/studio changes them without a deploy.
export type Limits = typeof defaults;
/** The most each may ever be set to (a request holds 4.5 MB, so no file is over 3 MB): the files are in the same database as everybody's accounts, and in its nightly backup. */
const MOST: Limits = { messagesPerDay: 1000, dollarsPerMonth: 10_000, buildsPerDay: 1000, games: 50, files: 200, bytes: 3_000_000, assetBytes: 3_000_000, gameAssets: 20_000_000, familyAssets: 60_000_000, draftsKept: 20, publishedKept: 10 };
export const limits = async (kv: KV): Promise<Limits> => ({ ...defaults, ...(await kv.get<Partial<Limits>>("studio:limits")) });
export async function setLimits(kv: KV, change: unknown): Promise<Limits | null> {
  const given = Object.entries((change ?? {}) as object);
  if (!given.length || given.some(([k, v]) => !Object.hasOwn(MOST, k) || !Number.isInteger(v) || v < 0 || v > MOST[k as keyof Limits])) return null;
  await kv.set("studio:limits", { ...(await kv.get<object>("studio:limits")), ...Object.fromEntries(given) });
  return limits(kv);
}

// ---- which families
type Access = Record<string, { at: number; /** Not our own test family. */ real?: true; /** This family's own limit a month, instead of the one for everybody (`dollarsPerMonth`). */ dollars?: number }>;
const ACCESS = "studio:access", OWNERS = "studio:owners";
const accessMap = async (kv: KV) => (await kv.get<Access>(ACCESS)) ?? {};
/** Does a real family have the studio? Until then no parent is asked whether their child's plays may be counted (family/consent.ts). */
export const inUse = async (kv: KV): Promise<boolean> => Object.values(await accessMap(kv)).some((a) => a.real);
/** Our own test family: given the studio by a key, with `test`. */
export const isTestFamily = async (kv: KV, hid: string): Promise<boolean> => { const a = (await accessMap(kv))[hid]; return !!a && !a.real; };
export const hasAccess = async (kv: KV, hid: string): Promise<boolean> => Object.hasOwn(await accessMap(kv), hid);

/** What the studio keeps about a family. `sub` is all canopy ever learns about who they are: made up here, the same every time, and it says nothing. */
export interface StudioFamily {
  sub: string;
  games: string[];
  /** Those of `games` that were on the site before (ours.ts): they do not count to how many a family may make. */
  opened?: string[];
  agreed?: { ts: number; textVersion: string };
}
export const familyKey = (hid: string) => `studio:family:${hid}`;
export async function studioFamily(hid: string, d: FamilyDeps): Promise<StudioFamily> {
  const had = await d.kv.get<StudioFamily>(familyKey(hid));
  if (had) return had;
  const made: StudioFamily = { sub: `family-${randomBytes(16).toString("hex")}`, games: [] };
  return (await d.kv.set(familyKey(hid), made, { nx: true })) ? made : (await d.kv.get<StudioFamily>(familyKey(hid)))!;
}

/** The grown-up whose yes counts for a family. */
export async function parentOf(hid: string, d: FamilyDeps): Promise<ParentRecord | null> {
  const hh = await d.kv.get<Household>(householdKey(hid)); return hh && d.kv.get<ParentRecord>(parentIdKey(hh.parentIds[0]!));
}
export async function familyOf(email: unknown, d: FamilyDeps): Promise<string | null> {
  const id = await d.kv.get<string>(parentKey(String(email ?? "").trim().toLowerCase()));
  return id ? (await d.kv.get<ParentRecord>(parentIdKey(id)))?.householdId ?? null : null;
}
export async function changeAccess(action: "give" | "take", email: unknown, d: FamilyDeps, test = false): Promise<boolean> {
  const hid = await familyOf(email, d);
  if (!hid) return false;
  await locked("lock:studio:access", d, async () => {
    const all = await accessMap(d.kv);
    if (action === "give") { const { real: _was, ...had } = all[hid] ?? { at: d.now }; all[hid] = { ...had, ...(!test && { real: true as const }) }; } else delete all[hid];
    await d.kv.set(ACCESS, all);
  });
  return true;
}
/** What a family's chats may come to in a month, in dollars at list price. */
export const monthCap = async (kv: KV, hid: string): Promise<number> => { const [all, l] = await Promise.all([accessMap(kv), limits(kv)]); return all[hid]?.dollars ?? l.dollarsPerMonth; };
/** Null puts a family back on the limit for everybody. False: no such family, or not a number we allow. */
export async function setMonthCap(email: unknown, dollars: unknown, d: FamilyDeps): Promise<boolean> {
  const hid = await familyOf(email, d);
  if (!hid || (dollars !== null && (!Number.isInteger(dollars) || (dollars as number) < 0 || (dollars as number) > MOST.dollarsPerMonth))) return false;
  return locked("lock:studio:access", d, async () => {
    const all = await accessMap(d.kv), had = all[hid];
    if (!had) return false;
    all[hid] = { at: had.at, ...(had.real && { real: true as const }), ...(dollars !== null && { dollars: dollars as number }) };
    await d.kv.set(ACCESS, all); return true;
  });
}
export const forgetAccess = (hid: string, d: FamilyDeps) => locked("lock:studio:access", d, async () => {
  const all = await accessMap(d.kv);
  if (Object.hasOwn(all, hid)) { delete all[hid]; await d.kv.set(ACCESS, all); }
});
/** Who has it, by the address they log in with. */
export async function listAccess(d: FamilyDeps): Promise<{ email: string; since: number; games: number; month: Sum; dollars: number; own: boolean }[]> {
  const l = await limits(d.kv), rows = await Promise.all(Object.entries(await accessMap(d.kv)).map(async ([hid, a]) => {
    const [hh, f] = await Promise.all([d.kv.get<Household>(householdKey(hid)), d.kv.get<StudioFamily>(familyKey(hid))]);
    const p = hh && (await d.kv.get<ParentRecord>(parentIdKey(hh.parentIds[0]!)));
    return { email: p?.email ?? "(deleted)", since: a.at, games: f?.games.length ?? 0, month: await spentIn(d.kv, hid, month(d.now)), dollars: a.dollars ?? l.dollarsPerMonth, own: a.dollars !== undefined };
  }));
  return rows.sort((a, b) => a.email.localeCompare(b.email));
}

// ---- us: the grown-ups who give and take access. By address, and only for an account that proved the address is theirs.
export async function setOwners(kv: KV, emails: unknown): Promise<boolean> {
  const all = Array.isArray(emails) ? emails.map((e) => String(e).trim().toLowerCase()) : [];
  if (!Array.isArray(emails) || all.length > 5 || !all.every((e) => EMAIL_RE.test(e))) return false;
  await kv.set(OWNERS, all); return true;
}
export async function isOwner(p: ParentRecord | null, kv: KV): Promise<boolean> {
  return !!p && agreed(p) && ((await kv.get<string[]>(OWNERS)) ?? []).includes(p.email);
}

// ---- who is asking
export interface Member {
  hid: string; family: StudioFamily; /** We gave this family the studio, and have not taken it back. */ access: boolean;
  /** The grown-up of this family, who proved the password less than 30 minutes ago. */ parent: ParentRecord | null;
  /** A child is signed in on this device. */ child: boolean;
}
/** Null: for them there is no studio. A family that had it and still has games keeps seeing those, and can take them down or delete them. */
export async function member(r: Pick<Req, "tokens" | "childToken">, d: FamilyDeps): Promise<Member | null> {
  const child = await childHousehold(r.childToken, d), parent = await parentFrom(r.tokens, d);
  const hid = child ?? parent?.householdId ?? (await householdIdFrom(r.tokens, d));
  if (!hid || !(await d.kv.get(householdKey(hid)))) return null;
  const access = await hasAccess(d.kv, hid);
  if (!access && !(await d.kv.get<StudioFamily>(familyKey(hid)))?.games.length) return null;
  return { hid, access, family: await studioFamily(hid, d), parent: parent?.householdId === hid ? parent : null, child: !!verifySession(r.childToken, d.secret, Math.floor(d.now / 1000)) };
}
/** Before anything the whole world will see: the family's grown-up, and the password again when a child is signed in on this device. */
export async function grownUp(m: Member, r: Req, d: FamilyDeps): Promise<FamilyResult | null> {
  if (!m.parent) return err(401, "parent-required");
  return m.child ? confirmPassword(r.tokens, r.body.password, d) : null;
}
