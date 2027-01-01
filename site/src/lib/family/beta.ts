// Beta testers (docs/studio.md "Beta testers"): an owner invites a family, its grown-up signs one agreement by email plus, and after that changes to words and
// features do not stop them or ask again (changes.ts says which). Only a parent's account can sign: a child has a nickname and a PIN and no email address.
import { confirmPassword, householdKey, parentFrom, parentIdKey, type FamilyDeps, type FamilyResult } from "./accounts";
import { agreed, WAIT_SEC } from "./consent";
import { AGREEMENTS, inBeta, lately, type Beta } from "./changes";
import { locked } from "./lock";
import type { Req } from "./router";
import { signToken, verifyToken } from "./token";
import type { Household, ParentRecord } from "./types";
import { mailer } from "../mail";
import { inMemory } from "../e2e";
import { verifySession } from "../profile/session";
import { familyOf, isTestFamily } from "../studio/access";

/** STOP: false until Jonathan has read the agreement below and said yes. Until then only our own test family can be invited or sign. */
const OPEN = false;
let open = () => OPEN || inMemory();
export const setBetaOpen = (v?: boolean) => { open = v === undefined ? () => OPEN || inMemory() : () => v; };
export const betaOpen = () => open();

/** Any change of BETA_TEXT needs a new version, and a line in AGREEMENTS that says what it names. Who signed an older one is not asked again: it goes on covering what it named. */
export const BETA_VERSION = "2026-12-30";
export const BETA_TEXT = [
  "What this is: you try new things on Marshellis Games before other families do. It is free, and it is your choice.",
  "What your yes does: it covers everything on this list. When we change how these things work, or the words of our terms and notices, we do not stop you and do not ask you again. Your family page shows what changed.",
  "The game studio, if we turn it on for you: your family types to Game Maker, and it makes games. Game Maker is a computer program (AI), not a person, and it can be wrong. We save the messages and answers, the games, the pictures and sounds you add, and how much work Game Maker did. Everybody in your family who uses the studio sees the same games and messages.",
  "Who gets what is typed: Canopy, which runs Game Maker for us, and Anthropic, whose AI (Claude) writes the answers. They also get the game's text, the names of its pictures and sounds, and a random number for your family. We never send them a name, an email address or an age. If you make a link to work on a game in Canopy, the agent there can open its pictures and sounds for one day. Game Maker may send us a wish for the studio in one sentence, without saying whose it is.",
  "What not to type or add: real names, school, address, photos of people, recordings of a voice, or anything else about yourself or a friend. Please tell your child too.",
  "Play totals: a family that made a game sees how everybody together plays it: how often, for how long, and where players win or lose. Your child's plays are part of those totals. To count different players we scramble your child's account with a key we destroy after the week. Nobody can see who played.",
  "Playing with friends: others in an online game see your child's nickname and what your child does in the game. Friends, when both said yes, can also see when your child is playing. There is no chat with free words.",
  "Checks of the games your family makes: a robot plays each new version. Before a game is on the site for everybody, an AI of ours (Claude, at Canopy) reads it, and one of us plays it and decides. Only you can ask for that. It then shows a made-up maker name. You can also give people a link to a game: they can play it, and we have not looked at it.",
  "Things change and break: a game can look different tomorrow, stop working or go away, and scores or saved games can get lost.",
  "How long we keep it: the games and messages until you delete them, or your family account.",
  "What we still ask you: a new kind of information about your child, a new use of it, or somebody new who gets it, that is not on this list. The leaderboard keeps its own yes, off until you give it. Your limits stay as you set them, and nothing ever costs money without your yes to the price.",
  "If you say no, or leave later: your account, your children's profiles and your games stay as they are, and you get the same questions as every other family. You leave with one press on your family page, at any time.",
];
export const BETA_SIGN = "I am a grown-up, and the parent or guardian of every child in this family. I agree to be a beta tester.";

/** For a grown-up who signs for themself: the same agreement and the same version, in the points that speak of a family or a child. A change of one is a change of both. */
const ALONE: [starts: string, text: string][] = [
  ["The game studio", "The game studio, if we turn it on for you: you type to Game Maker, and it makes games. Game Maker is a computer program (AI), not a person, and it can be wrong. We save the messages and answers, the games, the pictures and sounds you add, and how much work Game Maker did."],
  ["Who gets what is typed", BETA_TEXT.find((t) => t.startsWith("Who gets what is typed"))!.replace("a random number for your family", "a random number for your account")],
  ["What not to type", "What not to type or add: real names, school, address, photos of people, recordings of a voice, or anything else about yourself or a friend."],
  ["Play totals", "Play totals: a family that made a game sees how everybody together plays it: how often, for how long, and where players win or lose. Your plays are part of those totals. Nobody can see who played."],
  ["Playing with friends", "Playing with friends: others in an online game see what you do in the game, and a nickname or a name like \"Player 12\". Friends, when both said yes, can also see when you are playing. There is no chat with free words."],
  ["Checks of the games", BETA_TEXT.find((t) => t.startsWith("Checks of the games"))!.replace("your family makes", "you make")],
  ["How long", "How long we keep it: the games and messages until you delete them, or your account."],
  ["What we still ask you", "What we still ask you: a new kind of information about you, a new use of it, or somebody new who gets it, that is not on this list. If you add a child to your account, this yes ends, and we ask you again as their parent. Nothing ever costs money without your yes to the price."],
  ["If you say no", "If you say no, or leave later: your account and your games stay as they are, and you get the same questions as everybody else. You leave with one press on your family page, at any time."],
];
export const BETA_TEXT_ALONE = BETA_TEXT.map((t) => ALONE.find(([starts]) => t.startsWith(starts))?.[1] ?? t);
export const BETA_SIGN_ALONE = "I am a grown-up, and this account is mine. I agree to be a beta tester.";

const SITE = "https://games.marshellis.com", INDEX = "beta:families";
const err = (status: number, error: string): FamilyResult => ({ status, json: { error } }), ok = (json: object): FamilyResult => ({ status: 200, json });
const text = (alone: boolean) => (alone ? BETA_TEXT_ALONE : BETA_TEXT).map((t) => `- ${t}`).join("\n");
const may = async (p: ParentRecord, d: FamilyDeps) => open() || (await isTestFamily(d.kv, p.householdId));

/** Reads the record again under a lock, so an invitation and a yes at the same moment do not undo each other. */
const change = (id: string, d: FamilyDeps, next: (b: Beta | undefined) => Beta | undefined) => locked("lock:beta", d, async () => {
  const p = await d.kv.get<ParentRecord>(parentIdKey(id));
  if (!p) return null;
  const { beta: was, ...rest } = p, beta = next(was), out: ParentRecord = { ...rest, ...(beta && { beta }) };
  await d.kv.set(parentIdKey(id), out);
  const ids = (await d.kv.get<string[]>(INDEX)) ?? [], now = beta ? [...new Set([...ids, id])] : ids.filter((x) => x !== id);
  if (now.length !== ids.length) await d.kv.set(INDEX, now);
  return out;
});
const hasChildren = async (p: ParentRecord, d: FamilyDeps) => !!(await d.kv.get<Household>(householdKey(p.householdId)))?.profiles.length;
const left = (b: Beta, now: number, grew = false): Beta => { const { yes, asked: _asked, ...rest } = b; return yes ? { ...rest, was: [...(b.was ?? []), { ...yes, until: now, ...(grew && { grew: true as const }) }].slice(-10) } : rest; };

// ---- the owner's side
export async function invite(email: unknown, d: FamilyDeps): Promise<"no-such-account" | "not-confirmed" | "not-open-yet" | null> {
  const p = await byAddress(email, d);
  if (!p) return "no-such-account";
  if (!(await may(p, d))) return "not-open-yet";
  if (p.consent.method === "waiting") return "not-confirmed";   // that account is deleted by itself when nobody confirms it
  await change(p.id, d, (b) => b ?? { invited: d.now }); return null;
}
/** Ends it for them: the invitation, and the yes if there is one. They are back at the ordinary questions. */
export async function uninvite(email: unknown, d: FamilyDeps): Promise<boolean> {
  const p = await byAddress(email, d);
  if (!p?.beta) return false;
  await change(p.id, d, () => undefined); return true;
}
async function byAddress(email: unknown, d: FamilyDeps): Promise<ParentRecord | null> {
  if (!(await familyOf(email, d))) return null;
  const id = await d.kv.get<string>(`parent:${String(email).trim().toLowerCase()}`);
  return id ? d.kv.get<ParentRecord>(parentIdKey(id)) : null;
}
export async function testers(d: FamilyDeps): Promise<{ email: string; invited: number; since: number | null; alone: boolean; left: number | null }[]> {
  const all = await Promise.all(((await d.kv.get<string[]>(INDEX)) ?? []).map((id) => d.kv.get<ParentRecord>(parentIdKey(id))));
  return all.filter((p) => !!p?.beta).map((p) => ({ email: p!.email, invited: p!.beta!.invited, since: inBeta(p!) ? p!.beta!.yes!.ts : null, alone: !!p!.beta!.yes?.alone, left: (!inBeta(p!) && p!.beta!.was?.at(-1)?.until) || null })).sort((a, b) => a.email.localeCompare(b.email));
}
/** A child joins the account (accounts.ts): somebody who signed only for themself has not agreed to anything as a parent. They stay invited, and are asked for that. */
export const childJoined = async (p: ParentRecord, d: FamilyDeps) => { if (p.beta?.yes?.alone) await change(p.id, d, (b) => (b?.yes?.alone ? left(b, d.now, true) : b)); };
/** When the account is deleted (consent.ts deleteFamily). */
export const forgetBeta = (id: string, d: FamilyDeps) => locked("lock:beta", d, async () => { const ids = (await d.kv.get<string[]>(INDEX)) ?? []; if (ids.includes(id)) await d.kv.set(INDEX, ids.filter((x) => x !== id)); });

// ---- the family's side
const grew = (p: ParentRecord) => !!p.beta?.was?.at(-1)?.grew;
/** For the family page. Null: they were not invited, and hear nothing of it. */
export const betaView = (p: ParentRecord) => (p.beta ? { on: inBeta(p), since: p.beta.yes?.ts ?? null, waiting: !!p.beta.asked, left: !p.beta.yes && !!p.beta.was && !grew(p), grew: !p.beta.yes && grew(p), changes: lately(p) } : null);
export const betaText = () => ({ version: BETA_VERSION, text: BETA_TEXT, sign: BETA_SIGN, alone: { text: BETA_TEXT_ALONE, sign: BETA_SIGN_ALONE } });

/** "Send me the email." The grown-up who is logged in, and the password again when a child is signed in on this device. */
export async function ask(r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const p = await parentFrom(r.tokens, d);
  if (!p) return err(401, "parent-required");
  if (verifySession(r.childToken, d.secret, Math.floor(d.now / 1000))) { const denied = await confirmPassword(r.tokens, r.body.password, d); if (denied) return denied; }
  if (!p.beta) return err(404, "not-found");
  if (!(await may(p, d))) return err(403, "not-open-yet");
  if (!agreed(p)) return err(403, "consent-needed");
  if (r.body.version !== BETA_VERSION) return err(409, "notice-changed");
  if (inBeta(p)) return ok({ beta: betaView(p) });
  const alone = r.body.alone === true;
  if (alone && (await hasChildren(p, d))) return err(409, "has-children");
  const send = mailer();
  if (!send) return err(503, "no-email");
  if (!(await d.kv.set(`near:mail:${p.id}`, 1, { nx: true, ttlSec: 60 }))) return err(429, "email-just-sent");
  const link = `${SITE}/family#beta=${signToken("beta", `${p.id}:${BETA_VERSION}:${d.now}${alone ? ":alone" : ""}`, d.secret, Math.floor(d.now / 1000))}`;
  if (!(await send({
    to: p.email, subject: "Please confirm: beta tester on Marshellis Games", button: "Read it and answer",
    text: `Hello,\n\nYou asked to be a beta tester on ${SITE}. This is what you would agree to:\n\n${text(alone)}\n\nOur full privacy policy: ${SITE}/privacy\n\nTo agree, open this link and press the button there. It works for 7 days:\n${link}\n\nIf this was not you, or you do not agree, do nothing. Nothing changes then.\n`,
  }))) return err(502, "email-failed");
  const now = await change(p.id, d, (b) => b && { ...b, asked: d.now });
  return now?.beta ? ok({ beta: betaView(now) }) : err(404, "not-found");
}
/** The button behind the emailed link: works once, for the words that were in that email, while they are still invited. */
export async function confirm(input: { token?: unknown }, d: FamilyDeps): Promise<FamilyResult> {
  const [id, version, asked, whose] = verifyToken("beta", String(input.token ?? ""), d.secret, Math.floor(d.now / 1000), WAIT_SEC)?.split(":") ?? [];
  const p = id ? await d.kv.get<ParentRecord>(parentIdKey(id)) : null;
  if (!p?.beta || version !== BETA_VERSION || p.beta.asked !== Number(asked) || !(await may(p, d))) return err(410, "link-ended");
  if (!agreed(p)) return err(403, "consent-needed");
  const send = mailer(), alone = whose === "alone";
  if (alone && (await hasChildren(p, d))) return err(410, "link-ended");
  // As with the family's own yes: without the second email there is no yes, and the link still works.
  if (!send || !(await send({
    to: p.email, subject: "You are a beta tester on Marshellis Games",
    text: `Hello,\n\nThank you. On ${new Date(d.now).toISOString().slice(0, 10)} you agreed to this${alone ? "" : " for your family"}:\n\n${text(alone)}\n\nYou can stop at any time. Log in at ${SITE}/family and press "Stop being a beta tester". You lose nothing by it. To delete everything we keep about ${alone ? "you" : "your family"}, press "Take back my yes and delete everything" there, or write to privacy@marshellis.com.\n\nIf you did not agree to this, press the same button, or write to us at that address.\n`,
  }))) return err(502, "email-failed");
  const now = await change(p.id, d, (b) => { if (!b || b.asked !== Number(asked)) return b; const { asked: _asked, ...rest } = b; return { ...rest, yes: { ts: d.now, textVersion: version, ...(alone && { alone: true as const }) } }; });
  return now && inBeta(now) ? ok({ ok: true }) : err(410, "link-ended");
}
/** One press, no password: it only ever brings back the ordinary questions. `forget`: "No, thank you", and the invitation is gone too. */
export async function leave(r: Req, d: FamilyDeps): Promise<FamilyResult> {
  const p = await parentFrom(r.tokens, d);
  if (!p) return err(401, "parent-required");
  if (!p.beta) return err(404, "not-found");
  const now = await change(p.id, d, (b) => (b && !(r.body.forget === true && !b.yes) ? left(b, d.now) : undefined));
  return ok({ beta: now && betaView(now) });
}
