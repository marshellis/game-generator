// Your typing progress, kept on this device under your player name. Lessons you passed also come back from your account.
import { parseState, record, type Hit, type State } from "./stats";
const keyOf = (who: string | null) => `typing:v1:${who ?? "~guest"}`; // "~" can't be in a player name
const read = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const get = async <T>(url: string): Promise<T | null> => { try { const r = await fetch(url, { credentials: "same-origin" }); return r.ok ? ((await r.json()) as T) : null; } catch { return null; } };

export interface Player { who: string | null; state: State; /** Guest progress on this device that a new player could take over. */ guestHas: boolean; hit(h: Hit): void; save(): void; adoptGuest(): void }

export async function load(): Promise<Player> {
  const who = (await get<{ username?: string }>("/api/me"))?.username ?? null;
  const p: Player = {
    who, state: parseState(read(keyOf(who))), guestHas: false,
    hit: (h) => record(p.state, [h]),
    save: () => { try { localStorage.setItem(keyOf(who), JSON.stringify(p.state)); } catch { /* private window or full: play on */ } },
    adoptGuest: () => { p.state = parseState(read(keyOf(null))); p.guestHas = false; p.save(); try { localStorage.removeItem(keyOf(null)); } catch { /* fine */ } },
  };
  if (who) {
    p.guestHas = !Object.keys(p.state.keys).length && Object.keys(parseState(read(keyOf(null))).keys).length > 0;
    const done = await get<{ completions?: { game: string; puzzleId: string }[] }>("/api/me/completions");
    for (const c of done?.completions ?? []) {
      const n = c.game === "typing" && /^lesson-(\d+)$/.exec(c.puzzleId)?.[1];
      if (n) p.state.lessons = parseState(JSON.stringify({ lessons: { [n]: 1, ...p.state.lessons } })).lessons;
    }
  }
  addEventListener("pagehide", () => p.save());
  return p;
}

/** Tell the site something was finished: it counts on the profile, for badges and toward play time, like any puzzle. */
export function finished(puzzleId: string, grade: number | null): void {
  let el = document.getElementById("puzzle-meta");
  if (!el) { el = Object.assign(document.createElement("script"), { id: "puzzle-meta", type: "application/json" }); document.body.appendChild(el); }
  el.textContent = JSON.stringify({ game: "typing", puzzleId, grade: `g${grade ?? 3}` });
  document.dispatchEvent(new CustomEvent("puzzle:solved"));
}
