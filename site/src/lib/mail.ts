// Email to parents, sent by canopy, which runs marshellis.com's mail (contract: canopy's connecting-a-product.md § 6). The owner switches it on and off THERE;
// the five-minute report asks (`askMail`) and notes the answer, and every request that may write to a parent reads the note first (`readMail`).
// Off means nothing is ever sent and the site says so itself (`mailer()` is null). A message holds a parent's own address and our words: never
// anything about a child. A subject holds no link and no code: canopy lists subjects, and never shows what is in the message.
import { randomUUID, type KeyObject } from "node:crypto";
import type { KV } from "./family/kv";
import { CANOPY, refusal, requestToken, signingKey } from "./report/canopy";
import { log } from "./report/log";
import { letter, type LetterName, type Values } from "./letters";
import { mailHtml } from "./mail-html";

/** `button`: the words on the button, for the link that stands on a line of its own in `text` (mail-html.ts). */
export interface Mail { to: string; subject: string; text: string; button?: string }
/** True only when canopy says it has gone. False: refused, or nobody knows; the caller must not count on it. */
export type Mailer = (m: Mail) => Promise<boolean>;
/** What the rest of the site sends with: a letter by its name (letters.ts), so no email goes out that nobody has read. */
export type Post = (to: string, name: LetterName, values?: Values) => Promise<boolean>;
export const posting = (send: Mailer): Post => async (to, name, values) => send({ to, ...letter(name, values) });
const URL_ = `${CANOPY}/api/product/v1/mail`, NOTE = "rep:mail", FRESH_MS = 30_000;
interface Note { on: boolean; code: string }

let forTests: Mailer | null | undefined;
export function setMailer(m: Mailer | null | undefined): void { forTests = m; }
let on = false, readAt = 0;
export const forgetMail = () => { on = false; readAt = 0; };

const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));
/** Answers after which the message has certainly not gone, or canopy knows that it is the same one: worth one more try with the same key. */
const AGAIN = new Set(["unreachable", "in_progress", "provider_refused"]);
export function canopyMailer(key: KeyObject, doFetch: typeof fetch = fetch, wait: (ms: number) => Promise<unknown> = pause): Mailer {
  return async (m) => {
    const message = (html?: string) => JSON.stringify({ to: m.to, subject: m.subject, text: m.text, ...(html && { html }), idempotency_key: randomUUID() });
    let body = message(mailHtml(m.text, m.button));
    for (let last = false; ; last = true) {
      let code = "unreachable";
      try {
        const r = await doFetch(URL_, { method: "POST", body, signal: AbortSignal.timeout(10_000), headers: { "content-type": "application/json", authorization: `Bearer ${requestToken(key, "POST", URL_, body, Date.now())}` } });
        if (r.ok) return true;
        code = await refusal(r);
      } catch { /* no answer: it may have gone, and the key stops a second one */ }
      // Our HTML was refused, so nothing went: the plain words alone, as a new message. A parent never waits for a link because of how it looks.
      if (code === "bad_html" && !last) { log({ event: "report", level: "warning", error: "mail-bad_html" }); body = message(); continue; }
      if (last || !AGAIN.has(code)) { log({ event: "report", level: "warning", error: `mail-${code}` }); return false; }
      await wait(1000);
    }
  };
}

/** Asks canopy whether we may send, and notes it for every server. Sends nothing. Only the owner's switch turns it off again: a day's limit or a canopy
 *  that is away for a minute must not change how a parent says yes, so then the last answer stays and a message that cannot go says so. */
export async function askMail(kv: KV, key: KeyObject, doFetch: typeof fetch = fetch): Promise<Note> {
  const was = (await kv.get<Note>(NOTE)) ?? { on: false, code: "" };
  let ready = false, code = "unreachable";
  try {
    const r = await doFetch(URL_, { signal: AbortSignal.timeout(10_000), headers: { authorization: `Bearer ${requestToken(key, "GET", URL_, "", Date.now())}` } });
    if (r.ok) { const a = (await r.json()) as { ready?: unknown; code?: unknown }; ready = a.ready === true; code = ready ? "ready" : /^[a-z_]{3,40}$/.test(String(a.code)) ? String(a.code) : "refused"; }
    else code = await refusal(r);
  } catch { /* the last answer stays */ }
  const now = { on: ready || (was.on && code !== "not_enabled" && code !== "not_linked"), code };
  await kv.set(NOTE, now, { ttlSec: 60 * 86400 });
  if (now.on !== was.on) log({ event: "report", level: "info", error: now.on ? "mail-on" : "mail-off" });
  return now;
}
/** Before `mailer()` in a request. One database read per server every half minute. */
export async function readMail(kv: KV, nowMs: number): Promise<void> {
  if (nowMs - readAt < FRESH_MS) return;
  on = (await kv.get<Note>(NOTE))?.on === true; readAt = nowMs;
}
export function mailer(): Post | null {
  if (forTests !== undefined) return forTests && posting(forTests);
  const key = on ? signingKey() : null;
  return key && posting(canopyMailer(key));
}
