// Which games the shelves show. Everybody sees games up to 7+; a grown-up can add the 10+ and 13+ ones on /family, for a child or for this
// device (guests, and players without a family). For a child in a family it is also what they can PLAY (tooOld in
// game-state.ts); a guest who follows a link to an older game still gets it (docs/ages.md).
// The page is the same for everybody: styles/ages.css hides what the class on <html> does not allow, so nothing flashes by.
export const FOR_EVERYBODY = 7;
export const UP_TO = [7, 10, 13] as const;
export type UpTo = (typeof UP_TO)[number];
export const upTo = (v: unknown): UpTo => UP_TO.find((x) => x === v) ?? FOR_EVERYBODY;

/** The class a card for an older game carries. A game that does not say its age counts as the oldest. */
export const olderClass = (minAge: number | undefined): string => (minAge === undefined || minAge > 10 ? "older older-13" : minAge > FOR_EVERYBODY ? "older older-10" : "");
export const shownTo = (minAge: number | undefined, limit: UpTo): boolean => (minAge ?? 99) <= limit;

/** In this browser only: `device` is what a grown-up chose here, `now` is what the player of this moment gets. */
export const AGES_KEY = "mg_ages";
interface Kept { device: UpTo; now: UpTo }
export function readAges(s: Pick<Storage, "getItem">): Kept {
  try { const v = JSON.parse(s.getItem(AGES_KEY) ?? "{}"); return { device: upTo(v?.device), now: upTo(v?.now) }; } catch { return { device: FOR_EVERYBODY, now: FOR_EVERYBODY }; }
}
const write = (s: Pick<Storage, "setItem">, v: Kept) => { try { s.setItem(AGES_KEY, JSON.stringify(v)); } catch { /* storage blocked: the shelves stay at 7+ */ } };
/** A child in a family gets what their parent chose, wherever they sign in; anybody else gets what was chosen for this device. */
export function settle(s: Pick<Storage, "getItem" | "setItem">, me: { gamesUpTo?: number } | null): UpTo {
  const { device } = readAges(s), now = me?.gamesUpTo === undefined ? device : upTo(me.gamesUpTo);
  write(s, { device, now }); return now;
}
export function chooseForDevice(s: Pick<Storage, "getItem" | "setItem">, v: unknown): void { const { now } = readAges(s); write(s, { device: upTo(v), now }); }
/** Games the phone app leaves out because of what its age rating says it holds. */
export const tooOldForApp = (g: { notes: string[] }): boolean => g.notes.some((n) => /shoot|blood|scary|hunt/i.test(n));
