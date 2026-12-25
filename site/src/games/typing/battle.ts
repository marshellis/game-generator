// Typing battle: pick one of three words and type it to hit the monster. Long words hit harder. A miss helps the monster.
import { coach, pace, wpmOf } from "./stats";
import { pickWords } from "./words";
import { dayOf, sentences } from "./passages";
import { listen } from "./input";
import { Targets, type Target } from "./targets";
import { finished, type Player } from "./store";
import { showStart } from "./start";
import { button, h, link, loop, pct, sfx, showResult, Sparks } from "./ui";

const HEARTS = 5, BOSS_EVERY = 5;
const MONSTERS = [["Grumpy Frog", "🐸"], ["Bat", "🦇"], ["Ghost", "👻"], ["Spider", "🕷️"], ["Goblin", "👺"], ["Robot", "🤖"], ["Yeti", "🦍"], ["Zombie", "🧟"]], BOSSES = [["Dragon", "🐉"], ["Kraken", "🐙"], ["Rex", "🦖"], ["Alien King", "👾"]];
export interface Foe { name: string; emoji: string; boss: boolean; hp: number; /** Words' worth of time between its attacks. */ room: number }
export function foe(level: number): Foe {
  const boss = level % BOSS_EVERY === 0, [name, emoji] = boss ? BOSSES[(level / BOSS_EVERY - 1) % BOSSES.length] : MONSTERS[(level - 1 - Math.floor(level / BOSS_EVERY)) % MONSTERS.length];
  return { name, emoji, boss, hp: boss ? 45 + level * 4 : 12 + level * 4, room: Math.max(1.5, 2.7 - level * 0.09) };
}
interface Card extends Target { el: HTMLElement; slot: number }

export function battleGame(root: HTMLElement, p: Player): void {
  showStart(root, p, { emoji: "⚔️", title: "Typing battle", how: ["Pick a word and type it to hit the monster. Longer words hit harder.", "Typing pushes the monster's attack back. A miss brings it closer.", `Every ${BOSS_EVERY}th monster is a boss. Beat the first boss to win!`], letters: true, label: "Fight!", go: ({ words, mine }) => play(root, p, words, mine) });
}

function play(root: HTMLElement, p: Player, from: string[], mine: boolean): void {
  const wrap = h("div", "ty-game"), hud = h("div", "ty-hud"), stage = h("div", "ty-stage ty-arena"), hero = h("div", "ty-hero", "🧙"), mon = h("div", "ty-foe"), info = h("div", "ty-foeinfo"), cards = h("div", "ty-cards"), say = h("div", "ty-banner"); say.setAttribute("role", "status");
  const name = h("b"), hpBar = h("div", "ty-bar ty-hp"), atk = h("div", "ty-bar ty-atk"); hpBar.append(h("i")); atk.append(h("i"));
  info.append(name, h("small", "", "Health"), hpBar, h("small", "", "Next attack"), atk); stage.append(info, hero, mon, cards, say); wrap.append(hud, stage); root.replaceChildren(wrap);
  const fx = new Sparks(stage), game = new Targets<Card>(undefined, p.hit), speed = pace(p.state), best = p.state.best.battle ?? 0;
  let level = 0, f = foe(1), hp = 0, hearts = HEARTS, charge = 0, over = false, busy = 0, score = 0, t = 0, line: string[] = [], deck: string[] = [], showing = 0;
  const avg = from.reduce((n, w) => n + w.length, 0) / from.length, beat = () => ((avg + 1.5) * 12 / speed) * f.room; // seconds between attacks
  const stop = button("Stop", false, () => end());
  const status = () => { hud.replaceChildren(h("span", "", `Monster ${level}`), h("span", "", `Score ${score.toLocaleString()}`), Object.assign(h("span", "", "❤️".repeat(hearts) + "🖤".repeat(HEARTS - hearts)), { ariaLabel: `${hearts} of ${HEARTS} hearts` }), stop); };
  const bars = () => { hpBar.firstElementChild!.setAttribute("style", `width:${Math.max(0, (hp / f.hp) * 100)}%`); atk.firstElementChild!.setAttribute("style", `width:${Math.min(100, charge * 100)}%`); };
  const paint = (c: Card) => { c.el.replaceChildren(h("b", "", c.word.slice(0, c.i)), c.word.slice(c.i), h("small", "", `${c.word.length} damage`)); c.el.classList.toggle("ty-aim", game.active === c); };

  const deal = (slot: number) => {
    const heads = new Set(game.list.map((c) => c.word[0]));
    if (f.boss) { // the boss speaks in sentences: one word at a time, in order
      if (!line.length) { const s = mine ? pickWords(p.state, from, 8, Math.random).join(" ") : sentences(p.state.grade)[Math.floor(Math.random() * sentences(p.state.grade).length)]; line = s.toLowerCase().replace(/[^a-z' ]/g, "").split(/\s+/).filter(Boolean); }
    } else if (deck.length < 12) deck = [...deck, ...pickWords(p.state, from, 30, Math.random, { avoid: (w) => deck.includes(w) })];
    let word: string;
    if (f.boss) word = line.shift()!;
    else {
      const sorted = [...deck].sort((a, b) => a.length - b.length), third = Math.max(1, Math.floor(sorted.length / 3)), part = sorted.slice(slot * third, slot === 2 ? undefined : (slot + 1) * third);
      const free = (w: string) => !heads.has(w[0]); word = part.find(free) ?? sorted.find(free) ?? from.find(free) ?? part[0]; deck = deck.filter((w) => w !== word);
    }
    const c: Card = { word, i: 0, slot, el: h("div", "ty-pick") }; paint(c); game.list.push(c);
    const old = cards.children[slot]; if (old) old.replaceWith(c.el); else cards.append(c.el);
  };
  const meet = () => {
    level++; f = foe(level); hp = f.hp; charge = 0; busy = 1.2; game.release(); game.list = []; line = []; cards.replaceChildren();
    mon.textContent = f.emoji; mon.className = f.boss ? "ty-foe ty-boss" : "ty-foe"; name.textContent = f.name; say.textContent = f.boss ? `Boss! Type what the ${f.name} says, word by word.` : `A ${f.name} appears!`; say.hidden = false; showing = f.boss ? 2.2 : 1.2;
    cards.classList.toggle("ty-one", f.boss); for (let i = 0; i < (f.boss ? 1 : 3); i++) deal(i); status(); bars();
  };
  const again = (e: HTMLElement, c: string) => { e.classList.remove(c); void e.offsetWidth; e.classList.add(c); };
  const at = (e: HTMLElement): [number, number] => { const a = e.getBoundingClientRect(), b = stage.getBoundingClientRect(); return [a.left - b.left + a.width / 2, a.top - b.top + a.height / 2]; };

  const run = loop(stage, (dt) => {
    t += dt; if (showing > 0 && (showing -= dt) <= 0) say.hidden = true;
    fx.draw(dt);
    if (busy > 0) { busy -= dt; if (busy <= 0 && hp <= 0) meet(); return; }
    charge += dt / beat();
    if (charge >= 1) { charge = 0; hearts--; sfx.hurt(); again(mon, "ty-lunge"); again(stage, "ty-hit"); fx.burst(...at(hero), ["#f87171", "#fecaca"]); status(); if (hearts <= 0) { end(); return; } }
    bars();
  }, () => input.focus());

  const input = listen({
    char: (ch) => {
      if (over || run.paused || ch === " " || hp <= 0) return;
      const was = game.active, r = game.press(ch, performance.now());
      if (r.kind === "miss") { if (busy <= 0) charge += 0.1; sfx.wrong(); if (r.t) again(r.t.el, "ty-shake"); return; }
      if (was !== game.active && game.active) game.list.forEach(paint);
      if (r.kind === "hit") { paint(r.t); sfx.tick(); return; }
      const hit = r.t.word.length; hp -= hit; score += Math.round(hit * Math.max(5, speed)); charge = Math.max(0, charge - 0.42); sfx.pop(); again(mon, "ty-ouch");
      fx.beam(at(hero), at(mon)); fx.burst(...at(mon), ["#fde047", "#a5b4fc", "#7df9ff"]);
      const plus = h("div", "ty-plus", `-${hit}`), [x, y] = at(mon); plus.style.left = `${x}px`; plus.style.top = `${y - 30}px`; stage.append(plus); setTimeout(() => plus.remove(), 700);
      if (hp <= 0) { score += level * 100; if (hearts < HEARTS) hearts++; say.textContent = `You beat the ${f.name}!`; say.hidden = false; showing = 1; busy = 1.1; mon.classList.add("ty-gone"); cards.replaceChildren(); game.list = []; status(); bars(); return; }
      deal(r.t.slot); status(); bars();
    },
    back: () => { const c = game.release(); if (c) paint(c); }, escape: () => run.pause(),
  });
  stage.addEventListener("click", (e) => { if (!(e.target as HTMLElement).closest("button")) input.focus(); });

  const end = () => {
    if (over) return; over = true; run.stop(); input.stop();
    const beaten = hp <= 0 ? level : level - 1, acc = game.accuracy(), win = beaten >= BOSS_EVERY && acc >= 0.8, record = score > best;
    if (record) p.state.best.battle = score; p.save();
    if (score) document.dispatchEvent(new CustomEvent("mg:score", { detail: score }));
    showResult(root, { emoji: win ? "👑" : "⚔️", title: win ? "You beat the boss!" : beaten ? `You beat ${beaten} monster${beaten > 1 ? "s" : ""}` : `The ${f.name} got you!`, facts: [["Score", score.toLocaleString()], ["Monsters beaten", String(beaten)], ["Letters right", pct(acc)]], news: record && best ? `New high score! It was ${best.toLocaleString()}.` : best && !record ? `Your high score is ${best.toLocaleString()}.` : undefined, tip: coach(game.hits, wpmOf(game.hits.length, t * 1000), p.state.grade), party: win,
      actions: [button("Fight again", true, () => play(root, p, from, mine)), link("Practice my tricky keys", false, "/typing/play/tricky"), link("Back to Typing", false, "/typing")] });
    if (win) finished(`battle-${dayOf(new Date())}`, p.state.grade);
  };
  meet(); input.focus();
}
