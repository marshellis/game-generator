// The names our sign-in cookies have in a browser. `__Host-` makes the browser itself promise that a cookie came from this exact host, over
// HTTPS: another address under marshellis.com cannot set or replace it. The rest of the code uses the plain names below as labels only.
import { SESSION_COOKIE, SESSION_MAX_AGE_SEC } from "./profile/session";
import { GUEST_COOKIE, GUEST_MAX_AGE, HOUSEHOLD_COOKIE, HOUSEHOLD_MAX_AGE, PARENT_COOKIE, PARENT_MAX_AGE } from "./family/accounts";
import { cookieSecure } from "./e2e";

/** Every cookie this site sets, with the longest it lives. */
export const COOKIES: Record<string, number> = {
  [SESSION_COOKIE]: SESSION_MAX_AGE_SEC, [PARENT_COOKIE]: PARENT_MAX_AGE, [HOUSEHOLD_COOKIE]: HOUSEHOLD_MAX_AGE, [GUEST_COOKIE]: GUEST_MAX_AGE,
};
/** Cookies made before 2026-12-25 have the plain names. The longest of them ends a year later, and then this reading ends too. */
export const OLD_NAMES_END = Date.UTC(2028, 0, 1);

/** The part of Astro's cookie jar this needs. */
export interface Jar {
  get(name: string): { value: string } | undefined;
  set(name: string, value: string, o: { httpOnly: boolean; secure: boolean; sameSite: "lax"; path: string; maxAge?: number }): void;
  delete(name: string, o: { path: string; secure?: boolean }): void;
}
export const browserName = (name: string, secure = cookieSecure()) => (secure ? `__Host-${name}` : name);

export function readCookie(jar: Pick<Jar, "get">, name: string, nowMs = Date.now(), secure = cookieSecure()): string | undefined {
  const now = jar.get(browserName(name, secure))?.value;
  return now || !secure || nowMs >= OLD_NAMES_END ? now : jar.get(name)?.value;
}
export function setCookie(jar: Jar, name: string, value: string, maxAge?: number, secure = cookieSecure()): void {
  jar.set(browserName(name, secure), value, { httpOnly: true, secure, sameSite: "lax", path: "/", maxAge });
  if (secure && jar.get(name)) jar.delete(name, { path: "/" });
}
/** Both names, always: signing out must not leave the old one behind. A `__Host-` cookie can only be cleared with Secure. */
export function clearCookie(jar: Jar, name: string, secure = cookieSecure()): void {
  jar.delete(browserName(name, secure), { path: "/", secure });
  if (secure) jar.delete(name, { path: "/" });
}
/** Moves cookies with an old name to the new one, with the time they had left. Nobody is signed out by the change of name. */
export function upgradeCookies(jar: Jar, nowMs = Date.now(), secure = cookieSecure()): void {
  if (!secure || nowMs >= OLD_NAMES_END) return;
  for (const [name, maxAge] of Object.entries(COOKIES)) {
    const old = jar.get(name)?.value;
    if (!old) continue;
    const issued = Number(old.split(/[.~]/).at(-2)), left = Math.floor(maxAge - (nowMs / 1000 - issued));
    if (!jar.get(browserName(name, secure)) && left > 0) setCookie(jar, name, old, left, secure);
    else jar.delete(name, { path: "/" });
  }
}
