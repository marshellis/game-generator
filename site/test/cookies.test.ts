// The browser-side names of the sign-in cookies: new ones carry `__Host-`, old ones keep people signed in and are moved over once.
import { describe, expect, it } from "vitest";
import { AstroCookies } from "../node_modules/astro/dist/core/cookies/index.js";
import { clearCookie, COOKIES, OLD_NAMES_END, readCookie, setCookie, upgradeCookies, type Jar } from "../src/lib/cookies";
import { signSession, verifySession } from "../src/lib/profile/session";
import { signToken } from "../src/lib/family/token";
const S = "s".repeat(32), T = Date.UTC(2026, 11, 25), sec = T / 1000;

/** Astro's own jar on a request with these cookies; `sent()` is what the browser is told, with its rules for `__Host-` checked. */
function jar(cookies: Record<string, string> = {}) {
  const j = new AstroCookies(new Request("https://games.marshellis.com/", { headers: { cookie: Object.entries(cookies).map((c) => c.join("=")).join("; ") } }));
  const sent = () => [...j.headers()].map((h: string) => {
    if (h.startsWith("__Host-")) { expect(h).toMatch(/; Path=\//); expect(h).toMatch(/; Secure/); expect(h).not.toMatch(/Domain/i); }
    return h;
  });
  return { j: j as unknown as Jar, sent };
}
describe("sign-in cookies", () => {
  it("set with the new name only, HttpOnly and Lax; plain on local http", () => {
    const a = jar(); setCookie(a.j, "mg_session", "v", 60, true);
    expect(a.sent()).toHaveLength(1); expect(a.sent()[0]).toMatch(/^__Host-mg_session=v; Max-Age=60;.*HttpOnly.*SameSite=Lax/);
    const b = jar(); setCookie(b.j, "mg_session", "v", 60, false); expect(b.sent()[0]).toMatch(/^mg_session=v/);
  });
  it("the new name wins, the old one is read until its last day", () => {
    const { j } = jar({ "__Host-mg_session": "new", mg_session: "old", mg_guest: "g" });
    expect(readCookie(j, "mg_session", T, true)).toBe("new"); expect(readCookie(j, "mg_guest", T, true)).toBe("g");
    expect(readCookie(j, "mg_guest", OLD_NAMES_END, true)).toBeUndefined();
  });
  it("a device signed in before the change stays signed in, for the time it had left", () => {
    const old = signSession("ava", S, sec - 86400), { j, sent } = jar({ mg_session: old, mg_household: signToken("household", "h1", S, sec - 10) });
    upgradeCookies(j, T, true);
    expect(verifySession(readCookie(j, "mg_session", T, true), S, sec)).toEqual({ username: "ava" });
    const h = sent(); expect(h.find((x) => x.startsWith("__Host-mg_session="))).toContain(`Max-Age=${COOKIES.mg_session - 86400}`);
    expect(h.find((x) => x.startsWith("__Host-mg_household="))).toContain(`Max-Age=${COOKIES.mg_household - 10}`);
    expect(h.find((x) => x.startsWith("mg_session="))).toMatch(/Expires=Thu, 01 Jan 1970/);
  });
  it("an old cookie next to a new one is dropped, not moved; expired or broken ones too", () => {
    const { j, sent } = jar({ "__Host-mg_session": "new", mg_session: signSession("eve", S, sec), mg_guest: "junk" });
    upgradeCookies(j, T, true); expect(readCookie(j, "mg_session", T, true)).toBe("new");
    expect(sent().some((x) => x.startsWith("__Host-"))).toBe(false); expect(sent().filter((x) => /Expires=Thu, 01 Jan 1970/.test(x))).toHaveLength(2);
  });
  it("signing out clears both names, even right after a move", () => {
    const { j, sent } = jar({ mg_session: signSession("ava", S, sec) });
    upgradeCookies(j, T, true); clearCookie(j, "mg_session", true);
    expect(sent()).toHaveLength(2); for (const h of sent()) expect(h).toMatch(/Expires=Thu, 01 Jan 1970/);
    expect(readCookie(j, "mg_session", T, true)).toBeUndefined();
  });
});
