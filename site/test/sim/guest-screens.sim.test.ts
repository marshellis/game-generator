// The screens someone without a family sees: a brain break that keeps nothing, and the sign-in screen, which is never inside a game.
import { afterEach, describe, expect, it } from "vitest";
import { ARCADE_ORIGIN, createWorld } from "./world";
import { flush, openTab, type Tab } from "./dom";
const tabs: Tab[] = []; afterEach(() => { for (const t of tabs.splice(0)) t.close(); });

describe("a brain break for a guest", () => {
  it("serves three questions with their answers and writes nothing at all", async () => {
    const w = createWorld(), b = w.browser(), before = JSON.stringify(w.kv.dump());
    for (const g of [1, 3, 6, 99, -1, "x"]) {
      const { items } = (await b.get(`/api/family/learn/sample?grade=${g}`)).json;
      expect(items).toHaveLength(3);
      for (const it of items) { expect(it.choices).toContain(it.answer); expect(Object.keys(it).sort()).toEqual(["answer", "choices", "how", "prompt"]); }
    }
    expect(JSON.stringify(w.kv.dump())).toBe(before); expect(b.cookie("mg_guest")).toBeUndefined();
  });
});

/** A child's own page (`host`) around a game on the isolated origin (`game`), and every request either of them sends. */
async function framed(signedInAs?: string) {
  const w = createWorld(), b = w.browser(), sent: string[] = [];
  await w.browser().post("/api/auth/signup", { username: "emma", pin: "7391" });
  if (signedInAs) await b.post("/api/auth/login", { username: signedInAs, pin: "7391" });
  const host = openTab(w, b); tabs.push(host);
  const game = openTab(w, w.browser(ARCADE_ORIGIN), { parent: host, crossOrigin: true, compat: true, html: '<div id="c"></div><div id="a"></div>', url: `${ARCADE_ORIGIN}/arcade/bounce/index.html` }); tabs.push(game);
  const real = host.w.fetch; host.w.fetch = (u: string, i: any = {}) => { sent.push(`${i.method ?? "GET"} ${u}`); return real(u, i); };
  const changes: unknown[] = [], heard: unknown[] = [];
  game.w.addEventListener("message", (e: any) => heard.push(e.data));
  const mg = host.sdk({ game: "bounce", boards: ["bounce"], host: true, frame: game.frame, onChange: (me: any, how: any) => changes.push([me?.username ?? null, !!how?.joined]) }); await flush(20);
  const inGame = game.sdk({ game: "bounce", chip: "#c", account: "#a" }); await flush(20); changes.length = 0;
  const ov = () => host.doc.querySelectorAll<HTMLElement>(".mg-ov");
  const typeIn = async (u: string, pin: string) => {
    const o = ov()[0]!; o.querySelector<HTMLInputElement>(".mg-u")!.value = u; o.querySelector<HTMLInputElement>(".mg-p")!.value = pin;
    o.querySelector("form")!.dispatchEvent(new host.w.Event("submit", { cancelable: true, bubbles: true })); await flush(60);
  };
  return { w, host, game, mg, inGame, sent, changes, heard, ov, typeIn };
}

describe("signing in is a screen of our page, never of the game", () => {
  it("the game's button opens it; the PIN goes to our page only; the game hears a name and a picture; the game keeps running", async () => {
    const x = await framed();
    expect(x.game.doc.querySelectorAll("input")).toHaveLength(0);      // nothing to type into inside a game
    x.game.doc.querySelector<HTMLButtonElement>("#c button")!.click(); await flush(10);
    expect(x.ov()).toHaveLength(1); expect(x.ov()[0]!.querySelector('a[href="/profile#new"]')).not.toBeNull();
    await x.typeIn("emma", "0000"); expect(x.ov()[0]!.textContent).toContain("Wrong username or PIN"); expect(x.inGame.who()).toBeNull();
    await x.typeIn("emma", "7391");
    expect(x.ov()).toHaveLength(0); expect(x.inGame.who()?.username).toBe("emma"); expect(x.game.doc.querySelector("#c")!.textContent).toContain("emma");
    expect(x.changes).toEqual([["emma", true]]);                      // "joined": the page does not throw the game away
    expect(JSON.stringify(x.heard)).not.toMatch(/7391|0000/);
    expect((await x.inGame.submitScore(12))?.best).toBe(12);
  });
  it("logging out is the player's choice on our page, not something a game can do", async () => {
    const x = await framed("emma"); expect(x.inGame.who()?.username).toBe("emma");
    x.game.doc.querySelector<HTMLButtonElement>("#c button")!.click(); await flush(10);
    x.ov()[0]!.querySelector<HTMLButtonElement>("[data-close]")!.click(); await flush(10); expect(x.mg.who()?.username).toBe("emma");
    x.host.w.Date.now = () => x.w.now + 9e3; x.game.doc.querySelector<HTMLButtonElement>("#c button")!.click(); await flush(10);
    x.ov()[0]!.querySelector<HTMLButtonElement>("[data-out]")!.click(); await flush(40);
    expect(x.mg.who()).toBeNull(); expect(x.inGame.who()).toBeNull(); expect(x.changes).toEqual([[null, false]]);
  });
  it("a hostile game cannot call any sign-in, clock or learning route, stack the screen, or open it without a tap", async () => {
    const x = await framed("emma"); x.sent.length = 0;
    for (const [m, u] of [["POST", "/api/auth/login"], ["POST", "/api/auth/signup"], ["POST", "/api/auth/logout"], ["POST", "/api/family/learn/answer"], ["POST", "/api/family/learn/report"],
      ["GET", "/api/family/learn/next?count=1"], ["GET", "/api/family/learn/next?count=3&choose=1"], ["GET", "/api/family/learn/sample?grade=1"], ["GET", "/api/family/play/status"], ["POST", "/api/family/play/tick"]])
      expect((await x.game.w.fetch(u, { method: m, body: m === "POST" ? JSON.stringify({ username: "emma", pin: "7391", seconds: 900 }) : undefined })).status, `${m} ${u}`).toBe(403);
    expect(x.sent).toEqual([]); expect(x.mg.who()?.username).toBe("emma");
    const ask = () => x.game.w.parent.postMessage({ mg: 1, id: Math.random(), type: "account" });
    const tapped = { isActive: false }; Object.defineProperty(x.host.w.navigator, "userActivation", { value: tapped });
    ask(); await flush(5); expect(x.ov()).toHaveLength(0);
    tapped.isActive = true; ask(); ask(); ask(); await flush(5); expect(x.ov()).toHaveLength(1);
    x.ov()[0]!.querySelector<HTMLButtonElement>("[data-close]")!.click(); await flush(5); ask(); await flush(5); expect(x.ov()).toHaveLength(0); // nor bring it straight back
  });
  it("our page listens to the address the game is served from: a frame that has gone somewhere else is not answered", async () => {
    const x = await framed("emma"); x.heard.length = 0;
    const say = (origin: string) => { const ev = new x.host.w.Event("message"); Object.assign(ev, { data: { mg: 1, id: 5, type: "api", method: "GET", path: "/api/me" }, source: x.game.frame.contentWindow, origin }); x.host.w.dispatchEvent(ev); };
    say("https://elsewhere.example"); say("null"); await flush(30); expect(x.heard).toEqual([]);
    say(ARCADE_ORIGIN); await flush(30); expect(x.heard).toEqual([{ mg: 1, id: 5, ok: true, status: 200, json: { username: "emma", avatar: expect.any(String), avatarColor: expect.any(String) } }]);
  });
});
