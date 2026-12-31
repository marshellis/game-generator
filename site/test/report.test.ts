// Reporting to canopy: what is counted, what is sent, and above all what never is (docs/logging.md).
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { createPublicKey, generateKeyPairSync, verify } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { AREA_KEYS, areaFor, MANIFEST, MANIFEST_TEXT, routePattern, ROUTES } from "../src/lib/report/areas";
import { addUp, closeWeek, count, countPlay, DEFINITIONS, forgetCaches, GAME_SLUGS, gameCounts, gameItems, itemKeyFits, weekKeys, weekOf } from "../src/lib/report/count";
import { kindOf, PENDING, placeOf, problemsIn, remember } from "../src/lib/report/errors";
import { canopySend, publicJwk, requestToken, signingKey, type Answer, type Send } from "../src/lib/report/canopy";
import { checkSite } from "../src/lib/report/site-check";
import { runReport, sendTestError } from "../src/lib/report/send";
import { observe } from "../src/lib/report/observe";
import { beacon } from "../src/lib/report/beacon";
import { ensureSchedule, keepSchedule, SCHEDULES } from "../src/lib/report/schedule";
import { formatLine } from "../src/lib/report/log";
import { memoryReportStore } from "../src/lib/report/store";
import { usageCounts } from "../src/lib/report/usage";
import { loadArcadeGames } from "../src/lib/arcade";
import { shouldSkip } from "../src/lib/backup.mjs";
import { routeKeys } from "../src/lib/family/router";
import "../src/lib/family/register";
import { createWorld } from "./sim/world";
import { Parent } from "./sim/actors";

const REPO = path.resolve(__dirname, "../..");
const UA = "Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) Safari/605.1";
const MON = Date.UTC(2026, 11, 21), DAY = 86400_000;
const ok: Answer = { ok: true, status: 200, code: "ok" };
let store: ReturnType<typeof memoryReportStore>, lines: string[];
beforeEach(() => {
  forgetCaches(); store = memoryReportStore(); lines = [];
  for (const m of ["log", "warn", "error"] as const) vi.spyOn(console, m).mockImplementation((...a) => { lines.push(a.map(String).join(" ")); });
});
afterEach(() => { vi.restoreAllMocks(); });

describe("the list of areas", () => {
  const all = (dir: string): string[] => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? all(path.join(dir, e.name)) : [path.join(dir, e.name)]));
  it("every code glob matches a file", () => {
    for (const a of MANIFEST.areas) for (const g of a.code) {
      const full = path.join(REPO, g.replace(/\/\*\*$/, ""));
      expect(fs.existsSync(full) && (!g.endsWith("/**") || all(full).length > 0), `${a.key}: ${g}`).toBe(true);
    }
  });
  it("every page and API route belongs to an area, or is on this short list", () => {
    const none = ["/404", "/robots.txt", "/sitemap.xml", "/api/beacon", "/api/health", "/api/admin/backup", "/api/admin/canopy-report", "/api/admin/counts", "/api/admin/families", "/api/admin/games", "/api/admin/gifts", "/api/admin/purchases", "/api/admin/retention", "/api/admin/studio", "/api/e2e/guest-spend", "/.well-known/jwks.json", "/.well-known/apple-app-site-association"];
    const pages = all(path.join(__dirname, "../src/pages")).map((f) => f.slice(path.join(__dirname, "../src/pages").length).replace(/\.(astro|ts)$/, "").replace(/\/index$/, "") || "/")
      .filter((p) => !p.startsWith("/api/family/")).map((p) => p.replace(/\[[^\]]+\]/g, "x"));
    for (const p of [...pages, ...ROUTES.filter((r) => r.startsWith("/api/family/"))]) if (!none.includes(p)) expect(areaFor(p.replace("*", "x")), p).toBeTruthy();
    for (const p of none) expect(areaFor(p), p).toBeNull();
  });
  it("ROUTES is exactly the API there is", () => {
    const files = all(path.join(__dirname, "../src/pages/api")).map((f) => "/api" + f.slice(path.join(__dirname, "../src/pages/api").length).replace(/\.ts$/, "")).filter((f) => !f.includes("["));
    const family = [...new Set(routeKeys().map((k) => `/api/family/${k.split(" ")[1]}`))];
    expect([...ROUTES].sort()).toEqual([...files, ...family, "/api/family/profiles/*", "/api/family/profiles/*/export", "/api/family/profiles/*/nickname", "/api/family/profiles/*/progress"].sort());
  });
  it("the most specific route wins, and a name never survives in a pattern", () => {
    expect(areaFor("/api/family/profiles/x/progress")).toBe("learning-progress");
    expect(areaFor("/api/family/profiles/x")).toBe("family-controls");
    expect(areaFor("/api/family/learn/report")).toBe("puzzles");
    expect(areaFor("/arcade/flappy/play/")).toBe("arcade");
    expect(routePattern("/api/family/profiles/some-kid/progress")).toBe("/api/family/profiles/*/progress");
    expect(routePattern("/api/family/some-kid")).toBe("/api/other");
  });
});

const call = (x: Partial<Parameters<typeof observe>[0]> & { status?: number; json?: unknown; boom?: unknown; ms?: number }, now = MON) => {
  let t = now; const later: Promise<unknown>[] = [];
  return observe({ method: "GET", pathname: "/api/family/play/status", userAgent: UA, who: "player:zed", ...x },
    async () => { t += x.ms ?? 5; if (x.boom) throw x.boom; return new Response(JSON.stringify(x.json ?? {}), { status: x.status ?? 200 }); },
    { store, now: () => t, later: (p) => { later.push(p); } }).then(async (r) => { await Promise.all(later); return r; });
};

describe("weekly counts", () => {
  it("weeks are Mondays, UTC", () => {
    expect([MON - 1, MON, MON + 6 * DAY + 86399_000].map(weekOf)).toEqual(["2026-12-14", "2026-12-21", "2026-12-21"]);
  });
  it("counts requests, actions, people, days of use and errors for the right area; robots and machine endpoints count nothing", async () => {
    await call({}); await call({}); await call({ who: "guest:1" }); await call({}, MON + DAY);
    await call({ method: "POST", pathname: "/api/family/play/tick" });
    await call({ method: "POST", pathname: "/api/scores" }); await call({ method: "POST", pathname: "/api/scores", status: 401, json: { error: "unauthenticated" } });
    await call({ method: "POST", pathname: "/api/scores", boom: new Error("x") });
    await call({ userAgent: "MarshellisRobot/1" }); await call({ userAgent: "Mozilla HeadlessChrome/120" }); await call({ userAgent: null }); await call({ pathname: "/api/health" });
    const r = await addUp("2026-12-21", store), of = (k: string) => r.areas.find((a) => a.key === k)!.metrics;
    expect(of("play-time")).toEqual({ requests: 5, actions: 0, people: 2, sessions: 3, errors: 0, views: 0 });
    expect(of("leaderboards")).toEqual({ requests: 3, actions: 1, people: 1, sessions: 1, errors: 1, views: 0 });
    expect(r.areas.map((a) => a.key)).toEqual(AREA_KEYS); // zeros are sent too
  });
  it("keeps no account anywhere, uses a new key each week, and destroys it once the week is added up", async () => {
    await call({ who: "player:zed" }); const week1 = JSON.stringify([...(store.dump()[weekKeys("2026-12-21").people("play-time")] as Set<string>)]);
    await call({ who: "player:zed" }, MON + 7 * DAY); const week2 = JSON.stringify([...(store.dump()[weekKeys("2026-12-28").people("play-time")] as Set<string>)]);
    expect(JSON.stringify([week1, week2, Object.keys(store.dump())])).not.toContain("zed");
    expect(week1).not.toBe(week2);
    const r = await closeWeek("2026-12-21", store);
    expect(r.areas.find((a) => a.key === "play-time")!.metrics.people).toBe(1);
    expect(Object.keys(store.dump()).filter((k) => k.includes("2026-12-21"))).toEqual(["rep:final:2026-12-21"]);
    expect(await closeWeek("2026-12-21", store)).toEqual(r); // a retry sends the same numbers
  });
  it("sends every game in the catalogue with its zeros, under Arcade games only, and the same again when the week is over", async () => {
    await countPlay("flappy", "opened", MON + 4 * DAY, store); await countPlay("flappy", "opened", MON + 4 * DAY, store); await countPlay("flappy", "stayed", MON + 4 * DAY, store);
    await countPlay("bounce", "opened", MON + 7 * DAY, store); // the week after
    const r = await addUp("2026-12-21", store), items = r.areas.find((a) => a.key === "arcade")!.items!;
    expect(items.map((i) => i.key).sort()).toEqual(loadArcadeGames().map((g) => g.slug).sort());
    expect(items.find((i) => i.key === "flappy")).toEqual({ key: "flappy", opened: 2, stayed: 1, blocked: 0 });
    for (const i of items) if (i.key !== "flappy") expect(i).toEqual({ key: i.key, opened: 0, stayed: 0, blocked: 0 });
    expect(r.areas.filter((a) => "items" in a).map((a) => a.key)).toEqual(["arcade"]);
    expect((await closeWeek("2026-12-21", store)).areas).toEqual(r.areas); expect(lines).toEqual([]);
  });
  it("says nothing about games for a week before they were counted", async () => {
    expect((await addUp("2026-12-14", store)).areas.some((a) => "items" in a)).toBe(false);
  });
  it("canopy takes the name of every game there is (if this fails, rename the game: at most 4 digits, a letter first)", () => {
    expect(GAME_SLUGS.length).toBeGreaterThan(0); expect(GAME_SLUGS.filter((s) => !itemKeyFits(s))).toEqual([]);
  });
  it("leaves out an item canopy would refuse, with a log line, and keeps the rest; a game taken away keeps the plays it had", async () => {
    await countPlay("gone-game", "opened", MON + 4 * DAY, store);
    const good = ["plan-2026", "a".repeat(64)], bad = ["plan-20261", "3d-golf", "Flappy", "two--dashes", "a".repeat(65), ""];
    expect((await gameItems("2026-12-21", store, [...bad, ...good]))!.map((i) => [i.key, i.opened])).toEqual([...good.map((k) => [k, 0]), ["gone-game", 1]]);
    expect(lines.map((l) => JSON.parse(l))).toEqual(bad.map(() => expect.objectContaining({ event: "report", level: "warning", error: "item-left-out" })));
    lines = [];
    const many = Array.from({ length: 201 }, (_, i) => `g-${i}`);
    expect(await gameItems("2026-12-28", store, many)).toHaveLength(200); expect(lines).toHaveLength(1);
  });
  it("nothing of this is in the backup", () => { for (const k of ["rep:k:2026-12-21", "rep:p:2026-12-21:arcade", PENDING]) expect(shouldSkip(k)).toBe(true); });
});

describe("log lines and errors carry nothing personal", () => {
  const SECRET = ["zed-the-kid", "zed@example.com", "203.0.113.9", "hello there"];
  it("a request that fails, is refused or is slow writes one line of closed words; one that worked writes none", async () => {
    await call({}); expect(lines).toEqual([]);
    const boom = new TypeError(`cannot read ${SECRET.join(" ")}`);
    const r = await call({ pathname: `/api/family/profiles/${SECRET[0]}/progress`, boom, who: `player:${SECRET[0]}` });
    expect(r.status).toBe(500); expect(await r.json()).toEqual({ error: "server-error" });
    await call({ method: "PATCH", pathname: `/api/family/profiles/${SECRET[0]}`, status: 404, json: { error: "not-found" }, who: `player:${SECRET[0]}` });
    await call({ pathname: `/api/family/${SECRET[3]}`, status: 404, json: { error: SECRET[3] } });
    await call({ ms: 4000 });
    expect(lines).toHaveLength(4);
    const parsed = lines.map((l) => JSON.parse(l));
    expect(parsed[0]).toMatchObject({ event: "request", level: "error", route: "/api/family/profiles/*/progress", status: 500, error: "TypeError", request_id: r.headers.get("x-request-id") });
    expect(parsed[1]).toMatchObject({ level: "warning", route: "/api/family/profiles/*", error: "not-found" });
    expect(parsed[2]).toMatchObject({ route: "/api/other", error: "invalid" });
    expect(parsed[3]).toMatchObject({ status: 200 }); expect(parsed[3].ms).toBeGreaterThan(1500);
    for (const s of SECRET) expect(lines.join("\n") + JSON.stringify(store.dump())).not.toContain(s);
  });
  it("a line drops fields it does not know and refuses words that do not fit", () => {
    const l = JSON.parse(formatLine({ event: "request", level: "info", route: "/api/x?name=zed", username: "zed", error: "it said: zed" } as never));
    expect(l).toMatchObject({ route: "invalid", error: "invalid" }); expect(JSON.stringify(l)).not.toContain("zed");
  });
  it("server code writes logs only through report/log.ts", () => {
    const walk = (d: string): string[] => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : /\.(ts|mjs)$/.test(e.name) ? [path.join(d, e.name)] : []));
    const src = path.resolve(__dirname, "../src");
    const bad = [...walk(path.join(src, "lib")), ...walk(path.join(src, "pages")), path.join(src, "middleware.ts")].filter((f) => !f.endsWith("report/log.ts") && /\bconsole\.|process\.std(out|err)/.test(fs.readFileSync(f, "utf8")));
    expect(bad).toEqual([]);
  });
});

describe("errors", () => {
  it("names our own file, not a library's, and never the message", () => {
    const e = new RangeError("zed did it"); e.stack = ["RangeError: zed did it", "    at Redis.request (file:///var/task/node_modules/@upstash/redis/chunk-1234567.mjs:10:5)",
      "    at async learnNext (/home/runner/work/game-generator/game-generator/site/src/lib/family/play.ts:120:9)", "    at node:internal/process/task_queues:105:5"].join("\n");
    const k = kindOf(e, { area: "brain-breaks", requestId: "abcd-1234" });
    expect(k).toMatchObject({ type: "RangeError", file: "site/src/lib/family/play.ts", function: "learnNext", line: 120, area: "brain-breaks" });
    expect(k.frames[0].file).toBe("_upstash/redis/chunk-N.mjs"); expect(JSON.stringify(k)).not.toContain("zed");
    expect(placeOf("    at eval (somewhere odd)")).toBeNull();
    expect(kindOf("a string").type).toBe("NonError");
  });
  it("this very file is found from a real stack", () => { expect(kindOf(new Error("x")).frames.length).toBeGreaterThan(0); });
  it("one record per kind, with its count and first and last time", async () => {
    const e = new Error("x"); for (let i = 0; i < 3; i++) await remember(kindOf(e), MON + i * 1000, store);
    const p = problemsIn(await store.hgetall(PENDING));
    expect(p).toHaveLength(1); expect(p[0]).toMatchObject({ count: 3, first_at: new Date(MON).toISOString(), last_at: new Date(MON + 2000).toISOString() });
  });
  it("a 5xx without an exception counts under its status; one that is by design does not", async () => {
    await call({ pathname: "/api/leaderboard", status: 502, json: {} }); await call({ method: "POST", pathname: "/api/family/billing/checkout", status: 503, json: { error: "billing-not-configured" } });
    expect(problemsIn(await store.hgetall(PENDING)).map((p) => [p.type, p.file, p.area])).toEqual([["HTTP502", "site/src/pages/api/leaderboard.ts", "leaderboards"]]);
  });
  it("a chat that does not open is a problem when a person meets it, not when our own live check does", async () => {
    const shut = { method: "POST", pathname: "/api/family/studio/pass", status: 503, json: { error: "chat-not-available" } }, ours = "Mozilla/5.0 MarshellisRobot/1 (studio check)", kinds = async () => problemsIn(await store.hgetall(PENDING)).map((p) => [p.type, p.count]);
    await call({ ...shut, userAgent: ours }); expect(await kinds()).toEqual([]); expect(lines.join()).toContain("chat-not-available");
    await call(shut); expect(await kinds()).toEqual([["HTTP503", 1]]);
    await call({ ...shut, json: { error: "cannot-open" }, userAgent: ours }); expect(await kinds()).toEqual([["HTTP503", 2]]);   // any other fault a check finds still counts
  });
  it("a failure to count never fails the request", async () => {
    store.write = async () => { throw new Error("redis is away"); };
    expect((await call({ pathname: "/api/scores", method: "POST" })).status).toBe(200);
  });
});

describe("sending", () => {
  const sent: { call: string; body: any }[] = []; let answers: Record<string, Answer>;
  const send: Send = async (c, b) => { sent.push({ call: c, body: structuredClone(b) }); return answers[c] ?? ok; };
  beforeEach(() => { sent.length = 0; answers = {}; });
  const run = (now: number) => runReport({ store, send, now, release: "abc123" });

  it("reports every time, with no problems when there were none", async () => {
    expect(await run(MON)).toMatchObject({ errors: "sent", problems: 0, areas: "sent" });
    expect(sent[0].body).toEqual({ product: "marshellis-games", report_id: expect.stringMatching(/^[a-f0-9]{32}$/), release: "abc123", source: "web", problems: [] });
    expect(sent[1].body).toEqual({ manifest: MANIFEST_TEXT });
    sent.length = 0; await run(MON + 300_000); expect(sent.map((s) => s.call)).toEqual(["errors"]); // the areas only when they change
  });
  it("a refused report is harmless: nothing is lost, and the retry is the same report", async () => {
    await call({ pathname: "/api/scores", method: "POST", boom: new Error("x") });
    answers.errors = { ok: false, status: 401, code: "unknown_issuer" };
    expect(await run(MON)).toEqual({ errors: "unknown_issuer", problems: 1 });
    await call({ pathname: "/api/turn", boom: new Error("y") }); // while it waits
    await run(MON + 300_000); answers = {}; await run(MON + 600_000); await run(MON + 900_000);
    const errs = sent.filter((s) => s.call === "errors").map((s) => s.body);
    expect(new Set(errs.slice(0, 3).map((b) => b.report_id)).size).toBe(1);
    expect(errs[3].report_id).not.toBe(errs[0].report_id); expect(errs[3].problems[0].area).toBe("multiplayer");
  });
  it("sends a finished week once, marks a week we joined halfway as not whole, and drops the kept numbers", async () => {
    await call({}, MON + 3 * DAY); await run(MON + 3 * DAY); expect(sent.at(-1)).toMatchObject({ call: "area-usage", body: { week_start: "2026-12-21" } });
    sent.length = 0; await run(MON + 7 * DAY + 60_000);
    const wk = sent.find((s) => s.body.week_start === "2026-12-21")!.body;
    expect(wk).toMatchObject({ complete: false, definitions: DEFINITIONS, unmapped: { requests: 0 } }); expect(wk.areas).toHaveLength(AREA_KEYS.length);
    expect(JSON.stringify(wk)).not.toMatch(/top_share|zed/);
    sent.length = 0; await run(MON + 7 * DAY + 360_000); expect(sent.map((s) => s.body.week_start).filter(Boolean)).toEqual([]);
    await run(MON + 14 * DAY + 60_000); expect(sent.find((s) => s.body.week_start === "2026-12-28")!.body.complete).toBe(true);
  });
  it("when our own storage is down it still says so", async () => {
    store.get = async () => { throw new Error("away"); };
    expect(await run(MON)).toEqual({ errors: "sent", problems: 1 });
  });
  it("the test error is the class canopy makes no problem of", async () => { await sendTestError(send, MON, "abc"); expect(sent[0].body.problems[0].type).toBe("CanopyTestError"); });
});

describe("the signed request", () => {
  const { privateKey } = generateKeyPairSync("ed25519"), der = privateKey.export({ format: "der", type: "pkcs8" }).toString("base64");
  it("is an EdDSA JWS bound to this URL, method, query and body, and verifies with the published key", async () => {
    const key = signingKey({ CANOPY_SIGNING_KEY: der })!, [h, p, s] = requestToken(key, "GET", "https://canopy.dimagi.com/api/product/v1/areas?weeks=4", "", MON).split(".");
    const jwk = publicJwk(key), json = (x: string) => JSON.parse(Buffer.from(x, "base64url").toString());
    expect(json(h)).toEqual({ alg: "EdDSA", typ: "canopy-product-request+jwt", kid: jwk.kid });
    expect(json(p)).toMatchObject({ iss: "marshellis-games", product: "marshellis-games", aud: "https://canopy.dimagi.com/api/product/v1/areas", method: "GET", canopy_workspace: "marshellis" });
    expect(json(p).exp - json(p).iat).toBe(60);
    expect(verify(null, Buffer.from(`${h}.${p}`), createPublicKey({ key: jwk, format: "jwk" }), Buffer.from(s, "base64url"))).toBe(true);
    expect(JSON.stringify(jwk)).not.toMatch(/"d"/);
  });
  it("no key, or a broken one, means nothing is sent; canopy being away or refusing gives a code, not a throw", async () => {
    expect(signingKey({})).toBeNull(); expect(signingKey({ CANOPY_SIGNING_KEY: "nonsense" })).toBeNull();
    const key = signingKey({ CANOPY_SIGNING_KEY: der })!;
    expect(await canopySend(key, (async () => { throw new Error("dns"); }) as never)("errors", {})).toEqual({ ok: false, status: 0, code: "unreachable" });
    expect(await canopySend(key, (async () => new Response(JSON.stringify({ detail: "not_linked: link the site" }), { status: 401 })) as never)("errors", {})).toEqual({ ok: false, status: 401, code: "not_linked" });
  });
  it("the five-minute caller is only made when both tokens exist", async () => {
    expect(await ensureSchedule({})).toBe("not-configured"); const got: any[] = [];
    expect(await ensureSchedule({ QSTASH_TOKEN: "q", REPORT_TOKEN: "r" }, (async (u: string, i: any) => { got.push({ u, h: i.headers }); return new Response("{}"); }) as never)).toBe("scheduled");
    expect(got.map((g) => [g.h["upstash-cron"], g.u.split("/v2/schedules/")[1]])).toEqual([["*/5 * * * *", "https://games.marshellis.com/api/admin/canopy-report"], ["23 9 * * *", "https://games.marshellis.com/api/admin/retention"], ["43 9 * * *", "https://games.marshellis.com/api/admin/purchases"]]);
  });
  it("a changed list of timed calls registers itself, once; a refusal is tried again", async () => {
    const env = { QSTASH_TOKEN: "q", REPORT_TOKEN: "r" }; let calls = 0, status = 500;
    const net = (async () => { calls++; return new Response("{}", { status }); }) as never;
    expect(await keepSchedule(store, {}, net)).toBe("not-configured"); expect(calls).toBe(0);
    expect(await keepSchedule(store, env, net)).toBe("refused-500"); expect(await store.get("rep:timers")).toBeNull();
    status = 200; calls = 0;
    expect(await keepSchedule(store, env, net)).toBe("scheduled"); expect(calls).toBe(SCHEDULES.length); expect(lines.join()).toContain("timers-scheduled");
    expect(await keepSchedule(store, env, net)).toBeUndefined(); expect(calls).toBe(SCHEDULES.length);
    await store.set("rep:timers", "an older list"); expect(await keepSchedule(store, env, net)).toBe("scheduled");
    expect(await keepSchedule({ ...store, get: async () => { throw new Error("down"); } }, env, net)).toBe("failed");
  });
});

describe("the site looks at itself", () => {
  const sent: any[] = [], send: Send = async (kind, body) => { if (kind === "errors") sent.push(body); return ok; };
  const round = async (fails: string[], at: number) => { const down = await checkSite(store, at, async () => fails); await runReport({ store, send, now: at, release: "" }); return down; };
  it("tells canopy what is broken when it is broken twice running, and nothing when it is well", async () => {
    sent.length = 0;
    expect(await round([], MON)).toEqual([]);
    expect(await round(["/=only-0-games"], MON + 1)).toEqual([]);                                    // once: not an outage
    expect(await round(["game-page=404"], MON + 2)).toEqual([]);                                     // another thing: still once
    expect(sent.every((b) => b.problems.length === 0)).toBe(true);
    expect(await round(["/=timeout", "game-page=no-game-in-it"], MON + 3)).toEqual(["game-page"]);   // the same thing, another way
    expect(sent.at(-1).problems).toMatchObject([{ type: "SiteCheckFailed", function: "game_page", file: "site/src/lib/site-probe.mjs", count: 1 }]);
    expect(await round([], MON + 4)).toEqual([]); expect(sent.at(-1).problems).toEqual([]);
    expect(await round(["/=500"], MON + 5)).toEqual([]);                                             // well in between: starts again
  });
  it("never stops the report", async () => {
    expect(await checkSite(store, MON, async () => { throw new Error("x"); })).toEqual([]);
    expect(await checkSite({ ...store, get: async () => { throw new Error("down"); } }, MON, async () => ["/=500"])).toEqual([]);
  });
});

describe("the page beacon", () => {
  const b = (body: unknown, over = {}, now = MON) => beacon({ body, caller: "c1", sameOrigin: true, userAgent: UA, who: "guest:1", ...over }, now, store);
  it("counts how often each game was opened and still played after three minutes: a few numbers a week, no player", async () => {
    for (const x of [{ opened: "flappy" }, { opened: "flappy" }, { stayed: "flappy" }, { blocked: "flappy" }, { opened: "blade-storm" }]) expect(await b(x)).toEqual({ status: 204 });
    await b({ opened: "flappy" }, { userAgent: "MarshellisRobot/1" });                                                      // our own robots do not play
    for (const bad of [{ opened: "zed" }, { opened: 1 }, { stayed: null }, { stayed: "flappy|x" }]) expect((await b(bad)).status).toBe(400);
    const [now, before] = await gameCounts(2, MON, store);
    expect(now.games).toEqual({ flappy: { opened: 2, stayed: 1, blocked: 1 }, "blade-storm": { opened: 1, stayed: 0, blocked: 0 } }); expect(before.games).toEqual({});
    expect(JSON.stringify(store.dump())).not.toContain("guest:1");
  });
  it("takes an area or a real game's name, from our own pages only", async () => {
    expect(await b({ area: "arcade" })).toEqual({ status: 204 }); expect(await b({ crash: "flappy" })).toEqual({ status: 204 });
    for (const bad of [{ area: "zed" }, { crash: "zed" }, { crash: 7 }, null, "x", {}]) expect((await b(bad)).status).toBe(400);
    expect((await b({ area: "arcade" }, { sameOrigin: false })).status).toBe(403);
    const r = await addUp("2026-12-21", store); expect(r.areas[0].metrics).toMatchObject({ views: 1, errors: 1, people: 1 });
    expect(await store.hgetall(PENDING)).toEqual({}); // a crashed game is a count, never a problem for canopy
    expect(lines.map((l) => JSON.parse(l))).toMatchObject([{ event: "game_crash", game: "flappy" }]);
  });
  it("counts challenge links shared and opened as two numbers: no game, no person", async () => {
    for (const share of ["sent", "opened", "opened"]) expect(await b({ share, game: "flappy", who: "zed" })).toEqual({ status: 204 });
    for (const bad of [{ share: "zed" }, { share: 1 }, { share: null }]) expect((await b(bad)).status).toBe(400);
    const r = await addUp("2026-12-21", store), sharing = r.areas.find((a) => a.key === "sharing")!;
    expect(sharing.metrics).toEqual({ requests: 0, actions: 1, people: 0, sessions: 0, errors: 0, views: 2 });
  });
  it("is rate limited per caller", async () => {
    const got = []; for (let i = 0; i < 40; i++) got.push((await b({ area: "arcade" }, { caller: "busy" }, MON + 60_000)).status);
    expect(got.filter((s) => s === 204)).toHaveLength(30); expect((await b({ area: "arcade" }, { caller: "other" }, MON + 60_000)).status).toBe(204);
  });
});

it("usage counts are totals: families, standalone accounts, and who was active", async () => {
  const w = createWorld(), mum = await Parent.signup(w), kid = await mum.addChild("ava", 2017); await mum.addChild("leo", 2015); await kid.play(60);
  await w.browser().post("/api/auth/signup", { username: "solo-one", pin: "4821" });
  const kv = { ...w.kv, keys: async (p: string) => (p === "user:" ? [...w.store.users.keys()].map((u) => `user:${u}`) : w.kv.keys(p)) };
  const r = await usageCounts(kv, w.store, w.now);
  expect(r).toEqual({ households: 1, family_profiles: 2, standalone_accounts: 1, family_profiles_active_14d: 1, standalone_seen_14d: 1, guests_active_3d: 0 });
  expect((await usageCounts(kv, w.store, w.now + 20 * DAY))).toMatchObject({ family_profiles_active_14d: 0, standalone_seen_14d: 0 });
});
