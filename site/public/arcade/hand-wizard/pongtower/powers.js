// Ping Pong Tower abilities: you carry one attack and one defence. Good hits fill their meters, clearing floors opens new ones. No drawing in here.
/** need = the floor you must have cleared. An attack goes off by itself on your next hard swing: its id is the trick the ball does (rules.js). */
export const ATTACKS = [
  { id: "fire", name: "Fireball", icon: "🔥", need: 0, text: "A super fast burning shot" },
  { id: "banana", name: "Banana Curve", icon: "🍌", need: 1, text: "The ball bends a mile" },
  { id: "thunder", name: "Thunder", icon: "⚡", need: 3, text: "Lightning freezes the other player" },
  { id: "ghost", name: "Ghost Ball", icon: "👻", need: 5, text: "The ball turns invisible" },
  { id: "twins", name: "Triple Trick", icon: "🎱", need: 8, text: "Three balls, only one is real" },
];
/** A defence goes off by itself when you are about to lose the ball. early = that many seconds before the ball arrives, if your paddle is too far away; save = after you missed it. */
export const DEFENCES = [
  { id: "wall", name: "Shield Wall", icon: "🛡️", need: 0, color: 0x50b0ff, text: "A wall stops a ball you missed", save: true },
  { id: "magnet", name: "Magnet", icon: "🧲", need: 2, color: 0xff5070, text: "Pulls your paddle to the ball", early: 0.18 },
  { id: "slow", name: "Slow Time", icon: "⏳", need: 4, color: 0xa0f0ff, text: "The ball slows down so you can get there", early: 0.45 },
  { id: "giant", name: "Giant Paddle", icon: "🏓", need: 6, color: 0xffb040, text: "A huge paddle until the point ends", early: 0.14 },
  { id: "back", name: "Payback", icon: "🔁", need: 10, color: 0xff60e0, text: "A ball you missed flies back as a smash", save: true },
];
export const POWERS = { attack: ATTACKS, defence: DEFENCES }, FREEZE = 0.45, CRAWL = 0.35, CRAWL_TIME = 0.9, GIANT = 2.6, LOST = 0.2;
/** The ability you picked, or the first one if that is still locked. */
export const chosen = (kind, id, top) => POWERS[kind].find((q) => q.id === id && q.need <= top) || POWERS[kind][0];
/** What opens when you clear floor n for the first time? */
export const opened = (n) => (n > 0 ? [...ATTACKS, ...DEFENCES].filter((q) => q.need === n) : []);
/** How much one hit fills the defence meter (full at 1). A block fills it more, so careful players get theirs too. */
export const guard = (kind) => (kind === "block" ? 0.14 : 0.1);
