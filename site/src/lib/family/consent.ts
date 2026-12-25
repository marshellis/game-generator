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

/** Change it when WHAT WE KEEP about a child, or who gets it, changes. Every parent is then shown the new text and agrees again before adding a child. */
export const CONSENT_VERSION = "2026-12-26";
export const CONSENT_DATE = "December 26, 2026";
export const NOTICE = [
  "We need your yes before we make a profile for your child. Without it there is no profile, and they can still play as a guest: then we count only today's play time, for a random number that is gone after 3 days.",
  "What we keep if you say yes: a nickname that we pick, a picture they choose, their birth year, how long they play, their scores, the puzzles they finish, and which skills they are good at or still learning.",
  "What it is for: saving their games, applying your time limits, and picking questions that fit them. No ads. We never sell it.",
  "Who can see it: you, your child, and us. When your child plays online, the others in that game see their nickname. The companies that run our computers handle it for us and may not use it for anything else.",
  "If you buy the Family plan in our phone app, Apple or Google sells it, and a company called RevenueCat tells us it was bought. RevenueCat gets a random number for your family and nothing about your child. If you do not open the Family plan in the app, it gets nothing.",
  "Nothing is public. You can choose to put their nickname, picture and scores on our leaderboards. That is a separate choice, it starts switched off, and everything else works without it.",
  "You can see, download, change or delete all of it on this page, or take back your yes and delete everything, at any time.",
];
/** How long an account waits for a yes by email before it is deleted, the parent's address included. */
export const WAIT_SEC = 7 * 86400;
const SITE = "https://games.marshellis.com";
const err = (status: number, error: string): FamilyResult => ({ status, json: { error } });

export const byEmail = () => mailer() !== null;
/** May this parent add a child now? They agreed to the text as it is today, in the way we ask for it today. */
export const agreed = (p: ParentRecord) => p.consent.textVersion === CONSENT_VERSION && (byEmail() ? p.consent.method === "email-plus" : p.consent.method !== "waiting");
export const consentView = (p: ParentRecord) => ({ agreed: agreed(p), waiting: p.consent.method === "waiting" || !!p.consent.asked, ts: p.consent.ts, version: p.consent.textVersion, method: p.consent.method, latest: CONSENT_VERSION });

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

async function sendLink(p: ParentRecord, d: FamilyDeps): Promise<boolean> {
  const link = `${SITE}/family#yes=${signToken("consent", p.id, d.secret, Math.floor(d.now / 1000))}`;
  return mailer()!({
    to: p.email, subject: "Please say yes before your child joins Marshellis Games",
    text: `Hello,\n\nSomebody used this address to make a family account on ${SITE}.\n\n${NOTICE.map((n) => `- ${n}`).join("\n")}\n\nOur full privacy policy: ${SITE}/privacy\n\nTo say yes, open this link and press "Yes, I agree". It works for 7 days:\n${link}\n\nIf this was not you, or you do not agree, do nothing. We then delete this address after 7 days and will not write again.\n`,
  });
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
  if (agreed(p)) return { status: 200, json: { consent: consentView(p) } };
  if (byEmail() && !(await d.kv.set(`near:mail:${p.id}`, 1, { nx: true, ttlSec: 60 }))) return err(429, "email-just-sent");
  if (!(await askConsent(p, d, p.consent.method === "waiting"))) return err(502, "email-failed");
  return { status: 200, json: { consent: consentView((await d.kv.get<ParentRecord>(A.parentIdKey(p.id)))!) } };
}

/** The button behind the emailed link. A POST with the token, so a mail scanner that opens links agrees to nothing. */
export async function confirm(input: { token?: unknown }, d: FamilyDeps): Promise<FamilyResult> {
  const id = verifyToken("consent", String(input.token ?? ""), d.secret, Math.floor(d.now / 1000), WAIT_SEC);
  const p = id ? await d.kv.get<ParentRecord>(A.parentIdKey(id)) : null;
  if (!p) return err(410, "link-ended");
  if (p.consent.method === "email-plus" && p.consent.textVersion === CONSENT_VERSION) return { status: 200, json: { ok: true } };
  const send = mailer();
  // The second email is part of the yes: if it cannot be sent, the yes is not recorded and the link still works.
  if (!send || !(await send({
    to: p.email, subject: "You said yes: your family on Marshellis Games",
    text: `Hello,\n\nThank you. On ${new Date(d.now).toISOString().slice(0, 10)} you agreed that we keep what is listed here about your child, for the reasons given:\n\n${NOTICE.slice(1).map((n) => `- ${n}`).join("\n")}\n\nYou can take this back at any time. Log in at ${SITE}/family and press "Take back my yes and delete everything", or write to privacy@marshellis.com.\n\nIf you did not agree to this, write to us at that address and we will delete the account.\n`,
  }))) return err(502, "email-failed");
  await save({ ...p, consent: keep(p.consent, { ts: d.now, textVersion: CONSENT_VERSION, method: "email-plus" }) }, d);
  return { status: 200, json: { ok: true } };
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
  return { status: 200, json: { parent, household: w.hh, bought: await purchases(d.kv, w.hh.id, d.now), games: await submissions(w.hh.id, d), children } };
}
async function submissions(householdId: string, d: FamilyDeps) {
  const all = await Promise.all((await d.kv.keys("store:sub:")).map((k) => d.kv.get<{ id: string; publisherHousehold: string }>(k)));
  return all.filter((s) => s?.publisherHousehold === householdId) as { id: string }[];
}

/** Everything one family has. Children first and the parent last, so if it stops half way the parent can log in and press it again. */
export async function deleteFamily(p: ParentRecord, hh: Household, d: FamilyDeps): Promise<void> {
  for (const u of hh.profiles) await deletePlayer(u, d);
  const games = await submissions(hh.id, d);
  for (const s of games) await d.kv.del(`store:sub:${s.id}`);
  if (games.length) await d.kv.set("store:index", ((await d.kv.get<string[]>("store:index")) ?? []).filter((id) => !games.some((s) => s.id === id)));
  for (const k of [entKey(hh.id), `plock:${p.email}`, `claimlock:${p.id}`, `near:mail:${p.id}`, `seen:parent:${p.id}`, A.householdKey(hh.id), A.parentKey(p.email), A.parentIdKey(p.id)]) await d.kv.del(k);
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
