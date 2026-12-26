// A test copy of the site (a Vercel preview) must never reach what real families have, whatever settings it is given.
import { afterEach, beforeEach, expect, it, vi } from "vitest";

const real = { ...process.env };
let asked: string[];
beforeEach(() => {
  vi.resetModules(); asked = [];
  Object.assign(process.env, { VERCEL: "1", KV_REST_API_URL: "https://real.upstash.io", KV_REST_API_TOKEN: "t" }); delete process.env.E2E_MEMORY;
  vi.stubGlobal("fetch", async (u: string) => { asked.push(String(u)); return new Response(JSON.stringify({ result: null })); });
});
afterEach(() => { process.env = { ...real }; vi.unstubAllGlobals(); });
const useAll = async () => {
  const { upstashKV } = await import("../src/lib/family/kv"), { upstashStore } = await import("../src/lib/profile/store"), { reportStore } = await import("../src/lib/report/store");
  await upstashKV().set("a", 1); await upstashStore().getUser("someone"); await reportStore().write([["hincrby", "h", "f", 1]] as never);
  return upstashKV().get("a");
};

it("keeps everything in memory, though it has the real database's address and key", async () => {
  process.env.VERCEL_ENV = "preview";
  expect(await useAll()).toBe(1); expect(asked).toEqual([]);
});
it("the real site uses the database, and a stray E2E_MEMORY does not change that", async () => {
  process.env.VERCEL_ENV = "production"; process.env.E2E_MEMORY = "1";
  await useAll().catch(() => {}); expect(asked.length).toBeGreaterThan(0); expect(asked.every((u) => u.startsWith("https://real.upstash.io"))).toBe(true);
});
it("a copy is not a test run: names are checked and cookies are secure as on the real site", async () => {
  process.env.VERCEL_ENV = "preview"; const { cookieSecure, e2eMemory } = await import("../src/lib/e2e");
  expect([cookieSecure(), e2eMemory()]).toEqual([true, false]);
});
