// Keeps the class on <html> right for whoever is playing (lib/ages.ts). The class from last time is already there: layouts/Base.astro puts it on first.
import { settle, type UpTo } from "./ages";
import { me } from "./me";

export const agesNow = (): UpTo => { const c = document.documentElement.classList; return c.contains("ages-13") ? 13 : c.contains("ages-10") ? 10 : 7; };
export const settled: Promise<UpTo> = me().then((m) => {
  let now: UpTo = 7; try { now = settle(localStorage, m); } catch { /* storage blocked */ }
  document.documentElement.classList.toggle("ages-10", now >= 10); document.documentElement.classList.toggle("ages-13", now >= 13);
  return now;
});
