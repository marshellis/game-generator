// A child goes on with a game on another device: the real page script, the real routes, one browser store per device.
import { afterEach, describe, expect, it } from "vitest";
import { ARCADE_ORIGIN, createWorld, type World } from "./world";
import { Kid, Parent } from "./actors";
import { flush, openTab, type Tab } from "./dom";
import { SAVE_MAX } from "../../src/lib/family/saves";
import { CONSENT_VERSION } from "../../src/lib/family/consent";

const tabs: Tab[] = []; afterEach(() => { for (const t of tabs.splice(0)) t.close(); });
const GAME = "dungeon-crawler", KEY = `data:wise-yeti-56:save:${GAME}`;
type Device = { b: Kid["b"]; disk: Record<string, string> };
/** Opens the game on a device; what the device keeps lives on after the page is closed. */
async function open(w: World, dev: Device, game = GAME) {
  const host = openTab(w, dev.b); tabs.push(host);
  for (const [k, v] of Object.entries(dev.disk)) host.w.localStorage.setItem(k, v);
  const g = openTab(w, w.browser(ARCADE_ORIGIN), { parent: host, crossOrigin: true, isolated: true, url: `${ARCADE_ORIGIN}/arcade/${game}/index.html` }); tabs.push(g);
  host.sdk({ game, boards: [game], saves: game, host: true, isolated: true, frame: g.frame }); await flush(15);
  const mg = g.sdk({ game }); await flush(15);
  const question = () => host.doc.querySelector(".mg-ov");
  return {
    mg, host, question, pick: async (what: "here" | "there") => { host.doc.querySelector<HTMLButtonElement>(`[data-pick=${what}]`)!.click(); await flush(15); },
    close: async () => { host.w.dispatchEvent(new host.w.Event("pagehide")); await flush(15); dev.disk = { ...host.w.localStorage }; },
  };
}
async function family() {
  const w = createWorld(), mum = await Parent.signup(w), kid = await mum.addChild("wise-yeti-56", 2017);
  const ipad: Device = { b: kid.b, disk: {} }, phone: Device = { b: (await mum.handDevice("wise-yeti-56")).b, disk: {} };
  return { w, mum, ipad, phone };
}

describe("a game saved with the child's account", () => {
  it("goes on from the same place on another device, back and forth, with no question", async () => {
    const { w, ipad, phone } = await family();
    const a = await open(w, ipad); expect(await a.mg.load()).toBeNull(); expect(await a.mg.save({ level: 3 })).toBe(true); await a.close(); w.advance(60_000);
    const b = await open(w, phone); expect(await b.mg.load()).toEqual({ level: 3 }); await b.mg.save({ level: 5 }); await b.close(); w.advance(60_000);
    const c = await open(w, ipad); expect(await c.mg.load()).toEqual({ level: 5 }); expect(c.question()).toBeNull();
  });
  it("a save from before this existed goes up the first time the game is opened", async () => {
    const { w, ipad, phone } = await family(); ipad.disk[`mg-save:${GAME}:wise-yeti-56`] = '{"level":9}';
    const a = await open(w, ipad); expect(await a.mg.load()).toEqual({ level: 9 }); await flush(30); await a.close();
    expect(await (await open(w, phone)).mg.load()).toEqual({ level: 9 });
  });
  for (const [pick, level] of [["there", 2], ["here", 7]] as const) it(`two devices with games of their own: the child picks (${pick}), and that one is then everywhere`, async () => {
    const { w, ipad, phone } = await family(); ipad.disk[`mg-save:${GAME}:wise-yeti-56`] = '{"level":2}'; phone.disk[`mg-save:${GAME}:wise-yeti-56`] = '{"level":7}';
    const a = await open(w, ipad); await a.mg.load(); await flush(30); await a.close(); w.advance(1000);
    const b = await open(w, phone), waiting = b.mg.load(); await flush(20); expect(b.question()?.textContent).toContain("Which game do you want?");
    await b.pick(pick); expect(await waiting).toEqual({ level }); expect(b.question()).toBeNull(); await flush(30); await b.close();
    expect(await (await open(w, ipad)).mg.load()).toEqual({ level });
  });
  it("without a network it is kept here and sent the next time; the other device's newer one is never overwritten unasked", async () => {
    const { w, ipad, phone } = await family();
    const a = await open(w, ipad); await a.mg.load(); await a.mg.save(1); await a.close(); w.advance(1000);
    const b = await open(w, ipad); await b.mg.load(); b.host.w.fetch = async () => { throw new Error("offline"); }; expect(await b.mg.save(2)).toBe(true); await b.close(); w.advance(1000);
    const c = await open(w, ipad); expect(await c.mg.load()).toBe(2); await flush(30); expect((w.kv.dump()[KEY] as any).value).toBe("2");
    const p = await open(w, phone); expect(await p.mg.load()).toBe(2); w.advance(1000); await p.mg.save(30); await p.close(); w.advance(1000);
    await c.mg.save(4); await c.close(); expect((w.kv.dump()[KEY] as any).value).toBe("30");              // both were open: the later page is told, not obeyed
    const d = await open(w, ipad), waiting = d.mg.load(); await flush(20); expect(d.question()).not.toBeNull(); await d.pick("there"); expect(await waiting).toBe(30);
  });
  it("a slow network never keeps a child from playing", async () => {
    const { w, ipad } = await family(); ipad.disk[`mg-save:${GAME}:wise-yeti-56`] = "8";
    const a = await open(w, ipad), real = a.host.w.fetch; a.host.w.fetch = (u: string, i: unknown) => (u.includes("/save") ? new Promise(() => {}) : real(u, i));
    expect(await a.mg.load()).toBe(8);
  }, 8000);
});

describe("whose saves leave the device", () => {
  const stored = (w: World) => Object.keys(w.kv.dump()).filter((k) => k.includes(":save:"));
  it("not a guest's, and not those of an account without a family", async () => {
    const w = createWorld(), guest = await open(w, { b: w.browser(), disk: {} }); expect(await guest.mg.load()).toBeNull(); await guest.mg.save(1); await guest.close(); expect(await guest.mg.load()).toBe(1);
    const b = w.browser(); await b.post("/api/auth/signup", { username: "emma", pin: "7391" }); const solo = await open(w, { b, disk: {} }); await solo.mg.load(); await solo.mg.save(1); await solo.close();
    expect(stored(w)).toEqual([]); expect((await b.post("/api/family/save", { game: GAME, value: "1", base: 0 })).status).toBe(403);
  });
  it("not before the parent has agreed to the text that says so", async () => {
    const { w, mum, ipad } = await family(), id = Object.keys(w.kv.dump()).find((k) => k.startsWith("parentid:"))!, p = (await w.kv.get<any>(id))!;
    await w.kv.set(id, { ...p, consent: { ...p.consent, textVersion: "2026-10-30-draft" } });
    const a = await open(w, ipad); await a.mg.load(); await a.mg.save(5); await a.close(); expect(stored(w)).toEqual([]);
    await mum.b.post("/api/family/parent/agree", { version: CONSENT_VERSION });
    const b = await open(w, ipad); expect(await b.mg.load()).toBe(5); await flush(30); expect(stored(w)).toEqual([KEY]);
  });
  it("the parent can download them, and they go with the child", async () => {
    const { w, mum, ipad } = await family(), a = await open(w, ipad); await a.mg.load(); await a.mg.save({ hero: "Zed" }); await a.close();
    expect((await mum.b.get("/api/family/profiles/wise-yeti-56/export")).json).toHaveProperty(`save:${GAME}`);
    await mum.b.request("DELETE", "/api/family/profiles/wise-yeti-56", { password: "correct horse battery staple" }); expect(stored(w)).toEqual([]);
  });
});

describe("what the server takes", () => {
  it("only a real game, JSON, up to 64 KB, and not without end", async () => {
    const { w, ipad } = await family(), post = (body: object) => ipad.b.post("/api/family/save", { game: GAME, value: "1", base: 0, ...body });
    expect((await post({ game: "zed" })).status).toBe(400); expect((await post({ game: "../ent:x" })).status).toBe(400); expect((await post({ value: "{" })).status).toBe(400); expect((await post({ value: 7 })).status).toBe(413);
    expect((await post({ value: JSON.stringify("é".repeat(SAVE_MAX / 2)) })).status).toBe(413); expect((await post({ value: JSON.stringify("x".repeat(SAVE_MAX - 2)) })).status).toBe(200);
    expect((await post({ value: "2" })).status).toBe(409);                    // does not follow the one that is there
    let last = 0; for (let i = 0; i < 40; i++) last = (await post({})).status; expect(last).toBe(429); void w;
  });
  it("a game cannot reach the route itself: the page does not pass it on", async () => {
    const { w, ipad } = await family(), a = await open(w, ipad), heard: any[] = [], g = tabs[1]!; g.w.addEventListener("message", (e: any) => heard.push(e.data));
    g.w.parent.postMessage({ mg: 1, id: 77, type: "api", method: "POST", path: "/api/family/save", body: { game: "minecraft-2d", value: "1", base: 0 } }, "*"); await flush(15);
    expect(heard).toEqual([expect.objectContaining({ id: 77, ok: false, status: 403 })]); void a;
  });
});
