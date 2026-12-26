import { afterEach, describe, expect, it } from "vitest";
import http from "node:http";
import type { AddressInfo } from "node:net";
// @ts-expect-error plain .mjs module
import { probe, probeTwice } from "../scripts/health-probe.mjs";

// A pretend site that answers like the real one, with one thing broken at a time.
type Answer = { status?: number; body?: string; headers?: Record<string, string>; hang?: boolean };
let server: http.Server | undefined;
afterEach(() => { server?.closeAllConnections(); server?.close(); });

async function check(broken: Record<string, Answer> = {}): Promise<string[]> {
  let base = "";
  const games = Array.from({ length: 12 }, (_, i) => `<a href="/arcade/game-${i}">Game</a>`).join("");
  server = http.createServer((q, s) => {
    const path = q.url!.split("?")[0]!;
    const good: Record<string, Answer> = {
      "/api/health": { body: '{"ok":true,"checks":{"storage":"ok","sessionSecret":"ok","passSecret":"ok"}}' },
      "/": { body: `<html>${games}</html>` },
      "/arcade": { status: 302, headers: { location: "/" } },
      "/family": { body: "<html>Family</html>" },
      "/api/leaderboard": { body: '{"entries":[]}' },
      "/arcade/flappy/play": { body: `<iframe data-src="${base}/arcade/_r/flappy/0ba8/index.html"></iframe>` },
      "/arcade/_r/flappy/0ba8/index.html": { body: "<script>play()</script>", headers: { "content-security-policy": `frame-ancestors ${base}` } },
    };
    const a = broken[path] ?? good[path] ?? { status: 404 };
    if (a.hang) return;
    s.writeHead(a.status ?? 200, a.headers); s.end((a.body ?? "").replace("BASE", base));
  });
  await new Promise<void>((ok) => server!.listen(0, "127.0.0.1", ok));
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  return probe({ site: base, play: base, timeoutMs: 400 });
}
/** A site that answers 500 on /family the first `times` times. */
async function flaky(times: number): Promise<string[]> {
  let asked = 0;
  await check(); const base = `http://127.0.0.1:${(server!.address() as AddressInfo).port}`;
  const real = server!.listeners("request")[0] as http.RequestListener;
  server!.removeAllListeners("request");
  server!.on("request", (q, s) => { if (q.url === "/family" && asked++ < times) { s.writeHead(500); s.end(); } else real(q, s); });
  return probeTwice({ site: base, play: base, timeoutMs: 400 }, 5);
}

describe("the health monitor", () => {
  it("is happy with a working site, where /arcade goes to the front page", async () => expect(await check()).toEqual([]));
  it("is happy when /arcade is a page of its own again", async () =>
    expect(await check({ "/arcade": { body: Array.from({ length: 10 }, (_, i) => `<a href="/arcade/g${i}">`).join("") } })).toEqual([]));
  it("follows a game's address, walled off or not; another game's address is not it", async () => {
    const at = (path: string): Record<string, Answer> => ({ "/arcade/flappy/play": { body: `<iframe data-src="BASE${path}">` } });
    expect(await check({ ...at("/arcade/flappy/index.html"), "/arcade/flappy/index.html": { body: "<script></script>" } })).toEqual(["game-files=csp-missing"]);
    expect(await check(at("/arcade/_r/bounce/0ba8/index.html"))).toEqual(["game-page=no-game-in-it"]);
  });

  const down: [string, Record<string, Answer>, string[]][] = [
    ["the front page answers 500", { "/": { status: 500 } }, ["/=500", "/arcade=500"]],
    ["the front page never answers", { "/": { hang: true } }, ["/=timeout", "/arcade=timeout"]],
    ["the front page is empty", { "/": { body: "" } }, ["/=only-0-games", "/arcade=only-0-games"]],
    ["the front page has lost its games", { "/": { body: '<html><a href="/arcade/one">One</a></html>' } }, ["/=only-1-games", "/arcade=only-1-games"]],
    ["/arcade goes to a page that is not there", { "/arcade": { status: 302, headers: { location: "/gone" } } }, ["/arcade=404"]],
    ["/arcade goes round in circles", { "/arcade": { status: 302, headers: { location: "/arcade" } } }, ["/arcade=no-answer"]],
    ["a game's page has no game in it", { "/arcade/flappy/play": { body: "<html>Oops</html>" } }, ["game-page=no-game-in-it"]],
    ["a game's page is gone", { "/arcade/flappy/play": { status: 404 } }, ["game-page=404"]],
    ["a game's files are empty", { "/arcade/_r/flappy/0ba8/index.html": { body: "" } }, ["game-files=empty-page"]],
    ["a game may be framed by anybody", { "/arcade/_r/flappy/0ba8/index.html": { body: "<script></script>" } }, ["game-files=csp-missing"]],
    ["storage is down", { "/api/health": { body: '{"checks":{"storage":"failed","sessionSecret":"ok","passSecret":"ok"}}' } }, ["/api/health=storage-not-ok"]],
    ["the health answer is not what we know", { "/api/health": { body: "hello" } }, ["/api/health=storage-not-ok,sessionSecret-not-ok,passSecret-not-ok"]],
    ["the parents' page is empty", { "/family": { body: "" } }, ["/family=empty-page"]],
    ["the leaderboard is broken", { "/api/leaderboard": { status: 503 } }, ["/api/leaderboard=503"]],
  ];
  it.each(down)("raises the alarm when %s", async (_what, broken, fails) => expect(await check(broken)).toEqual(fails));
  it("one bad answer is not an outage; two in a row are", async () => {
    expect(await flaky(1)).toEqual([]); server?.close();
    expect(await flaky(2)).toEqual(["/family=500"]);
  });
});
