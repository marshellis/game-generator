// The page's side of mg.playTogether() (docs/online-rooms.md): what may travel, and a room from the first screen to the last, with a pretend server.
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { JSDOM } from "jsdom";
import { parseManifest } from "../src/lib/arcade-manifest";
import { check } from "../src/lib/studio/files";
import { readFolder } from "../src/lib/arcade-release";
const read = (p: string) => fs.readFileSync(new URL(`../public/arcade/_sdk/${p}`, import.meta.url), "utf8"), src = read("play-together.js"), sdk = read("marshellis.js");
const flush = () => new Promise((r) => setTimeout(r, 5)), DIR = path.join(__dirname, "fixtures/studio-together");

function page(pass: () => unknown = () => null) {
  const dom = new JSDOM("<body><iframe></iframe></body>", { url: "https://games.marshellis.com/made/x", runScripts: "outside-only" }), w = dom.window as any, socks: any[] = [], told: any[] = [];
  w.WebSocket = class { readyState = 1; sent: any[] = []; closed = false; constructor(public url: string) { socks.push(this); } send(t: string) { this.sent.push(JSON.parse(t)); } close() { this.closed = true; } } as never;
  w.eval(src); const frame = w.document.querySelector("iframe"); Object.defineProperty(frame, "contentWindow", { value: { postMessage: (m: unknown) => told.push(m) } });
  const rooms = w.MGTogether({ frame, game: "made-1", version: () => "abc", together: { max: 3, words: ["jump", "score"] }, pass, to: "*" });
  const button = (t: string) => [...w.document.querySelectorAll(".mgt button")].find((b: any) => b.textContent === t) as any, from = (m: object) => socks.at(-1).onmessage({ data: JSON.stringify(m) }), text = () => w.document.querySelector(".mgt")?.textContent ?? "";
  return { w, rooms, socks, told, button, from, text, frame };
}
const two = { host: 1, players: [{ n: 1, name: "brave-fox" }, { n: 2, name: "Player 5" }] };
async function playing(p: ReturnType<typeof page>) { const got = p.rooms.open(); p.button("Make a room").click(); await flush(); p.from({ k: "in", n: 1, code: "ABCDE", max: 3, host: 1, players: two.players.slice(0, 1) }); p.from({ k: "players", ...two }); p.button("Start").click(); p.from({ k: "go", ...two }); return got; }

describe("what may travel", () => {
  const p = page(), wrong = (v: unknown) => p.w.MGTogether._wrong(p.w.JSON.parse(JSON.stringify(v)), ["jump", "score"], 0);
  it("numbers, yes and no, words from the list, and lists and objects of them", () => { for (const v of [1, -2.5, true, null, "jump", [1, ["jump"]], { x: 1, y2: [2], score: { a: "jump" } }]) expect(wrong(v), JSON.stringify(v)).toBeNull(); });
  it("no other word, as a value or as a key, however deep", () => { for (const v of ["hello", "", "Jump", "h", ["jump", "hi there"], { hello: 1 }, { x: { y: ["me"] } }, [[[[[[[1]]]]]]]]) expect(wrong(v), JSON.stringify(v)).toBeTruthy(); });
  it("nothing that is not plain", () => { const w = p.w; for (const v of [NaN, Infinity, new w.Date(), new w.Map(), undefined]) expect(w.MGTogether._wrong(v, [], 0)).toBeTruthy(); });
});

describe("a room", () => {
  it("is made with a code and the pass, waits for a second player, and starts", async () => {
    const p = page(() => ({ pass: "a.b", exp: Date.now() / 1000 + 600 })), got = p.rooms.open(); p.button("Make a room").click(); await flush();
    const q = new URL(p.socks[0].url); expect(q.origin + q.pathname).toBe("wss://rocket-arena-server.fly.dev/room"); expect(Object.fromEntries(q.searchParams)).toEqual({ g: "made-1", v: "abc", max: "3", pass: "a.b" });
    p.from({ k: "in", n: 1, code: "ABCDE", max: 3, host: 1, players: two.players.slice(0, 1) }); expect(p.text()).toContain("ABCDE"); expect(p.button("Start").disabled).toBe(true);
    p.from({ k: "players", ...two }); expect(p.text()).toContain("2 of 3 are here."); p.button("Start").click(); expect(p.socks[0].sent).toEqual([{ k: "go" }]);
    p.from({ k: "go", ...two }); expect(await got).toEqual({ me: 1, host: true, players: two.players, max: 3 }); expect(p.text()).toBe("");
  });
  it("sends and gives only what may travel, and tells the maker why not", async () => {
    const p = page(); await playing(p); p.rooms.send({ data: { x: 1 } }); p.rooms.send({ data: "jump", to: 2 }); p.rooms.send({ data: "secret words" }); p.rooms.send({ data: Array(4000).fill(1) });
    expect(p.socks[0].sent.slice(1)).toEqual([{ k: "m", d: { x: 1 } }, { k: "m", d: "jump", to: 2 }]); expect(p.told.map((m) => [m.room, m.why.slice(0, 14)])).toEqual([["refused", '"secret words"'], ["refused", "too big: 3,500"]]);
    p.told.length = 0; p.from({ k: "m", from: 2, d: "I am a stranger" }); p.from({ k: "m", from: 2, d: [2, "jump"] }); expect(p.told).toEqual([{ mg: 1, room: "message", data: [2, "jump"], from: 2 }]);
  });
  it("ends when the game leaves, another game is in the frame, or the server is gone; Cancel answers null", async () => {
    const a = page(); await playing(a); a.rooms.leave(); expect(a.socks[0].closed).toBe(true); expect(a.told.at(-1)).toEqual({ mg: 1, room: "closed", why: "left" });
    const b = page(); await playing(b); b.frame.dispatchEvent(new b.w.Event("load")); expect(b.socks[0].closed).toBe(true); expect(b.told).toEqual([]);
    const c = page(); await playing(c); c.socks[0].onclose(); expect(c.told).toEqual([{ mg: 1, room: "closed", why: "net" }]);
    const d = page(), got = d.rooms.open(); d.button("Cancel").click(); expect(await got).toBeNull(); expect(d.text()).toBe("");
  });
  it("says in words why it did not work, and lets them try again; no play time is no room", async () => {
    const p = page(); void p.rooms.open(); p.button("I have a code").click(); p.w.document.querySelector("input").value = "abcde"; p.button("Join").click(); await flush(); expect(new URL(p.socks[0].url).searchParams.get("code")).toBe("ABCDE");
    p.from({ k: "no", why: "full" }); p.socks[0].onclose(); expect(p.text()).toContain("That room is full."); expect(p.w.document.querySelector("input").value).toBe("ABCDE");
    const t = page(() => ({ noTime: true })); void t.rooms.open(); t.button("Make a room").click(); await flush(); expect(t.socks).toHaveLength(0); expect(t.text()).toContain("all the play time for today");
  });
});

describe("the game's side", () => {
  it("gets a room, hears what came before it listened, and sends through the page", async () => {
    const dom = new JSDOM("<body></body>", { url: "https://play.marshellis.com/x", runScripts: "outside-only" }), w = dom.window as any, up: any[] = [], parent = { postMessage: (m: any) => up.push(m) }; Object.defineProperty(w, "parent", { value: parent });
    w.eval(sdk); const mg = w.Marshellis.init({ game: "tap-race" }), down = (m: object) => { const e = new w.Event("message"); Object.assign(e, { data: { mg: 1, ...m }, source: parent }); w.dispatchEvent(e); };
    const got = mg.playTogether(), asked = up.find((m) => m.type === "together"); down({ id: asked.id, ok: true, data: { me: 2, host: false, players: two.players, max: 3 } }); const room = await got; expect([room.me, room.host, room.players.length]).toEqual([2, false, 2]);
    down({ room: "message", data: 7, from: 1 }); const heard: unknown[] = []; room.on("message", (d: unknown, from: number) => heard.push([d, from])); down({ room: "message", data: "jump", from: 1 }); expect(heard).toEqual([[7, 1], ["jump", 1]]);
    room.on("players", (x: unknown[]) => heard.push(x.length)); down({ room: "players", host: true, players: two.players.slice(1) }); expect([heard.at(-1), room.host]).toEqual([1, true]);
    room.send({ x: 1 }); expect(up.at(-1)).toEqual({ mg: 1, type: "together-send", data: { x: 1 }, to: undefined }); room.leave(); expect(up.at(-1).type).toBe("together-leave"); const n = up.length; room.send(1); expect(up).toHaveLength(n);
  });
});

describe("game.json and the check", () => {
  const files = readFolder(DIR), json = JSON.parse(files.get("game.json")!.toString()), withEntry = (more: object) => ({ ...json, entries: [{ ...json.entries[0], ...more }] }), game = (more: object, html?: (t: string) => string) => check(new Map([...files, ["game.json", Buffer.from(JSON.stringify(withEntry(more)))], ...(html ? [["index.html", Buffer.from(html(files.get("index.html")!.toString()))] as const] : [])]), "tap-race");
  it("the example passes", () => expect(game({})).toMatchObject({ errors: [], entry: { together: { max: 4 } } }));
  it("a bad list, or one without online players, is refused", () => { for (const t of [{ max: 1 }, { max: 9 }, { max: 4, words: ["a"] }, { max: 4, words: ["two words"] }, { max: 4, words: Array.from({ length: 61 }, (_, i) => `word${i}`) }, { max: 4, chat: true }]) expect(() => parseManifest(withEntry({ together: t }), "tap-race"), JSON.stringify(t)).toThrow(); expect(() => parseManifest(withEntry({ players: { min: 1, max: 4 } }), "tap-race")).toThrow(/online/); });
  it("no place to type in such a game; online only this way", () => {
    for (const x of ["<input id=a>", "<textarea></textarea>", "<div contenteditable></div>", "<script>prompt('x')</script>"]) expect(game({}, (t) => t.replace("</body>", `${x}</body>`)).errors.join(), x).toContain("no place to type");
    expect(game({ together: undefined }).errors.join()).toContain("mg.playTogether() only"); expect(game({ together: undefined, players: { min: 1, max: 1 } }, (t) => t.replace("</body>", "<input id=a></body>")).errors).toEqual([]);
  });
});
