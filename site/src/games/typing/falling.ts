// Falling words: type a word to blast it before it lands. The speed starts just under yours and climbs each wave.
import { coach, need, pace, wpmOf, type State } from "./stats";
import { pickWords } from "./words";
import { dayOf } from "./passages";
import { listen } from "./input";
import { Targets, type Target } from "./targets";
import { finished, type Player } from "./store";
import { showStart } from "./start";
import { button, h, link, loop, pct, sfx, showResult, Sparks } from "./ui";

interface Rock extends Target { el: HTMLElement; x: number; y: number; v: number }
const SHIELDS = 5, WIN_WAVE = 5;
/** Words a minute that wave n asks for. */
export const waveSpeed = (s: State, wave: number): number => pace(s) * (0.5 + 0.1 * wave);
/** Seconds until the next word, and seconds this one takes to land. */
export function timing(speed: number, word: string): { gap: number; fall: number } {
  const type = ((word.length + 2) * 12) / speed;
  return { gap: Math.min(9, type), fall: Math.min(24, 4 + type * 2.6) };
}
export const points = (word: string, speed: number, combo: number): number => Math.round(word.length * Math.max(5, speed) * (1 + Math.min(combo, 20) / 10));

export function fallingGame(root: HTMLElement, p: Player): void {
  showStart(root, p, { emoji: "☄️", title: "Falling words", how: ["Type a word to blast it before it lands.", "Words with your tricky letters come more often.", "Every word in a row without a miss makes your combo bigger.", `Clear wave ${WIN_WAVE} to win. Then see how far you can go!`], letters: true, go: ({ words }) => play(root, p, words) });
}

function play(root: HTMLElement, p: Player, from: string[]): void {
  const stage = h("div", "ty-stage"), hud = h("div", "ty-hud"), say = h("div", "ty-banner"), ship = h("div", "ty-ship", "🚀"); say.setAttribute("role", "status");
  const wrap = h("div", "ty-game"); stage.append(say, ship); wrap.append(hud, stage); root.replaceChildren(wrap);
  const fx = new Sparks(stage), game = new Targets<Rock>((a, b) => b.y - a.y, p.hit);
  let wave = 0, queue: string[] = [], wait = 0, shields = SHIELDS, score = 0, combo = 0, top = 0, blasted = 0, over = false, cleared = 0, t = 0, banner = 0;
  const speed = () => waveSpeed(base, wave), base: State = { ...p.state, runs: [...p.state.runs] };
  const best = p.state.best.falling ?? 0;

  const status = () => { hud.replaceChildren(h("span", "", `Wave ${wave}`), h("span", "", `Score ${score.toLocaleString()}`), h("span", combo > 2 ? "ty-hot" : "", `Combo ${combo}`), Object.assign(h("span", "", "🛡️".repeat(shields) || "none"), { ariaLabel: `${shields} shields` }), stop); };
  const stop = button("Stop", false, () => end());
  const nextWave = () => {
    wave++; queue = pickWords(p.state, from, Math.min(16, 6 + wave), Math.random); wait = 1.6; banner = 2;
    const hard = Object.keys(p.state.keys).filter((k) => /[a-z]/.test(k) && p.state.keys[k].n > 5 && queue.some((w) => w.includes(k))).sort((a, b) => need(p.state, b) - need(p.state, a))[0];
    say.textContent = `Wave ${wave}${hard && need(p.state, hard) > 0.3 ? `. Watch out for ${hard.toUpperCase()}!` : ""}`; say.hidden = false; status();
  };
  const paint = (r: Rock) => { r.el.replaceChildren(h("b", "", r.word.slice(0, r.i)), r.word.slice(r.i)); r.el.classList.toggle("ty-aim", game.active === r); };
  const spawn = () => {
    const heads = new Set(game.list.map((r) => r.word[0])), at = Math.max(0, queue.findIndex((w) => !heads.has(w[0]))), [word] = queue.splice(at, 1);
    const el = h("div", "ty-rock"); stage.append(el);
    const r: Rock = { word, i: 0, el, x: 0, y: -40, v: 0 }; paint(r); game.list.push(r);
    const { gap, fall } = timing(speed(), word), room = Math.max(0, stage.clientWidth - el.offsetWidth - 16);
    let x = 0, far = -1; // the emptiest of a few places
    for (let i = 0; i < 6; i++) { const c = 8 + Math.random() * room, d = Math.min(...game.list.filter((o) => o !== r && o.y < 90).map((o) => Math.abs(o.x - c)), 999); if (d > far) { far = d; x = c; } }
    r.x = x; r.v = (stage.clientHeight - 30) / fall; wait = gap; place(r);
  };
  const place = (r: Rock) => { r.el.style.transform = `translate(${r.x}px, ${r.y}px)`; };
  const mid = (r: Rock): [number, number] => [r.x + r.el.offsetWidth / 2, r.y + 18];
  const gun = (): [number, number] => [stage.clientWidth / 2, stage.clientHeight - 46];

  const run = loop(stage, (dt) => {
    t += dt; wait -= dt;
    if (banner > 0 && (banner -= dt) <= 0) say.hidden = true;
    if (queue.length && (wait <= 0 || (!game.list.length && banner <= 0.5))) spawn();
    const floor = stage.clientHeight - 62; // read once: asking after each move makes the browser lay out the page every time
    for (const r of [...game.list]) {
      r.y += r.v * dt; place(r);
      if (r.y > floor) {
        fx.burst(...mid(r), ["#f87171", "#fb923c"]); r.el.remove(); game.remove(r); combo = 0; shields--; sfx.hurt(); stage.classList.remove("ty-hit"); void stage.offsetWidth; stage.classList.add("ty-hit"); status();
        if (shields <= 0) { end(); return; }
      }
    }
    fx.draw(dt);
    if (!queue.length && !game.list.length) { cleared = wave; score += wave * 100; nextWave(); }
  }, () => input.focus());

  const input = listen({
    char: (ch) => {
      if (over || run.paused || ch === " ") return;
      const was = game.active, r = game.press(ch, performance.now());
      if (r.kind === "miss") { combo = 0; sfx.wrong(); if (r.t) { r.t.el.classList.remove("ty-shake"); void r.t.el.offsetWidth; r.t.el.classList.add("ty-shake"); } status(); return; }
      if (was !== game.active && game.active) game.list.forEach(paint);
      const [x, y] = mid(r.t), a = Math.atan2(x - gun()[0], gun()[1] - y); ship.style.transform = `translateX(-50%) rotate(${a - Math.PI / 4}rad)`;
      fx.beam(gun(), [x, y]);
      if (r.kind === "hit") { paint(r.t); sfx.tick(); return; }
      combo++; top = Math.max(top, combo); blasted++; const got = points(r.t.word, speed(), combo); score += got;
      const plus = h("div", "ty-plus", `+${got}`); plus.style.left = `${x}px`; plus.style.top = `${y}px`; stage.append(plus); setTimeout(() => plus.remove(), 700);
      fx.burst(x, y, ["#7df9ff", "#a5b4fc", "#fde047", "#f0abfc"], 24); r.t.el.remove(); sfx.pop(); status();
    },
    back: () => { const r = game.release(); if (r) paint(r); }, escape: () => run.pause(),
  });
  stage.addEventListener("click", (e) => { if (!(e.target as HTMLElement).closest("button")) input.focus(); });

  const end = () => {
    if (over) return; over = true; run.stop(); input.stop();
    const acc = game.accuracy(), win = cleared >= WIN_WAVE && acc >= 0.8, record = score > best;
    if (record) p.state.best.falling = score; p.save();
    if (score) document.dispatchEvent(new CustomEvent("mg:score", { detail: score }));
    const fast = wpmOf(game.hits.length, t * 1000);
    showResult(root, { emoji: win ? "🏆" : "☄️", title: win ? `You cleared ${cleared} waves!` : cleared ? `You cleared ${cleared} wave${cleared > 1 ? "s" : ""}` : "Good try!", facts: [["Score", score.toLocaleString()], ["Words blasted", String(blasted)], ["Best combo", String(top)], ["Letters right", pct(acc)]], news: record && best ? `New high score! It was ${best.toLocaleString()}.` : best && !record ? `Your high score is ${best.toLocaleString()}.` : undefined, tip: coach(game.hits, fast, p.state.grade), party: win || (record && best > 0),
      actions: [button("Play again", true, () => play(root, p, from)), link("Practice my tricky keys", false, "/typing/play/tricky"), link("Back to Typing", false, "/typing")] });
    if (win) finished(`falling-${dayOf(new Date())}`, p.state.grade);
  };
  nextWave(); input.focus();
}
