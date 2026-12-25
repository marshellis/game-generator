// A lesson: meet the keys, warm up, type words with them, then show what you can do.
import { CAPITALS, drills, howTo, keysThrough, LESSONS } from "./keys";
import { accOf, coach, nextLesson, stars, wpmOf, type Hit } from "./stats";
import { ALL_WORDS, madeOf, pickWords } from "./words";
import { sentences } from "./passages";
import { listen } from "./input";
import { finished, type Player } from "./store";
import { Board, button, h, homeNote, Line, link, pct, sfx, showResult } from "./ui";

const cap = (w: string) => w[0].toUpperCase() + w.slice(1);
/** Words that use this lesson's keys and nothing not yet taught. Before there are vowels, the warm-up patterns stand in. */
export function lessonWords(p: Pick<Player, "state">, n: number, count: number, focus: string[], rnd = Math.random): string[] {
  const l = LESSONS[n - 1];
  if (n === CAPITALS) return pickWords(p.state, madeOf(keysThrough(13)).filter((w) => w.length > 2 && w.length < 8), count, rnd).map(cap);
  if (n === CAPITALS - 1) return pickWords(p.state, madeOf(keysThrough(13)).filter((w) => w.length > 2 && w.length < 7), count, rnd).map((w, i) => w + [",", ".", "'s"][i % 3]);
  const words = madeOf(keysThrough(n), ALL_WORDS), fresh = words.filter((w) => l.keys.some((k) => w.includes(k)));
  if (fresh.length < 6) { const d = [...drills(n), ...(n > 1 ? drills(n - 1) : [])]; return Array.from({ length: count }, () => d[Math.floor(rnd() * d.length)]); }
  const out = pickWords(p.state, fresh, Math.min(fresh.length, Math.ceil(count * 0.7)), rnd, { focus });
  return [...out, ...pickWords(p.state, words.filter((w) => !out.includes(w)), count - out.length, rnd, { focus })].sort(() => rnd() - 0.5);
}

/** What "Show it" asks for: words, or a real sentence once punctuation is known. Capitals only in their own lesson. */
export function lessonTest(p: Pick<Player, "state">, n: number, count: number, focus: string[], rnd = Math.random): string {
  if (n < CAPITALS - 1 || (p.state.grade ?? 3) <= 2) return lessonWords(p, n, count, focus, rnd).join(" ");
  const list = sentences(p.state.grade).filter((s) => s.length > 30 && s.endsWith(".")), s = list[Math.floor(rnd() * list.length)];
  return n === CAPITALS ? s : s.toLowerCase();
}

export function lesson(root: HTMLElement, p: Player, n: number): void {
  const l = LESSONS[n - 1], small = (p.state.grade ?? 3) <= 2, board = new Board();
  const count = small ? 6 : 10;
  let tricky: string[] = [], line: Line | null = null, step = 0;
  const steps = h("ol", "ty-steps"), title = h("h2", "ty-title"), note = h("p", "ty-note"), text = h("div");
  const names = ["Meet the keys", "Warm up", "Words", "Show it"];
  const wrap = h("div", "ty-lesson"); wrap.append(steps, title, note, text, board.el);

  const run = (what: string, next: (hits: Hit[], ms: number) => void, lit = true) => {
    line = new Line(text, what, {
      onHit: p.hit, onMove: (x) => board.light(lit ? x.next : undefined),
      onWrong: (want, got) => { board.wrong(got); board.light(want); },
      onDone: ({ hits, ms }) => { line = null; board.light(undefined); p.save(); setTimeout(() => next(hits, ms), 450); },
    });
  };
  const go = (to: number) => {
    step = to; root.replaceChildren(wrap);
    steps.replaceChildren(...names.map((t, i) => { const li = h("li", i < step ? "ty-was" : i === step ? "ty-is" : "", t); if (i === step) li.setAttribute("aria-current", "step"); return li; }));
    if (step === 0) {
      title.textContent = l.title; note.textContent = `${l.tip} ${homeNote()}`;
      const show = n === CAPITALS ? "aAjJsSkK" : l.keys.flatMap((k) => [k, k, k]).join("") + l.keys.join("") + l.keys.join("");
      run(show, () => { sfx.go(); go(1); });
    } else if (step === 1) {
      title.textContent = "Warm up"; note.textContent = "Press the key, then let your finger go home. The keyboard shows you which finger.";
      run(drills(n).join(" "), () => { sfx.go(); go(2); });
    } else if (step === 2) {
      title.textContent = tricky.length ? `More practice with ${tricky.map((k) => k.toUpperCase()).join(" and ")}` : "Words"; note.textContent = tricky.length ? howTo(tricky[0]) : "Try to look at the words, not at your hands.";
      run(lessonWords(p, n, count, tricky).join(" "), () => { sfx.go(); go(3); });
    } else {
      title.textContent = "Show it"; note.textContent = "The keyboard only helps now if you miss. Get 9 out of 10 letters right to pass. Being right matters more than being fast.";
      run(lessonTest(p, n, count, tricky), done, false);
    }
    input.focus();
  };
  const done = (hits: Hit[], ms: number) => {
    const acc = accOf(hits), wpm = wpmOf(hits.length, ms), st = stars(acc, wpm, p.state.grade);
    tricky = [...new Set(hits.filter((x) => x.got && /[a-z]/i.test(x.ch)).map((x) => x.ch.toLowerCase()))].slice(0, 2);
    const facts: [string, string][] = [["Letters right", pct(acc)], ["Speed", `${wpm} words a minute`]];
    if (!st) { showResult(root, { emoji: "💪", title: "So close!", facts, tip: coach(hits, wpm, p.state.grade), actions: [button("Practice the tricky ones", true, () => go(2)), link("Back to Typing", false, "/typing")] }); return; }
    p.state.lessons[n] = Math.max(p.state.lessons[n] ?? 0, st); p.save();
    const next = LESSONS[n] ? n + 1 : nextLesson(p.state);
    showResult(root, { emoji: next ? "🎉" : "🏆", title: next ? `You learned ${l.title}!` : "You know the whole keyboard!", stars: st, facts, tip: coach(hits, wpm, p.state.grade), party: true,
      actions: [next ? link(`Next: ${LESSONS[next - 1].title}`, true, `/typing/learn/${next}`) : link("Race with it", true, "/typing/play/race"), button("Do it again", false, () => { tricky = []; go(0); }), link("Back to Typing", false, "/typing")] });
    finished(`lesson-${n}`, p.state.grade);
  };
  const input = listen({ char: (ch) => { line?.press(ch); } });
  wrap.addEventListener("click", () => input.focus());
  go(0);
}
