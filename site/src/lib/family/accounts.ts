// Parent accounts, households and child profiles.
//
// A child profile IS a legacy games account (same username namespace) so leaderboards, trophies and
// saved puzzles keep working; the profile just also belongs to a household. Profiles created here have
// no PIN-login of their own (pinHash ""), they are reached only through a parent's device.
//
// Three cookies, three strengths:
//   mg_parent    30 min  - parent proved the password; needed for settings, billing, deleting data
//   mg_household 1 year  - this device belongs to the household; can list + switch child profiles
//   mg_session   90 days - the existing per-child session (see ../profile/session.ts)
import { randomBytes } from "node:crypto";
import type { KV } from "./kv";
import type { Store } from "../profile/types";
import type { Household, ParentRecord, ProfileRecord, ProfileSettings } from "./types";
import { defaultSettings, sanitizeSettings } from "./settings";
import { hashPin as hashSecret, verifyPin as verifySecret, normalizeUsername, validateUsername, validatePin } from "../profile/auth";
import { limited, MAX_TRIES, TRIES_TTL_SEC, type Tries } from "../profile/tries";
import { pinTries } from "../profile/handlers";
import { isNickname } from "../profile/nicknames";
import { placeTries, newFromPlace } from "../profile/place";
import { deletePlayer, exportPlayer, putOnBoards, renamePlayer, takeOffBoards } from "../profile/records";
import { signSession, verifySession, SESSION_MAX_AGE_SEC } from "../profile/session";
import { sanitizeAvatar, sanitizeColor } from "../profile/avatars";
import { signToken, verifyToken } from "./token";
import { limit } from "./money";
import { purchases } from "./purchases";
import { agreed, askConsent, byEmail, CONSENT_VERSION, consentView, WAIT_SEC } from "./consent";
import { inUse } from "../studio/access";
import { childJoined } from "./beta";

export const PARENT_COOKIE = "mg_parent";
export const HOUSEHOLD_COOKIE = "mg_household";
export const PARENT_MAX_AGE = 30 * 60;
export const HOUSEHOLD_MAX_AGE = 365 * 24 * 3600;

export interface FamilyDeps { kv: KV; store: Store; secret: string; now: number; place?: string;
  /** Tests only: a typed nickname for a child. Never on the live site. */
  anyName?: boolean;
  /** Work that may finish after the answer has gone out (an email). Absent: it is waited for. */
  after?: (work: Promise<unknown>) => void; }
export type CookieOp = { name: string; value?: string; maxAgeSec?: number; clear?: true };
export interface FamilyResult { status: number; json?: unknown; cookies?: CookieOp[]; }
export interface Tokens { parent?: string; household?: string; guest?: string }
export const GUEST_COOKIE = "mg_guest";
/** A guest is remembered for as long as their day record is kept (play.ts), and no longer. */
export const GUEST_MAX_AGE = 3 * 24 * 3600;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const rid = () => randomBytes(8).toString("hex");
const nowSec = (d: FamilyDeps) => Math.floor(d.now / 1000);
const err = (status: number, error: string): FamilyResult => ({ status, json: { error } });

export const parentKey = (email: string) => `parent:${email}`;
export const parentIdKey = (id: string) => `parentid:${id}`;
export const householdKey = (id: string) => `hh:${id}`;
export const profileKey = (u: string) => `profile:${u}`;

/** A brute-force counter kept in the KV under `key`. */
const kvTries = (key: string, d: FamilyDeps, max = MAX_TRIES): Tries => ({
  max,
  get: async () => Number((await d.kv.get<number>(key)) ?? 0),
  add: () => d.kv.incr(key, TRIES_TTL_SEC),
  giveBack: () => d.kv.decr(key),
});
const passwordTries = (email: string, d: FamilyDeps) => kvTries(`plock:${email}`, d);
/** Wrong claims one parent may make across all names: enough for a few children, useless for trying names in bulk. */
const CLAIM_TRIES_PER_PARENT = 10;

// ---- session resolution -----------------------------------------------------------------------
export async function parentFrom(t: Tokens, d: FamilyDeps): Promise<ParentRecord | null> {
  const id = verifyToken("parent", t.parent, d.secret, nowSec(d), PARENT_MAX_AGE);
  return id ? d.kv.get<ParentRecord>(parentIdKey(id)) : null;
}
export async function householdIdFrom(t: Tokens, d: FamilyDeps): Promise<string | null> {
  return verifyToken("household", t.household, d.secret, nowSec(d), HOUSEHOLD_MAX_AGE) ?? (await parentFrom(t, d))?.householdId ?? null;
}
/** The family of the child who is playing on this device, if they are in one. */
export async function childHousehold(childToken: string | undefined, d: FamilyDeps): Promise<string | null> {
  const s = verifySession(childToken, d.secret, nowSec(d));
  return s ? (await d.kv.get<ProfileRecord>(profileKey(s.username)))?.householdId ?? null : null;
}
/** Nobody has more children than this, whatever the settings say or whatever is wrong with them: a list without an end is an open door. */
const MOST_CHILDREN = 20;
const childrenLimit = async (hid: string, d: FamilyDeps) => Math.min(MOST_CHILDREN, limit(await purchases(d.kv, hid, d.now), "children", d.now));
export const deviceCookies = (p: ParentRecord, d: FamilyDeps): CookieOp[] => [
  { name: PARENT_COOKIE, value: signToken("parent", p.id, d.secret, nowSec(d)), maxAgeSec: PARENT_MAX_AGE },
  { name: HOUSEHOLD_COOKIE, value: signToken("household", p.householdId, d.secret, nowSec(d)), maxAgeSec: HOUSEHOLD_MAX_AGE },
];

export const goodPassword = (x: string) => x.length >= 10 && x.length <= 200;
export const hashPassword = hashSecret;

// ---- parent signup / login ---------------------------------------------------------------------
export async function signupParent(
  input: { email?: string; password?: string; householdName?: string; timezone?: string },
  d: FamilyDeps,
): Promise<FamilyResult> {
  const email = String(input.email ?? "").trim().toLowerCase();
  const password = String(input.password ?? "");
  if (!EMAIL_RE.test(email) || email.length > 120) return err(400, "invalid-email");
  if (!goodPassword(password)) return err(400, "weak-password");
  const parent = await newFromPlace(d.place, d.kv, async () => { const p = await newParent(email, hashSecret(password), { name: input.householdName, timezone: input.timezone }, d, WAIT_SEC); return { made: !!p, result: p }; });
  if (parent === "too-many") return err(429, "too-many-new");
  if (!parent) return err(409, "email-taken");
  const hh = (await d.kv.get<Household>(householdKey(parent.householdId)))!;
  // No yes is recorded here: the notice is not on the sign-up page. It is in this email, whose link is the yes, or without email on the family page (`agree`).
  if (byEmail() && !(await askConsent(parent, d, true))) {
    for (const k of [parentIdKey(parent.id), householdKey(hh.id), parentKey(email)]) await d.kv.del(k);
    return err(502, "email-failed");
  }
  return { status: 201, json: { household: publicHousehold(hh), emailed: byEmail() }, cookies: deviceCookies(parent, d) };
}

/** A parent and an empty household, waiting for the parent's yes. Null: that address has an account. An empty `pwHash` fits no password. */
export async function newParent(email: string, pwHash: string, home: { name?: unknown; timezone?: unknown }, d: FamilyDeps, ttlSec?: number): Promise<ParentRecord | null> {
  const id = rid(), householdId = rid();
  if (!(await d.kv.set(parentKey(email), id, { nx: true, ttlSec }))) return null;
  const parent: ParentRecord = { id, email, householdId, createdAt: d.now, pwHash, consent: { ts: d.now, textVersion: CONSENT_VERSION, method: "waiting" } };
  const hh: Household = { id: householdId, name: String(home.name ?? "").trim().slice(0, 40) || "Our family",
    timezone: typeof home.timezone === "string" && validTz(home.timezone) ? home.timezone : "America/Denver", parentIds: [id], profiles: [], createdAt: d.now };
  await d.kv.set(parentIdKey(id), parent, { ttlSec });
  await d.kv.set(householdKey(householdId), hh, { ttlSec });
  return parent;
}
/** A new week for an account that waits. */
export async function keepWaiting(p: ParentRecord, d: FamilyDeps, ttlSec: number): Promise<void> {
  const hh = await d.kv.get<Household>(householdKey(p.householdId)), now = { ...p, consent: { ...p.consent, ts: d.now } };
  await d.kv.set(parentIdKey(p.id), now, { ttlSec }); await d.kv.set(parentKey(p.email), p.id, { ttlSec });
  if (hh) await d.kv.set(householdKey(hh.id), hh, { ttlSec });
}
/** May the family have this many more children? */
export async function roomFor(p: ParentRecord, more: number, d: FamilyDeps): Promise<boolean> {
  return ((await d.kv.get<Household>(householdKey(p.householdId)))?.profiles.length ?? 0) + more <= (await childrenLimit(p.householdId, d));
}

function validTz(tz: string): boolean {
  try { new Intl.DateTimeFormat("en-US", { timeZone: tz }); return true; } catch { return false; }
}

export async function loginParent(input: { email?: string; password?: string }, d: FamilyDeps): Promise<FamilyResult> {
  const email = String(input.email ?? "").trim().toLowerCase();
  if (!EMAIL_RE.test(email)) return err(400, "invalid");
  const id = await d.kv.get<string>(parentKey(email));
  const parent = id ? await d.kv.get<ParentRecord>(parentIdKey(id)) : null;
  const tried = await limited([passwordTries(email, d), ...placeTries(d.place, d.kv)], () => !!parent && verifySecret(String(input.password ?? ""), parent.pwHash));
  if (tried === "locked") return err(429, "locked");
  if (!parent || tried === "wrong") return err(401, "bad-credentials");
  const hh = (await d.kv.get<Household>(householdKey(parent.householdId)))!;
  return { status: 200, json: { household: publicHousehold(hh) }, cookies: deviceCookies(parent, d) };
}

/**
 * Step-up for destructive parent actions (delete a child, cancel billing). The 30-minute parent cookie
 * alone is not enough: a page or game running on this origin could replay it. Re-entering the password
 * proves a human parent is at the keyboard. Shares the login lockout so it cannot be brute-forced.
 * Returns null when confirmed, otherwise the failure result.
 */
export async function confirmPassword(t: Tokens, password: unknown, d: FamilyDeps): Promise<FamilyResult | null> {
  const parent = await parentFrom(t, d);
  if (!parent) return err(401, "parent-required");
  const tried = await limited([passwordTries(parent.email, d)], () => typeof password === "string" && !!password && verifySecret(password, parent.pwHash));
  if (tried === "locked") return err(429, "locked");
  return tried === "wrong" ? err(403, "password-required") : null;
}

/** Leave "parent mode" (the kid gets the phone back); the device stays linked to the household. */
export function lockParent(): FamilyResult {
  return { status: 204, cookies: [{ name: PARENT_COOKIE, clear: true }] };
}

const publicHousehold = (h: Household) => ({ id: h.id, name: h.name, timezone: h.timezone });

// ---- profiles ----------------------------------------------------------------------------------
async function loadProfiles(hh: Household, d: FamilyDeps) {
  return (await Promise.all(hh.profiles.map((u) => d.kv.get<ProfileRecord>(profileKey(u))))).filter(Boolean) as ProfileRecord[];
}

/** Picker data for the kid-facing screen: needs only the device link, reveals no birth year or settings. */
export async function listPicker(t: Tokens, d: FamilyDeps): Promise<FamilyResult> {
  const hid = await householdIdFrom(t, d);
  const hh = hid ? await d.kv.get<Household>(householdKey(hid)) : null;
  if (!hh) return err(401, "no-household");
  const rows = await Promise.all(hh.profiles.map(async (u) => {
    const [p, user] = await Promise.all([d.kv.get<ProfileRecord>(profileKey(u)), d.store.getUser(u)]);
    return { username: u, avatar: sanitizeAvatar(user?.avatar), avatarColor: sanitizeColor(user?.avatarColor), locked: !!p?.pinHash };
  }));
  return { status: 200, json: { household: publicHousehold(hh), profiles: rows } };
}

/** The PIN a parent gave this child, if any. Every place that asks for it shares one count of wrong tries. */
const childPin = async (p: ProfileRecord, pin: unknown, d: FamilyDeps) => (p.pinHash ? limited([kvTries(`slock:${p.username}`, d)], () => verifySecret(String(pin ?? "").trim(), p.pinHash!)) : "ok" as const);

export async function switchProfile(t: Tokens, input: { username?: string; pin?: string }, d: FamilyDeps): Promise<FamilyResult> {
  const hid = await householdIdFrom(t, d);
  const username = normalizeUsername(input.username ?? "");
  const p = await d.kv.get<ProfileRecord>(profileKey(username));
  if (!hid || !p || p.householdId !== hid) return err(403, "not-in-household");
  const tried = await childPin(p, input.pin, d);
  if (tried !== "ok") return tried === "locked" ? err(429, "locked") : err(401, "bad-pin");
  // Same cookie the legacy login sets, so every existing endpoint recognises this child.
  return { status: 200, json: { username }, cookies: [{ name: "mg_session", value: signSession(username, d.secret, nowSec(d)), maxAgeSec: SESSION_MAX_AGE_SEC }] };
}

export async function getHousehold(t: Tokens, d: FamilyDeps): Promise<FamilyResult> {
  const parent = await parentFrom(t, d);
  if (!parent) return err(401, "parent-required");
  const hh = (await d.kv.get<Household>(householdKey(parent.householdId)))!;
  const profiles = await loadProfiles(hh, d);
  return {
    status: 200,
    json: {
      household: publicHousehold(hh), email: parent.email, consent: consentView(parent, await inUse(d.kv)), limits: { maxProfiles: await childrenLimit(hh.id, d) },
      profiles: profiles.map((p) => ({ username: p.username, birthYear: p.birthYear, locked: !!p.pinHash, settings: p.settings })),
    },
  };
}

/** A name for the family on its own page. Not before the yes: until then the records have an end date, and writing one anew would lose it. */
export async function renameHousehold(t: Tokens, input: { name?: unknown }, d: FamilyDeps): Promise<FamilyResult> {
  const parent = await parentFrom(t, d);
  if (!parent) return err(401, "parent-required");
  if (!agreed(parent)) return err(403, "consent-needed");
  const name = typeof input.name === "string" ? input.name.trim().slice(0, 40) : "";
  if (!name) return err(400, "invalid");
  const hh = { ...(await d.kv.get<Household>(householdKey(parent.householdId)))!, name };
  await d.kv.set(householdKey(hh.id), hh);
  return { status: 200, json: { household: publicHousehold(hh) } };
}

export async function addProfile(
  t: Tokens,
  input: { nickname?: string; birthYear?: number; avatar?: string; avatarColor?: string; pin?: string },
  d: FamilyDeps,
): Promise<FamilyResult> {
  const parent = await parentFrom(t, d);
  if (!parent) return err(401, "parent-required");
  return addChild(parent, input, d);
}
/** The same for a parent we already know it is: logged in, or saying yes behind our email (made.ts). */
export async function addChild(parent: ParentRecord, input: { nickname?: string; birthYear?: number; avatar?: string; avatarColor?: string; pin?: string }, d: FamilyDeps): Promise<FamilyResult> {
  if (!agreed(parent)) return err(403, "consent-needed");
  const username = normalizeUsername(input.nickname ?? "");
  const year = Number(input.birthYear);
  const thisYear = new Date(d.now).getUTCFullYear();
  if (!validateUsername(username)) return err(400, "invalid-nickname");
  if (!d.anyName && !isNickname(username)) return err(400, "pick-a-nickname"); // picked, never typed: no real names
  if (!Number.isInteger(year) || year < thisYear - 18 || year > thisYear) return err(400, "invalid-birth-year");
  if (input.pin && !validatePin(String(input.pin))) return err(400, "invalid-pin");
  const hh = (await d.kv.get<Household>(householdKey(parent.householdId)))!;
  if (hh.profiles.length >= (await childrenLimit(hh.id, d))) return err(402, "profile-limit");
  const created = await d.store.createUser(username, {
    pinHash: "", createdAt: d.now, avatar: sanitizeAvatar(input.avatar), avatarColor: sanitizeColor(input.avatarColor),
  });
  if (!created) return err(409, "taken");
  const profile: ProfileRecord = {
    username, householdId: hh.id, birthYear: year, createdAt: d.now, settings: defaultSettings(),
    ...(input.pin ? { pinHash: hashSecret(String(input.pin)) } : {}),
  };
  await d.kv.set(profileKey(username), profile);
  hh.profiles.push(username);
  await d.kv.set(householdKey(hh.id), hh);
  await childJoined(parent, d);
  return { status: 201, json: { username, settings: profile.settings } };
}

/** Adopt an existing standalone kid account (username + PIN) into this household. */
export async function claimLegacy(t: Tokens, input: { username?: string; pin?: string; birthYear?: number; leaderboard?: boolean }, d: FamilyDeps): Promise<FamilyResult> {
  const parent = await parentFrom(t, d);
  if (!parent) return err(401, "parent-required");
  if (!agreed(parent)) return err(403, "consent-needed");
  const username = normalizeUsername(String(input.username ?? "")), pin = String(input.pin ?? "").trim();
  if (!validateUsername(username) || !validatePin(pin)) return err(400, "invalid");
  const year = Number(input.birthYear), thisYear = new Date(d.now).getUTCFullYear();
  if (!Number.isInteger(year) || year < thisYear - 18 || year > thisYear) return err(400, "invalid-birth-year");
  const hh = (await d.kv.get<Household>(householdKey(parent.householdId)))!;
  if (hh.profiles.length >= (await childrenLimit(hh.id, d))) return err(402, "profile-limit");
  const user = await d.store.getUser(username);
  const tried = await limited(
    [pinTries(username, d.store), kvTries(`claimlock:${parent.id}`, d, CLAIM_TRIES_PER_PARENT), ...placeTries(d.place, d.kv)],
    () => !!user?.pinHash && verifySecret(pin, user.pinHash),
  );
  if (tried === "locked") return err(429, "locked");
  if (tried === "wrong") return err(401, "bad-credentials");
  const profile: ProfileRecord = { username, householdId: hh.id, birthYear: year, createdAt: d.now, settings: { ...defaultSettings(), leaderboard: input.leaderboard === true },
    ...(input.leaderboard === true ? { publicYes: { ts: d.now, textVersion: CONSENT_VERSION } } : {}) };
  if (!(await d.kv.set(profileKey(username), profile, { nx: true }))) return err(409, "already-claimed");
  hh.profiles.push(username);
  await d.kv.set(householdKey(hh.id), hh);
  await childJoined(parent, d);
  await (profile.settings.leaderboard ? putOnBoards : takeOffBoards)(username, d);
  return { status: 201, json: { username } };
}

export async function updateProfile(
  t: Tokens,
  username: string,
  patch: { settings?: unknown; birthYear?: number; pin?: string | null },
  d: FamilyDeps,
): Promise<FamilyResult> {
  const parent = await parentFrom(t, d);
  if (!parent) return err(401, "parent-required");
  const p = await d.kv.get<ProfileRecord>(profileKey(normalizeUsername(username)));
  if (!p || p.householdId !== parent.householdId) return err(404, "not-found");
  const wasPublic = p.settings.leaderboard;
  if (patch.settings !== undefined) p.settings = sanitizeSettings(patch.settings, p.settings);
  if (!p.settings.leaderboard) delete p.publicYes;
  else if (!wasPublic) p.publicYes = { ts: d.now, textVersion: CONSENT_VERSION };
  if (patch.birthYear !== undefined) {
    const y = Number(patch.birthYear), thisYear = new Date(d.now).getUTCFullYear();
    if (!Number.isInteger(y) || y < thisYear - 18 || y > thisYear) return err(400, "invalid-birth-year");
    p.birthYear = y;
  }
  if (patch.pin === null) delete p.pinHash;
  else if (typeof patch.pin === "string") {
    if (!validatePin(patch.pin)) return err(400, "invalid-pin");
    p.pinHash = hashSecret(patch.pin);
  }
  await d.kv.set(profileKey(p.username), p);
  // After saving, so a score sent at the same moment already follows the new choice.
  if (wasPublic !== p.settings.leaderboard) await (p.settings.leaderboard ? putOnBoards : takeOffBoards)(p.username, d);
  return { status: 200, json: { username: p.username, birthYear: p.birthYear, locked: !!p.pinHash, settings: p.settings } };
}

/** Another picked nickname for a child, with everything they have. Devices signed in as the old name pick the child again. */
export async function renameProfile(t: Tokens, username: string, nickname: unknown, d: FamilyDeps): Promise<FamilyResult> {
  const parent = await parentFrom(t, d);
  if (!parent) return err(401, "parent-required");
  const from = normalizeUsername(username), to = normalizeUsername(String(nickname ?? "")), p = await d.kv.get<ProfileRecord>(profileKey(from));
  if (!p || p.householdId !== parent.householdId) return err(404, "not-found");
  return rename(p, to, d);
}
/** The child does it: only for themselves, with their PIN if they have one, and not over and over (it moves everything they have). `me`: who is signed in. */
export async function renameMyself(me: string, input: { nickname?: unknown; pin?: unknown }, d: FamilyDeps): Promise<FamilyResult> {
  const p = await d.kv.get<ProfileRecord>(profileKey(me)), to = normalizeUsername(String(input.nickname ?? ""));
  if (!p) return err(404, "not-found");
  if (!isNickname(to)) return err(400, "pick-a-nickname");
  const tried = await childPin(p, input.pin, d);
  if (tried !== "ok") return tried === "locked" ? err(429, "locked") : err(403, "bad-pin");
  const turns = kvTries(`slock:~names:${p.householdId}`, d); // "~" can't be in a player name
  if ((await turns.add()) > turns.max) return err(429, "locked");
  return rename(p, to, d);
}
async function rename(p: ProfileRecord, to: string, d: FamilyDeps): Promise<FamilyResult> {
  const from = p.username;
  if (!isNickname(to)) return err(400, "pick-a-nickname");
  // The rules go first: at no moment does the new name exist without the parent's limits.
  if (!(await d.kv.set(profileKey(to), { ...p, username: to }, { nx: true }))) return err(409, "taken");
  if (!(await renamePlayer(from, to, d))) { await d.kv.del(profileKey(to)); return err(409, "taken"); }
  const hh = (await d.kv.get<Household>(householdKey(p.householdId)))!;
  await d.kv.set(householdKey(hh.id), { ...hh, profiles: hh.profiles.map((u) => (u === from ? to : u)) });
  return { status: 200, json: { username: to } };
}

/** Everything we hold about one child, as plain JSON, so a parent can download it. */
export async function exportProfile(t: Tokens, username: string, d: FamilyDeps): Promise<FamilyResult> {
  const parent = await parentFrom(t, d);
  if (!parent) return err(401, "parent-required");
  const u = normalizeUsername(username);
  const p = await d.kv.get<ProfileRecord>(profileKey(u));
  if (!p || p.householdId !== parent.householdId) return err(404, "not-found");
  return { status: 200, json: { profile: { ...p, pinHash: p.pinHash ? "(set)" : undefined }, ...(await exportPlayer(u, d)) } };
}

/** Real deletion: profile, learning data, completions and every leaderboard entry. */
export async function deleteProfile(t: Tokens, username: string, scoreGames: Iterable<string>, d: FamilyDeps): Promise<FamilyResult> {
  const parent = await parentFrom(t, d);
  if (!parent) return err(401, "parent-required");
  const u = normalizeUsername(username);
  const p = await d.kv.get<ProfileRecord>(profileKey(u));
  if (!p || p.householdId !== parent.householdId) return err(404, "not-found");
  await deletePlayer(u, d, scoreGames);
  const hh = (await d.kv.get<Household>(householdKey(parent.householdId)))!;
  hh.profiles = hh.profiles.filter((x) => x !== u);
  await d.kv.set(householdKey(hh.id), hh);
  return { status: 200, json: { deleted: u } };
}

/** The per-profile data key space (mastery, wallet, events). Everything under it is exported/deleted with the profile. */
export const dataKey = (username: string, part: string) => `data:${username}:${part}`;
