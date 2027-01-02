// Quick multiple-choice question generators. Pure: (skill, grade, rand) -> a question. Answers are
// never stored; each item carries an HMAC of its correct answer, so checking is stateless.
import { SCIENCE, VOCAB, WORDS, type Bank, type Tier } from "./bank";
import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

export type Rand = () => number;
export interface Raw { prompt: string; answer: string; distractors: string[];
  /** One line that shows how to get there, for a child who missed it. */
  how: string;
  /** What makes this the "same question" as another, when the prompt alone does not (a word scrambled two ways). */
  key?: string }
export interface Item { id: string; skill: string; prompt: string; choices: string[]; token: string }

export function mulberry32(seed: number): Rand {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const int = (r: Rand, lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1));
const pick = <T,>(r: Rand, a: T[]) => a[Math.floor(r() * a.length)];

function numChoices(r: Rand, ans: number, spread: number): string[] {
  const set = new Set<number>();
  let guard = 0;
  while (set.size < 3 && guard++ < 50) {
    const d = int(r, 1, spread) * (r() < 0.5 ? -1 : 1);
    if (ans + d !== ans && ans + d >= 0) set.add(ans + d);
  }
  let n = 1; while (set.size < 3) set.add(ans + spread + n++);
  return [...set].map(String);
}
/** Wrong choices a real slip gives (at most two), so a right pick says more; near numbers fill the rest. */
function slips(r: Rand, ans: number, spread: number, likely: number[]): string[] {
  const good = shuffle(r, [...new Set(likely)].filter((n) => n !== ans && n >= 0 && Number.isInteger(n))).slice(0, 2).map(String);
  return [...new Set([...good, ...numChoices(r, ans, spread)])].slice(0, 3);
}
/** Adding each column and forgetting to carry; taking the smaller digit from the larger in each column. */
const columns = (a: number, b: number, f: (x: number, y: number) => number) => { let out = 0; for (let p = 1; p <= Math.max(a, b); p *= 10) out += f(Math.floor(a / p) % 10, Math.floor(b / p) % 10) * p; return out; };
const noCarry = (a: number, b: number) => columns(a, b, (x, y) => (x + y) % 10), noBorrow = (a: number, b: number) => columns(a, b, (x, y) => Math.abs(x - y));
const shuffle = <T,>(r: Rand, a: T[]): T[] => { const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = int(r, 0, i); [x[i], x[j]] = [x[j], x[i]]; } return x; };

// Consonants and vowels in two shuffled groups: friendlier to solve than soup, and mixed letters can never spell a rude word by accident.
function scramble(r: Rand, w: string): string {
  const v = [...w].filter((c) => "aeiou".includes(c)), k = [...w].filter((c) => !"aeiou".includes(c));
  return [k, v].filter((g) => g.length).map((g) => shuffle(r, g).join("").toUpperCase()).join(" + ");
}
const tierOf = (g: number): Tier => (g >= 7 ? 7 : g >= 5 ? 5 : g >= 3 ? 3 : 1);
function fromBank(bank: Bank, g: number, r: Rand): Raw {
  const { prompt, answer, distractors, how } = pick(r, bank[tierOf(g)]);
  return { prompt, answer, distractors, how };
}
const NAMES = ["Maya", "Leo", "Zoe", "Sam", "Ava", "Noah", "Mia", "Eli"];
const THINGS = ["apples", "stickers", "marbles", "cards", "cookies", "coins"];

const addHow = (a: number, b: number) => {
  const [hi, lo] = a >= b ? [a, b] : [b, a];
  if (lo <= 10) return `Start at ${hi} and count up ${lo}: ${hi} + ${lo} = ${a + b}.`;
  const big = lo - (lo % 10);
  return lo % 10 ? `Add in two jumps: ${hi} + ${big} = ${hi + big}, then ${hi + big} + ${lo % 10} = ${a + b}.` : `Add the tens: ${hi} + ${lo} = ${a + b}.`;
};
const subHow = (a: number, b: number) => {
  if (b <= 10) return `Start at ${a} and count back ${b}: ${a} − ${b} = ${a - b}.`;
  const big = b - (b % 10);
  return b % 10 ? `Take away in two jumps: ${a} − ${big} = ${a - big}, then ${a - big} − ${b % 10} = ${a - b}.` : `Take away the tens: ${a} − ${b} = ${a - b}.`;
};
const mulHow = (a: number, b: number) => {
  if (b > 10) return `Split it: ${a} × 10 = ${a * 10} and ${a} × ${b - 10} = ${a * (b - 10)}. Together ${a * b}.`;
  return `${a} × ${b} is ${b} more than ${a - 1} × ${b}: ${(a - 1) * b} + ${b} = ${a * b}.`;
};

const GEN: Record<string, (r: Rand, g: number, things: string[]) => Raw> = {
  "math.word": (r, g, things) => {
    const n = pick(r, NAMES), t = pick(r, things), hi = g <= 2 ? 10 : g <= 4 ? 40 : 120;
    const kind = int(r, 0, g >= 3 ? 3 : 1);
    if (kind === 0) { const a = int(r, 3, hi), b = int(r, 2, hi); return { prompt: `${n} has ${a} ${t} and gets ${b} more. How many ${t} now?`, answer: String(a + b), distractors: slips(r, a + b, 3, [noCarry(a, b), Math.abs(a - b)]), how: `“Gets more” means add: ${a} + ${b} = ${a + b}.` }; }
    if (kind === 1) { const a = int(r, 6, hi), b = int(r, 1, a - 1); return { prompt: `${n} has ${a} ${t} and gives away ${b}. How many are left?`, answer: String(a - b), distractors: slips(r, a - b, 3, [noBorrow(a, b), a + b]), how: `“Gives away” means take away: ${a} − ${b} = ${a - b}.` }; }
    if (kind === 2) { const a = int(r, 2, 9), b = int(r, 2, g >= 5 ? 12 : 9); return { prompt: `${n} has ${a} bags with ${b} ${t} in each. How many ${t} in all?`, answer: String(a * b), distractors: slips(r, a * b, Math.max(3, a), [a * (b - 1), a * (b + 1), a + b]), how: `${a} equal groups of ${b} means multiply: ${a} × ${b} = ${a * b}.` }; }
    const b = int(r, 2, 9), q = int(r, 2, 12); return { prompt: `${n} shares ${b * q} ${t} equally among ${b} friends. How many does each friend get?`, answer: String(q), distractors: numChoices(r, q, 3), how: `Sharing equally means divide: ${b * q} ÷ ${b} = ${q}.` };
  },
  "math.place": (r, g) => {
    const digits = g <= 2 ? 2 : g <= 3 ? 3 : 4, num = int(r, 10 ** (digits - 1), 10 ** digits - 1), s = String(num);
    const idx = int(r, 0, digits - 1), names = ["ones", "tens", "hundreds", "thousands"], place = names[digits - 1 - idx];
    return { prompt: `In ${num}, which digit is in the ${place} place?`, answer: s[idx], distractors: [...new Set([...s].filter((c) => c !== s[idx]).concat(["0", "7", "3", "9"].filter((c) => c !== s[idx])))].slice(0, 3),
      how: `Count places from the right: ${names.slice(0, digits).join(", ")}. The ${place} digit of ${num} is ${s[idx]}.` };
  },
  "language.vocab": (r, g) => fromBank(VOCAB, g, r),
  "science.facts": (r, g) => fromBank(SCIENCE, g, r),
  "math.add": (r, g) => {
    const max = g <= 1 ? 10 : g === 2 ? 50 : g === 3 ? 500 : 5000;
    const a = int(r, 1, max), b = int(r, 1, max), ans = a + b;
    return { prompt: `${a} + ${b} = ?`, answer: String(ans), distractors: slips(r, ans, Math.max(2, Math.round(max / 10)), [noCarry(a, b), ans - 10, ans + 10, ...(max <= 50 ? [ans - 1, ans + 1] : [])]), how: addHow(a, b) };
  },
  "math.sub": (r, g) => {
    const max = g <= 1 ? 12 : g === 2 ? 50 : g === 3 ? 500 : 5000;
    const a = int(r, Math.ceil(max / 4), max), b = int(r, 1, a), ans = a - b;
    return { prompt: `${a} − ${b} = ?`, answer: String(ans), distractors: slips(r, ans, Math.max(2, Math.round(max / 10)), [noBorrow(a, b), ans + 10, ...(max <= 50 ? [ans - 1, ans + 1] : [])]), how: subHow(a, b) };
  },
  "math.mul": (r, g) => {
    const a = int(r, 2, g <= 3 ? 9 : 12), b = int(r, 2, g >= 5 ? 25 : g === 4 ? 12 : 9), ans = a * b;
    return { prompt: `${a} × ${b} = ?`, answer: String(ans), distractors: slips(r, ans, Math.max(3, a), [a * (b - 1), a * (b + 1), (a - 1) * b, (a + 1) * b, a + b]), how: mulHow(a, b) };
  },
  "math.div": (r, g) => {
    const b = int(r, 2, g <= 3 ? 9 : 12), q = int(r, 2, g >= 5 ? 20 : 12), a = b * q;
    return { prompt: `${a} ÷ ${b} = ?`, answer: String(q), distractors: slips(r, q, 3, [q - 1, q + 1, b]), how: `Think ${b} times what makes ${a}: ${b} × ${q} = ${a}.` };
  },
  "math.frac": (r) => {
    let a: number, b: number, c: number, d: number;
    do { b = int(r, 2, 9); d = int(r, 2, 9); a = int(r, 1, b - 1); c = int(r, 1, d - 1); } while (a * d === c * b);
    const left = a * d > c * b;
    return { prompt: `Which is larger: ${a}/${b} or ${c}/${d}?`, answer: left ? `${a}/${b}` : `${c}/${d}`, distractors: [left ? `${c}/${d}` : `${a}/${b}`, "They are equal", "Cannot tell"],
      how: `Give them the same bottom number: ${a}/${b} = ${a * d}/${b * d} and ${c}/${d} = ${c * b}/${b * d}.` };
  },
  "math.pct": (r) => {
    const p = pick(r, [5, 10, 20, 25, 30, 40, 50, 60, 75]), base = 20 * int(r, 1, 15), ans = (p * base) / 100;
    return { prompt: `What is ${p}% of ${base}?`, answer: String(ans), distractors: slips(r, ans, Math.max(2, Math.round(ans / 4)), [base - ans, base - p, ans * 10]),
      how: `${p}% means ${p} out of every 100: ${base} × ${p} ÷ 100 = ${ans}.` };
  },
  "math.eq": (r, g) => {
    if (g >= 7 && r() < 0.5) { const k = int(r, 2, 9), x = int(r, 2, 12); return { prompt: `${k}x = ${k * x}. What is x?`, answer: String(x), distractors: numChoices(r, x, 3), how: `Divide both sides by ${k}: x = ${k * x} ÷ ${k} = ${x}.` }; }
    const a = int(r, 2, 30), x = int(r, 1, 30);
    return { prompt: `x + ${a} = ${x + a}. What is x?`, answer: String(x), distractors: numChoices(r, x, 4), how: `Take ${a} from both sides: x = ${x + a} − ${a} = ${x}.` };
  },
  "logic.seq": (r, g) => {
    if (g >= 5 && r() < 0.4) { const s = int(r, 1, 4), k = int(r, 2, 3), seq = [0, 1, 2, 3].map((i) => s * k ** i); const ans = s * k ** 4; return { prompt: `What comes next? ${seq.join(", ")}, …`, answer: String(ans), distractors: numChoices(r, ans, s * k), how: `Each number is ${k} times the one before: ${s * k ** 3} × ${k} = ${ans}.` }; }
    const s = int(r, 1, 20), step = int(r, 2, g >= 4 ? 12 : 5), seq = [0, 1, 2, 3].map((i) => s + step * i), ans = s + step * 4;
    return { prompt: `What comes next? ${seq.join(", ")}, …`, answer: String(ans), distractors: numChoices(r, ans, step), how: `It goes up by ${step} each time: ${s + step * 3} + ${step} = ${ans}.` };
  },
  "language.unscramble": (r, g) => {
    const list = WORDS[tierOf(g)], w = pick(r, list);
    // Words of a similar length, so the letters have to be read, not just counted.
    const others = shuffle(r, list.filter((x) => x !== w)).sort((a, b) => Math.abs(a.length - w.length) - Math.abs(b.length - w.length)).slice(0, 3);
    return { prompt: `Unscramble the word: ${scramble(r, w)}`, answer: w, distractors: others, key: w, how: `It is spelled ${[...w].join("-")}.` };
  },
  "spatial.turns": (r, g) => {
    const who = pick(r, WALKERS), at = int(r, 0, 3), names = ["north", "east", "south", "west"];
    const n = g <= 2 ? 1 : g <= 4 ? 2 : 3, turns = Array.from({ length: n }, () => pick(r, TURNS.slice(0, g <= 2 ? 2 : 3)));
    const path = [at]; for (const t of turns) path.push((path[path.length - 1] + t.by) % 4);
    const end = names[path[n]];
    return { prompt: `A ${who} faces ${names[at]}. It turns ${turns.map((t) => t.say).join(", then ")}. Which way does it face now?`, answer: end, distractors: names.filter((x) => x !== end),
      how: `Clockwise the order is north, east, south, west. ${path.map((k) => names[k]).join(" → ")}.` };
  },
  "spatial.shapes": (r, g) => {
    if (g >= 5 && r() < 0.5) {
      const [w, h, d] = [int(r, 2, 6), int(r, 2, 6), int(r, 2, g >= 7 ? 9 : 5)], v = w * h * d;
      return { prompt: `A box is ${w} cubes long, ${h} cubes wide and ${d} cubes tall. How many cubes fill it?`, answer: String(v), distractors: numChoices(r, v, w * 2), how: `One layer is ${w} × ${h} = ${w * h} cubes, and there are ${d} layers: ${w * h} × ${d} = ${v}.` };
    }
    if (g >= 3 && r() < 0.6) {
      const w = int(r, 2, 9), h = int(r, 2, 9);
      if (r() < 0.5) return { prompt: `A rectangle is ${w} squares long and ${h} squares wide. How many squares cover it?`, answer: String(w * h), distractors: slips(r, w * h, w + 1, [2 * (w + h), w + h]), how: `${h} rows of ${w} squares: ${h} × ${w} = ${w * h}.` };
      return { prompt: `A rectangle is ${w} steps long and ${h} steps wide. How many steps is it all the way around?`, answer: String(2 * (w + h)), distractors: slips(r, 2 * (w + h), 4, [w * h, w + h]), how: `Add all four sides: ${w} + ${h} + ${w} + ${h} = ${2 * (w + h)}.` };
    }
    const flat = pick(r, FLAT.slice(0, g <= 2 ? 5 : FLAT.length)), many = int(r, 1, g <= 2 ? 3 : 5);
    const total = flat[1] * many, what = r() < 0.5 ? "sides" : "corners";
    return { prompt: many === 1 ? `How many ${what} does a ${flat[0]} have?` : `How many ${what} do ${many} separate ${flat[0]}s have in all?`, answer: String(total), distractors: numChoices(r, total, 2),
      how: many === 1 ? `A ${flat[0]} has ${flat[1]} sides and ${flat[1]} corners.` : `One ${flat[0]} has ${flat[1]} ${what}, so ${many} have ${many} × ${flat[1]} = ${total}.` };
  },
};
const WALKERS = ["robot", "turtle", "pirate", "penguin", "knight", "rover", "fox", "duck"];
const TURNS = [{ say: "right", by: 1 }, { say: "left", by: 3 }, { say: "all the way to face backward", by: 2 }];
const FLAT: [string, number][] = [["triangle", 3], ["square", 4], ["rectangle", 4], ["pentagon", 5], ["hexagon", 6], ["octagon", 8]];

export const askable = (skill: string) => skill in GEN;
const sign = (secret: string, id: string, answer: string) => createHmac("sha256", secret).update(`${id}|${answer}`).digest("base64url");

/** A question to serve, and what stays on the server until it is answered. `key` tells a repeat from a new question. */
export interface Built { item: Item; answer: string; how: string; key: string }

export function buildItem(skill: string, grade: number, rand: Rand, secret: string, seen: { has(key: string): boolean } = new Set<string>(), things: string[] = []): Built | null {
  for (let i = 0; i < 400; i++) {
    const raw = GEN[skill](rand, grade, things.length ? things : THINGS), key = questionKey(skill, raw.key ?? raw.prompt);
    if (seen.has(key)) continue;
    const id = `${skill}~${randomBytes(6).toString("hex")}`;
    const choices = shuffle(rand, [raw.answer, ...raw.distractors.slice(0, 3)]);
    return { item: { id, skill, prompt: raw.prompt, choices, token: sign(secret, id, raw.answer) }, answer: raw.answer, how: raw.how, key };
  }
  return null; // everything this skill can ask has been asked lately
}
export const questionKey = (skill: string, what: string) => createHash("sha256").update(`${skill}|${what}`).digest("base64url").slice(0, 8);
export const makeItem = (skill: string, grade: number, rand: Rand, secret: string): Item => buildItem(skill, grade, rand, secret)!.item;

export function checkAnswer(secret: string, id: string, token: string, choice: string): boolean {
  const a = Buffer.from(sign(secret, id, String(choice))), b = Buffer.from(String(token));
  return a.length === b.length && timingSafeEqual(a, b);
}
