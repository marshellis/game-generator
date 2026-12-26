// Finding a game: what the search box and the filter buttons mean. No page in here, so it can be tested.
export interface Findable { id: string; title: string; by: string; shelf: string; shelves: string[]; camera: boolean; friends: boolean; phone: boolean; age?: number; words: string[] }
export interface Ask { q: string; shelf: string; only: Set<string> }
export const FILTERS = ["camera", "friends", "phone"] as const;

/** What people type, and the words our games use for it. */
const ALSO: Record<string, string[]> = {
  car: ["driving", "racing"], cars: ["car", "driving", "racing"], race: ["racing"], drive: ["driving"], gun: ["shooter", "shooting"], guns: ["shooter", "shooting"], shoot: ["shooter"], shooting: ["shooter"],
  soccer: ["football"], football: ["soccer"], sport: ["sports"], maths: ["math"], math: ["maths"], scary: ["horror"], horror: ["scary"], friend: ["friends", "multiplayer"], friends: ["multiplayer", "party"],
  camera: ["move"], webcam: ["camera"], jump: ["platformer", "runner"], jumping: ["jump"], build: ["building", "mining"], war: ["battle"], animal: ["animals", "hunting"], animals: ["hunting", "monkey", "bird"], 3: ["3d"],
};
const plain = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();

/** How well a game fits the typed words: 0 = not at all, higher = nearer the top. Every word typed has to fit something. */
export function score(g: Findable, q: string): number {
  const asked = plain(q).split(" ").filter(Boolean), title = plain(g.title), squeezed = title.replace(/ /g, ""), rest = plain([g.by, g.shelf, ...g.words, g.camera ? "camera" : "", g.friends ? "friends multiplayer" : "", g.phone ? "phone" : ""].join(" ")).split(" ");
  if (asked.length > 1 && squeezed.includes(asked.join(""))) return 100;
  let sum = 0;
  for (const w of asked) {
    const s = title.startsWith(w) ? 50 : title.split(" ").some((t) => t.startsWith(w)) || (w.length > 3 && squeezed.includes(w)) ? 30 : rest.some((t) => t.startsWith(w)) ? 10 : (ALSO[w] ?? []).some((a) => rest.includes(a) || title.includes(a)) ? 5 : 0;
    if (!s) return 0;
    sum += s;
  }
  return sum;
}
export function find<T extends Findable>(games: T[], ask: Ask): T[] {
  const fits = games.filter((g) => (!ask.shelf || g.shelves.includes(ask.shelf)) && FILTERS.every((f) => !ask.only.has(f) || g[f]));
  if (!plain(ask.q)) return fits;
  return fits.map((g) => ({ g, s: score(g, ask.q) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s).map((x) => x.g);
}
export function readAsk(search: string): Ask {
  const p = new URLSearchParams(search);
  return { q: (p.get("q") ?? "").slice(0, 60), shelf: (p.get("shelf") ?? "").replace(/[^a-z]/g, ""), only: new Set((p.get("only") ?? "").split(",").filter((f) => (FILTERS as readonly string[]).includes(f))) };
}
export function writeAsk(a: Ask): string {
  const p = new URLSearchParams();
  if (a.q) p.set("q", a.q); if (a.shelf) p.set("shelf", a.shelf); if (a.only.size) p.set("only", FILTERS.filter((f) => a.only.has(f)).join(","));
  const s = p.toString().replace(/%2C/g, ","); return s ? `?${s}` : "";
}
export const asksNothing = (a: Ask): boolean => !a.q.trim() && !a.shelf && a.only.size === 0;
