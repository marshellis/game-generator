// "Forgot your password?" A link by email that works once, for an hour. It only exists while the site can send email (lib/mail.ts).
import { createHash } from "node:crypto";
import * as A from "./accounts";
import type { FamilyDeps, FamilyResult } from "./accounts";
import type { ParentRecord } from "./types";
import { mailer } from "../mail";
import { WAIT_SEC } from "./consent";
import { signToken, verifyToken } from "./token";
import { register } from "./router";

export const RESET_SEC = 3600;
/** Emails one address can be sent in a day, and one internet connection can ask for: nobody can fill a parent's mailbox with these. */
export const RESETS_A_DAY = 5, RESETS_PER_PLACE = 10;
const SITE = "https://games.marshellis.com";
const err = (status: number, error: string): FamilyResult => ({ status, json: { error } });
const nowSec = (d: FamilyDeps) => Math.floor(d.now / 1000);
/** Part of the link: it changes with the password, so a used link, and every older one, stops working by itself. */
const mark = (p: ParentRecord) => createHash("sha256").update(p.pwHash).digest("hex").slice(0, 16);

async function sendReset(email: string, d: FamilyDeps): Promise<void> {
  const id = await d.kv.get<string>(A.parentKey(email)), p = id ? await d.kv.get<ParentRecord>(A.parentIdKey(id)) : null, send = mailer();
  if (!p || !send || (await d.kv.incr(`near:reset:${p.id}`, 86400)) > RESETS_A_DAY) return;
  const link = `${SITE}/family#reset=${signToken("reset", `${p.id}.${mark(p)}`, d.secret, nowSec(d))}`;
  await send({ to: p.email, subject: "A new password for Marshellis Games", button: "Choose a new password",
    text: `Hello,\n\nSomebody asked for a new password for the family account with this address on ${SITE}.\n\nTo choose one, open this link. It works once, for one hour:\n${link}\n\nIf this was not you, do nothing. Your password stays as it is.\n` });
}
/** The answer is the same whether we know the address or not, and does not wait for the email: neither says who has an account here. */
export async function forgot(input: { email?: unknown }, d: FamilyDeps): Promise<FamilyResult> {
  if (!mailer()) return err(503, "no-email");
  const email = String(input.email ?? "").trim().toLowerCase();
  if (!A.EMAIL_RE.test(email) || email.length > 120) return err(400, "invalid-email");
  if (d.place && (await d.kv.incr(`near:reset:${d.place}`, 86400)) > RESETS_PER_PLACE) return err(429, "too-many-resets");
  const work = sendReset(email, d);
  if (d.after) d.after(work); else await work;
  return { status: 200, json: { ok: true } };
}
export async function reset(input: { token?: unknown; password?: unknown }, d: FamilyDeps): Promise<FamilyResult> {
  const [id, was] = (verifyToken("reset", String(input.token ?? ""), d.secret, nowSec(d), RESET_SEC) ?? "").split("."), password = String(input.password ?? "");
  const p = id ? await d.kv.get<ParentRecord>(A.parentIdKey(id)) : null;
  if (!p || was !== mark(p)) return err(410, "reset-ended");
  if (!A.goodPassword(password)) return err(400, "weak-password");
  const next = { ...p, pwHash: A.hashPassword(password) };
  // An account still waiting for its first yes keeps its end date.
  await d.kv.set(A.parentIdKey(p.id), next, { ttlSec: p.consent.method === "waiting" ? Math.max(60, WAIT_SEC - Math.floor((d.now - p.consent.ts) / 1000)) : undefined });
  await d.kv.del(`plock:${p.email}`);
  const told = Promise.resolve(mailer()?.({ to: p.email, subject: "Your password was changed",
    text: `Hello,\n\nThe password of your family account on ${SITE} was just changed.\n\nIf this was not you, write to privacy@marshellis.com right away.\n` }));
  if (d.after) d.after(told); else await told;
  return { status: 200, json: { ok: true }, cookies: A.deviceCookies(next, d) };
}
register({ "POST parent/forgot": (r, d) => forgot(r.body, d), "POST parent/reset": (r, d) => reset(r.body, d) });
