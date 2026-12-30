// The studio's line to canopy, where Game Maker runs. The site vouches for a family with one made-up id and gets a pass for the chat panel,
// good for half an hour. Nothing else about anybody is in what we sign.
import { randomUUID, sign, type KeyObject } from "node:crypto";
import { CANOPY, publicJwk, SITE, signingKey, WORKSPACE } from "../report/canopy";
import type { UsedPage } from "./usage";

export const AGENT = "game-maker", SESSION = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const b64 = (x: string | Buffer) => Buffer.from(x).toString("base64url");
function signed(key: KeyObject, typ: string, claims: object, nowMs: number): string {
  const iat = Math.floor(nowMs / 1000);
  const body = `${b64(JSON.stringify({ alg: "EdDSA", typ, kid: publicJwk(key).kid }))}.${b64(JSON.stringify({ iss: SITE, iat, exp: iat + 60, jti: randomUUID(), canopy_workspace: WORKSPACE, ...claims }))}`;
  return `${body}.${b64(sign(null, Buffer.from(body), key))}`;
}
export const assertion = (key: KeyObject, sub: string, nowMs: number) => signed(key, "JWT", { sub, aud: CANOPY, canopy_agent: AGENT }, nowMs);
const ERASE = `${CANOPY}/api/sites/contacts/erase`;
/** canopy's contract: canopy_sdk contacts.py, `erase_token`. */
export const eraseRequest = (key: KeyObject, subs: string[], nowMs: number) => signed(key, "canopy-contact-erase+jwt", { aud: ERASE, subs }, nowMs);

const USAGE = `${CANOPY}/api/sites/usage/records`;
/** canopy's contract: canopy_sdk usage.py, `read_token`. Without a `sub` it is about everybody the site vouched for. */
export const usageRequest = (key: KeyObject, after: string, nowMs: number) => signed(key, "canopy-usage-read+jwt", { aud: USAGE, query: { limit: 200, ...(after && { after }) } }, nowMs);

export interface Pass { token: string; expires_at: string }
export interface Line {
  /** Null: canopy said no, or did not answer. */ pass(sub: string, now: number): Promise<Pass | null>;
  /** When each message a person typed in these conversations was sent, newest first, back to `since`. Null: could not be read. */ typed(token: string, sessions: string[], since: number): Promise<number[] | null>;
  /** Deletes these families' conversations at canopy. Which of them canopy no longer has anything of; null when it did not answer. */ forget(subs: string[], now: number): Promise<string[] | null>;
  /** What the families' chats used, in the order it changed, from just past `after`. Null when canopy did not answer. */ usage(after: string, now: number): Promise<UsedPage | null>;
}
export function canopyLine(key: KeyObject, doFetch: typeof fetch = fetch): Line {
  const ask = async (path: string, init: RequestInit) => {
    const r = await doFetch(`${CANOPY}/api/${path}`, { ...init, signal: AbortSignal.timeout(6000) });
    return { status: r.status, json: r.ok ? ((await r.json()) as never) : null };
  };
  return {
    async pass(sub, now) {
      try {
        const { json } = await ask("auth/contact-token", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ assertion: assertion(key, sub, now), agent_slug: AGENT }) });
        const p = json as Partial<Pass> | null;
        return typeof p?.token === "string" ? { token: p.token, expires_at: String(p.expires_at ?? "") } : null;
      } catch { return null; }
    },
    async forget(subs, now) {
      try {
        const { json } = await ask("sites/contacts/erase", { method: "POST", headers: { "content-type": "application/jwt" }, body: eraseRequest(key, subs, now) });
        const results = (json as { results?: { sub?: string; status?: string }[] } | null)?.results;
        return Array.isArray(results) ? subs.filter((s) => results.some((r) => r.sub === s && (r.status === "erased" || r.status === "not_found"))) : null;
      } catch { return null; }
    },
    async usage(after, now) {
      try {
        const { json } = await ask("sites/usage/records", { method: "POST", headers: { "content-type": "application/jwt" }, body: usageRequest(key, after, now) }), p = json as UsedPage | null;
        return p && Array.isArray(p.records) && typeof p.next_cursor === "string" ? { records: p.records, next_cursor: p.next_cursor, more: p.more === true } : null;
      } catch { return null; }
    },
    async typed(token, sessions, since) {
      type Page = { messages: { role: string; created_at: string; turn_index: number; automatic?: boolean | null }[]; has_more_before: boolean };
      const one = async (id: string) => {
        const out: number[] = [];
        for (let before = 2_000_000_000, pages = 0; pages < 5; pages++) {
          const { status, json } = await ask(`contact/sessions/${id}/messages?before=${before}&limit=200`, { headers: { authorization: `Bearer ${token}` } });
          if (status === 404) return out;   // put away, or never theirs
          if (!json) throw new Error("unread");
          const p = json as Page;
          for (const m of p.messages) if (m.role === "user" && !m.automatic && Date.parse(m.created_at) >= since) out.push(Date.parse(m.created_at));
          if (!p.has_more_before || !p.messages.length || p.messages.some((m) => Date.parse(m.created_at) < since)) return out;
          before = Math.min(...p.messages.map((m) => m.turn_index));
        }
        return out;
      };
      try { return (await Promise.all(sessions.map(one))).flat(); } catch { return null; }
    },
  };
}

let forTests: Line | null | undefined;
/** Tests: another line, null for none, undefined for the real one. */
export const setLine = (l: Line | null | undefined) => { forTests = l; };
export function line(): Line | null {
  if (forTests !== undefined) return forTests;
  const key = signingKey();
  return key && canopyLine(key);
}
