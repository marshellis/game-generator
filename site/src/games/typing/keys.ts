// The keyboard, which finger presses what, and the order keys are taught in. Data only.
export type Finger = "lp" | "lr" | "lm" | "li" | "ri" | "rm" | "rr" | "rp" | "th";
export const FINGER_NAME: Record<Finger, string> = {
  lp: "left little finger", lr: "left ring finger", lm: "left middle finger", li: "left pointer finger",
  ri: "right pointer finger", rm: "right middle finger", rr: "right ring finger", rp: "right little finger", th: "thumb",
};
/** Where each finger rests. */
export const HOME: Record<Finger, string> = { lp: "a", lr: "s", lm: "d", li: "f", ri: "j", rm: "k", rr: "l", rp: ";", th: " " };

/** One row per keyboard row; `[key, finger]`. */
export const ROWS: [string, Finger][][] = [
  [["q", "lp"], ["w", "lr"], ["e", "lm"], ["r", "li"], ["t", "li"], ["y", "ri"], ["u", "ri"], ["i", "rm"], ["o", "rr"], ["p", "rp"]],
  [["a", "lp"], ["s", "lr"], ["d", "lm"], ["f", "li"], ["g", "li"], ["h", "ri"], ["j", "ri"], ["k", "rm"], ["l", "rr"], [";", "rp"], ["'", "rp"]],
  [["z", "lp"], ["x", "lr"], ["c", "lm"], ["v", "li"], ["b", "li"], ["n", "ri"], ["m", "ri"], [",", "rm"], [".", "rr"], ["?", "rp"]],
];
const FINGER = new Map<string, Finger>([...ROWS.flat(), [" ", "th"]]);
const ROW_OF = new Map(ROWS.flatMap((r, i) => r.map(([k]) => [k, i] as const)));

/** The physical key for a character, and whether Shift is held for it. */
export function keyFor(ch: string): { key: string; shift: boolean } {
  if (/[A-Z]/.test(ch)) return { key: ch.toLowerCase(), shift: true };
  return ch === "!" ? { key: "1", shift: true } : { key: ch, shift: ch === "?" };
}
export const fingerFor = (ch: string): Finger | undefined => FINGER.get(keyFor(ch).key);
/** Which Shift: the hand that is not pressing the letter. */
export const shiftSide = (ch: string): "left" | "right" => (fingerFor(ch)?.startsWith("l") ? "right" : "left");
export const keyName = (ch: string): string => (ch === " " ? "Space" : ch === ";" ? "; (semicolon)" : ch === "," ? ", (comma)" : ch === "." ? ". (period)" : ch === "'" ? "' (apostrophe)" : ch.toUpperCase());

/** "E is your left middle finger: from D, reach up." */
export function howTo(ch: string): string {
  const f = fingerFor(ch), { key, shift } = keyFor(ch);
  if (!f) return "";
  if (f === "th") return "Tap Space with either thumb.";
  const home = HOME[f], from = ROW_OF.get(home)!, to = ROW_OF.get(key)!;
  const move = key === home ? "it rests right there" : to < from ? `from ${home.toUpperCase()}, reach up` : to > from ? `from ${home.toUpperCase()}, reach down` : `from ${home.toUpperCase()}, reach sideways`;
  return `${keyName(key)} is your ${FINGER_NAME[f]}: ${move}.${shift ? ` Hold the ${shiftSide(ch)} Shift with your other hand.` : ""}`;
}

export interface Lesson { n: number; keys: string[]; title: string; tip: string }
const L = (keys: string, title: string, tip: string) => ({ keys: [...keys], title, tip });
export const LESSONS: Lesson[] = [
  L("fj", "F and J", "Feel the little bumps on F and J. Your pointer fingers live there, so you can find them without looking."),
  L("dk", "D and K", "Your middle fingers sit right next to your pointers."),
  L("sl", "S and L", "Ring fingers are the hardest to move alone. Go slowly."),
  L("a;", "A and ;", "Now all eight fingers have a home. This is called the home row."),
  L("gh", "G and H", "Your pointers reach in to the middle, then go straight back home."),
  L("ei", "E and I", "Middle fingers reach up. Keep the others resting on the home row."),
  L("ru", "R and U", "Pointer fingers reach up and come back."),
  L("to", "T and O", "You can type a lot of real words after this one."),
  L("nc", "N and C", "First reach down to the bottom row. Curl your finger, don't move your whole hand."),
  L("mv", "M and V", "Pointer fingers again, reaching down."),
  L("wy", "W and Y", "Y is the longest reach for your right pointer."),
  L("pb", "P and B", "B is a stretch for your left pointer."),
  L("qxz", "Q, X and Z", "The rare ones. Nearly the whole alphabet now!"),
  L(",.'", "Comma, period and apostrophe", "Now you can type real sentences."),
  L("", "Capital letters", "Hold Shift with one hand and press the letter with the other."),
].map((l, i) => ({ ...l, n: i + 1 }));
export const CAPITALS = LESSONS.length;
/** Every key taught up to and including lesson n. */
export const keysThrough = (n: number): Set<string> => new Set(LESSONS.filter((l) => l.n <= n).flatMap((l) => l.keys));

/** Warm-up patterns: each new key with its own home key. Never random letters, so they can't spell something rude. */
export function drills(n: number): string[] {
  const { keys } = LESSONS[n - 1];
  if (n === CAPITALS) return ["Fa", "Ja", "Dad", "Kim", "Sam", "Leo", "Ana", "Hal"];
  const isHome = (k: string) => Object.values(HOME).includes(k);
  const pat = (k: string, h: string) => [k + h, h + k, k + h + k, h + k + h];
  if (keys.every(isHome)) { const [a, b] = keys; return [a, b, ...pat(a, b), a + b, b + a]; }
  return keys.flatMap((k) => pat(k, HOME[fingerFor(k)!]));
}
