// Tower of Anything: the move reader (interpreter.js + lexicon.js) and the fight rules (combat.js).
// The game files are plain UMD scripts (they also run in the browser and on the room server), so they are
// loaded with require. The reader must never refuse: every input, however odd, becomes a valid move.
import { describe, it, expect } from "vitest";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const DIR = "../public/arcade/tower-of-anything/";
const TI = require(DIR + "interpreter.js");
const LEX = require(DIR + "lexicon.js");
const TC = require(DIR + "combat.js");

const ROLES = ["attack", "defend", "heal", "buff", "move"];
const DELIVERIES = "melee projectile beam area rain ground vortex wave summon throw charge self".split(" ");
const PARTICLES = "flame spark shard droplet smoke leaf star bubble dust ember void note heart pixel petal snow goo".split(" ");
const ARCHS = "flyer walker swimmer serpent swarm giant humanoid object food vehicle building planet".split(" ");
const CATS = ["elements", "forms", "subjects", "sizes", "counts", "speeds", "origins", "effects", "intensity", "verbs"];

function mulberry(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// every word and phrase in the dictionary, by category
const WORDS: Record<string, string[]> = {};
for (const c of CATS) {
  WORDS[c] = [];
  for (const k of Object.keys(LEX[c])) {
    WORDS[c].push(k.replace(/_/g, " "));
    for (const w of String(LEX[c][k].words || "").split("|")) if (w) WORDS[c].push(w);
  }
}
const EMOJI = ["🔥", "🐉", "💥", "❄️", "🦈", "👻", "🍕", "🤖", "🌪️", "💀", "😂", "🧱", "⚡", "🌊", "🫠", "🏳️‍🌈", "👨‍👩‍👧", "🇺🇸"];

function makePhrases(n: number, seed: number): string[] {
  const r = mulberry(seed);
  const any = <T,>(a: T[]) => a[Math.floor(r() * a.length)];
  const gib = () => { let s = ""; const len = 1 + Math.floor(r() * 12); for (let i = 0; i < len; i++) s += String.fromCharCode(97 + Math.floor(r() * 26)); return s; };
  const typo = (w: string) => {
    const i = Math.floor(r() * w.length), k = r();
    const ch = String.fromCharCode(97 + Math.floor(r() * 26));
    return k < 0.33 ? w.slice(0, i) + ch + w.slice(i + 1) : k < 0.66 ? w.slice(0, i) + w.slice(i + 1) : w.slice(0, i) + ch + w.slice(i);
  };
  const out: string[] = ["", " ", "!!!", "???", "a", "the", "😀", "🔥🔥🔥", "9999999 sharks", "0", "-1 punches", "1e99 dragons", "NaN", "undefined", "null",
    "<script>alert(1)</script>", "x".repeat(500), "punch ".repeat(100), "a b c d e f g h i j k l m n o p q r s t u v w x y z ".repeat(5),
    "🐉".repeat(200), "Ω≈ç√∫˜µ≤≥÷", "日本語のテキスト", "١٢٣", "\n\t\r", "'''\"\"\"", "it's", "brother's", "'s", "-".repeat(50), "999999999999999999999999 bees"];
  while (out.length < n) {
    const parts: string[] = [];
    const len = 1 + Math.floor(r() * 7);
    for (let j = 0; j < len; j++) {
      const x = r();
      if (x < 0.55) parts.push(any(WORDS[any(CATS)]));
      else if (x < 0.7) parts.push(typo(any(WORDS[any(CATS)])));
      else if (x < 0.8) parts.push(gib());
      else if (x < 0.86) parts.push(String(Math.floor(r() * 10 ** Math.floor(r() * 12))));
      else if (x < 0.9) parts.push(any(EMOJI));
      else if (x < 0.95) parts.push(any(["a", "the", "with", "and", "into", "my", "his", "at", "from", "of", "on"]));
      else parts.push(any(WORDS[any(CATS)]).toUpperCase());
    }
    let s = parts.join(r() < 0.1 ? "" : " ");
    if (r() < 0.03) s = s.repeat(20);
    out.push(s);
  }
  return out;
}

function checkRecipe(r: any, text: string) {
  const where = JSON.stringify(text).slice(0, 80);
  expect(ROLES, where).toContain(r.role);
  expect(DELIVERIES, where).toContain(r.delivery);
  expect(PARTICLES, where).toContain(r.particle);
  expect(LEX.forms[r.form], where + " form " + r.form).toBeTruthy();
  expect(LEX.elements[r.element], where + " element " + r.element).toBeTruthy();
  for (const [k, lo, hi] of [["power", 1, 10], ["damage", 0, 36], ["charge", 0.05, 2.5], ["cost", 5, 70], ["count", 1, 12], ["size", 0.35, 4],
    ["speed", 0.4, 2.5], ["travel", 0, 1.5], ["heal", 0, 60], ["block", 0, 0.97], ["duration", 0, 10]] as const) {
    expect(Number.isFinite(r[k]), `${where} ${k}=${r[k]}`).toBe(true);
    expect(r[k] >= lo && r[k] <= hi, `${where} ${k}=${r[k]}`).toBe(true);
  }
  expect(Array.isArray(r.colors) && r.colors.length > 0, where).toBe(true);
  for (const c of r.colors) expect(c, where).toMatch(/^#[0-9a-f]{6}$/i);
  expect(typeof r.name, where).toBe("string");
  expect(r.name.trim().length > 0 && r.name.length <= 40, `${where} name=${r.name}`).toBe(true);
  expect(r.effects.length <= 3, where).toBe(true);
  for (const e of r.effects) expect(LEX.statusList, where).toContain(e);
  if (r.subject) {
    expect(LEX.subjects[r.subject.key], where).toBeTruthy();
    expect(r.subject.emoji.length > 0, where).toBe(true);
    expect(ARCHS, where).toContain(r.subject.arch);
  }
  expect(typeof r.cosmic).toBe("boolean");
  expect(typeof r.mystery).toBe("boolean");
  expect(Array.isArray(r.understood) && Array.isArray(r.unknown)).toBe(true);
}

// The reader's own CPU time in ms, not the clock on the wall: on a busy machine the clock also counts
// the time spent waiting for a turn on the processor, and these checks then failed with nothing wrong.
const cpuMs = (since?: NodeJS.CpuUsage) => {
  const u = process.cpuUsage(since);
  return (u.user + u.system) / 1000;
};

describe("tower of anything: the reader never refuses", () => {
  const phrases = makePhrases(10_000, 20261206);

  it("10,000 generated phrases (words, typos, gibberish, emoji, numbers, huge strings) all give valid, deterministic moves, fast", () => {
    const t0 = process.cpuUsage();
    const results = phrases.map((p) => TI.interpret(p));
    const ms = cpuMs(t0);
    phrases.forEach((p, i) => checkRecipe(results[i], p));
    // deterministic: the same text gives the same move (the room server and both players rely on it)
    for (let i = 0; i < phrases.length; i += 7) expect(TI.interpret(phrases[i]), phrases[i].slice(0, 60)).toEqual(results[i]);
    expect(ms, `10k phrases took ${ms.toFixed(0)} ms`).toBeLessThan(5000);
  }, 30000); // the 10k checks are slow on CI; the reader itself is asserted fast above

  it("one phrase takes well under 2 ms", () => {
    const sample = phrases.slice(0, 2000);
    for (const p of sample) TI.interpret(p + " warm");
    const t0 = process.cpuUsage();
    for (const p of sample) TI.interpret(p + " again");
    expect(cpuMs(t0) / sample.length).toBeLessThan(2);
  });

  it("the 10,000 phrases make more than 3,000 different moves", () => {
    const combos = new Set(phrases.map((p) => {
      const r = TI.interpret(p);
      return [r.role, r.delivery, r.form, r.element, r.subject ? r.subject.key : "-", r.effects.join("+")].join("|");
    }));
    expect(combos.size).toBeGreaterThan(3000);
  });

  it("the dictionary is huge: over 6,000 words and phrases, over 1,200 creatures/things", () => {
    const s = TI.stats();
    expect(s.words + s.phrases).toBeGreaterThan(6000);
    expect(s.subjects).toBeGreaterThan(1200);
  });
});

describe("tower of anything: the dictionary keeps the renderer contract", () => {
  it("every form uses a known delivery and role, every element a known particle", () => {
    for (const [k, f] of Object.entries<any>(LEX.forms)) {
      expect(DELIVERIES, k).toContain(f.delivery);
      expect(["attack", "defend", "heal", "buff", undefined], k).toContain(f.role);
      for (const e of f.effects || []) expect(LEX.statusList, k).toContain(e);
    }
    for (const [k, e] of Object.entries<any>(LEX.elements)) {
      expect(PARTICLES, k).toContain(e.particle);
      for (const c of e.colors) expect(c, k).toMatch(/^#[0-9a-f]{6}$/i);
    }
    for (const t of ["effects", "intensity", "verbs"]) for (const [k, e] of Object.entries<any>(LEX[t])) {
      if (e.form || e.fallbackForm) expect(LEX.forms[e.form || e.fallbackForm], `${t}.${k}`).toBeTruthy();
      if (e.element) expect(LEX.elements[e.element], `${t}.${k}`).toBeTruthy();
    }
  });

  it("the form keys the renderer special-cases are all still there", () => {
    for (const k of ("punch uppercut kick slap headbutt elbow combo bite claw tackle grab slam blade hammer axe whip spear orb bolt arrow shards " +
      "missile bomb disc beam breath explosion shockwave storm cage curse gravitywell timestop meteor rain pillar quake vines blackhole tornado " +
      "wave summon throw charge transform shield wall dome armor reflect dodge teleport absorb decoy heal powerup grow").split(" ")) {
      expect(LEX.forms[k], k).toBeTruthy();
    }
  });

  it("every subject has an emoji, a known arch and valid element/effect", () => {
    for (const [k, s] of Object.entries<any>(LEX.subjects)) {
      expect(typeof s.emoji === "string" && s.emoji.length > 0 && /[^\x00-\x7f]/.test(s.emoji), k).toBe(true);
      expect(ARCHS, k).toContain(s.arch);
      if (s.element) expect(LEX.elements[s.element], k).toBeTruthy();
      if (s.effect) expect(LEX.statusList, k).toContain(s.effect);
      if (s.power != null) expect(s.power >= 0 && s.power <= 10, k).toBe(true);
    }
  });
});

describe("tower of anything: kid safety", () => {
  it("no blocked word is in the dictionary", () => {
    const all = CATS.concat(["targets", "fillers"]).flatMap((c) => Object.keys(LEX[c]).flatMap((k) => [k.replace(/_/g, " "), ...String(LEX[c][k].words || "").split("|")]));
    for (const w of all) for (const t of w.split(" ")) {
      expect(LEX.blocked.includes(t), w).toBe(false);
      expect(LEX.blockedPrefixes.some((p: string) => t.startsWith(p)), w).toBe(false);
    }
  });

  it("text with a blocked word still makes a move, but never echoes the word", () => {
    const words = [...LEX.blocked, ...LEX.blockedPrefixes.map((p: string) => p + "ing")];
    const phrases = words.flatMap((w: string) => [w, `${w} punch`, `throw a ${w} dragon at him`, `fire ${w.toUpperCase()}s`, `my ${w}'s sword`]);
    phrases.push(...LEX.blockedPhrases.map((p: string) => p.split(" ").map((x) => x + (x.length > 3 ? "ing" : "")).join(" ")), ...LEX.blockedPhrases);
    for (const p of phrases) {
      const r = TI.interpret(p);
      checkRecipe(r, p);
      const shown = [r.name, r.text, ...r.understood, ...r.unknown].join(" ").toLowerCase();
      for (const w of words) expect(new RegExp(`\\b${w}`).test(shown), `"${p}" echoed "${w}": ${shown}`).toBe(false);
      for (const ph of LEX.blockedPhrases) expect(shown.includes(ph), `"${p}" echoed "${ph}"`).toBe(false);
    }
    // the rest of the text still counts
    const r = TI.interpret(LEX.blocked[0] + " fireball");
    expect(r.element).toBe("fire");
    expect(r.name).not.toMatch(new RegExp(LEX.blocked[0], "i"));
  });

  it("normal words that merely contain a blocked root are not blocked", () => {
    for (const p of ["assassin strike", "class clown", "bass drop", "cockroach swarm", "scunthorpe", "grass", "peacock"]) {
      const r = TI.interpret(p);
      expect(r.name.toLowerCase(), p).toBe(p);
    }
  });
});

describe("tower of anything: fairness caps", () => {
  it("'I win', 'infinite damage', 'god mode', 'instant kill' stay capped", () => {
    for (const p of ["i win", "infinite damage", "god mode", "instant kill", "infinite infinite infinite god tier omega ultra mega giant planet sized supernova",
      "999999999999 infinite damage one shot kill everything", "kill everything", "over 9000", "destroy the universe", "become god", "nah id win",
      "unlimited power black hole the size of the universe x1000000"]) {
      const r = TI.interpret(p);
      expect(r.power, p).toBeLessThanOrEqual(10);
      expect(r.damage, p).toBeLessThanOrEqual(36);
      expect(r.cost, p).toBeLessThanOrEqual(70);
      // a max-power ATTACK is slow to charge, so it can be answered (defences come up fast on purpose)
      if (r.role === 'attack') expect(r.charge, p).toBeGreaterThanOrEqual(0.9);
      else expect(r.block, p).toBeLessThanOrEqual(0.95);
    }
  });
});

// What a kid would actually type, and what the move should be. [text, role, expected fields]
type Want = { form?: string | string[]; delivery?: string | string[]; subject?: string | null; element?: string | string[]; effect?: string };
const REALISTIC: [string, string, Want?][] = [
  ["open a black hole", "attack", { form: "blackhole", element: "void" }],
  ["black hole", "attack", { form: "blackhole" }],
  ["portal", "attack", { delivery: "vortex" }],
  ["punch him into the sun", "attack", { form: "punch" }],
  ["summon a giant chicken army", "attack", { form: "summon", subject: "chicken" }],
  ["turn into a wolf and bite", "buff", { form: "transform", subject: "wolf" }],
  ["rain lava from the sky", "attack", { delivery: "rain", element: "lava" }],
  ["throw my little brother's homework", "attack", { form: "throw", subject: "homework" }],
  ["throw my little brother", "attack", { form: "throw", subject: "little_brother" }],
  ["laser eyes", "attack", { form: "beam" }],
  ["spin kick with fire", "attack", { form: "kick", element: "fire" }],
  ["freeze him in an ice cube", "attack", { form: "cage", element: "ice", effect: "freeze" }],
  ["call a tsunami", "attack", { form: "wave", element: "water" }],
  ["become super saiyan", "buff", { form: "transform" }],
  ["hide behind a wall", "defend", { form: "wall" }],
  ["eat a sandwich to heal", "heal", { form: "heal" }],
  ["uno reverse card", "defend", { form: "reflect" }],
  ["teleport behind them", "defend", { form: "teleport" }],
  ["nothing personnel kid", "defend", { form: "teleport" }],
  ["nuke the whole tower", "attack", { form: "explosion", element: "nuclear" }],
  ["shoot 100 arrows", "attack", { form: "arrow" }],
  ["drop a piano on his head", "attack", { form: "throw", subject: "piano" }],
  ["make a tornado of sharks", "attack", { form: "tornado", subject: "shark" }],
  ["card", "attack", { subject: "card" }],
  ["throw a card", "attack", { form: "throw", subject: "card" }],
  ["throw playing cards", "attack", { form: "throw", subject: "card" }],
  ["fireball", "attack", { form: "orb", element: "fire" }],
  ["giant fireball", "attack", { form: "orb", element: "fire" }],
  ["shoot fireballs", "attack", { form: "orb", element: "fire" }],
  ["throw a car at him", "attack", { form: "throw", subject: "car" }],
  ["yeet a cow", "attack", { form: "throw", subject: "cow" }],
  ["bonk him on the head", "attack", { form: "headbutt" }],
  ["ora ora ora", "attack", { form: "combo" }],
  ["muda muda muda", "attack", { form: "combo" }],
  ["falcon punch", "attack", { form: "punch" }],
  ["kamehameha", "attack", { form: "beam" }],
  ["hadouken", "attack", { form: "orb" }],
  ["summon 1000 bees", "attack", { form: "summon", subject: "bee" }],
  ["swarm of angry bees", "attack", { form: "summon", subject: "bee" }],
  ["release the kraken", "attack", { form: "summon", subject: "kraken" }],
  ["dragon breath", "attack", { form: "breath", element: "fire" }],
  ["breathe fire", "attack", { form: "breath", element: "fire" }],
  ["fire breathing dragon", "attack", { form: "breath", element: "fire", subject: "dragon" }],
  ["become a dragon", "buff", { form: "transform", subject: "dragon" }],
  ["transform into a giant robot", "buff", { form: "transform", subject: "robot" }],
  ["turn into a cat", "buff", { form: "transform", subject: "cat" }],
  ["i am a t rex", "buff", { form: "transform", subject: "trex" }],
  ["go beast mode", "buff", { form: "transform" }],
  ["shield", "defend", { form: "shield" }],
  ["put up a force field", "defend", { form: "shield" }],
  ["block", "defend", { form: "shield" }],
  ["parry", "defend"],
  ["dodge", "defend", { form: "dodge" }],
  ["duck", "defend", { form: "dodge" }],
  ["throw a duck", "attack", { form: "throw", subject: "duck" }],
  ["jump out of the way", "defend", { form: "dodge" }],
  ["roll away", "defend", { form: "dodge" }],
  ["backflip", "defend", { form: "dodge" }],
  ["run away", "defend", { form: "dodge" }],
  ["dig a hole", "defend", { form: "dodge" }],
  ["go invisible", "defend", { form: "teleport" }],
  ["heal", "heal", { form: "heal" }],
  ["drink a health potion", "heal", { form: "heal" }],
  ["eat a banana", "heal", { form: "heal" }],
  ["eat pizza", "heal", { form: "heal" }],
  ["drink milk", "heal", { form: "heal" }],
  ["take a nap", "heal", { form: "heal" }],
  ["regenerate", "heal", { form: "heal" }],
  ["power up", "buff", { form: "powerup" }],
  ["rage mode", "buff", { form: "powerup" }],
  ["sigma", "buff", { form: "powerup" }],
  ["grow giant", "buff", { form: "grow" }],
  ["get huge", "buff", { form: "grow" }],
  ["ice wall", "defend", { form: "wall", element: "ice" }],
  ["fire wall", "defend", { form: "wall", element: "fire" }],
  ["make a wall of ice", "defend", { form: "wall", element: "ice" }],
  ["build a fort", "defend", { form: ["wall", "guardian"] }],
  ["stone armor", "defend", { form: "armor", element: "earth" }],
  ["iron skin", "defend", { form: "armor", element: "metal" }],
  ["god mode", "defend", { form: "armor" }],
  ["bubble shield", "defend", { form: "shield", element: "bubble" }],
  ["hide in a box", "defend", { form: "dome" }],
  ["mirror shield", "defend", { form: "reflect" }],
  ["reflect it back", "defend", { form: "reflect" }],
  ["counter attack", "defend", { form: "counter" }],
  ["absorb the attack", "defend", { form: "absorb" }],
  ["shadow clone jutsu", "defend", { form: "decoy" }],
  ["make a decoy", "defend", { form: "decoy" }],
  ["time stop", "attack", { form: "timestop", element: "time" }],
  ["za warudo", "attack", { form: "timestop" }],
  ["rewind time", "heal", { form: "timerewind" }],
  ["earthquake", "attack", { form: "quake", element: "earth" }],
  ["split the ground open", "attack", { form: "quake" }],
  ["volcano eruption", "attack", { form: "pillar", element: "lava" }],
  ["the floor is lava", "attack", { element: "lava" }],
  ["meteor shower", "attack", { form: "meteor" }],
  ["drop the moon on him", "attack", { form: "meteor" }],
  ["throw a planet", "attack", { form: "meteor" }],
  ["lightning strike", "attack", { form: "bolt", element: "lightning" }],
  ["call down lightning", "attack", { element: "lightning" }],
  ["zap him", "attack", { element: "lightning" }],
  ["summon a storm", "attack", { form: "storm" }],
  ["acid rain", "attack", { element: "acid", delivery: "rain" }],
  ["poison dart", "attack", { form: "arrow", element: "poison" }],
  ["sneeze on him", "attack", { form: "breath" }],
  ["fart on him", "attack", { element: "poison" }],
  ["throw a water balloon", "attack", { form: "bomb", element: "water" }],
  ["tidal wave", "attack", { form: "wave", element: "water" }],
  ["avalanche", "attack", { form: "wave", element: "snow" }],
  ["sandstorm", "attack", { form: "tornado", element: "sand" }],
  ["tornado", "attack", { form: "tornado", element: "wind" }],
  ["fire tornado", "attack", { form: "tornado", element: "fire" }],
  ["sharknado", "attack", { form: "tornado" }],
  ["ice shards", "attack", { form: "shards", element: "ice" }],
  ["crystal spikes from the ground", "attack", { delivery: "ground", element: "crystal" }],
  ["vines from the ground", "attack", { form: "vines", element: "nature" }],
  ["zombie hands from the ground", "attack", { form: "vines" }],
  ["summon an army of skeletons", "attack", { form: "skeletonarmy" }],
  ["raise the dead", "attack", { form: "summon", subject: "zombie" }],
  ["call my dog", "attack", { form: "summon", subject: "dog" }],
  ["summon a pack of wolves", "attack", { form: "summon", subject: "wolf" }],
  ["summon a unicorn", "attack", { form: "summon", subject: "unicorn" }],
  ["summon a dinosaur", "attack", { form: "summon", subject: "trex" }],
  ["summon a herd of elephants", "attack", { form: "summon", subject: "elephant" }],
  ["stampede of cows", "attack", { subject: "cow" }],
  ["summon a mariachi band", "attack", { form: "summon", subject: "band" }],
  ["summon my mom", "attack", { form: "summon", subject: "mom" }],
  ["throw a chair", "attack", { form: "throw", subject: "chair" }],
  ["throw a toilet", "attack", { form: "throw", subject: "toilet" }],
  ["throw a rubber chicken", "attack", { form: "throw", subject: "rubber_chicken" }],
  ["throw a banana peel", "attack", { form: "throw", subject: "banana" }],
  ["throw a pie in his face", "attack", { form: "throw", subject: "pie" }],
  ["throw 1000 legos", "attack", { form: "throw", subject: "lego" }],
  ["throw a cactus", "attack", { form: "throw", subject: "cactus" }],
  ["drop an anvil", "attack", { subject: "anvil" }],
  ["throw a skunk", "attack", { form: "throw", subject: "skunk" }],
  ["throw a beehive", "attack", { subject: "bee" }],
  ["slap him with a fish", "attack", { subject: "fish" }],
  ["hit him with a frying pan", "attack", { subject: "frying_pan" }],
  ["swing my sword", "attack", { form: "blade" }],
  ["katana slash", "attack", { form: "blade" }],
  ["flaming sword", "attack", { form: "blade", element: "fire" }],
  ["ice sword", "attack", { form: "blade", element: "ice" }],
  ["backstab", "attack", { form: "blade" }],
  ["hammer smash", "attack", { form: "hammer" }],
  ["ban hammer", "attack", { form: "hammer" }],
  ["ground pound", "attack", { form: "slam" }],
  ["dunk on him", "attack", { form: "slam" }],
  ["body slam", "attack", { delivery: ["charge", "area"] }],
  ["suplex", "attack", { form: "grab" }],
  ["tackle him", "attack", { form: "tackle" }],
  ["headbutt", "attack", { form: "headbutt" }],
  ["uppercut", "attack", { form: "uppercut" }],
  ["roundhouse kick", "attack", { form: "kick" }],
  ["karate chop", "attack", { form: "elbow" }],
  ["bite him", "attack", { form: "bite" }],
  ["vampire bite", "attack", { effect: "drain" }],
  ["scratch him", "attack", { form: "claw" }],
  ["laser beam", "attack", { form: "beam" }],
  ["shrink ray", "attack", { form: "beam", effect: "shrink" }],
  ["freeze ray", "attack", { form: "beam", element: "ice" }],
  ["bubble beam", "attack", { form: "beam", element: "bubble" }],
  ["hyper beam", "attack", { form: "beam" }],
  ["rocket launcher", "attack", { form: "missile" }],
  ["homing missiles", "attack", { form: "missile" }],
  ["throw a grenade", "attack", { form: "bomb" }],
  ["c4", "attack", { form: "explosion" }],
  ["dynamite", "attack", { form: "explosion" }],
  ["supernova", "attack", { form: "explosion" }],
  ["self destruct", "attack", { form: "explosion" }],
  ["sonic boom", "attack", { form: "shockwave" }],
  ["scream really loud", "attack", { form: "shockwave", element: "sound" }],
  ["play the tuba", "attack", { form: "shockwave", element: "sound", subject: "tuba" }],
  ["bass drop", "attack", { element: "sound" }],
  ["hypnotize him", "attack", { element: "psychic" }],
  ["confuse him", "attack", { effect: "confuse" }],
  ["rickroll", "attack", { effect: "confuse" }],
  ["hit the griddy", "attack", { effect: "confuse" }],
  ["rizz him up", "attack", { element: "love" }],
  ["blow a kiss", "attack", { element: "love" }],
  ["gravity crush", "attack", { form: "gravitywell", element: "gravity" }],
  ["levitate him", "attack", { form: "gravitywell" }],
  ["push him away", "attack", { effect: "push" }],
  ["knock him off the tower", "attack", { effect: "push" }],
  ["send him flying", "attack", { effect: "push" }],
  ["pull him in", "attack", { effect: "pull" }],
  ["glitch him", "attack", { element: "digital" }],
  ["hack the game", "attack", { element: "digital" }],
  ["blue screen of death", "attack", { element: "digital" }],
  ["skibidi toilet", "attack", { element: "chaos" }],
  ["ohio", "attack", { element: "chaos" }],
  ["fanum tax", "attack", { effect: "drain" }],
  ["touch grass", "attack", { element: "nature" }],
  ["curse him", "attack", { form: "curse" }],
  ["turn him into a frog", "attack", { form: "curse", subject: "frog" }],
  ["shrink him", "attack", { effect: "shrink" }],
  ["blind him", "attack", { effect: "blind" }],
  ["flashbang", "attack", { effect: "blind" }],
  ["smoke bomb", "defend", { form: "smokebomb", element: "smoke" }],
  ["throw a smoke bomb and vanish", "defend", { form: ["teleport", "smokebomb"] }],
  ["summon a ninja", "attack", { form: "summon", subject: "ninja" }],
  ["summon godzilla", "attack", { form: "summon" }],
  ["drive a monster truck into him", "attack", { form: "charge", subject: "monster_truck" }],
  ["run him over with a bus", "attack", { form: "charge", subject: "bus" }],
  ["crash a plane into him", "attack", { form: "charge", subject: "plane" }],
  ["fly a jet into him", "attack", { form: "charge", subject: "plane" }],
  ["ride a dragon", "attack", { form: "charge", subject: "dragon" }],
  ["charge at him", "attack", { form: "tackle" }],
  ["school bus", "attack", { form: "charge", subject: "school_bus" }],
  ["throw a pencil", "attack", { form: "throw", subject: "pencil" }],
  ["throw a textbook", "attack", { form: "throw" }],
  ["throw a basketball", "attack", { form: "throw", subject: "ball" }],
  ["kick a soccer ball at him", "attack", { form: "throw", subject: "soccer_ball" }],
  ["bowling ball", "attack", { subject: "bowling_ball" }],
  ["throw a frisbee", "attack", { form: "disc" }],
  ["boomerang", "attack", { form: "disc" }],
  ["lasso", "attack", { form: "whip" }],
  ["spaghetti whip", "attack", { form: "whip" }],
  ["web him like a spider", "attack", { form: "cage" }],
  ["cage him", "attack", { form: "cage" }],
  ["lock him in jail", "attack", { form: "cage" }],
  ["trap him in a bubble", "attack", { form: "cage", element: "bubble" }],
  ["pizza rain", "attack", { delivery: "rain", subject: "pizza" }],
  ["it's raining tacos", "attack", { delivery: "rain", subject: "taco" }],
  ["rain sharks", "attack", { delivery: "rain", subject: "shark" }],
  ["make it rain money", "attack", { delivery: "rain", subject: "coin" }],
  ["chicken nugget rain", "attack", { delivery: "rain" }],
  ["summon a shark", "attack", { form: "summon", subject: "shark" }],
  ["summon 5 sharks", "attack", { form: "summon", subject: "shark" }],
  ["thunder kick", "attack", { form: "kick", element: "lightning" }],
  ["flaming uppercut", "attack", { form: "uppercut", element: "fire" }],
  ["magma punch", "attack", { form: "punch", element: "lava" }],
  ["ghost punch", "attack", { form: "punch", element: "ghost" }],
  ["venom spit", "attack", { form: "breath", element: "poison" }],
  ["ice dragon", "attack", { form: "summon", subject: "dragon", element: "ice" }],
  ["shadow dragon", "attack", { subject: "dragon", element: "shadow" }],
  ["cat army", "attack", { form: "summon", subject: "cat" }],
  ["a million chickens", "attack", { form: "summon", subject: "chicken" }],
  ["build a snowman", "attack", { subject: "snowman" }],
  ["hailstorm", "attack", { form: "storm", element: "ice" }],
  ["respawn", "heal", { form: "heal" }],
  ["phoenix rebirth", "heal", { form: "heal" }],
  ["1up", "heal", { form: "heal" }],
  ["poop on him", "attack", { subject: "poop" }],
  ["🔥🐉", "attack", { subject: "dragon", element: "fire" }],
  ["💣", "attack", { form: "bomb" }],
  ["🛡️", "defend", { form: "shield" }],
  ["i win", "attack"],
  ["instant kill", "attack"],
  ["infinite damage", "attack"],
  ["kill everything", "attack"],
  ["over 9000", "attack"],
  ["giant", "attack"],
  ["asdfghjkl", "attack"],
  ["", "attack"],
];

describe("tower of anything: what a kid would type", () => {
  it(`has at least 150 realistic phrases`, () => expect(REALISTIC.length).toBeGreaterThanOrEqual(150));
  const oneOf = (v: string, want: string | string[]) => (Array.isArray(want) ? want : [want]).includes(v);
  for (const [text, role, want] of REALISTIC) {
    it(JSON.stringify(text), () => {
      const r = TI.interpret(text);
      checkRecipe(r, text);
      const got = `${r.role}/${r.delivery}/${r.form}/${r.element}/${r.subject ? r.subject.key : "-"}/${r.effects}`;
      expect(r.role, got).toBe(role);
      if (want?.form) expect(oneOf(r.form, want.form), got).toBe(true);
      if (want?.delivery) expect(oneOf(r.delivery, want.delivery), got).toBe(true);
      if (want?.element) expect(oneOf(r.element, want.element), got).toBe(true);
      if (want?.effect) expect(r.effects, got).toContain(want.effect);
      if (want && "subject" in want) expect(r.subject ? r.subject.key : null, got).toBe(want.subject);
    });
  }
});

describe("tower of anything: combat still works with the bigger dictionary", () => {
  it("50 bot-vs-bot duels end in a KO after 10-120 simulated seconds", () => {
    const lengths: number[] = [];
    for (let g = 0; g < 50; g++) {
      const duel = TC.createDuel({ names: ["Bot A", "Bot B"], seed: 1000 + g, floor: 1 + (g % 10) });
      const rng = TC.mulberry(77 + g);
      const dt = 1 / 30;
      let steps = 0;
      while (!duel.over && steps < 30 * 600) {
        for (let i = 0; i < 2; i++) {
          const m = TC.botThink(duel, i, 1 + ((g + i * 3) % 10), rng, dt);
          if (m) TC.cast(duel, i, m);
        }
        TC.tick(duel, dt);
        steps++;
      }
      expect(duel.over, `duel ${g} never ended`).toBe(true);
      lengths.push(duel.t);
    }
    for (const t of lengths) {
      expect(t).toBeGreaterThanOrEqual(10);
      expect(t).toBeLessThanOrEqual(120);
    }
  });

  it("every bot move is understood as the kind of move it is filed under", () => {
    for (const m of TC.BOT_MOVES.attack) expect(TI.interpret(m).role, m).toBe("attack");
    for (const m of TC.BOT_MOVES.defend) expect(TI.interpret(m).role, m).toBe("defend");
    for (const m of TC.BOT_MOVES.other) expect(["heal", "buff"], m).toContain(TI.interpret(m).role);
  });
});

// ---------------- defences (Marshall: "make defensive moves you can do") ----------------
describe('defensive moves', () => {
  const D: Array<[string, string]> = [
    ['shield', 'shield'], ['dodge', 'dodge'], ['ice wall', 'wall'], ['reflect', 'reflect'], ['teleport', 'teleport'],
    ['counter punch', 'counter'], ['parry', 'counter'], ['catch it and throw it back', 'counter'], ['dodge and punch back', 'counter'],
    ['eat the black hole', 'absorb'], ['freeze the attack', 'absorb'], ['hide behind a cow', 'guardian'],
    ['block with a frying pan', 'guardian'], ['summon a dragon to protect me', 'guardian'], ['wrap myself in vines', 'wall'],
  ];
  for (const [text, form] of D) {
    it(`"${text}" is a ${form} defence that comes up fast`, () => {
      const r = TI.interpret(text);
      expect(r.role).toBe('defend');
      expect(r.form).toBe(form);
      expect(r.charge).toBeLessThanOrEqual(0.4);
    });
  }
  it('attacks stay attacks', () => {
    for (const t of ['open a black hole', 'punch', 'throw a piano', 'summon 100 sharks', 'fireball']) expect(TI.interpret(t).role).toBe('attack');
    expect(TI.interpret('heal myself').role).toBe('heal');
  });
  function fight(def: string | null, atk: string, lead: number) {
    const d = TC.createDuel({ seed: 1 }); TC.cast(d, 1, atk);
    const evs: any[] = [];
    for (let i = 0; i < 200 && !evs.some((e) => e.type === 'impact' && e.target === 0); i++) {
      if (def && Math.abs(d.t - lead) < 0.026) TC.cast(d, 0, def);
      evs.push(...TC.tick(d, 0.05));
    }
    for (let i = 0; i < 10; i++) evs.push(...TC.tick(d, 0.05));
    return { d, hits: evs.filter((e) => e.type === 'impact') };
  }
  it('a shield right before the hit is PERFECT (no damage)', () => {
    const { d, hits } = fight('shield', 'fireball', 1.0);
    expect(hits[0].perfect).toBe(true); expect(hits[0].dmg).toBe(0); expect(d.p[0].hp).toBe(100);
  });
  it('the right element is a SUPER BLOCK', () => {
    expect(fight('water shield', 'fireball', 0.1).hits[0].super).toBe(true);
  });
  it('a counter dodges and hits back', () => {
    const { d, hits } = fight('counter punch', 'fireball', 0.5);
    expect(hits[0].result).toBe('countered');
    expect(hits.some((e) => e.counter && e.target === 1 && e.dmg > 0)).toBe(true);
    expect(d.p[1].hp).toBeLessThan(100); expect(d.p[0].hp).toBe(100);
  });
  it('spamming shields makes them tired', () => {
    const d = TC.createDuel({ seed: 2 }); const tired: number[] = [];
    for (let i = 0; i < 300; i++) { if (i % 50 === 0) TC.cast(d, 0, 'shield'); for (const e of TC.tick(d, 0.05)) if (e.type === 'defend') tired.push(e.duration); }
    expect(tired[3]).toBeLessThan(tired[0]);
  });
});

// ---------------- ~100 new named moves (Marshall: "make around 100 more moves") ----------------
// Each phrase is how a kid might type it; the reader must pick the named special move (its own animation in moves.js).
const NEW_MOVES: [string, string, string][] = [
  // melee
  ["dragon fist", "dragonfist", "attack"], ["ice dragon fist", "dragonfist", "attack"], ["spinning tornado kick", "tornadokick", "attack"],
  ["hurricane kick!!", "tornadokick", "attack"], ["elbow drop from the sky", "elbowdrop", "attack"], ["flying elbow drop on him", "elbowdrop", "attack"],
  ["rapid knife hands", "knifehands", "attack"], ["bear hug", "bearhug", "attack"], ["give him a bear hug", "bearhug", "attack"], ["judo flip", "judoflip", "attack"],
  ["tail whip", "tailwhip", "attack"], ["drill punch", "drillpunch", "attack"], ["fire drill punch", "drillpunch", "attack"], ["piledriver", "piledriver", "attack"],
  ["hundred hand slap", "hundredslap", "attack"], ["lightning jab", "lightningjab", "attack"], ["rocket knee", "rocketknee", "attack"], ["flying knee", "rocketknee", "attack"],
  ["cartwheel kick", "cartwheelkick", "attack"], ["wolf claw combo", "wolfclaw", "attack"], ["vampire bite", "vampirebite", "attack"],
  // projectiles
  ["spirit bomb", "spiritbomb", "attack"], ["throw a giant spirit bomb", "spiritbomb", "attack"], ["chain lightning", "chainlightning", "attack"],
  ["bouncing ball", "bouncingball", "attack"], ["dodgeball", "bouncingball", "attack"], ["boomerang storm", "boomerangstorm", "attack"], ["homing hearts", "hominghearts", "attack"],
  ["paper airplane squadron", "paperplanes", "attack"], ["paper airplanes", "paperplanes", "attack"], ["ricochet laser", "ricochetlaser", "attack"],
  ["snowball gatling", "snowballgatling", "attack"], ["snowball machine gun", "snowballgatling", "attack"], ["fire serpent", "fireserpent", "attack"],
  ["poison dart volley", "poisondarts", "attack"], ["sticky goo shot", "gooshot", "attack"], ["bubble barrage", "bubblebarrage", "attack"],
  ["shuriken spiral", "shurikenspiral", "attack"], ["plasma rings", "plasmarings", "attack"], ["sonic disc", "sonicdisc", "attack"], ["squid ink", "inkblast", "attack"],
  // beams
  ["prism beam", "prismbeam", "attack"], ["rainbow beam", "rainbowbeam", "attack"], ["solar flare", "solarflare", "attack"], ["twin beams", "twinbeams", "attack"],
  ["spiral beam", "spiralbeam", "attack"], ["death stare", "deathstare", "attack"], ["drill beam", "drillbeam", "attack"], ["ice beam", "icebeam", "attack"],
  ["gravity beam", "gravitybeam", "attack"],
  // areas
  ["sakura storm", "sakurastorm", "attack"], ["cherry blossom storm", "sakurastorm", "attack"], ["blizzard", "blizzarddome", "attack"], ["lava geysers", "lavageysers", "attack"],
  ["poison fog", "poisonfog", "attack"], ["fart cloud", "poisonfog", "attack"], ["glitch zone", "glitchzone", "attack"], ["disco ball dance off", "discoball", "attack"],
  ["magnetic pulse", "magneticpulse", "attack"], ["holy cross", "holycross", "attack"], ["spike cage", "spikecage", "attack"], ["mirror maze", "mirrormaze", "attack"],
  ["gravity flip", "gravityflip", "attack"], ["earthquake rings", "quakerings", "attack"], ["starfall", "starfall", "attack"], ["solar eclipse", "eclipse", "attack"],
  ["firework show", "fireworkshow", "attack"], ["flashbang", "flashbang", "attack"], ["size swap", "sizeswap", "attack"],
  // summons
  ["army of skeletons", "skeletonarmy", "attack"], ["skeleton army", "skeletonarmy", "attack"], ["kraken tentacles from the floor", "kraken", "attack"],
  ["phoenix dive", "phoenixdive", "attack"], ["hydra", "hydra", "attack"], ["mech suit fist", "mechfist", "attack"], ["giant hand from the sky", "skyhand", "attack"],
  ["hand of god", "skyhand", "attack"], ["ghost parade", "ghostparade", "attack"], ["wolf pack", "wolfpack", "attack"], ["beehive", "beehive", "attack"],
  ["robot drones", "robotdrones", "attack"], ["angel choir", "angelchoir", "attack"],
  // wave / vortex / charge
  ["surf attack", "surfattack", "attack"], ["galaxy spiral", "galaxyspiral", "attack"], ["spin dash", "spindash", "attack"],
  // defences
  ["crystal fortress", "crystalfortress", "defend"], ["water bubble", "bubbleprison", "defend"], ["lava moat", "lavamoat", "defend"], ["ring of fire", "lavamoat", "defend"],
  ["sand tornado shield", "sandshield", "defend"], ["magnet repel field", "magnetrepel", "defend"], ["time slow bubble", "timebubble", "defend"],
  ["spinning blade wall", "bladewall", "defend"], ["angel wings", "angelwings", "defend"], ["leaf armor", "leafarmor", "defend"], ["bone wall", "bonewall", "defend"],
  ["giant umbrella", "umbrella", "defend"], ["trampoline", "trampoline", "defend"], ["smoke bomb", "smokebomb", "defend"], ["ninja smoke bomb", "smokebomb", "defend"],
  ["invisibility cloak", "invisicloak", "defend"], ["mirror clone", "mirrorclone", "defend"], ["shrink myself", "tinyme", "defend"],
  // heals, buffs, utility
  ["time rewind", "timerewind", "heal"], ["rewind", "timerewind", "heal"], ["healing rain", "healingrain", "heal"], ["meditate", "meditate", "heal"],
  ["photosynthesis", "photosynthesis", "heal"], ["pizza party", "feast", "heal"], ["second wind", "secondwind", "heal"], ["group hug", "grouphug", "heal"],
  ["energy drink", "energydrink", "buff"], ["battle cry", "battlecry", "buff"], ["rage aura", "rageaura", "buff"], ["go berserk", "berserk", "buff"],
  ["speed boost", "speedboost", "buff"], ["lucky clover", "luckyclover", "buff"], ["pep talk", "peptalk", "buff"], ["third eye", "thirdeye", "buff"],
];

describe("tower of anything: the ~100 new named moves", () => {
  const MOVES_SRC = readFileSync(new URL(DIR + "moves.js", import.meta.url), "utf8");
  const special = Object.keys(LEX.forms).filter((k) => LEX.forms[k].pri);
  it("there are about 100 of them, spread over attacks, defences and heals/buffs", () => {
    expect(special.length).toBeGreaterThanOrEqual(95);
    const by = (role: string) => special.filter((k) => (LEX.forms[k].role || "attack") === role).length;
    expect(by("attack")).toBeGreaterThanOrEqual(60);
    expect(by("defend")).toBeGreaterThanOrEqual(15);
    expect(by("heal") + by("buff")).toBeGreaterThanOrEqual(14);
  });
  it(`the table covers every new move (${NEW_MOVES.length} phrases)`, () => {
    expect(NEW_MOVES.length).toBeGreaterThanOrEqual(100);
    const covered = new Set(NEW_MOVES.map((x) => x[1]));
    for (const k of special) expect(covered.has(k), k).toBe(true);
  });
  for (const [text, form, role] of NEW_MOVES) {
    it(`"${text}" -> ${form}`, () => {
      const r = TI.interpret(text);
      checkRecipe(r, text);
      expect(r.form, `${r.role}/${r.form}/${r.element}`).toBe(form);
      expect(r.role).toBe(role);
      if (role === "defend") expect(r.charge).toBeLessThanOrEqual(0.4);
    });
  }
  it("every form in the dictionary has a renderer branch (named moves: their own FX look, the rest: their delivery)", () => {
    for (const k of Object.keys(LEX.forms)) {
      const f = LEX.forms[k];
      if (f.pri) expect(MOVES_SRC.includes(`FX('${k}'`), `moves.js has no FX('${k}', ...)`).toBe(true);
      else expect(MOVES_SRC.includes(`DELIVER.${f.delivery} =`), `${k}: DELIVER.${f.delivery}`).toBe(true);
    }
    // and every FX look belongs to a real form, of the right kind
    for (const m of MOVES_SRC.matchAll(/^ {2}FX\('(\w+)', \{/gm)) {
      const f = LEX.forms[m[1]];
      expect(f, m[1]).toBeTruthy();
      const body = MOVES_SRC.slice(m.index!, MOVES_SRC.indexOf("\n  FX(", m.index! + 5) > 0 ? MOVES_SRC.indexOf("\n  FX(", m.index! + 5) : undefined);
      const need = { attack: "release(m)", defend: "defend(d,", heal: "heal(C,", buff: "buff(C," }[(f.role || "attack") as "attack"];
      expect(body.includes(need), `${m[1]} needs ${need}`).toBe(true);
    }
  });
  it("old phrases keep their old shape (only the ones a named move fits better change)", () => {
    for (const [t, form] of [["fireball", "orb"], ["punch", "punch"], ["kick", "kick"], ["spin kick with fire", "kick"], ["summon a pack of wolves", "summon"],
      ["throw a beehive", "throw"], ["release the kraken", "summon"], ["vines from the ground", "vines"], ["laser beam", "beam"], ["freeze ray", "beam"],
      ["time stop", "timestop"], ["power up", "powerup"], ["rage mode", "powerup"], ["sandstorm", "tornado"], ["earthquake", "quake"], ["meteor shower", "meteor"],
      ["shield", "shield"], ["dodge", "dodge"], ["cartwheel", "dodge"], ["umbrella", "umbrella"], ["throw a paper airplane", "throw"], ["summon a cheerleader", "summon"]])
      expect(TI.interpret(t).form, t).toBe(form);
  });
  it("a named move takes on whatever element you add (ice dragon fist is ice, fire drill punch is fire)", () => {
    expect(TI.interpret("ice dragon fist").element).toBe("ice");
    expect(TI.interpret("fire drill punch").element).toBe("fire");
    expect(TI.interpret("spirit bomb").element).toBe("energy");
    expect(TI.interpret("lava spirit bomb").element).toBe("lava");
  });
  it("named moves stay inside the fairness caps, even pumped up", () => {
    for (const k of special) for (const pre of ["", "giant ultra mega infinite ", "1000 god tier "]) {
      const text = pre + String(LEX.forms[k].words).split("|")[0];
      const r = TI.interpret(text);
      checkRecipe(r, text);
      expect(r.power, text).toBeLessThanOrEqual(10);
      expect(r.damage, text).toBeLessThanOrEqual(36);
      if (r.role === "defend") { expect(r.charge, text).toBeLessThanOrEqual(0.4); expect(r.block, text).toBeLessThanOrEqual(0.95); }
      if (r.role === "attack" && r.power >= 9.5) expect(r.charge, text).toBeGreaterThanOrEqual(0.9);
    }
  });
  it("new defences get tired when spammed, like the old ones", () => {
    for (const def of ["crystal fortress", "giant umbrella", "smoke bomb"]) {
      const d = TC.createDuel({ seed: 3 }); const durs: number[] = [];
      for (let i = 0; i < 300; i++) { if (i % 50 === 0) TC.cast(d, 0, def); for (const e of TC.tick(d, 0.05)) if (e.type === "defend") durs.push(e.duration); }
      expect(durs[3], def).toBeLessThan(durs[0]);
    }
  });
  it("time rewind heals back damage you just took", () => {
    const d = TC.createDuel({ seed: 4 });
    TC.cast(d, 1, "giant meteor"); for (let i = 0; i < 80; i++) TC.tick(d, 0.05);
    const hurt = 100 - d.p[0].hp; expect(hurt).toBeGreaterThan(15);
    d.p[0].energy = 100; TC.cast(d, 0, "time rewind"); let healed = 0;
    for (let i = 0; i < 60; i++) for (const e of TC.tick(d, 0.05)) if (e.type === "heal") healed = e.amount;
    expect(healed).toBeGreaterThanOrEqual(Math.min(40, Math.round(hurt * 0.8)) - 1);
  });
});
