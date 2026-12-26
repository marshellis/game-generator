// A device joins a family. Three ways, one short-lived code (docs/onboarding.md):
//   ask  -> give -> take   the child found us first: their screen shows a code, a parent says on their own phone whose device it is
//   offer -> use           the parent was first: their screen shows a code, the child's device types or scans it
//   here                   the child plays on the parent's own phone: pick them, and parent mode is locked in the same step
import { randomInt } from "node:crypto";
import * as A from "./accounts";
import type { CookieOp, FamilyDeps, FamilyResult, Tokens } from "./accounts";
import type { ProfileRecord } from "./types";
import { limited, TRIES_TTL_SEC } from "../profile/tries";
import { placeTries } from "../profile/place";
import { normalizeUsername } from "../profile/auth";
import { SESSION_COOKIE, SESSION_MAX_AGE_SEC, signSession } from "../profile/session";
import { signToken, verifyToken } from "./token";
import { register } from "./router";
import { qrSvg } from "../qr";

/** `ask`: shown by a child's device, worth nothing until a parent answers it. `offer`: made by a parent, and whoever has it can use it once. */
export interface Join { from: "ask" | "offer"; username?: string; householdId?: string }
export const ASK_SEC = 3600, OFFER_SEC = 900;
/** Codes one internet connection may have made for it in 15 minutes. */
export const ASKS_PER_PLACE = 20;
const SITE = "https://games.marshellis.com";
// No vowels (no words), and nothing that looks like something else (0/O, 1/I/L).
const LETTERS = "23456789BCDFGHJKMNPQRSTVWXYZ", LONG = 6;
const err = (status: number, error: string): FamilyResult => ({ status, json: { error } });
const joinKey = (code: string) => `join:${code}`;
const nowSec = (d: FamilyDeps) => Math.floor(d.now / 1000);
/** As typed by a person: any case, spaces and dashes. */
export const cleanCode = (x: unknown): string => String(x ?? "").toUpperCase().replace(/[^0-9A-Z]/g, "").slice(0, 12);

async function make(rec: Join, ttlSec: number, d: FamilyDeps): Promise<string> {
  for (;;) {
    const code = Array.from({ length: LONG }, () => LETTERS[randomInt(LETTERS.length)]).join("");
    if (await d.kv.set(joinKey(code), rec, { nx: true, ttlSec })) return code;
  }
}
/** The child of this parent, or null. */
async function own(t: Tokens, username: unknown, d: FamilyDeps): Promise<ProfileRecord | null> {
  const parent = await A.parentFrom(t, d), p = await d.kv.get<ProfileRecord>(A.profileKey(normalizeUsername(String(username ?? ""))));
  return parent && p && p.householdId === parent.householdId ? p : null;
}
const playAs = (username: string, d: FamilyDeps): CookieOp => ({ name: SESSION_COOKIE, value: signSession(username, d.secret, nowSec(d)), maxAgeSec: SESSION_MAX_AGE_SEC });
/** This device is the child's now, and belongs to the family (so "Who's playing?" works on it). Never a parent's device. */
async function join(rec: Join, d: FamilyDeps): Promise<FamilyResult> {
  const p = await d.kv.get<ProfileRecord>(A.profileKey(rec.username!));
  if (!p || p.householdId !== rec.householdId) return err(410, "no-such-code"); // deleted or renamed since
  return { status: 200, json: { username: p.username }, cookies: [playAs(p.username, d), { name: A.PARENT_COOKIE, clear: true },
    { name: A.HOUSEHOLD_COOKIE, value: signToken("household", p.householdId, d.secret, nowSec(d)), maxAgeSec: A.HOUSEHOLD_MAX_AGE }] };
}

export async function ask(d: FamilyDeps): Promise<FamilyResult> {
  if (!d.secret) return err(503, "unavailable");
  if (d.place && (await d.kv.incr(`near:join:${d.place}`, TRIES_TTL_SEC)) > ASKS_PER_PLACE) return err(429, "locked");
  const code = await make({ from: "ask" }, ASK_SEC, d);
  return { status: 201, json: { code, token: signToken("join", code, d.secret, nowSec(d)), qr: qrSvg(`${SITE}/family#join=${code}`), minutes: ASK_SEC / 60 } };
}
/** A parent answers a child's code. */
export async function give(t: Tokens, input: { code?: unknown; username?: unknown }, d: FamilyDeps): Promise<FamilyResult> {
  if (!(await A.parentFrom(t, d))) return err(401, "parent-required");
  const p = await own(t, input.username, d);
  if (!p) return err(404, "not-found");
  const code = cleanCode(input.code), rec = await d.kv.get<Join>(joinKey(code)), good = rec?.from === "ask" && !rec.username;
  const tried = await limited(placeTries(d.place, d.kv), () => good);
  if (tried === "locked") return err(429, "locked");
  if (tried === "wrong") return err(410, "join-ended");
  await d.kv.set(joinKey(code), { from: "ask", username: p.username, householdId: p.householdId } satisfies Join, { ttlSec: OFFER_SEC });
  return { status: 200, json: { username: p.username } };
}
/** The child's device asks whether a parent has answered. Only the device that was shown the code has its token. */
export async function take(input: { token?: unknown }, d: FamilyDeps): Promise<FamilyResult> {
  const code = verifyToken("join", String(input.token ?? ""), d.secret, nowSec(d), ASK_SEC + OFFER_SEC), rec = code ? await d.kv.get<Join>(joinKey(code)) : null;
  if (!code || !rec) return err(410, "join-ended");
  if (!rec.username) return { status: 200, json: { waiting: true } };
  await d.kv.del(joinKey(code));
  return join(rec, d);
}
export async function offer(t: Tokens, input: { username?: unknown }, d: FamilyDeps): Promise<FamilyResult> {
  if (!(await A.parentFrom(t, d))) return err(401, "parent-required");
  const p = await own(t, input.username, d);
  if (!p) return err(404, "not-found");
  const code = await make({ from: "offer", username: p.username, householdId: p.householdId }, OFFER_SEC, d);
  return { status: 201, json: { code, qr: qrSvg(`${SITE}/join#${code}`), minutes: OFFER_SEC / 60 } };
}
export async function use(input: { code?: unknown }, d: FamilyDeps): Promise<FamilyResult> {
  const code = cleanCode(input.code), rec = code.length === LONG ? await d.kv.get<Join>(joinKey(code)) : null;
  const tried = await limited(placeTries(d.place, d.kv), () => rec?.from === "offer");
  if (tried === "locked") return err(429, "locked");
  if (tried === "wrong") return err(410, "no-such-code");
  await d.kv.del(joinKey(code));
  return join(rec!, d);
}
/** "Play on this device": a child's PIN is not asked for, because the parent is the one who sets it. */
export async function here(t: Tokens, input: { username?: unknown }, d: FamilyDeps): Promise<FamilyResult> {
  if (!(await A.parentFrom(t, d))) return err(401, "parent-required");
  const p = await own(t, input.username, d);
  return p ? { status: 200, json: { username: p.username }, cookies: [playAs(p.username, d), { name: A.PARENT_COOKIE, clear: true }] } : err(404, "not-found");
}

register({
  "POST device/ask": (_r, d) => ask(d),
  "POST device/give": (r, d) => give(r.tokens, r.body, d),
  "POST device/take": (r, d) => take(r.body, d),
  "POST device/offer": (r, d) => offer(r.tokens, r.body, d),
  "POST device/use": (r, d) => use(r.body, d),
  "POST device/here": (r, d) => here(r.tokens, r.body, d),
});
