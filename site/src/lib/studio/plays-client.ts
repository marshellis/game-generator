// "How your game is played": the totals of plays.ts in words a child understands, and what to do about them.
import { h } from "./dom";
import type { Plays } from "./plays";
const times = (n: number) => `${n} time${n === 1 ? "" : "s"}`;
export const WHO = "These are totals, rounded, from the last 8 weeks. They never say who played. Your own family and people with your link are not counted.";
/** What there is to read. `stages`: the names of the game's parts. */
export function playWords(p: Plays | null, stages: string[] = []): { facts: string[]; tips: string[] } {
  if (!p) return { facts: ["Not enough people have played it yet to show numbers. You see them when at least 5 different players from other families, signed in, have played it in one week."], tips: [] };
  const [one, three, ten] = p.after, facts = [`People played it about ${times(p.times)}.`, `They play for about ${p.minutes} minute${p.minutes === 1 ? "" : "s"} each time.`, `Out of 10 people who start, ${one} are still playing after 1 minute, ${three} after 3 minutes and ${ten} after 10 minutes.`], tips: string[] = [];
  if (one <= 5) tips.push("Many stop in the first minute. Is it clear what to do? Is the start too hard?");
  else if (three <= one - 4) tips.push("Many stop between 1 and 3 minutes. Give them something new to find or reach in that time.");
  if (p.won !== null) {
    facts.push(`Players win ${p.won} of 10 rounds.`);
    if (p.won <= 1) tips.push("Almost nobody wins. Make it a little easier."); else if (p.won >= 9) tips.push("Almost everybody wins. Make it a little harder, or add another part.");
  }
  if (p.lost) { const at = stages[p.lost - 1] ?? `part ${p.lost}`; facts.push(`When players lose, it is most often here: ${at}.`); tips.push(`Play ${at} yourself. If it is much harder than the part before it, make it a little easier.`); }
  return { facts, tips };
}
export function plays(p: Plays | null, stages?: string[]): HTMLElement {
  const { facts, tips } = playWords(p, stages), list = (l: string[]) => h("ul", { class: "studio-notice" }, ...l.map((x) => h("li", {}, x)));
  return h("div", { class: "studio-plays" }, h("h2", {}, "How your game is played"), p ? list(facts) : h("p", {}, facts[0]!), tips.length > 0 && h("h3", {}, "You could try"), tips.length > 0 && list(tips), p && h("p", { class: "studio-small" }, WHO));
}
