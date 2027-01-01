// Is this email clear? Somebody fresh reads it as it arrives and answers four questions; here the answer is held against the email itself. How long it takes
// is counted, not asked: the words up to the place where the reader knew, and up to the button. Used by `npm run emails` and by test/emails.test.ts.
import { createHash } from "node:crypto";
import { mailHtml } from "../../src/lib/mail-html";
import { write, type Letter, type Values } from "../../src/lib/letters";

/** A parent reads about four words a second, and gives an email like this a quarter of a minute. */
export const WORDS_A_SECOND = 4, MOST_SECONDS = 15;
export interface Reading { code: string; what: string; do: string; press: string; where: string; also: string[]; clear: boolean; in_the_way: string; by: string; on: string }
export const QUESTIONS = ["what", "do", "press", "where", "also", "clear", "in_the_way"] as const;
const SAMPLE: Required<Values> = { link: "https://games.marshellis.com/family#yes=sample", date: "2027-01-15", born: [2014, 2017] };

const plain = (s: string) => s.replace(/\s+/g, " ").trim(), count = (s: string) => plain(s).split(" ").filter(Boolean).length;
const bare = (s: string) => plain(s).replace(/^[\s"'“”‘’[\]]+|[\s"'“”‘’[\]]+$/g, "");
export const filled = (l: Letter) => write(l, Object.fromEntries(Object.entries(SAMPLE).filter(([k]) => l.text.includes(`{${k}}`))));

/** The email as a parent sees it, from the very HTML we send: the button as [ its words ], other links by their words. */
export function seen(l: Letter): string {
  const m = filled(l);
  const body = mailHtml(m.text, m.button)
    .replace(/<a [^>]*display:inline-block[^>]*>(.*?)<\/a>/g, "[ $1 ]").replace(/<li[^>]*>/g, "- ").replace(/<\/li>/g, "\n").replace(/<\/(p|ul)>/g, "\n\n")
    .replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/[ \t]*\n[ \t]*/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  return `Subject: ${m.subject}\n\n${body}`;
}
/** Changes with every word a parent gets, with the button, and with what we say the email is for. */
export const codeOf = (l: Letter) => createHash("sha256").update(JSON.stringify([l.asks, filled(l), seen(l)])).digest("hex").slice(0, 16);

const secondsTo = (text: string, words: string) => { const at = text.toLowerCase().indexOf(words.toLowerCase()); return at < 0 ? null : Math.ceil(count(text.slice(0, at + words.length)) / WORDS_A_SECOND); };
/** What is wrong with the email itself, whoever reads it. */
export function flaws(l: Letter): string[] {
  const out: string[] = [], buttons = [...seen(l).matchAll(/^\[ (.*) \]$/gm)];
  if (l.asks === "nothing") { if (l.button !== undefined || buttons.length || l.text.includes("{link}")) out.push("it says nothing is asked, and has a button or a link to answer"); return out; }
  if (!l.button || buttons.length !== 1) return [`one thing to do needs one button, and it has ${buttons.length}`];
  const sec = secondsTo(seen(l), buttons[0]![0])!;
  if (sec > MOST_SECONDS) out.push(`the button comes after ${sec} seconds of reading (most: ${MOST_SECONDS})`);
  return out;
}
/** Null: not an answer to these questions about this email, so nobody has read it yet. */
export function answerTo(l: Letter, x: unknown): Omit<Reading, "by" | "on"> | null {
  const a = x as Reading, said = (s: unknown) => typeof s === "string" && !!s.trim();
  if (!a || typeof a !== "object" || a.code !== codeOf(l) || ![a.what, a.do, a.press, a.where].every(said)) return null;
  if (!Array.isArray(a.also) || !a.also.every(said) || typeof a.clear !== "boolean" || typeof a.in_the_way !== "string") return null;
  if (!bare(a.where) || secondsTo(plain(seen(l)), bare(a.where)) === null) return null;
  return { code: a.code, what: a.what, do: a.do, press: a.press, where: a.where, also: a.also, clear: a.clear, in_the_way: a.in_the_way };
}
export interface Verdict { ok: boolean; seconds: number | null; why: string[]; unread?: true }
export function judge(l: Letter, reading: unknown): Verdict {
  const why = flaws(l), a = answerTo(l, reading);
  if (!a) return { ok: false, seconds: null, why: [...why, "nobody fresh has read exactly these words"], unread: true };
  const knew = secondsTo(plain(seen(l)), bare(a.where))!, seconds = Math.max(knew, l.asks === "button" && l.button ? secondsTo(plain(seen(l)), `[ ${l.button} ]`) ?? 0 : 0);
  const wanted = l.asks === "nothing" ? "nothing" : l.button ?? "", press = bare(a.press);
  if (press.toLowerCase() !== wanted.toLowerCase()) why.push(`the reader would press "${press}", not "${wanted}"`);
  if (a.also.length) why.push(`the reader saw more to do: ${a.also.join("; ")}`);
  if (!a.clear) why.push(`not clear to the reader: ${a.in_the_way || "no reason given"}`);
  if (knew > MOST_SECONDS) why.push(`the reader knew what to do after ${knew} seconds (most: ${MOST_SECONDS})`);
  return { ok: !why.length, seconds, why };
}

/** The one email that went back and is live as it was: the agreement in it, which only the owner changes, asks for something itself ("Please tell your child too"), and no words
 *  around it hide that from a reader. Only these exact words, and only while no real family can get them (`OPEN` in family/beta.ts). Not a way out for another email. */
export const LEFT: Record<string, string> = { betaYes: "889176e87e0478d2" };
export const left = (name: string, l: Letter, betaOpen: boolean) => !betaOpen && Object.hasOwn(LEFT, name) && LEFT[name] === codeOf(l);
/** Is the beta open to real families? From the code as it stands: the tests and our test copies open it for themselves. */
export const openIn = (betaSource: string) => !/^const OPEN = false;$/m.test(betaSource);

/** All that a fresh reader gets. It never says what we hope to hear. */
export const question = (l: Letter) => `You are a busy parent. The email below has just arrived on your phone. You know nothing about it but what it says.
Use no tools, open no files and look nothing up. Read it once, from the top, and answer with this JSON and nothing else:

{
  "code": "${codeOf(l)}",
  "what": "one sentence: what this email is",
  "do": "one sentence: what it wants you to do now, or that it wants nothing",
  "press": "the exact words on the button or link you would press to do that, or the word nothing",
  "where": "copied letter for letter from the email, 3 to 15 words: the first place that told you what to do, or that there is nothing to do",
  "also": ["anything else it asks every reader to do now. Not what you may do if something is wrong or you change your mind. [] if there is none"],
  "clear": true or false: was it plain at once that there is exactly this one thing to do, or nothing to do?,
  "in_the_way": "what made that harder to see, or an empty string"
}

A button is shown as [ its words ].

----- the email -----
From: Marshellis Games
${seen(l)}
----- end -----`;
