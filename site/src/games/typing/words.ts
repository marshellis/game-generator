// Which words you get. Words with the letters you find hard come up more often.
import BANK from "../../lib/family/bank/words";
import { need, type State } from "./stats";

// Short words for people who only know some of the keys yet.
const EASY = `a dad sad lad fad add all ask fall lass salad alas flask as
has had half hall gas glad glass flag lash dash flash shall hash sash salsa
he she see feel sell shell life like hide side said sea lead leaf idea field slide shield seed deal kid lid did hid ladle gale jade jig dig
red read ride rule sure fire hire use her far are hard girl fur rug huge juice jar rail real rush lure hurdle ruler grid
to too the that this there those other start store story tree route order short sort hot lot took good food foot tiger guitar outside gold toad road goat float
can on in nice once clean ocean dance chance candle corner circle cloud cold noodle count dragon engine lion thunder
me my man moon move love give have over never seven movie magic mice camera cave drive music silver clever
we way why yes you year yard yellow away windy wow snow show throw two tiny city story
be by big box baby bubble rabbit pup pop happy apple purple jump map people pepper paper problem robot bump pebble
quick quiz queen quiet quack fox six mix next extra zoo zero zebra lazy pizza prize puzzle dizzy buzz jazz fizz waxy
`.trim().split(/\s+/);

const byLevel = new Map<number, string[]>();
for (const part of BANK.split("# level ").slice(1)) {
  const [head, ...rest] = part.split("\n");
  byLevel.set(Number(head.trim()), rest.join(" ").trim().split(/\s+/).filter(Boolean));
}
/** The four word levels: grades 1-2, 3-4, 5-6 and 7-8. */
export const levelFor = (grade: number | null): 1 | 3 | 5 | 7 => ((g) => (g - ((g + 1) % 2)) as 1 | 3 | 5 | 7)(Math.max(1, Math.min(8, grade ?? 3)));
export const bank = (level: number): string[] => byLevel.get(level) ?? [];
export const ALL_WORDS: string[] = [...new Set([...EASY, ...[...byLevel.values()].flat()])];
export const madeOf = (keys: Set<string>, words = ALL_WORDS): string[] => words.filter((w) => [...w].every((c) => keys.has(c)));

/** Words for a game. `keys` limits them to letters already learned (ignored when that leaves too few to play with). */
export function pool(grade: number | null, keys: Set<string> | null): string[] {
  if (keys) { const mine = madeOf(keys).filter((w) => w.length > 1); if (mine.length >= 20) return mine; }
  const lv = levelFor(grade);
  return lv === 1 ? bank(1) : [...bank(lv), ...bank(lv - 2)];
}

/** How useful a word is to this player: 1 for any word, up to about 7 when it is full of letters they miss. */
export const weight = (s: State, w: string, focus: string[] = []): number =>
  1 + 6 * Math.max(...[...w].map((c) => need(s, c))) + (focus.some((k) => w.includes(k)) ? 12 : 0);

export function pickWords(s: State, from: string[], count: number, rnd: () => number, opts: { focus?: string[]; avoid?: (w: string) => boolean } = {}): string[] {
  let left = from.map((w) => ({ w, k: weight(s, w, opts.focus) }));
  const out: string[] = [];
  while (out.length < count && left.length) {
    const ok = opts.avoid ? left.filter((x) => !opts.avoid!(x.w)) : left;
    if (!ok.length) break;
    let r = rnd() * ok.reduce((t, x) => t + x.k, 0);
    const got = ok.find((x) => (r -= x.k) < 0) ?? ok[ok.length - 1];
    out.push(got.w); left = left.filter((x) => x !== got);
  }
  return out;
}
