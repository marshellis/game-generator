// Hand Wizard: the hand-shape rules, the waves, and the camera privacy promises.
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
// @ts-expect-error plain JS module served to the browser
import { classify, CircleSpotter, SwipeSpotter, FlickSpotter, PushSpotter, SlashSpotter, Steady } from "../public/arcade/hand-wizard/gestures.js";
// @ts-expect-error plain JS module served to the browser
import { waveList, pickUpgrades, UPGRADES, TYPES, SPELLS, spellsEarned, toughness } from "../public/arcade/hand-wizard/waves.js";
// @ts-expect-error plain JS module served to the browser
import { SHAPES } from "../public/arcade/hand-wizard/hands.js";
// @ts-expect-error plain JS module served to the browser
import { TINT, POSE } from "../public/arcade/hand-wizard/symbols.js";
// @ts-expect-error plain JS module served to the browser
import { EVO, STAGES, SECRET, STRONG, WIDE, gains, canEvolve, grown, bossGrown, shapeOf, MOVES } from "../public/arcade/hand-wizard/evolve.js";
// @ts-expect-error plain JS module served to the browser
import { NAMES, shape } from "../public/arcade/hand-wizard/shapes.js";
// @ts-expect-error plain JS module served to the browser
import { ATTACKS, pickAttack } from "../public/arcade/hand-wizard/waves.js";
// @ts-expect-error plain JS module served to the browser
import { SONG } from "../public/arcade/hand-wizard/bossmusic.js";
import { CAMERA_GAMES, frameAllow, loadArcadeGames } from "../src/lib/arcade";

const DIR = path.resolve(__dirname, "../public/arcade/hand-wizard");
const read = (f: string) => fs.readFileSync(path.join(DIR, f), "utf8");

/** A simple hand: wrist at the origin, each finger straight (up) or curled, turned by `turn` radians. */
function hand(up: number[], turn = 0, thumb = false) {
  const pts = [{ x: 0, y: 0 }, { x: -3, y: 2 }, { x: -4, y: 4 }, ...(thumb ? [{ x: -6.5, y: 5.5 }, { x: -9, y: 7 }] : [{ x: -3, y: 6 }, { x: -1.5, y: 7.5 }])];
  up.forEach((u, i) => { const x = -2 + i * 1.4; for (const y of u ? [8, 11, 13, 15] : [8, 10, 8, 6]) pts.push({ x, y }); });
  return pts.map((p) => ({ x: p.x * Math.cos(turn) - p.y * Math.sin(turn), y: p.x * Math.sin(turn) + p.y * Math.cos(turn), z: 0 }));
}

describe("hand shapes", () => {
  const cases: [string, number[], boolean?][] = [["open", [1, 1, 1, 1]], ["fist", [0, 0, 0, 0]], ["peace", [1, 1, 0, 0]], ["point", [1, 0, 0, 0]], ["horns", [1, 0, 0, 1]], ["horns", [1, 0, 0, 1], true], ["gun", [1, 0, 0, 0], true], ["pinky", [0, 0, 0, 1]], ["pinky", [0, 0, 0, 1], true], ["fist", [0, 0, 0, 0], true], ["ok", [0, 1, 1, 1]], ["ok", [0, 1, 1, 1], true]];
  for (const [name, up, thumb] of cases) it(`${name} (thumb ${thumb ? "out" : "in"}) is recognised at any angle`, () => { for (let a = 0; a < 6.3; a += 0.5) expect(classify(hand(up, a, thumb))).toBe(name); });
  it("missing hands are 'none'", () => { expect(classify(null)).toBe("none"); expect(classify([])).toBe("none"); });
  it("one bad camera frame does not drop the shield", () => {
    const s = new Steady(80); s.push("fist", 0); expect(s.push("fist", 100)).toBe("fist"); expect(s.push("open", 133)).toBe("fist"); expect(s.push("fist", 166)).toBe("fist");
    s.push("open", 200); expect(s.push("open", 290)).toBe("open");
  });
});

describe("drawing a circle", () => {
  const draw = (f: (k: number) => [number, number], n = 40, ms = 1200) => { const c = new CircleSpotter(); let hit = 0; for (let i = 0; i <= n; i++) { const [x, y] = f(i / n); if (c.push(x, y, (i / n) * ms)) hit++; } return hit; };
  it("sees circles both ways, wobbly ones and ovals", () => {
    expect(draw((k) => [0.5 + 0.15 * Math.cos(k * 6.4), 0.5 + 0.15 * Math.sin(k * 6.4)])).toBe(1);
    expect(draw((k) => [0.5 + 0.15 * Math.cos(-k * 6.4), 0.5 + 0.15 * Math.sin(-k * 6.4)])).toBe(1);
    expect(draw((k) => { const r = 0.15 + 0.03 * Math.sin(k * 25); return [0.5 + r * Math.cos(k * 6.4), 0.5 + r * 0.75 * Math.sin(k * 6.4)]; })).toBe(1);
  });
  it("ignores straight swipes, zig-zags and a shaky still finger", () => {
    expect(draw((k) => [k, 0.5])).toBe(0);
    expect(draw((k) => [0.3 + 0.3 * Math.abs(((k * 4) % 2) - 1), 0.5 + k * 0.05])).toBe(0);
    expect(draw((k) => [0.5 + 0.01 * Math.sin(k * 90), 0.5 + 0.01 * Math.cos(k * 70)])).toBe(0);
  });
});

describe("swiping for a tornado", () => {
  const swipe = (dx: number, dy: number, ms: number) => { const s = new SwipeSpotter(); let out = 0; for (let i = 0; i <= 10; i++) out ||= s.push(0.3 + (dx * i) / 10, 0.5 + (dy * i) / 10, (ms * i) / 10); return out; };
  it("sees fast swipes and which way they went", () => { expect(swipe(0.6, 0.1, 250)).toBe(1); expect(swipe(-0.6, 0, 250)).toBe(-1); });
  it("ignores slow aiming, short flicks and up-down moves", () => { expect(swipe(0.6, 0, 1200)).toBe(0); expect(swipe(0.2, 0, 150)).toBe(0); expect(swipe(0.45, 0.7, 250)).toBe(0); });
});

describe("the fast hand moves", () => {
  const feed = (S: any, f: (k: number) => number[], ms: number, step = 33) => { const s = new S(); let out: any = null; const n = Math.max(2, Math.round(ms / step)); for (let i = 0; i <= n; i++) out ||= s.push(...f(i / n), (i / n) * ms); return out; };
  it("a flick up is -1 and down is 1, on slow cameras too; slow aiming and sideways swipes are neither", () => { for (const step of [33, 66]) { expect(feed(FlickSpotter, (k) => [0.5, 0.8 - k * 0.5], 220, step)).toBe(-1); expect(feed(FlickSpotter, (k) => [0.5, 0.3 + k * 0.5], 220, step)).toBe(1); } expect(feed(FlickSpotter, (k) => [0.5, 0.8 - k * 0.5], 1200)).toBeFalsy(); expect(feed(FlickSpotter, (k) => [0.2 + k * 0.7, 0.5 + k * 0.2], 220)).toBeFalsy(); });
  it("a punch at the camera counts; holding a shield, walking closer and waving do not", () => { expect(feed(PushSpotter, (k) => [0.5, 0.5, 0.1 + k * 0.05], 200)).toBe(true); expect(feed(PushSpotter, (k) => [0.5, 0.5, 0.1 + Math.sin(k * 40) * 0.01], 3000)).toBeFalsy(); expect(feed(PushSpotter, (k) => [0.5, 0.5, 0.1 + k * 0.08], 2500)).toBeFalsy(); expect(feed(PushSpotter, (k) => [0.2 + k * 0.6, 0.5, 0.1], 250)).toBeFalsy(); });
  it("a slash is straight and fast, and drawing a meteor circle of any size is never a slash", () => { const s = feed(SlashSpotter, (k) => [0.3 + k * 0.7, 0.7 - k * 0.3], 180); expect(s.a).toBeCloseTo(-0.405, 1); expect(feed(SlashSpotter, (k) => [0.3 + k * 0.7, 0.5], 1200)).toBeNull(); for (const r of [0.08, 0.15, 0.25, 0.35]) for (const ms of [500, 900, 1500]) expect(feed(SlashSpotter, (k) => [0.8 + r * Math.cos(k * 6.4), 0.5 + r * Math.sin(k * 6.4)], ms), `radius ${r}, ${ms} ms`).toBeNull(); });
});

describe("spells you unlock", () => {
  it("each has its own key, colour, hand picture and how-to, and every hand picture is read as the shape it shows", () => {
    expect(SPELLS.length).toBeGreaterThanOrEqual(16); expect(new Set(SPELLS.map((s: any) => s.key)).size).toBe(SPELLS.length); for (const s of SPELLS) { expect(TINT[s.id], s.id).toBeTruthy(); expect(POSE[s.id], s.id).toBeTruthy(); expect(s.cam.length).toBeGreaterThan(10); expect("epP23 ").not.toContain(s.key); }
    for (const [name, pts] of Object.entries<any>(SHAPES)) if (name !== "none") expect(classify(pts.map((p: any) => ({ ...p, z: 0 }))), name).toBe(name);
  });
  it("monsters get tougher with every spell, but not by much", () => { for (let k = 1; k <= SPELLS.length; k++) expect(toughness(k)).toBeGreaterThan(toughness(k - 1)); expect(toughness(6)).toBeCloseTo(1.33); expect(toughness(SPELLS.length)).toBeLessThan(1.6); });
  it("come one at a time as you beat monsters, the first within three waves", () => {
    expect(spellsEarned(0)).toBe(0); SPELLS.forEach((s: { need: number }, i: number) => { expect(spellsEarned(s.need - 1)).toBe(i); expect(spellsEarned(s.need)).toBe(i + 1); });
    expect(waveList(1).length + waveList(2).length + waveList(3).length).toBeGreaterThanOrEqual(SPELLS[0].need);
  });
});

describe("waves and powers", () => {
  it("every wave has known monsters, and a boss comes every 5", () => {
    for (let w = 1; w <= 30; w++) { const l = waveList(w); expect(l.length).toBeGreaterThan(3); expect(l.length).toBeLessThan(40); for (const e of l) expect(TYPES[e.type]).toBeTruthy(); expect(l.some((e: { type: string }) => TYPES[e.type].boss)).toBe(w % 5 === 0); }
  });
  it("offers three different powers and never a finished one", () => {
    const taken = Object.fromEntries(UPGRADES.slice(0, 7).map((u: { id: string; max: number }) => [u.id, u.max]));
    expect(pickUpgrades(taken)).toHaveLength(2); expect(new Set(pickUpgrades({}).map((u: { id: string }) => u.id)).size).toBe(3);
  });
});

describe("playing online", () => {
  const net = fs.readFileSync(path.resolve(__dirname, "../public/arcade/hand-wizard/online.js"), "utf8");
  it("sends hand shapes and positions, never the camera", () => { expect(net).not.toMatch(/video|getUserMedia|toDataURL|toBlob|ImageData|captureStream|RTCPeer/i); });
  it("shows other people's names as text, never as HTML", () => { expect(net).not.toMatch(/innerHTML/); });
});

describe("camera privacy", () => {
  it("only Hand Wizard's frame may ask for the camera, and nobody gets the microphone", () => {
    expect([...CAMERA_GAMES]).toEqual(["hand-wizard"]);
    for (const g of loadArcadeGames(path.resolve(__dirname, "../public/arcade"))) { expect(/camera/.test(frameAllow(g.slug))).toBe(g.slug === "hand-wizard"); expect(frameAllow(g.slug)).not.toMatch(/microphone/); }
  });
  it("the page may only talk to its own site, and asks for no sound", () => {
    expect(read("index.html")).toContain(`content="connect-src 'self' blob: data: wss://hand-wizard-server.fly.dev"`);
    expect(read("hands.js")).toContain("audio: false"); expect(read("hands.js")).not.toMatch(/MediaRecorder|toDataURL|toBlob/);
  });
  it("the hand-tracking library's usage logger stays switched off", () => {
    const lib = read("vendor/vision.mjs"); expect(lib).toContain("flush(t,e){this.j=[];t?.();return;"); expect(lib).not.toContain("odml.pa.googleapis.com");
  });
});

describe("evolving weapons", () => {
  const all = ["fire", "shield", "ice", "meteor", ...SPELLS.map((q: { id: string }) => q.id)];
  it("every weapon has ten stars, each with its own name, colours, 3D shape and attack", () => {
    expect(Object.keys(EVO).sort()).toEqual([...all].sort()); expect([STRONG.length, WIDE.length, STAGES, MOVES.length]).toEqual([11, 11, 10, 10]); expect(new Set(MOVES).size).toBe(10);
    for (const id of all) {
      const { names, look, shapes } = EVO[id]; expect(new Set(names).size, id).toBe(11); expect(look.length, id).toBe(10); expect(new Set(look.map((q: string[]) => q[1])).size, id).toBeGreaterThanOrEqual(9); expect(new Set(shapes).size, id).toBe(9);
      for (const [hi, lo] of look) { expect(hi).toMatch(/^#[0-9a-f]{6}$/); expect(lo).toMatch(/^(#[0-9a-f]{6}|rainbow)$/); }
      for (const q of shapes) expect(NAMES, `${id} ${q}`).toContain(q);
      expect(shapeOf(id, 1)).toBe(null); const said = [2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => gains(id, n)); expect(new Set(said).size, id).toBe(9); for (const t of said) expect(t).not.toMatch(/undefined|null/);
    }
    const names = all.flatMap((id) => EVO[id].names); expect(new Set(names).size).toBe(names.length);
  });
  it("every 3D shape builds, is the same size as the others and is light enough to draw many of", () => {
    for (const n of NAMES) { const q = shape(n); expect(q.boundingSphere.radius, n).toBeCloseTo(1.15, 1); expect(q.attributes.position.count, n).toBeLessThan(6000); expect(q.attributes.normal.count, n).toBe(q.attributes.position.count); expect([...q.attributes.position.array].every(Number.isFinite), n).toBe(true); }
  });
  it("each star is stronger than the last, the tenth by a lot, and monsters keep up only a little", () => {
    for (let n = 1; n < 10; n++) { expect(STRONG[n]).toBeGreaterThan(STRONG[n - 1]); expect(WIDE[n]).toBeGreaterThan(WIDE[n - 1]); }
    expect(STRONG[9]).toBeGreaterThan(STRONG[8] * 1.5); expect(grown({})).toBe(1); expect(grown({ fire: 10 })).toBeLessThan(STRONG[9]); expect(grown({ fire: 10 })).toBeGreaterThan(1);
    expect(bossGrown({})).toBe(1); expect(bossGrown({ fire: 10, ice: 2 })).toBeGreaterThan(3); expect(bossGrown({ fire: 10 })).toBeLessThan(STRONG[9] / 1.5);
  });
  it("the secret level 100 is far stronger than star 10, is never offered, and does not make monsters tougher", () => {
    expect(STRONG[SECRET - 1]).toBeGreaterThan(STRONG[STAGES - 1] * 3); const every = Object.fromEntries(all.map((id) => [id, SECRET])); expect(canEvolve(all, every)).toEqual([]); expect(grown(every)).toBe(1); expect(bossGrown(every)).toBe(bossGrown({ fire: 10 }));
    for (const id of all) { expect(EVO[id].names[SECRET - 1]).toMatch(/^Unknowable /); expect(EVO[id].shapes).toContain(shapeOf(id, SECRET)); }
    for (let n = 1; n < STAGES; n++) expect(canEvolve(["fire"], { fire: n })).toEqual(["fire"]);
  });
  it("offers the weapons you use most first, and never one that is fully grown", () => {
    expect(canEvolve(["fire", "ice", "gun"], { ice: 10 }, { gun: 3 })).toEqual(["gun", "fire"]); expect(canEvolve(["fire"], { fire: 10 })).toEqual([]);
  });
});

describe("boss attacks", () => {
  it("each boss has six attacks of its own, all with a warning and a way to beat them", () => {
    const names = Object.values(ATTACKS).flat().map((q: any) => q.name); expect(names.length).toBe(12); expect(new Set(names).size).toBe(12);
    for (const q of Object.values(ATTACKS).flat() as any[]) { expect(q.wind).toBeGreaterThanOrEqual(0.6); expect(q.tip.length).toBeGreaterThan(5); }
  });
  it("never repeats one of the last two, saves the biggest for when it is angry, and then does that first", () => {
    for (const type of ["king", "dragon"]) {
      const past: string[] = [], calm = new Set(); for (let i = 0; i < 300; i++) { const q = pickAttack(type, false, past); expect(q.angry).toBeFalsy(); expect(past.slice(-2)).not.toContain(q.id); past.push(q.id); calm.add(q.id); }
      expect(calm.size).toBe(5); expect(pickAttack(type, true, past).angry).toBe(true); const big = ATTACKS[type].find((q: any) => q.angry).id; past.push(big + "!"); expect(pickAttack(type, true, past).id).not.toBe(big);
    }
  });
});

describe("the final boss songs", () => {
  it("every tune fits its bars, never overlaps itself and stays in the song's key", () => {
    const key = new Set([2, 4, 5, 7, 9, 10, 0, 1]); // D minor, with the C sharp that pulls home
    for (const form of Object.values(SONG.FORM) as string[][]) for (const name of form) expect(SONG.PARTS[name === "a2" ? "a" : name]).toBeTruthy();
    for (const { chords, tune } of Object.values(SONG.PARTS) as { chords: [number, number[]][]; tune: number[][] }[]) {
      let end = 0; for (const [bar, at, long, note] of tune) { expect(bar).toBeLessThan(chords.length); expect(bar * 16 + at).toBeGreaterThanOrEqual(end); end = bar * 16 + at + long; expect(end).toBeLessThanOrEqual(chords.length * 16); expect(key.has(note % 12), `${bar}:${at} ${note}`).toBe(true); }
      for (const [bass, chord] of chords) for (const n of [bass, ...chord]) expect(key.has(n % 12)).toBe(true);
    }
  });
});

describe("the home screen", () => {
  it("every game has a cover picture", () => {
    const covers = [...read("index.html").matchAll(/class="gcard[^>]*><img src="\.\/(covers\/\w+\.webp)"/g)].map((m) => m[1]); expect(covers.length).toBe(9); for (const f of covers) expect(fs.statSync(path.join(DIR, f)).size).toBeGreaterThan(8000);
  });
});
