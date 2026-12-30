// Runs a version of a game for a few seconds in this browser, out of sight, and says what the browser complained about. The frame is the
// same locked one every game gets; what comes out of it is text to pass on, and nothing here acts on it.
import { h } from "./dom";
import type { Together } from "../arcade-manifest";
export const LOAD_MS = 7000, PLAY_MS = 3500;

interface Rooms { open(): Promise<object | null>; send(m: object): void; leave(): void }
const roomsOf = (o: object): Promise<Rooms> => new Promise((yes, no) => { const w = window as any, go = () => yes(w.MGTogether(o)); if (w.MGTogether) go(); else document.head.append(h("script", { src: "/arcade/_sdk/play-together.js", onload: go, onerror: no })); });
/** What a game in the studio may ask the page around it: its own save, on this device. Nobody is signed in, its leaderboard is empty, nothing is counted. */
export function answerGame(frame: HTMLIFrameElement, saves: string | null, friends?: { together: Together; version: string }): (ev: MessageEvent) => void {
  let rooms: Promise<Rooms> | null = null;
  return (ev) => {
    const m = ev.data;
    if (!frame.contentWindow || ev.source !== frame.contentWindow || !m || m.mg !== 1) return;
    // The same rooms as on the site, for this version of this game. Nobody has a name here: "Player 12".
    if (m.type === "together-send") return void rooms?.then((r) => r.send(m));
    if (m.type === "together-leave") return void rooms?.then((r) => r.leave());
    if (m.id === undefined) return;
    const reply = (extra: object) => frame.contentWindow?.postMessage({ mg: 1, id: m.id, ...extra }, "*"), key = `mg-studio:${saves}`;
    let data: unknown = null;
    if (m.type === "api" && /^\/api\/leaderboard\?/.test(m.path)) return reply({ ok: true, status: 200, json: { top: [] } });
    if (m.type === "api") return reply({ ok: true, status: 401, json: { error: "unauthenticated" } });
    if (m.type === "together" && friends) {
      rooms ??= roomsOf({ frame, game: `studio-${saves}`, version: () => friends.version, together: friends.together, pass: () => null, to: "*" });
      return void rooms.then((r) => r.open()).catch(() => null).then((d) => reply({ ok: true, data: d }));
    }
    if (m.type === "gate") data = true;
    if (m.type === "ask") data = { asked: false };
    if (m.type === "load" && saves) try { data = JSON.parse(localStorage.getItem(key) ?? "null"); } catch { /* nothing kept */ }
    if (m.type === "save") try { const v = JSON.stringify(m.value); data = !!v && v.length <= 65536; if (data && saves) localStorage.setItem(key, v); } catch { data = false; }
    reply({ ok: true, data });
  };
}
/** What a game written for localStorage finds there (_sdk/storage.js reads the frame's name). */
export const kept = (saves: string | null): string => { let had: unknown; try { had = saves && JSON.parse(localStorage.getItem(`mg-studio:${saves}`) ?? "null")?.localStorage; } catch { /* nothing kept */ } return JSON.stringify({ mgStorage: had || {} }); };
export function tryRun(src: string, allow: string, wait = { load: LOAD_MS, play: PLAY_MS }): Promise<string[]> {
  return new Promise((done) => {
    // In the window and see-through: a frame outside it is not drawn, and the game would stand still.
    const frame = h("iframe", { sandbox: "allow-scripts allow-pointer-lock", allow, title: "Trying the game", "aria-hidden": "true", tabindex: "-1", class: "studio-trying", name: kept(null) });
    const errors: string[] = [], games = answerGame(frame, null); let loaded = false, timer = 0;
    const end = () => {
      clearTimeout(timer); removeEventListener("message", hear); removeEventListener("message", games); frame.remove();
      done(loaded ? [...new Set(errors)].slice(0, 12) : [...new Set([...errors, "the game did not finish loading"])].slice(0, 12));
    };
    const hear = (ev: MessageEvent) => {
      const m = ev.data;
      if (!frame.contentWindow || ev.source !== frame.contentWindow || m?.mgStudio !== 1) return;
      if (m.kind === "error" && errors.length < 40) errors.push(String(m.text).slice(0, 400));
      if (m.kind === "loaded" && !loaded) { loaded = true; clearTimeout(timer); setTimeout(() => frame.contentWindow?.postMessage({ mgStudio: 1, kind: "press" }, "*"), 600); timer = window.setTimeout(end, wait.play); }
    };
    addEventListener("message", hear); addEventListener("message", games);
    timer = window.setTimeout(end, wait.load); frame.src = src; document.body.append(frame);
  });
}

// ---- the robot that plays it (_sdk/studio-play.js): twice at the same time, on a laptop's and on a phone's screen
export interface Played { at?: number; fix: string[]; fine: string[]; unknown: string[] }
export const PLAYED_MS = 26_000, SIZES = { laptop: [1100, 700], phone: [390, 760] } as const;
const NOTHING: Played = { fix: [], fine: [], unknown: [] };
function onOne(src: string, allow: string, device: keyof typeof SIZES, wait: number): Promise<Played> {
  return new Promise((done) => {
    const [width, height] = SIZES[device], frame = h("iframe", { sandbox: "allow-scripts allow-pointer-lock", allow, title: "The robot plays the game", "aria-hidden": "true", tabindex: "-1", class: "studio-trying studio-robot", name: kept(null) });
    // As big as that screen for the game, and small enough here to be in the window: a browser does not draw what is outside it.
    frame.style.cssText = `width:${width}px;height:${height}px;transform:scale(${Math.min(1, innerWidth / width, innerHeight / height)})`;
    const games = answerGame(frame, null), broke: string[] = [];
    const end = (p: Played) => { clearTimeout(timer); removeEventListener("message", hear); removeEventListener("message", games); frame.remove(); done({ ...p, fix: [...broke, ...p.fix] }); };
    const lines = (v: unknown) => (Array.isArray(v) ? v : []).slice(0, 12).map((x) => String(x).slice(0, 300));
    const hear = (ev: MessageEvent) => {
      const m = ev.data;
      if (!frame.contentWindow || ev.source !== frame.contentWindow || m?.mgStudio !== 1) return;
      const line = `While it was played, the browser said: ${String(m.text).slice(0, 250)}`;
      if (m.kind === "error" && broke.length < 4 && !broke.includes(line)) broke.push(line);
      if (m.kind === "played") end({ fix: lines(m.found?.fix), fine: lines(m.found?.fine), unknown: lines(m.found?.unknown) });
    };
    const timer = window.setTimeout(() => end({ ...NOTHING, unknown: ["Everything: the robot got no answer from the game in time."] }), wait);
    addEventListener("message", hear); addEventListener("message", games);
    frame.src = `${src}?mgplay=${device}`; document.body.append(frame);
  });
}
/** What is so on both screens is said once. */
export function bothScreens(laptop: Played, phone: Played | null): Played {
  if (!phone) return laptop;
  const join = (k: "fix" | "fine" | "unknown") => [...laptop[k].map((x) => (phone[k].includes(x) ? x : `On a laptop: ${x}`)), ...phone[k].filter((x) => !laptop[k].includes(x)).map((x) => `On a phone: ${x}`)];
  return { fix: join("fix").slice(0, 16), fine: join("fine").slice(0, 16), unknown: join("unknown").slice(0, 10) };
}
/** `phone`: its game.json says it can be played on one. */
export async function robotPlays(src: string, allow: string, phone: boolean, wait = PLAYED_MS): Promise<Played> {
  const [a, b] = await Promise.all([onOne(src, allow, "laptop", wait), phone ? onOne(src, allow, "phone", wait) : null]);
  return bothScreens(a, b);
}
