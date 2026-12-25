// The Typing home: what to do next, lessons, games, and how your typing is growing.
import { howTo, LESSONS } from "./keys";
import { daily, goalFor, lessonDone, levelOf, nextLesson, weakest, type Level } from "./stats";
import { dayOf } from "./passages";
import { gradePicker } from "./start";
import type { Player } from "./store";
import { Board, button, h, link, pct } from "./ui";

const SVG = "http://www.w3.org/2000/svg";
const LEVEL: Record<Level, [string, string]> = { new: ["·", "Not tried yet"], tricky: ["!", "Tricky"], learning: ["~", "Getting there"], strong: ["✓", "Strong"] };
const nice = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

/** Best speed each day, as one line with the grade's goal behind it. */
function chart(days: { d: string; wpm: number; acc: number }[], goal: number): HTMLElement {
  const W = 560, H = 190, L = 34, R = 46, T = 14, B = 26, max = Math.ceil((Math.max(goal, ...days.map((x) => x.wpm)) * 1.15) / 5) * 5;
  const x = (i: number) => (days.length < 2 ? (L + W - R) / 2 : L + (i * (W - L - R)) / (days.length - 1)), y = (v: number) => T + (1 - v / max) * (H - T - B);
  const s = document.createElementNS(SVG, "svg"); s.setAttribute("viewBox", `0 0 ${W} ${H}`); s.setAttribute("class", "ty-chart"); s.setAttribute("role", "img"); s.setAttribute("aria-label", `Best speed each day: from ${days[0].wpm} to ${days[days.length - 1].wpm} words a minute`);
  const add = (tag: string, a: Record<string, string | number>, text?: string) => { const e = document.createElementNS(SVG, tag); for (const [k, v] of Object.entries(a)) e.setAttribute(k, String(v)); if (text) e.textContent = text; s.append(e); return e; };
  for (const v of [0, max / 2, max]) { add("line", { x1: L, x2: W - R, y1: y(v), y2: y(v), class: "ty-grid" }); add("text", { x: L - 6, y: y(v) + 4, "text-anchor": "end", class: "ty-axis" }, String(Math.round(v))); }
  add("line", { x1: L, x2: W - R, y1: y(goal), y2: y(goal), class: "ty-goal" }); add("text", { x: W - R + 5, y: y(goal) + 4, class: "ty-axis" }, "Goal");
  if (days.length > 1) add("polyline", { points: days.map((q, i) => `${x(i)},${y(q.wpm)}`).join(" "), class: "ty-trend" });
  days.forEach((q, i) => { if (days.length <= 31 || i === days.length - 1) add("circle", { cx: x(i), cy: y(q.wpm), r: 4.5, class: "ty-dot" }); });
  add("text", { x: x(0), y: H - 6, "text-anchor": days.length < 2 ? "middle" : "start", class: "ty-axis" }, nice(days[0].d)); if (days.length > 1) add("text", { x: x(days.length - 1), y: H - 6, "text-anchor": "end", class: "ty-axis" }, nice(days[days.length - 1].d));
  const cross = add("line", { y1: T, y2: H - B, class: "ty-cross", visibility: "hidden" }), box = h("div", "ty-chartbox"), tip = h("div", "ty-charttip"); tip.hidden = true;
  const hide = () => { tip.hidden = true; cross.setAttribute("visibility", "hidden"); };
  s.addEventListener("pointermove", (e) => {
    const r = s.getBoundingClientRect(), px = ((e.clientX - r.left) / r.width) * W; let i = 0; days.forEach((_q, j) => { if (Math.abs(x(j) - px) < Math.abs(x(i) - px)) i = j; });
    cross.setAttribute("x1", String(x(i))); cross.setAttribute("x2", String(x(i))); cross.setAttribute("visibility", "visible");
    tip.textContent = `${nice(days[i].d)}: ${days[i].wpm} words a minute, ${pct(days[i].acc)} right`; tip.hidden = false; tip.style.left = `${Math.min(80, Math.max(20, (x(i) / W) * 100))}%`;
  });
  s.addEventListener("pointerleave", hide); box.append(s, tip);
  const more = h("details", "ty-table"), tb = h("table"), head = h("tr"); head.append(h("th", "", "Day"), h("th", "", "Best speed"), h("th", "", "Letters right")); tb.append(head);
  for (const q of [...days].reverse()) { const tr = h("tr"); tr.append(h("td", "", nice(q.d)), h("td", "", `${q.wpm} words a minute`), h("td", "", pct(q.acc))); tb.append(tr); }
  more.append(h("summary", "", "See the numbers"), tb); box.append(more); return box;
}

const GAMES = [
  ["falling", "☄️", "Falling words", "Blast words before they land."], ["race", "🏎️", "Typing race", "Beat the Cheetah and your own ghost."],
  ["battle", "⚔️", "Typing battle", "Beat monsters and the boss."], ["daily", "📅", "Today's passage", "A new one every day."],
];

export function hub(root: HTMLElement, p: Player): void {
  const s = p.state, draw = () => { p.save(); hub(root, p); };
  if (s.grade === null) {
    const c = h("div", "ty-card ty-start"); c.append(h("div", "ty-emoji", "⌨️"), h("h2", "ty-title", "What grade are you in?"), h("p", "ty-note", "This picks your words and your speed goal. You can change it any time."), gradePicker(s, draw));
    if (p.guestHas) c.append(adopt(p, draw)); root.replaceChildren(c); return;
  }
  const next = nextLesson(s), weak = weakest(s), days = daily(s.runs), out: HTMLElement[] = [], now = days[days.length - 1];
  if (p.guestHas) out.push(adopt(p, draw));

  const up = h("section", "ty-next"), txt = h("div");
  if (!s.runs.length && !Object.keys(s.lessons).length) {
    txt.append(h("h2", "ty-title", "Start here"), h("p", "", "New to typing? Start with lesson 1. Already type a bit? Do the speed check and we will find the keys you need to work on."));
    up.append(txt, link("Start lesson 1", true, "/typing/learn/1"), link("Speed check", false, "/typing/play/check"));
  } else {
    txt.append(h("h2", "ty-title", next ? `Next: ${LESSONS[next - 1].title}` : "You know every key!"), h("p", "", weak.length ? `Keys to practice: ${weak.map((k) => k.toUpperCase()).join(", ")}. ${howTo(weak[0])}` : next ? LESSONS[next - 1].tip : "Now build speed with the games and today's passage."));
    up.append(txt, next ? link(`Lesson ${next}`, true, `/typing/learn/${next}`) : link("Today's passage", true, "/typing/play/daily"));
    if (weak.length) up.append(link("Practice my tricky keys", false, "/typing/play/tricky"));
  }
  out.push(up);

  const g = h("section"); g.append(h("h2", "ty-h", "Games")); const grid = h("div", "ty-grid4"), today = dayOf(new Date());
  for (const [id, e, t, d] of GAMES) {
    const a = h("a", "ty-tile"); a.href = `/typing/play/${id}`; a.append(h("span", "ty-tile-e", e), h("b", "", t), h("span", "", d));
    const best = id === "race" ? Math.max(0, ...["1", "3", "5", "7"].map((l) => s.best[`race-l${l}`] ?? 0)) : id === "daily" ? s.best[`daily-g${s.grade}-${today}`] ?? 0 : s.best[id] ?? 0;
    if (best) a.append(h("small", "", id === "daily" ? `✓ Done today: ${best} words a minute` : id === "race" ? `Best: ${best} words a minute` : `High score: ${best.toLocaleString()}`)); grid.append(a);
  }
  g.append(grid); out.push(g);

  const ls = h("section"); ls.append(h("h2", "ty-h", "Lessons")); const ol = h("ol", "ty-lessons");
  for (const l of LESSONS) {
    const li = h("li"), a = h("a", l.n === next ? "ty-les ty-is" : "ty-les"); a.href = `/typing/learn/${l.n}`; const st = s.lessons[l.n] ?? 0, ok = lessonDone(s, l.n);
    a.append(h("span", "ty-num", ok ? "✓" : String(l.n)), h("b", "", l.title), h("small", "", st ? "★".repeat(st) + "☆".repeat(3 - st) : ok ? "You know these" : l.n === next ? "Next" : "")); li.append(a); ol.append(li);
  }
  ls.append(ol); out.push(ls);

  const pr = h("section"); pr.append(h("h2", "ty-h", "How you are doing")); const two = h("div", "ty-two"), left = h("div", "ty-panel"), right = h("div", "ty-panel"), goal = goalFor(s.grade);
  left.append(h("h3", "", "Your speed"));
  if (now) {
    const top = Math.max(...days.map((x) => x.wpm)); left.append(h("p", "ty-hero-n", `${top} words a minute`), h("p", "ty-note", days.length > 1 && top > days[0].wpm ? `Your best. You started at ${days[0].wpm}. The goal for grade ${s.grade} is ${goal}.` : `Your best so far. The goal for grade ${s.grade} is ${goal}.`), chart(days.slice(-60), goal));
  } else left.append(h("p", "ty-note", "Do a speed check, a race or today's passage and your speed shows up here."), link("Speed check", false, "/typing/play/check"));
  right.append(h("h3", "", "Your keys")); const b = new Board(false); b.heat((k) => levelOf(s, k), (k) => { const [, t] = LEVEL[levelOf(s, k)], q = s.keys[k]; return q ? `${k.toUpperCase()}: ${t}, ${pct(q.acc)} right lately` : `${k.toUpperCase()}: ${t}`; });
  const lg = h("ul", "ty-legend"); for (const [k, [m, t]] of Object.entries(LEVEL)) { const li = h("li", "", t), i = h("i", "", m); i.dataset.level = k; li.prepend(i); lg.append(li); }
  right.append(b.el, lg); two.append(left, right); pr.append(two); out.push(pr);

  const foot = h("section", "ty-foot"); foot.append(gradePicker(s, draw), h("p", "ty-note", p.who ? `Saved for ${p.who}. Lessons follow your account. Speed and key history stay on this device.` : "You are playing as a guest, so this is saved on this device only.")); if (now) foot.append(link("Check my speed", false, "/typing/play/check")); out.push(foot);
  root.replaceChildren(...out);
}
function adopt(p: Player, draw: () => void): HTMLElement {
  const d = h("div", "ty-next"); d.append(h("p", "", `Someone practiced typing here as a guest. Was that you, ${p.who}?`), button("Yes, keep that progress", true, () => { p.adoptGuest(); draw(); }), button("No", false, () => { p.guestHas = false; draw(); })); return d;
}
