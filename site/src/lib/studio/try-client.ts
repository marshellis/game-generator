// Runs a version of a game for a few seconds in this browser, out of sight, and says what the browser complained about. The frame is the
// same locked one every game gets; what comes out of it is text to pass on, and nothing here acts on it.
import { h } from "./dom";
export const LOAD_MS = 7000, PLAY_MS = 3500;

/** What a game in the studio may ask the page around it: its own save, on this device. Nobody is signed in, its leaderboard is empty, nothing is counted. */
export function answerGame(frame: HTMLIFrameElement, saves: string | null): (ev: MessageEvent) => void {
  return (ev) => {
    const m = ev.data;
    if (!frame.contentWindow || ev.source !== frame.contentWindow || !m || m.mg !== 1 || m.id === undefined) return;
    const reply = (extra: object) => frame.contentWindow?.postMessage({ mg: 1, id: m.id, ...extra }, "*"), key = `mg-studio:${saves}`;
    let data: unknown = null;
    if (m.type === "api" && /^\/api\/leaderboard\?/.test(m.path)) return reply({ ok: true, status: 200, json: { top: [] } });
    if (m.type === "api") return reply({ ok: true, status: 401, json: { error: "unauthenticated" } });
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
