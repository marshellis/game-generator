// Typing a whole text against the clock: the daily passage, the speed check, tricky-key practice and the race.
import { howTo, LESSONS } from "./keys";
import { accOf, addRun, coach, need, nextLesson, pace, stars, weakest, wpmOf, type Hit } from "./stats";
import { ALL_WORDS, bank, levelFor, madeOf, pickWords } from "./words";
import { dayOf, passageFor, PASSAGES, sentences } from "./passages";
import { listen } from "./input";
import { finished, type Player } from "./store";
import { showStart } from "./start";
import { Board, button, calm, h, Line, link, pct, sfx, showResult, type Typed } from "./ui";

const words = (n: number) => `${n} word${n === 1 ? "" : "s"} a minute`;
const toNext = (p: Player) => { const n = nextLesson(p.state); return n ? link(`Next lesson: ${LESSONS[n - 1].title}`, true, `/typing/learn/${n}`) : link("Practice my tricky keys", true, "/typing/play/tricky"); };
const home = () => link("Back to Typing", false, "/typing");
/** Grades 1 and 2 see capital letters but don't need Shift yet. */
const anyCase = (p: Player) => (p.state.grade ?? 3) <= 2;

function helper(): { board: Board; toggle: HTMLElement } {
  const board = new Board(); board.el.hidden = true;
  const b = button("⌨️ Show the keyboard", false, () => { board.el.hidden = !board.el.hidden; b.textContent = board.el.hidden ? "⌨️ Show the keyboard" : "⌨️ Hide the keyboard"; b.blur(); });
  return { board, toggle: b };
}
/** The text, live speed and optional keyboard. Calls back when the last letter is in. */
function type(root: HTMLElement, p: Player, text: string, top: HTMLElement | null, done: (t: Typed) => void, opts: { wait?: boolean; onMove?(l: Line): void } = {}) {
  const wrap = h("div", "ty-timed"), live = h("p", "ty-live"), box = h("div"), { board, toggle } = helper();
  let open = !opts.wait;
  const line: Line = new Line(box, text, {
    anyCase: anyCase(p), onHit: p.hit, onWrong: (_w, got) => board.wrong(got),
    onMove: (l) => { board.light(l.next); opts.onMove?.(l); },
    onDone: (t) => { clearInterval(tick); setTimeout(() => { input.stop(); done(t); }, 500); },
  });
  const show = () => { live.textContent = line.i < 8 ? `${opts.wait ? "Wait for Go!" : "Go when you are ready."} If you miss, just press the right key.` : `${words(wpmOf(line.i, line.elapsed()))} · ${pct(accOf(line.hits))} right`; }; show();
  const tick = setInterval(show, 1000);
  if (top) wrap.append(top); wrap.append(live, box, toggle, board.el); root.replaceChildren(wrap);
  const input = listen({ char: (ch) => { if (open) line.press(ch); } }); input.focus();
  wrap.addEventListener("click", (e) => { if (!(e.target as HTMLElement).closest("button")) input.focus(); });
  return { line, start: () => { open = true; } };
}

function sum(p: Player, mode: string, t: Typed) {
  const wpm = wpmOf(t.hits.length, t.ms), acc = accOf(t.hits), first = p.state.runs[0];
  addRun(p.state, { d: dayOf(new Date()), mode, wpm, acc }); p.save();
  const facts: [string, string][] = [["Speed", words(wpm)], ["Letters right", pct(acc)]];
  return { wpm, acc, facts, tip: coach(t.hits, wpm, p.state.grade), grew: first && wpm > first.wpm ? `You started at ${words(first.wpm)}. Look at you now!` : undefined };
}

export function dailyGame(root: HTMLElement, p: Player): void {
  const today = dayOf(new Date());
  showStart(root, p, { emoji: "📅", title: "Today's passage", how: ["Everyone in your grade gets the same one today.", "Type it all. Press the right key to go on, no backspace needed.", "Come back tomorrow for a new one."], go: () => {
    const g = p.state.grade, id = `daily-g${g}-${today}`;
    const go = () => type(root, p, passageFor(today, g), null, (t) => {
      const r = sum(p, "daily", t), st = stars(r.acc, r.wpm, g), best = p.state.best[id] ?? 0;
      if (st) { p.state.best[id] = Math.max(best, r.wpm); for (const k of Object.keys(p.state.best)) if (k.startsWith("daily-") && k !== id) delete p.state.best[k]; p.save(); }
      showResult(root, { emoji: st ? "📅" : "💪", title: st ? "Done for today!" : "Almost! Try for 9 letters out of 10", stars: st, facts: r.facts, tip: r.tip, party: st > 0, news: st && best && r.wpm > best ? `New best for today! It was ${words(best)}.` : r.grew, actions: [button("Try to beat it", !st, go), ...(st ? [toNext(p)].reverse() : []), home()] });
      if (st) finished(id, g);
    });
    go();
  } });
}

export function checkGame(root: HTMLElement, p: Player): void {
  showStart(root, p, { emoji: "⏱️", title: "Speed check", how: ["Type one short text the way you normally do.", "We work out your speed and which keys are hard for you.", "Your lessons and games then use those keys more."], go: () => {
    const list = PASSAGES[levelFor(p.state.grade)], first = !p.state.runs.length;
    type(root, p, list[Math.floor(Math.random() * list.length)], null, (t) => {
      const r = sum(p, "check", t), weak = weakest(p.state).map((k) => k.toUpperCase());
      showResult(root, { emoji: "⏱️", title: first ? "This is where you start" : `You type ${words(r.wpm)}`, facts: r.facts, tip: r.tip, news: weak.length ? `Keys to work on: ${weak.join(", ")}` : r.grew, actions: [toNext(p), button("Check again", false, () => checkGame(root, p)), home()] });
    });
  } });
}

export function trickyGame(root: HTMLElement, p: Player): void {
  const keys = weakest(p.state);
  if (!keys.length) {
    const some = Object.values(p.state.keys).some((k) => k.n >= 5);
    showResult(root, { emoji: some ? "🌟" : "🔍", title: some ? "No tricky keys right now!" : "Let's find your tricky keys first", facts: [], news: some ? "Play a game or do a lesson. If a key gives you trouble, it will show up here." : "Do a quick speed check and we will spot them.", actions: [some ? link("Race", true, "/typing/play/race") : link("Speed check", true, "/typing/play/check"), home()] });
    return;
  }
  const before = Object.fromEntries(keys.map((k) => [k, need(p.state, k)])), name = keys.map((k) => k.toUpperCase()).join(", ");
  showStart(root, p, { emoji: "🎯", title: `Your tricky keys: ${name}`, how: keys.map(howTo), go: () => {
    const small = (p.state.grade ?? 3) <= 2, all: Hit[] = []; let ms = 0, round = 0;
    const next = () => {
      const k = keys[round], level = levelFor(p.state.grade);
      const from = [...new Set([...madeOf(new Set("abcdefghijklmnopqrstuvwxyz")).filter((w) => w.length <= (small ? 5 : 8)), ...bank(Math.min(level, 5))])].filter((w) => w.includes(k));
      const list = pickWords(p.state, from.length > 5 ? from : ALL_WORDS.filter((w) => w.includes(k)), small ? 5 : 9, Math.random);
      const top = h("p", "ty-tip"); top.append(h("b", "", `${round + 1} of ${keys.length}: `), howTo(k));
      type(root, p, list.join(" "), top, (t) => {
        all.push(...t.hits); ms += t.ms; round++; p.save(); if (round < keys.length) { sfx.go(); next(); return; }
        const acc = accOf(all), better = keys.filter((x) => need(p.state, x) < before[x] - 0.02).map((x) => x.toUpperCase());
        showResult(root, { emoji: "🎯", title: better.length ? `Getting better at ${better.join(", ")}!` : "Good practice!", facts: [["Letters right", pct(acc)], ["Speed", words(wpmOf(all.length, ms))]], tip: coach(all, wpmOf(all.length, ms), p.state.grade), party: acc >= 0.9, actions: [button("Another go", true, () => trickyGame(root, p)), home()] });
        if (acc >= 0.9) finished(`tricky-${dayOf(new Date())}`, p.state.grade);
      });
    };
    next();
  } });
}

// ---- race -----------------------------------------------------------------------
const RIVALS = [{ name: "Turtle", emoji: "🐢", k: 0.7 }, { name: "Fox", emoji: "🦊", k: 0.92 }, { name: "Cheetah", emoji: "🐆", k: 1.12 }];
export function raceGame(root: HTMLElement, p: Player): void {
  showStart(root, p, { emoji: "🏎️", title: "Typing race", how: ["Your car moves when you type the right letter.", "The other racers are picked to be close to your own speed, so they get faster when you do.", "Once you have raced, you race the ghost of your best run too."], label: "Race!", go: () => {
    const lap = () => {
      const g = p.state.grade, key = `race-l${levelFor(g)}`, best = p.state.best[key] ?? 0, base = pace(p.state);
      const pick = [...sentences(g)].sort(() => Math.random() - 0.5), want = { 1: 60, 3: 110, 5: 160, 7: 210 }[levelFor(g)];
      let text = pick.shift()!; while (text.length < want && pick.length) text += ` ${pick.shift()}`;
      const racers = [...RIVALS.map((r) => ({ ...r, wpm: base * r.k * (0.94 + Math.random() * 0.12) })), ...(best ? [{ name: "Your best", emoji: "👻", wpm: best }] : [])].map((r) => ({ ...r, end: (text.length / 5 / r.wpm) * 60000 }));
      const track = h("div", "ty-track"), count = h("div", "ty-count"); track.setAttribute("aria-hidden", "true"); count.setAttribute("role", "status");
      const lane = (name: string, emoji: string, me = false) => { const l = h("div", me ? "ty-lane ty-me" : "ty-lane"), c = h("span", "ty-car", emoji); l.append(h("span", "ty-lname", name), c); track.append(l); return c; };
      const mine = lane(p.who ?? "You", "🏎️", true), cars = racers.map((r) => lane(r.name, r.emoji));
      const move = (c: HTMLElement, f: number) => { c.style.setProperty("--p", String(Math.min(1, f))); };
      const top = h("div"); top.append(track, count);
      let t0 = 0, over = false;
      const { start, line } = type(root, p, text, top, (t) => {
        const r = sum(p, "race", t), beaten = racers.filter((x) => x.name !== "Your best" && x.end > t.ms).length, place = 4 - beaten, ok = r.acc >= 0.85, record = ok && r.wpm > best;
        if (record) { p.state.best[key] = r.wpm; p.save(); }
        document.dispatchEvent(new CustomEvent("mg:score", { detail: r.wpm }));
        showResult(root, { emoji: ["🥇", "🥈", "🥉", "🏁"][place - 1], title: ["You won!", "Second place!", "Third place!", "You finished!"][place - 1], facts: r.facts, tip: r.tip, party: place === 1, news: record && best ? `You beat your ghost! Your best was ${words(best)}.` : record ? "That is your first ghost. Next time you race against it." : r.grew, actions: [button("Race again", true, lap), home()] });
        if (ok) finished(`race-${dayOf(new Date())}`, g);
      }, { wait: true, onMove: (l) => { move(mine, l.i / l.text.length); if (l.done) over = true; } });
      const frame = () => { if (over || !track.isConnected) return; const e = performance.now() - t0; cars.forEach((c, i) => move(c, e / racers[i].end)); if (calm()) setTimeout(frame, 400); else requestAnimationFrame(frame); };
      let n = 3;
      const tick = () => {
        if (!track.isConnected) return;
        if (n) { count.textContent = String(n--); sfx.beep(); setTimeout(tick, 700); return; }
        count.textContent = "Go!"; sfx.go(); start(); line.begin(); t0 = performance.now(); frame(); setTimeout(() => { count.textContent = ""; }, 900);
      };
      tick();
    };
    lap();
  } });
}
