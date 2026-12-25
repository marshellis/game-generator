import { verifySession } from "../profile/session";
import { verifyToken } from "../family/token";
import { GUEST_COOKIE, GUEST_MAX_AGE, PARENT_COOKIE, PARENT_MAX_AGE } from "../family/accounts";
import { SESSION_COOKIE } from "../profile/session";

/** The account or guest behind a request, only to tell different people apart (count.ts hashes it). Null when there is none. */
export function whoFrom(cookie: (name: string) => string | undefined, secret: string, nowMs: number): string | null {
  const now = Math.floor(nowMs / 1000);
  const child = verifySession(cookie(SESSION_COOKIE), secret, now)?.username;
  if (child) return `player:${child}`;
  const parent = verifyToken("parent", cookie(PARENT_COOKIE), secret, now, PARENT_MAX_AGE);
  if (parent) return `parent:${parent}`;
  const guest = verifyToken("guest", cookie(GUEST_COOKIE), secret, now, GUEST_MAX_AGE);
  return guest ? `guest:${guest}` : null;
}
