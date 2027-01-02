// A parent's yes. Before anything is kept about a child, the parent reads NOTICE (the "direct notice" of 16 CFR 312.4(c)(1)) and agrees to
// that version of it. With an email sender set up, agreeing takes two emails ("email plus", 312.5(b)(2)(viii)): one with a link to say yes,
// then one that confirms it and says how to take it back. Without one it is the ticked statement we have always had.
import type { CookieOp, FamilyDeps, FamilyResult, Tokens } from "./accounts";
import * as A from "./accounts";
import type { Consent, Household, ParentRecord, ProfileRecord } from "./types";
import { mailer } from "../mail";
import { deletePlayer, exportPlayer } from "../profile/records";
import { entKey, isRenewing, purchases } from "./purchases";
import { signToken, verifyToken } from "./token";
import { deleteStudio, exportStudio } from "../studio/games";
import { inUse } from "../studio/access";
import { CHANGES, carries, covers, type Change } from "./changes";
import { forgetBeta } from "./beta";

/** The version a parent agrees to. Any change of NOTICE needs a new one (a letter is enough: "2026-12-26b"): their record says which words they read. */
export const CONSENT_VERSION = "2026-12-31";
/** Older versions a yes to which still counts: the same in other words, or something ordinary that a parent who read them expects a games site to do
 *  (they all said "saving their games", so how far a child is in a game is no news). Only when a parent would be SURPRISED (a new kind of
 *  information about a child, somebody new who gets it, a new use): empty this list and add a line to CHANGES (changes.ts). The game studio (2026-12-29) is
 *  such a thing, but only for the few families who have it: it asks them itself, before the first word, and again when its own notice changes (studio/notice.ts), as for the pictures and sounds they can add (b). */
export const SAME_PRACTICE = ["2026-12-30f", "2026-12-30e", "2026-12-30d", "2026-12-30c", "2026-12-30b", "2026-12-30", "2026-12-29b", "2026-12-29", "2026-12-28", "2026-12-27", "2026-12-26b", "2026-12-26", "2026-12-25"];
/** What was new is in the log (changes.ts). Somebody who agreed before that sees these lines first, not the whole notice as if it were new. A yes to
 *  an older version that still counts goes on counting for all it said: only the new thing waits (`agreedTo`), and nothing else changes for the family. */
const FIRST_VERSION = "2026-12-25";
/** Short on purpose, and complete: 312.4(c)(1) wants all of this in the notice itself, not behind a link. The words before the colon are shown in bold. */
export const NOTICE = [
  "We save: a nickname we pick, a picture they choose, birth year, play time, scores, finished puzzles, what they are good at or still learning, and how far they are in each game. This can include something typed in a game, like a hero's name.",
  "We use it to: save their games, keep your time limits and pick questions that fit. No ads. We never sell it.",
  "Who sees it: you, your child and us. The companies that run our computers handle it only for us. Online, others see the nickname, and friends see when your child plays. Families who made a game see totals of its plays, never who.",
  "Public: nothing else. Leaderboards are a separate choice, off until you agree.",
  "If you say no: we make no profile. Your child can play as a guest, and we only keep today's play time.",
  "Change your mind any time: see, download, correct or delete everything on your family page.",
];
/** How long an account waits for a yes by email before it is deleted, the parent's address included. */
export const WAIT_SEC = 7 * 86400;
const SITE = "https://games.marshellis.com";
const err = (status: number, error: string): FamilyResult => ({ status, json: { error } });

export const byEmail = () => mailer() !== null;
/** The oldest words that still count: what came with them is the last thing everybody was asked again for. */
const oldest = () => [CONSENT_VERSION, ...SAME_PRACTICE].sort()[0]!;
/** A beta tester's older yes, when all that is new since then is in the agreement they signed (beta.ts). */
const carried = (p: ParentRecord) => p.consent.textVersion >= FIRST_VERSION && carries(p, "family", p.consent.textVersion, oldest());
/** May this parent add a child now? They agreed to the text as it is today, in the way we ask for it today. */
const current = (version: string) => version === CONSENT_VERSION || SAME_PRACTICE.includes(version);
export const agreed = (p: ParentRecord) => (current(p.consent.textVersion) || carried(p)) && (byEmail() ? p.consent.method === "email-plus" : p.consent.method !== "waiting");
/** Did they agree to a text that named this? For something new that waits for their yes. */
export const agreedTo = (p: ParentRecord, since: string) => agreed(p) && (p.consent.textVersion >= since || CHANGES.some((c) => c.in === "family" && c.version === since && covers(p, c)));
const asks = (p: ParentRecord, c: Change) => c.in === "family" && !!c.practice && c.version > p.consent.textVersion && !covers(p, c);
/** Empty for somebody who never agreed, or so long ago that this list does not tell the whole story: they read it all. */
const news = (p: ParentRecord) => (p.consent.method === "waiting" || p.consent.textVersion < FIRST_VERSION ? [] : CHANGES.filter((c) => asks(p, c)).map((c) => c.text));
/** `asking`: false while the new thing cannot happen to anybody yet, so nobody is asked about it (`studio/access.ts` inUse). */
export const consentView = (p: ParentRecord, asking: boolean) => ({ agreed: agreed(p), news: asking || !agreed(p) ? news(p) : [], waiting: byEmail() && (p.consent.method === "waiting" || !!p.consent.asked), ts: p.consent.ts, version: p.consent.textVersion, method: p.consent.method, latest: CONSENT_VERSION });

async function save(p: ParentRecord, d: FamilyDeps, ttlSec?: number) {
  await d.kv.set(A.parentIdKey(p.id), p, { ttlSec });
  await d.kv.set(A.parentKey(p.email), p.id, { ttlSec });
  const hh = await d.kv.get<Household>(A.householdKey(p.householdId));
  if (hh) await d.kv.set(A.householdKey(hh.id), hh, { ttlSec });
}
const keep = (old: Consent | undefined, now: Consent): Consent => {
  if (!old || old.method === "waiting") return now;
  const { before = [], asked: _asked, ...was } = old;
  return { ...now, before: [...before, was].slice(-10) };
};

/** One thing to do and one link. For a new parent opening it is the yes (`verify`), and the notice is in that email, below the button. For a family asked
 *  again it opens a page with the notice and a button (`confirm`). docs/legal/ftc-check.md. */
async function sendLink(p: ParentRecord, d: FamilyDeps): Promise<boolean> {
  const at = Math.floor(d.now / 1000);
  if (p.consent.method === "waiting") return mailer()!(p.email, "verify", { link: `${SITE}/family#verify=${signToken("verify", `${p.id}.${CONSENT_VERSION}`, d.secret, at)}` });
  return mailer()!(p.email, "askedAgain", { link: `${SITE}/family#yes=${signToken("consent", p.id, d.secret, at)}` });
}

/** For a new parent, or one who has to agree again. Sends the email, or takes the ticked statement when there is no email. */
export async function askConsent(p: ParentRecord, d: FamilyDeps, isNew: boolean): Promise<boolean> {
  if (!byEmail()) { await save({ ...p, consent: keep(isNew ? undefined : p.consent, { ts: d.now, textVersion: CONSENT_VERSION, method: "attestation" }) }, d); return true; }
  const next: ParentRecord = { ...p, consent: isNew ? { ts: d.now, textVersion: CONSENT_VERSION, method: "waiting" } : { ...p.consent, asked: d.now } };
  if (!(await sendLink(next, d))) return false;
  await save(next, d, next.consent.method === "waiting" ? WAIT_SEC : undefined);
  return true;
}

/** "I agree" from a parent who is logged in: again after a change of text, or to get the email once more. At most one email a minute. */
export async function agree(t: Tokens, input: { version?: unknown }, d: FamilyDeps): Promise<FamilyResult> {
  const p = await A.parentFrom(t, d);
  if (!p) return err(401, "parent-required");
  if (input.version !== CONSENT_VERSION) return err(409, "notice-changed");
  const asking = await inUse(d.kv);
  if (agreed(p) && !news(p).length) return { status: 200, json: { consent: consentView(p, asking) } };
  if (byEmail() && !(await d.kv.set(`near:mail:${p.id}`, 1, { nx: true, ttlSec: 60 }))) return err(429, "email-just-sent");
  if (!(await askConsent(p, d, p.consent.method === "waiting"))) return err(502, "email-failed");
  return { status: 200, json: { consent: consentView((await d.kv.get<ParentRecord>(A.parentIdKey(p.id)))!, asking) } };
}

/** The email once more, for somebody who signed up and has not said yes: only our own machines ask (made.ts `admin`). The 7 days start again. */
export async function resend(p: ParentRecord | null, d: FamilyDeps): Promise<FamilyResult> {
  if (!byEmail()) return err(503, "no-email");
  if (!p || p.consent.method !== "waiting" || !p.pwHash) return err(404, "nothing-waits");
  if (!(await d.kv.set(`near:mail:${p.id}`, 1, { nx: true, ttlSec: 60 }))) return err(429, "email-just-sent");
  return (await askConsent(p, d, true)) ? { status: 200, json: { email: p.email } } : err(502, "email-failed");
}

/** "Verify my account" in the email: that click is the yes to the notice in the same email, and there is no page in between (Jonathan, 2027-01-02). The first
 *  time it also logs in where it was opened: whoever has the mailbox can choose a new password anyway. Never over somebody else's login, and never a second time. */
export async function verify(t: Tokens, input: { token?: unknown }, d: FamilyDeps): Promise<FamilyResult> {
  const [id, version] = (verifyToken("verify", String(input.token ?? ""), d.secret, Math.floor(d.now / 1000), WAIT_SEC) ?? "").split(".");
  const p = id ? await d.kv.get<ParentRecord>(A.parentIdKey(id)) : null;
  if (!p) return err(410, "link-ended");
  if (p.consent.method !== "waiting") return { status: 200, json: { ok: true, email: p.email } };
  if (version !== CONSENT_VERSION) return (await resend(p, d)).status === 502 ? err(502, "email-failed") : err(409, "newer-email");   // they read older words: the new ones first
  const now = await sayYes(p, d);
  if (!now) return err(502, "email-failed");
  const here = await A.parentFrom(t, d);
  return { status: 200, json: { ok: true, email: p.email }, ...((!here || here.id === p.id) && { cookies: A.deviceCookies(now, d) }) };
}
/** The button on the page behind the other link. A POST with the token, so a mail scanner that opens links agrees to nothing. */
export async function confirm(input: { token?: unknown }, d: FamilyDeps): Promise<FamilyResult> {
  const id = verifyToken("consent", String(input.token ?? ""), d.secret, Math.floor(d.now / 1000), WAIT_SEC);
  const p = id ? await d.kv.get<ParentRecord>(A.parentIdKey(id)) : null;
  if (!p) return err(410, "link-ended");
  if (p.consent.method === "email-plus" && agreed(p) && !news(p).length) return { status: 200, json: { ok: true, email: p.email } };
  return (await sayYes(p, d)) ? { status: 200, json: { ok: true, email: p.email } } : err(502, "email-failed");
}
/** Record a yes that came through a link in our email. The second email is part of it: if it cannot be sent, the yes is not recorded and the link still works. */
export async function sayYes(p: ParentRecord, d: FamilyDeps): Promise<ParentRecord | null> {
  const send = mailer(), now: ParentRecord = { ...p, consent: keep(p.consent, { ts: d.now, textVersion: CONSENT_VERSION, method: "email-plus" }) };
  if (!send || !(await send(p.email, "saidYes", { date: new Date(d.now).toISOString().slice(0, 10) }))) return null;
  await save(now, d);
  return now;
}

async function whole(t: Tokens, d: FamilyDeps) {
  const p = await A.parentFrom(t, d), hh = p ? await d.kv.get<Household>(A.householdKey(p.householdId)) : null;
  return p && hh ? { p, hh } : null;
}
/** Everything about the family in one file: the parent, the household, every child. */
export async function exportFamily(t: Tokens, d: FamilyDeps): Promise<FamilyResult> {
  const w = await whole(t, d);
  if (!w) return err(401, "parent-required");
  const { pwHash: _pw, ...parent } = w.p, children: Record<string, unknown> = {};
  for (const u of w.hh.profiles) {
    const prof = await d.kv.get<ProfileRecord>(A.profileKey(u));
    children[u] = { profile: prof && { ...prof, pinHash: prof.pinHash ? "(set)" : undefined }, ...(await exportPlayer(u, d)) };
  }
  return { status: 200, json: { parent, household: w.hh, prepared: (await d.kv.get(`made:${w.p.id}`)) ?? undefined, bought: await purchases(d.kv, w.hh.id, d.now), games: await submissions(w.hh.id, d), studio: await exportStudio(w.hh.id, d), children } };
}
async function submissions(householdId: string, d: FamilyDeps) {
  const all = await Promise.all((await d.kv.keys("store:sub:")).map((k) => d.kv.get<{ id: string; publisherHousehold: string }>(k)));
  return all.filter((s) => s?.publisherHousehold === householdId) as { id: string }[];
}

/** Everything one family has. Children first and the parent last, so if it stops half way the parent can log in and press it again. */
export async function deleteFamily(p: ParentRecord, hh: Household, d: FamilyDeps): Promise<void> {
  for (const u of hh.profiles) await deletePlayer(u, d);
  await deleteStudio(hh.id, d);
  await forgetBeta(p.id, d);
  const games = await submissions(hh.id, d);
  for (const s of games) await d.kv.del(`store:sub:${s.id}`);
  if (games.length) await d.kv.set("store:index", ((await d.kv.get<string[]>("store:index")) ?? []).filter((id) => !games.some((s) => s.id === id)));
  for (const k of [entKey(hh.id), `plock:${p.email}`, `claimlock:${p.id}`, `near:mail:${p.id}`, `near:reset:${p.id}`, `made:${p.id}`, `seen:parent:${p.id}`, A.householdKey(hh.id), A.parentKey(p.email), A.parentIdKey(p.id)]) await d.kv.del(k);
}
/** "Take back my yes": the password again, then it is all gone. */
export async function withdraw(t: Tokens, input: { password?: unknown }, d: FamilyDeps): Promise<FamilyResult> {
  const denied = await A.confirmPassword(t, input.password, d);
  if (denied) return denied;
  const w = (await whole(t, d))!;
  if ((await purchases(d.kv, w.hh.id, d.now)).some((e) => isRenewing(e, d.now))) return err(409, "cancel-first"); // or it would go on charging
  await deleteFamily(w.p, w.hh, d);
  const gone: CookieOp[] = [A.PARENT_COOKIE, A.HOUSEHOLD_COOKIE, "mg_session"].map((name) => ({ name, clear: true }));
  return { status: 200, json: { ok: true }, cookies: gone };
}
