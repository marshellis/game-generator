// Which host answers which address: vercel.json, compiled by Vercel's own route compiler and followed by server/addresses.mjs.
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { getTransformedRoutes } from "@vercel/routing-utils";
import { headersOf as headersFor, redirectOf, rulesFrom } from "../server/addresses.mjs";
import { ARCADE_DIR, frameSources } from "../src/lib/arcade";
import { loadBundles } from "../src/lib/arcade-manifest";
import { gamePolicy, MADE_POLICY, POLICY_HEADER, policyRules } from "../src/lib/arcade-policy";

const SITE = "games.marshellis.com", PLAY = "play.marshellis.com";
const conf = JSON.parse(fs.readFileSync(path.resolve(__dirname, "../vercel.json"), "utf8"));
// The same code that a server of our own runs (server/index.mjs), so these tests hold for Vercel's rules and for ours.
const rules = rulesFrom(getTransformedRoutes, conf);
const headersOf = (host: string, p: string): Record<string, string> => headersFor(rules, host, p);
/** Where a redirect sends host + path, or null when the file (or function) itself answers. */
const go = (host: string, p: string, headers: Record<string, string> = {}): string | null => redirectOf(rules, host, p, headers)?.to ?? null;

describe("addresses", () => {
  it("a rule we could not follow ourselves stops the build instead of being left out", () => {
    const with_ = (r: object) => () => rulesFrom(getTransformedRoutes, { redirects: [...conf.redirects, r], headers: conf.headers });
    expect(with_({ source: "/x", has: [{ type: "cookie", key: "a", value: "b" }], destination: "/y" })).toThrow(/does not know this condition/);
    expect(with_({ source: "/x", has: [{ type: "header", key: "a" }], destination: "/y" })).toThrow(/does not know this condition/);
    expect(with_({ source: "/x(", destination: "/y" })).toThrow(/vercel\.json/);
  });
  it("a game without an origin may read the arcade's files, and nobody is told so about the site's own", () => {
    for (const p of ["/arcade/_sdk/marshellis.js", "/arcade/nexus/index.html"]) { expect(headersOf(PLAY, p)["access-control-allow-origin"], p).toBe("*"); expect(headersOf(SITE, p)["access-control-allow-origin"], p).toBeUndefined(); }
    expect(headersOf(PLAY, "/api/turn")["access-control-allow-origin"]).toBeUndefined();
  });

  it("the site's host serves no game file, however the address is written", () => {
    for (const p of ["hand-wizard/blade/index.html", "hand-wizard/blade/", "hand-wizard/blade", "hand-wizard/kit/shell.js", "flappy/game.json", "flappy/index.html/", "_template", "_template/", "_template/index.html", "README.md", "_sdkx/a.js", "a/play/b.html"]) {
      expect(go(SITE, `/arcade/${p}`), p).toBe(`https://${PLAY}/arcade/${p}`);
    }
    for (const p of ["/%61rcade/flappy/index.html", "/arcade/flappy/index%2ehtml", "/arcade/%66lappy/x.html", "/arcade/_sdk/..%2fflappy/index.html", "/arcade\\flappy\\index.html", "/arcade/a%2Fplay"]) {
      expect(go(SITE, p), p).toBe("/arcade");
    }
  });

  it("the site's own pages, its API and the shared kit are untouched", () => {
    for (const p of ["/", "/arcade", "/arcade/flappy/play", "/arcade/flappy/play/", "/arcade/_sdk/marshellis.js", "/family", "/store", "/sudoku/abc", "/api/family/profiles/a%20b", "/_astro/x.js"]) expect(go(SITE, p), p).toBeNull();
  });

  it("links from before a puzzle was renamed still open it", () => {
    expect(go(SITE, "/kenken")).toMatch(/^\/number-cages\/?$/);
    expect(go(SITE, "/kenken/grade/g3")).toBe("/number-cages/grade/g3");
    expect(go(SITE, "/kenken/2026-06-01-kenken-g1-813014104/print")).toBe("/number-cages/2026-06-01-kenken-g1-813014104/print");
  });

  it("old links to a game still land on its play page", () => {
    for (const p of ["/arcade/flappy", "/arcade/flappy/", "/arcade/flappy/index.html"]) expect(go(SITE, p), p).toBe("/arcade/flappy/play");
  });

  it("the arcade's host serves game files and the relay list for peer-to-peer games, and nothing of the site", () => {
    for (const p of ["/arcade/flappy/index.html", "/arcade/hand-wizard/blade/index.html", "/arcade/_sdk/compat.js", "/api/turn"]) expect(go(PLAY, p), p).toBeNull();
    for (const p of ["/", "/family", "/api/me", "/api/turnx", "/api/turn/x", "/api/scores", "/store"]) expect(go(PLAY, p), p).toBe(`https://${SITE}${p}`);
    expect(go(PLAY, "/arcade")).toBe(`https://${SITE}/arcade`);
    expect(go(SITE, "/arcade/")).toMatch(/\/arcade$/);
    expect(go(PLAY, "/arcade/")).toBe(`https://${SITE}/arcade`);
    for (const p of ["/arcade/flappy/play", "/arcade/flappy/play/", "/arcade/flappy/play/index.html"]) expect(go(PLAY, p), p).toBe(`https://${SITE}/arcade/flappy/play`);
  });

  it("a game file opened as a page of its own goes to its play page, where the clock is; inside a frame, or fetched, it answers", () => {
    for (const p of ["index.html", "", "blade/index.html"]) {
      expect(go(PLAY, `/arcade/hand-wizard/${p}`, { "sec-fetch-dest": "document" }), p).toBe(`https://${SITE}/arcade/hand-wizard/play`);
      for (const d of ["iframe", "script", "empty", "image", "worker"]) expect(go(PLAY, `/arcade/hand-wizard/${p}`, { "sec-fetch-dest": d }), d).toBeNull();
    }
    expect(go(PLAY, "/arcade/_sdk/marshellis.js", { "sec-fetch-dest": "document" })).toBeNull();
    const r = `/arcade/_r/flappy/${"ab".repeat(16)}/index.html`;
    expect(go(PLAY, r, { "sec-fetch-dest": "document" })).toBe(`https://${SITE}/arcade/flappy/play`); expect(go(PLAY, r, { "sec-fetch-dest": "iframe" })).toBeNull();
    expect(go(SITE, r)).toBe(`https://${PLAY}${r}`);
    const made = `/arcade/_g/p/${"ab".repeat(6)}/${"ab".repeat(32)}/index.html`, draft = "/arcade/_g/d/some.token/index.html";
    expect(go(PLAY, made, { "sec-fetch-dest": "document" })).toBe(`https://${SITE}/made/${"ab".repeat(6)}`);
    for (const p of [made, draft]) { expect(go(PLAY, p, { "sec-fetch-dest": "iframe" }), p).toBeNull(); expect(go(SITE, p), p).toBe(`https://${PLAY}${p}`); expect(headersOf(PLAY, p)["content-security-policy"], p).toBe(MADE_POLICY); }
  });

  it("no built page or asset has an address the site's host would refuse, and the kit holds scripts only", () => {
    const pub = path.resolve(__dirname, "../public");
    for (const f of fs.readdirSync(pub, { recursive: true }) as string[]) if (!f.startsWith("arcade")) expect(f).not.toMatch(/[%\\]/);
    for (const f of fs.readdirSync(path.join(pub, "arcade/_sdk"), { recursive: true }) as string[]) expect(f).toMatch(/\.js$/);
    for (const g of fs.readdirSync(path.join(pub, "arcade"))) expect(fs.existsSync(path.join(pub, "arcade", g, "play")), `${g}/play would hide behind the play page`).toBe(false);
  });
});

describe("what a play page may frame", () => {
  it("only its own game's folder on the arcade origin; itself when there is no separate origin", () => {
    expect(frameSources("flappy", `https://${PLAY}`)).toBe(`frame-src https://${PLAY}/arcade/flappy/`);
    expect(frameSources("flappy", `https://${PLAY}`, true)).toBe(`frame-src https://${PLAY}/arcade/_r/flappy/ https://${PLAY}/arcade/_g/p/`);   // and its version from the studio
    expect(frameSources("flappy", `https://${PLAY}`, true, true)).toBe(`frame-src https://${PLAY}/arcade/_r/flappy/ https://${PLAY}/arcade/_g/p/ https://${PLAY}/arcade/_saves/old.html`);
    expect(frameSources("flappy", "")).toBe("frame-src 'self'");
  });
});

describe("what a game may load and talk to", () => {
  const bundles = loadBundles(ARCADE_DIR), connect = (policy: string) => /connect-src ([^;]*)/.exec(policy)![1].split(" ").filter((x) => /^(wss|https):/.test(x));
  const policyOf = (p: string) => headersOf(PLAY, p)[POLICY_HEADER.toLowerCase()];
  it("vercel.json holds the policies made from the game.json files: run `npm run policy`", () => {
    expect(conf.headers.slice(conf.headers.findIndex((h: any) => h.source === "/arcade/(.*)"))).toEqual(policyRules(bundles));
  });
  it("every game's files answer with its own policy: its own files and its own servers, nothing else", () => {
    for (const b of bundles) for (const f of ["index.html", "x/y.js"]) {
      const policy = policyOf(`/arcade/${b.isolated ? `_r/${b.id}/${"ab".repeat(32)}` : b.id}/${f}`);
      expect(policy, b.id).toBe(gamePolicy(b.capabilities.connect, `https://${SITE}`)); expect(connect(policy)).toEqual(b.capabilities.connect);
    }
  });
  it("a game nobody has written a line for gets the strict one, and so does a folder whose name only starts like another", () => {
    for (const p of ["/arcade/brand-new/index.html", "/arcade/nexus-2/index.html"]) expect(connect(policyOf(p))).toEqual([]);
    expect(policyOf("/arcade/brand-new/index.html")).toContain("default-src 'none'");
  });
  it("no policy opens the door: no wildcard, no other site for scripts, pages framed by the site only", () => {
    for (const b of bundles) {
      const policy = policyOf(`/arcade/${b.id}/index.html`);
      expect(policy).not.toMatch(/\*|'unsafe-eval'| https?:( |;|$)/); expect(policy).toContain(`frame-ancestors https://${SITE}`);
      expect(/script-src ([^;]*)/.exec(policy)![1]).not.toMatch(/https?:|data:/);
    }
  });
  it("a release and a file named after its contents are kept for a year; everything else is asked about each time", () => {
    const cache = (p: string) => headersOf(PLAY, p)["cache-control"], r = `/arcade/_r/flappy/${"ab".repeat(32)}`;
    for (const p of [`${r}/index.html`, `${r}/a/b.js`, "/arcade/nexus/assets/index-jMinkylU.js", "/arcade/galaga/assets/index-D6YdaCUH.js"]) expect(cache(p), p).toContain("immutable");
    for (const p of ["/arcade/_r/index.json", "/arcade/_r/flappy/latest/index.html", "/arcade/flappy/index.html", "/arcade/_sdk/marshellis.js", "/arcade/gilla/Build/WebGL.data", "/arcade/flappy/assets/big-mountain.png", "/arcade/nexus/index.html"]) expect(cache(p), p).toBeUndefined();
    expect(headersOf(PLAY, `${r}/index.html`)[POLICY_HEADER.toLowerCase()]).toContain("default-src 'none'");
  });
  it("it is enforced, not only reported", () => { expect(POLICY_HEADER).toBe("Content-Security-Policy"); expect(headersOf(PLAY, "/arcade/flappy/index.html")).not.toHaveProperty("content-security-policy-report-only"); });
  it("the site's own pages keep their own policy", () => {
    expect(headersOf(SITE, "/arcade/flappy/play")["content-security-policy"]).not.toContain("default-src 'none'");
    expect(headersOf(SITE, "/family")["content-security-policy"]).toContain("frame-ancestors 'self'");
    expect(headersOf(PLAY, "/arcade/flappy/index.html")["content-security-policy"]).toContain(`frame-ancestors https://${SITE}`);
  });
});
