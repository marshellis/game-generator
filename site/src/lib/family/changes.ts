// One log of what changed for families, newest last: in the text parents agree to, in the studio's notice, in the terms, and on the site itself.
// Two readers. An ordinary parent is asked about a `family` line that has a `practice` (consent.ts). A beta tester (beta.ts) signed one agreement that
// names what is being tried, so a line about one of those things, or only about words, is shown to them on the family page and asks nothing.
export type Named = "studio" | "plays" | "friends" | "checks";
export interface Change {
  /** Of the text it is `in`: that text's own version. For `terms` and `site`: the day. */
  version: string;
  in: "family" | "studio" | "terms" | "site"; text: string;
  /** For a beta tester, who is told and not asked: when `text` speaks of agreeing. */
  told?: string;
  /** What it does with information about a child. Named: a thing the beta agreement names. "new": a new kind of information, a new use, or somebody new who
   *  gets it, that the agreement does NOT name: beta testers are asked too, once (16 CFR 312.5(a)(1)). Not sure? "new". Absent: words or a feature, nothing about information. */
  practice?: Named | "new";
}
export const PLAYS_SINCE = "2026-12-30e";
export const CHANGES: Change[] = [
  { version: PLAYS_SINCE, in: "family", practice: "plays", text: "A family that made a game here can see how it is played by everybody together: how often, for how long, and where players win or lose. If you agree, your child's plays are added to those totals. To count how many different people played, we scramble your child's account with a key we destroy after the week. Nobody can see who played.",
    told: "A family that made a game here can see how everybody together plays it: how often, for how long, and where players win or lose. Plays from your account are in those totals. Nobody can see who played." },
];

/** Every beta agreement there has been: what it named, and the studio notice whose substance it holds. A yes to an older one goes on covering what THAT one named. */
export const AGREEMENTS: Record<string, { names: Named[]; studio: string }> = {
  "2026-12-30": { names: ["studio", "plays", "friends", "checks"], studio: "2026-12-30d" },
};
export interface Beta {
  /** An owner invited them. They stay invited after leaving, so they can come back. */ invited: number;
  /** The email with the link went out. The link works for this moment only. */ asked?: number;
  /** `alone`: a grown-up signed for themself, not for children. It ends when a child joins the account. */ yes?: { ts: number; textVersion: string; alone?: true };
  /** Earlier yeses, and when they ended. `grew`: because a child joined. */ was?: { ts: number; textVersion: string; alone?: true; until: number; grew?: true }[];
}
type Has = { beta?: Beta };
export const inBeta = (p: Has): boolean => !!p.beta?.yes && Object.hasOwn(AGREEMENTS, p.beta.yes.textVersion);
const names = (p: Has) => (inBeta(p) ? AGREEMENTS[p.beta!.yes!.textVersion]!.names : []);
export const covers = (p: Has, c: Change): boolean => inBeta(p) && (!c.practice || (c.practice !== "new" && names(p).includes(c.practice)));
/** Does their beta yes carry them from the words of version `from` to those of `to`? Not when the log is silent about `to`: then nobody can say what changed, so we ask. */
export const carries = (p: Has, where: "family" | "studio", from: string, to: string): boolean => {
  const since = CHANGES.filter((c) => c.in === where && c.version > from);
  return inBeta(p) && since.some((c) => c.version === to) && since.every((c) => covers(p, c));
};
/** The studio's notice (studio/notice.ts): agreed to as it is today, or a beta tester whose agreement holds it. */
export const studioYes = (p: Has, agreedTo: string | undefined, now: string): boolean => {
  if (agreedTo === now) return true;
  if (!names(p).includes("studio")) return false;
  const beside = AGREEMENTS[p.beta!.yes!.textVersion]!.studio, from = agreedTo && agreedTo > beside ? agreedTo : beside;
  return from === now || carries(p, "studio", from, now);
};
/** For the family page: what changed since they became beta testers, newest first. */
export const lately = (p: Has, most = 5): { day: string; text: string }[] => {
  const from = inBeta(p) ? new Date(p.beta!.yes!.ts).toISOString().slice(0, 10) : "9999";
  return CHANGES.map((c) => ({ day: c.version.slice(0, 10), text: c.told ?? c.text })).filter((c) => c.day >= from).reverse().slice(0, most);
};
/** Features only beta testers have so far, by a name of our own. Take a name out and everybody has it. Never a way round a yes: what a feature keeps about a child is still asked for. */
export const FIRST: string[] = [];
export const mayTry = (p: Has | null, feature: string): boolean => !FIRST.includes(feature) || (!!p && inBeta(p));
