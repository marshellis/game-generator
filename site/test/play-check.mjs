// The play check: does a control do what a real player means by it?
//
// Tests that made one tidy move and passed have let broken controls reach real players: a throw read as a shot, a dodge that threw the
// ball, a test at the wrong speed, a test that had checked nothing. So this helper refuses to pass unless it really looked. It
//   1. fails when it ran no checks, too few runs, no neighbouring moves, or the same move over and over,
//   2. runs at the game's own time step: read from the game's own file, or, for a camera game, at several camera speeds,
//   3. runs a few hundred varied inputs for the control, and for each neighbouring move that must NOT set it off,
//   4. prints what it covered. Say "tested" only with that print-out.
// How to use it: docs/testing.md, "Play checks". A real one: play/real-stick.test.ts. Plain JS, so vitest and the robots in e2e/ share it.
import fs from "node:fs";

/** Fewest runs for the control, and for each neighbouring move. */
export const LEAST_RUNS = 200, LEAST_EACH_NEIGHBOUR = 100;

const dice = (a) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const only = (what, given, known) => { for (const k of Object.keys(given)) if (!known.includes(k)) throw new Error(`play check: ${what} has no "${k}" (it has: ${known.join(", ")})`); };
const need = (ok, text) => { if (!ok) throw new Error(`play check: ${text}`); };
const percent = (n) => `${Math.floor(n * 1000) / 10}%`; // rounded down: 299 of 300 is never "100%"

/**
 * The game's own time step, in ms, read from the game's own file so that a test cannot run at another speed.
 *   stepFrom("public/arcade/pong/game.js", /STEP = 1 \/ (\d+)/, (n) => 1000 / n)
 */
export function stepFrom(file, find, toMs = Number) {
  const text = fs.readFileSync(file, "utf8"), all = [...text.matchAll(new RegExp(find.source, find.flags.includes("g") ? find.flags : find.flags + "g"))];
  need(all.length > 0, `no time step in ${file}: nothing matches ${find}`);
  const steps = [...new Set(all.map((m) => toMs(m[1])))];
  need(steps.length === 1, `${file} has ${steps.length} different time steps (${steps.join(", ")} ms): match the one the game plays at`);
  need(Number.isFinite(steps[0]) && steps[0] > 0 && steps[0] <= 1000, `the time step from ${file} came out as ${steps[0]} ms`);
  return { ms: steps, why: `the game's own, from ${file.split("/").slice(-2).join("/")}` };
}
/** For a game that is told the time by a device (camera pictures, screen refresh): the speeds real ones have, and what they are. */
export function stepsOf(ms, why) {
  need(Array.isArray(ms) && new Set(ms).size >= 2 && ms.every((m) => m > 0 && m <= 1000), "a device's speed varies: give at least two time steps, in ms");
  need(typeof why === "string" && why.length > 5, "say what sets these time steps");
  return { ms, why };
}

/**
 * Checks one control. Every move is { name, want, play, runs?, atLeast?, why? }:
 *   play(run) makes the move ONCE on a fresh game and returns what the game took it for (a word such as "shot", "pass" or "nothing"),
 *   or a promise of that word when the game runs in a browser page.
 *     run.stepMs         the time step to give the game
 *     run.tick()         call it for every step the game is given; returns the game's clock in ms
 *     run.vary(a, b)     a number from a to b, different every run. Use it for speed, size, direction, start, shake...
 *     run.pick(list)     one of a list
 *     run.seed           for a pretend player with dice of its own
 *   want is that word. A neighbour may leave it out: then anything is fine except what the control does.
 *   atLeast is the share that must be right: 0.95 for the control, 1 for a neighbour. A lower one needs a why, and is printed as WEAK.
 * Resolves to { ok, text, checks, weak, moves }. It throws when it is set up wrongly. In a test use playCheck(): it prints, and throws on a failure.
 */
export async function measure(o) {
  only("the check", o, ["game", "control", "step", "moves", "neighbours", "seed"]);
  need(o.game && o.control, "say which game and which control");
  need(o.step?.ms?.length && o.step.why, "step must come from stepFrom() or stepsOf()");
  need(o.moves?.length, `"${o.control}": no moves to check`);
  need(o.neighbours?.length, `"${o.control}": no neighbouring moves. Name the moves most like it that must NOT set it off`);
  const seed = o.seed ?? 1, lines = [], moves = [], wanted = new Set(o.moves.map((m) => m.want)); let checks = 0, ticks = 0;
  for (const [list, near] of [[o.moves, false], [o.neighbours, true]]) for (const m of list) {
    only(`the move "${m.name}"`, m, ["name", "want", "play", "runs", "atLeast", "why"]);
    need(m.name && (m.want || near) && typeof m.play === "function", "every move needs a name, a want and a play()");
    need(!moves.some((q) => q.name === m.name), `two moves are called "${m.name}"`);
    need(!near || !wanted.has(m.want), `"${m.name}" is a neighbour, so it can't want "${m.want}", which is what the control does`);
    const floor = near ? LEAST_EACH_NEIGHBOUR : LEAST_RUNS, usual = near ? 1 : 0.95, runs = m.runs ?? floor, least = m.atLeast ?? usual;
    need(Number.isInteger(runs) && runs >= floor, `"${m.name}" has ${runs} runs; at least ${floor} are needed`);
    need(least > 0 && least <= 1, `"${m.name}": atLeast is a share from 0 to 1`);
    need(least >= usual || m.why, `"${m.name}" may go wrong more than usual (atLeast ${least}): say why`);
    const good = (took) => (m.want ? took === m.want : !wanted.has(took)), got = {}, seen = new Set(); let right = 0, first = null;
    for (let i = 0; i < runs; i++) {
      const stepMs = o.step.ms[i % o.step.ms.length], one = seed * 100003 + moves.length * 7919 + i, r = dice(one), drew = []; let n = 0;
      const vary = (a, b) => { const v = a + (b - a) * r(); drew.push(v); return v; };
      const took = await m.play({ stepMs, seed: one, vary, pick: (l) => { const v = Math.floor(r() * l.length); drew.push(v); return l[v]; }, tick: () => ++n * stepMs });
      need(typeof took === "string" && took, `"${m.name}" gave back ${JSON.stringify(took)}, not a word for what the game took it for`);
      need(n > 0, `"${m.name}" never called tick(), so the game was given no time`);
      checks++; ticks += n; seen.add(drew.join()); got[took] = (got[took] ?? 0) + 1;
      if (good(took)) right++; else first ??= `run ${i} at ${Math.round(stepMs * 10) / 10} ms was "${took}"`;
    }
    need(seen.size > runs / 2, `"${m.name}" was the same move again and again (${seen.size} different in ${runs}): use vary()`);
    const share = right / runs, state = share < least ? "FAIL" : share < usual ? "WEAK" : "PASS";
    moves.push({ name: m.name, near, runs, right, state, got });
    lines.push(`  ${state}  ${near ? "neighbour: " : ""}${m.name} -> ${m.want ?? `not ${[...wanted].join(" or ")}`}: ${right} of ${runs} (${percent(share)}, needs ${percent(least)})${right < runs ? `. Took it for ${Object.entries(got).filter(([k]) => !good(k)).map(([k, v]) => `${k} ${v}x`).join(", ")}; first: ${first}` : ""}${state === "WEAK" ? `. Known: ${m.why}` : ""}`);
  }
  const bad = moves.filter((m) => m.state === "FAIL").length, weak = moves.filter((m) => m.state === "WEAK").length;
  const text = [`PLAY CHECK  ${o.game}: ${o.control}`, `  time step ${o.step.ms.map((s) => Math.round(s * 100) / 100).join(", ")} ms (${o.step.why}); seed ${seed}`, ...lines,
    `  covered: ${checks} varied runs, ${ticks} game steps, ${o.moves.length} ways to do it, ${o.neighbours.length} neighbouring moves. ${bad ? `FAILED: ${bad} of ${moves.length} moves` : weak ? `PASSED, but ${weak} known weak: say so when you say it is tested` : "PASSED"}`].join("\n");
  return { ok: !bad, text, checks, weak, moves };
}
/** Vitest hides what a passing test prints, and what was covered must always be seen: so straight to the terminal. */
const say = (text) => { try { fs.writeSync(1, `\n${text}\n`); } catch { console.log(text); } };
/** measure(), printed. Await it: it throws when a move was misread. */
export async function playCheck(o) { const r = await measure(o); say(r.text); if (!r.ok) throw new Error(r.text); return r; }

/**
 * PASS/FAIL lines for a robot script. End with process.exit(done(errors)): 1 when a check failed, the page had errors, OR nothing was checked
 * (arguments in the wrong order once made a run that checked nothing look all good). "No errors" alone is not a check.
 */
export function tally(print = console.log) {
  let n = 0, bad = 0;
  return {
    check: (ok, text) => { n++; if (!ok) bad++; print(`${ok ? "PASS" : "FAIL"}  ${text}`); return !!ok; },
    done: (errors = []) => {
      const list = [...new Set(errors)]; if (list.length) print(`FAIL  errors on the page: ${list.slice(0, 6).join(" | ")}`);
      print(n ? `${n} checks, ${bad} failed` : "FAIL  ran no checks, so nothing was tested (are the arguments in the right order?)"); return n && !bad && !list.length ? 0 : 1;
    },
  };
}
/** For a script's word argument: stops at once when it is not one of the words it knows. */
export function oneOf(name, given, words) { if (words.includes(given)) return given; console.error(`${name} must be one of: ${words.join(", ")}. Got: ${given}`); process.exit(2); }
