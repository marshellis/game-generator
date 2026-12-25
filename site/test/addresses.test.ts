// Which host answers which address: vercel.json, compiled by Vercel's own route compiler.
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { getTransformedRoutes } from "@vercel/routing-utils";
import { frameSources } from "../src/lib/arcade";

const SITE = "games.marshellis.com", PLAY = "play.marshellis.com";
const conf = JSON.parse(fs.readFileSync(path.resolve(__dirname, "../vercel.json"), "utf8"));
const { routes, error } = getTransformedRoutes({ redirects: conf.redirects });

/** Where a redirect sends host + path, or null when the file (or function) itself answers. */
function go(host: string, p: string, headers: Record<string, string> = {}): string | null {
  for (const r of routes as any[]) {
    if (!r.has.every((h: any) => (h.type === "host" ? h.value === host : h.type === "header" && h.value === headers[h.key]))) continue;
    const m = new RegExp(r.src).exec(p);
    if (m) return r.headers.Location.replace(/\$(\d)/g, (_: string, n: string) => m[Number(n)] ?? "");
  }
  return null;
}

describe("addresses", () => {
  it("compiles", () => expect(error).toBeNull());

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
    expect(frameSources("flappy", "")).toBe("frame-src 'self'");
  });
});
