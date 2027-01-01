// A family account that we prepare because somebody asked us to (docs/runbook.md "Make a family account"). We hold the grown-up's address and the
// children's birth years for a week and nothing else. The grown-up opens one email, chooses a password and says yes; only then are the children made.
import * as A from "./accounts";
import type { FamilyDeps, FamilyResult } from "./accounts";
import type { Household, ParentRecord } from "./types";
import { agreed, CONSENT_VERSION, deleteFamily, resend, sayYes, WAIT_SEC } from "./consent";
import { mailer } from "../mail";
import { nickname } from "../profile/nicknames";
import { signToken, verifyToken } from "./token";
import { register } from "./router";

interface Plan { at: number; children: number[] }
const SITE = "https://games.marshellis.com", planKey = (parentId: string) => `made:${parentId}`;
/** Never said a first yes. A family whose yes is only an older one is a real family: its records get no end date and it keeps its password. */
const waits = (p: ParentRecord) => p.consent.method === "waiting";
const err = (status: number, error: string): FamilyResult => ({ status, json: { error } });
const sec = (d: FamilyDeps) => Math.floor(d.now / 1000);
const parentOf = async (email: string, d: FamilyDeps) => { const id = await d.kv.get<string>(A.parentKey(email)); return id ? d.kv.get<ParentRecord>(A.parentIdKey(id)) : null; };
const address = (x: unknown) => { const e = String(x ?? "").trim().toLowerCase(); return A.EMAIL_RE.test(e) && e.length <= 120 ? e : null; };
const born = (years: number[]) => years.map((y) => `- a child born in ${y}`).join("\n");

function email(p: ParentRecord, plan: Plan, d: FamilyDeps) {
  const link = `${SITE}/family#start=${signToken("start", `${p.id}.${plan.at}`, d.secret, sec(d))}`, kids = plan.children.length > 0;
  if (!waits(p)) return { to: p.email, subject: "Add to your family on Marshellis Games", button: "See it and answer", text: `Hello,\n\nWe were asked to add this to your family account on ${SITE}:\n\n${born(plan.children)}\n\nNothing is added before you say yes. Open this link to do that. It works once, for 7 days:\n${link}\n\nIf you do not want this, do nothing.\n` };
  return { to: p.email, subject: "Your family account on Marshellis Games", button: "Choose a password",
    text: `Hello,\n\nWe were asked to prepare a family account for you on Marshellis Games${kids ? `, for:\n\n${born(plan.children)}` : "."}\n\nOpen this link to choose a password and start:\n\n${link}\n\nThe link works once, for 7 days. The page shows what we save about your child. We save nothing else about them until you agree there.\n\nIf you do not want this, ignore this email. We delete what is in it, and your address, after 7 days.\n\nPrivacy policy: ${SITE}/privacy\n` };
}

/** Only for our own machines. A new account, or children for one that is there: either way nothing happens before the grown-up's yes. Again for the same address: a new email, and the old link ends. */
export async function make(input: { email?: unknown; name?: unknown; timezone?: unknown; children?: unknown }, d: FamilyDeps): Promise<FamilyResult> {
  const to = address(input.email), year = new Date(d.now).getUTCFullYear(), children = (Array.isArray(input.children) ? input.children : []).map(Number), send = mailer();
  if (!to) return err(400, "invalid-email");
  if (children.some((y) => !Number.isInteger(y) || y < year - 18 || y > year)) return err(400, "invalid-birth-year");
  if (!send) return err(503, "no-email");
  const old = await parentOf(to, d); let p = old;
  if (old && agreed(old) && !children.length) return err(409, "has-an-account");
  if (!p) p = await A.newParent(to, "", { name: input.name, timezone: input.timezone }, d, WAIT_SEC);
  if (!p) return err(409, "email-taken");
  const undo = async () => { if (!old) await drop(p!, d); };
  if (!(await A.roomFor(p, children.length, d))) { await undo(); return err(402, "profile-limit"); }
  const plan: Plan = { at: d.now, children };
  if (!(await send(email(p, plan, d)))) { await undo(); return err(502, "email-failed"); }
  await d.kv.set(planKey(p.id), plan, { ttlSec: WAIT_SEC });
  if (waits(p)) await A.keepWaiting(p, d, WAIT_SEC);   // the week starts with the newest email
  return { status: 201, json: { email: to, account: !old ? "new" : waits(old) ? "waiting" : "there", children } };
}
async function drop(p: ParentRecord, d: FamilyDeps): Promise<void> { const hh = await d.kv.get<Household>(A.householdKey(p.householdId)); if (hh) await deleteFamily(p, hh, d); }

/** What waits for a yes. */
export async function waiting(d: FamilyDeps): Promise<object[]> {
  const all = await Promise.all((await d.kv.keys("made:")).map(async (k) => { const [plan, p] = await Promise.all([d.kv.get<Plan>(k), d.kv.get<ParentRecord>(A.parentIdKey(k.slice(5)))]); return plan && p && d.now - plan.at < WAIT_SEC * 1000 ? { email: p.email, children: plan.children, sent: plan.at, account: waits(p) ? "waiting" : "there" } : null; }));
  return all.filter((x) => x !== null);
}
/** Take it back before they said yes. An account they already have, or chose a password for, stays. */
export async function unmake(input: { email?: unknown }, d: FamilyDeps): Promise<FamilyResult> {
  const p = await parentOf(address(input.email) ?? "", d);
  if (!p || !(await d.kv.get(planKey(p.id)))) return err(404, "nothing-waits");
  await d.kv.del(planKey(p.id));
  if (waits(p) && !p.pwHash) await drop(p, d);
  return { status: 200, json: { ok: true } };
}
/** The "verify your account" email again, for an address that signed up by itself. One we prepared gets its own email again from `make`. */
async function again(input: { email?: unknown }, d: FamilyDeps): Promise<FamilyResult> {
  const p = await parentOf(address(input.email) ?? "", d);
  return resend(p && (await d.kv.get(planKey(p.id))) ? null : p, d);
}
export async function admin(b: Record<string, unknown>, d: FamilyDeps): Promise<FamilyResult> {
  const r = b.action === "make" ? await make(b, d) : b.action === "unmake" ? await unmake(b, d) : b.action === "resend" ? await again(b, d) : b.action === undefined ? { status: 200, json: {} } : err(400, "make, unmake or resend");
  return r.status < 300 ? { status: r.status, json: { ...(r.json as object), waiting: await waiting(d) } } : r;
}

/** Behind the link. Without `version` it only says what waits: whoever has the link got it from that mailbox. With it, the grown-up said yes. */
export async function start(input: { token?: unknown; version?: unknown; password?: unknown; children?: unknown }, d: FamilyDeps): Promise<FamilyResult> {
  const [id, at] = (verifyToken("start", String(input.token ?? ""), d.secret, sec(d), WAIT_SEC) ?? "").split(".");
  const p = id ? await d.kv.get<ParentRecord>(A.parentIdKey(id)) : null, plan = p && (await d.kv.get<Plan>(planKey(p.id)));
  if (!p || !plan || String(plan.at) !== at) return err(410, "start-ended");
  // Whoever typed this address into our sign-up page before did not show it is theirs; whoever has our email did. So the password is chosen here.
  const isNew = waits(p), password = String(input.password ?? "");
  if (input.version === undefined) return { status: 200, json: { email: p.email, isNew, agreed: agreed(p), children: plan.children } };
  if (input.version !== CONSENT_VERSION) return err(409, "notice-changed");
  if (isNew && !A.goodPassword(password)) return err(400, "weak-password");
  const wanted = Array.isArray(input.children) ? plan.children.filter((_, i) => (input.children as unknown[]).includes(i)) : plan.children;
  if (!(await A.roomFor(p, wanted.length, d))) return err(402, "profile-limit");
  const once = `lock:start:${p.id}:${plan.at}`;   // two presses on one email make one family, not two
  if (!(await d.kv.set(once, 1, { nx: true, ttlSec: 60 }))) return err(410, "start-ended");
  const ready: ParentRecord = isNew ? { ...p, pwHash: A.hashPassword(password) } : p, now = agreed(p) ? p : await sayYes(ready, d);
  if (!now) { await d.kv.del(once); return err(502, "email-failed"); }
  await d.kv.del(planKey(p.id));
  const made: string[] = [];
  for (const birthYear of wanted) for (let i = 0; i < 20; i++) {
    const r = await A.addChild(now, { nickname: nickname(), birthYear }, d);
    if (r.status === 201) { made.push((r.json as { username: string }).username); break; }
    if ((r.json as { error: string }).error !== "taken") break;
  }
  return { status: 200, json: { children: made }, ...(isNew && { cookies: A.deviceCookies(now, d) }) };   // whoever has a password logs in with it
}
register({ "POST parent/start": (r, d) => start(r.body, d) });
