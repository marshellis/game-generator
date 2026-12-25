// "Keep playing": the last games opened on this device, kept in this browser only and apart for each player. Nothing is sent anywhere, no dates are shown.
const KEY = "mg_recent", MOST = 6;
type Store = Record<string, string[]>;
const read = (s: Storage): Store => { try { const v = JSON.parse(s.getItem(KEY) ?? "{}"); return v && typeof v === "object" && !Array.isArray(v) ? v : {}; } catch { return {}; } };
const write = (s: Storage, v: Store) => { try { s.setItem(KEY, JSON.stringify(v)); } catch { /* full or blocked: nothing to keep */ } };
/** A short number in place of the player's name, so the name itself is not written down. */
export function who(username: string | null | undefined): string {
  if (!username) return "guest";
  let h = 5381; for (const c of username.toLowerCase()) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0;
  return "p" + h.toString(36);
}
const list = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);
export const recent = (s: Storage, player: string): string[] => list(read(s)[player]).slice(0, MOST);
export function played(s: Storage, player: string, id: string): void { const all = read(s); all[player] = [id, ...list(all[player]).filter((x) => x !== id)].slice(0, MOST); write(s, all); }
export function forget(s: Storage, player: string, id: string): void { const all = read(s); all[player] = list(all[player]).filter((x) => x !== id); if (!all[player].length) delete all[player]; write(s, all); }
