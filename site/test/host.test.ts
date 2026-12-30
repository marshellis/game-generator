// The site can move to another host: only lib/host.ts knows which one it is on, and server/index.mjs runs it anywhere (docs/hosting.md).
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import fs from "node:fs";
import http from "node:http";
import type { AddressInfo } from "node:net";
import os from "node:os";
import path from "node:path";
import { getTransformedRoutes } from "@vercel/routing-utils";
import { stage, version } from "../src/lib/host";
import { rulesFrom } from "../server/addresses.mjs";
import { handler } from "../server/index.mjs";

const SRC = path.resolve(__dirname, "../src"), SITE = "games.marshellis.com", PLAY = "play.marshellis.com";

it("nothing in src/ but lib/host.ts asks which host it is on, and the database's client is used in two files only", () => {
  const using = (what: RegExp) => (fs.readdirSync(SRC, { recursive: true }) as string[]).filter((f) => /\.(ts|mjs|js|astro)$/.test(f) && what.test(fs.readFileSync(path.join(SRC, f), "utf8"))).sort();
  expect(using(/VERCEL|vercel\.(app|com)|["']@vercel\/|["']@astrojs\/(vercel|node)/)).toEqual(["lib/host.ts"]);
  expect(using(/from "@upstash\//)).toEqual(["lib/family/kv.ts", "lib/profile/store.ts"]);
});

describe("which kind of copy this is", () => {
  it("on Vercel it is what Vercel says, whatever else is set", () => {
    expect(stage({ VERCEL: "1", VERCEL_ENV: "production", SITE_STAGE: "copy" })).toBe("live"); expect(stage({ VERCEL: "1" })).toBe("live"); expect(stage({ VERCEL_ENV: "preview", SITE_STAGE: "live" })).toBe("copy");
  });
  it("elsewhere SITE_STAGE says it, a word nobody knows means live, and without it this is a computer of ours", () => {
    expect([stage({ SITE_STAGE: "live" }), stage({ SITE_STAGE: "copy" }), stage({ SITE_STAGE: "prod" }), stage({})]).toEqual(["live", "copy", "live", "here"]);
  });
  it("the version is the commit, from either host", () => { expect(version({ VERCEL_GIT_COMMIT_SHA: "abc" })).toBe("abc"); expect(version({ SITE_VERSION: "def" })).toBe("def"); expect(version({})).toBe(""); });
});

describe("a server of our own", () => {
  let dir: string, servers: http.Server[] = [], plain: number, behind: number, seen: http.IncomingMessage | undefined;
  beforeAll(async () => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), "host-")); const root = path.join(dir, "client");
    for (const [f, t] of Object.entries({ "client/index.html": "home", "client/family/index.html": "family", "client/arcade/flappy/index.html": "game", "client/arcade/_sdk/a.js": "0123456789", "client/_astro/x.css": "a{}", "secret.txt": "secret" })) { fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true }); fs.writeFileSync(path.join(dir, f), t); }
    const rules = rulesFrom(getTransformedRoutes, JSON.parse(fs.readFileSync(path.resolve(__dirname, "../vercel.json"), "utf8")));
    const app = (req: http.IncomingMessage, res: http.ServerResponse) => { seen = req; res.writeHead(200, req.url === "/api/turn" ? { "cache-control": "public, max-age=300" } : {}).end("app"); };
    const up = async (proxies: number) => { const s = http.createServer(handler({ rules, root, app, proxies })); servers.push(s); await new Promise<void>((ok) => s.listen(0, "127.0.0.1", ok)); return (s.address() as AddressInfo).port; };
    plain = await up(0); behind = await up(2);
  });
  afterAll(() => { for (const s of servers) s.close(); fs.rmSync(dir, { recursive: true }); });
  const ask = (host: string, p: string, headers: Record<string, string> = {}, port = plain) => new Promise<{ status: number; body: string; headers: http.IncomingHttpHeaders }>((ok, no) => {
    seen = undefined; http.get({ port, host: "127.0.0.1", path: p, headers: { host, ...headers } }, (r) => { let b = ""; r.on("data", (d) => (b += d)).on("end", () => ok({ status: r.statusCode!, body: b, headers: r.headers })); }).on("error", no);
  });

  it("serves pages with and without the last slash, and hands the rest to the site's code", async () => {
    for (const [p, body] of [["/", "home"], ["/family", "family"], ["/family/?a=1", "family"], ["/api/me", "app"], ["/nothing", "app"]] as const) expect((await ask(SITE, p)).body, p).toBe(body);
  });
  it("sends a game's files from the arcade's name only, with the game's policy", async () => {
    const r = await ask(SITE, "/arcade/flappy/x.js?v=2"); expect([r.status, r.headers.location]).toEqual([307, `https://${PLAY}/arcade/flappy/x.js?v=2`]);
    const g = await ask(PLAY, "/arcade/flappy/index.html", { "sec-fetch-dest": "iframe" }); expect(g.body).toBe("game"); expect(g.headers["content-security-policy"]).toContain("default-src 'none'"); expect(g.headers["access-control-allow-origin"]).toBe("*");
    expect((await ask(PLAY, "/family")).headers.location).toBe(`https://${SITE}/family`);
  });
  it("has no third name, where none of those walls would stand", async () => {
    for (const h of ["evil.example", "127.0.0.1", "games.marshellis.com.evil.example", "x.elb.amazonaws.com"]) expect((await ask(h, "/arcade/flappy/index.html")).status, h).toBe(421);
    expect((await ask("10.0.0.7", "/healthz")).body).toBe("ok");
  });
  it("gives nothing from outside the built site", async () => {
    for (const p of ["/../secret.txt", "/%2e%2e/secret.txt", "/..%2fsecret.txt", "/family/..%2f..%2fsecret.txt", "/..%5csecret.txt", "/%00", "/%"]) for (const h of [SITE, PLAY]) expect((await ask(h, p)).body, p).not.toContain("secret");
  });
  it("an answer of the site's code is not kept by anybody unless the route says so; a file is asked about each time, a named one kept", async () => {
    const kept = async (h: string, p: string) => (await ask(h, p)).headers["cache-control"];
    expect(await kept(SITE, "/api/me")).toBe("no-store"); expect(await kept(PLAY, "/api/turn")).toBe("public, max-age=300");
    expect(await kept(SITE, "/")).toBe("public, max-age=0, must-revalidate"); expect(await kept(SITE, "/_astro/x.css")).toContain("immutable");
  });
  it("sends a part of a file when asked for one", async () => {
    const r = await ask(PLAY, "/arcade/_sdk/a.js", { range: "bytes=2-4" }); expect([r.status, r.body, r.headers["content-range"]]).toEqual([206, "234", "bytes 2-4/10"]);
  });
  it("believes only its own proxies about who is asking and by which name", async () => {
    const said = { "x-forwarded-for": "6.6.6.6, 1.2.3.4, 10.0.0.1", "x-forwarded-host": "evil.example" };
    await ask(SITE, "/api/me", said); expect(seen!.headers["x-forwarded-for"]).toBe("127.0.0.1"); expect(seen!.headers["x-forwarded-host"]).toBe(SITE);
    await ask(SITE, "/api/me", said, behind); expect(seen!.headers["x-forwarded-for"]).toBe("1.2.3.4"); expect(seen!.headers["x-forwarded-host"]).toBe(SITE);
    await ask(SITE, "/api/me", { "x-forwarded-for": "6.6.6.6" }, behind); expect(seen!.headers["x-forwarded-for"]).toBe("127.0.0.1");
  });
  it("sends a page asked for without HTTPS to the safe one", async () => {
    const r = await ask(SITE, "/family?a=1", { "x-forwarded-proto": "http" }, behind); expect([r.status, r.headers.location]).toEqual([308, `https://${SITE}/family?a=1`]);
  });
});
