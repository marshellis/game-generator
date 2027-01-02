// Every email the site writes, whole, in one place. Nothing else can be sent: `mailer()` (mail.ts) takes the name of a letter, never words of its own.
// A new or changed one needs a reading before it can be released: somebody fresh reads it as it arrives and says what it is and what to do, and the
// `test` check stays red until that answer is in test/emails/readings.json for exactly these words. How: docs/emails.md, `npm run emails`.
// Keep it so: no conditions and no joined-on words here. A letter that differs for some people is a letter of its own, so that it is read too.
import { BETA_TEXT, BETA_TEXT_ALONE } from "./family/beta";
import { NOTICE } from "./family/consent";

const SITE = "https://games.marshellis.com";
export interface Letter {
  subject: string; text: string;
  /** What the parent has to do: press the button, or nothing at all. The fresh reader must come to the same answer. */
  asks: "button" | "nothing";
  /** The words on the button: the link that stands on a line of its own in `text` (mail-html.ts). */
  button?: string;
  /** Which link `{link}` is: no other kind is taken. */
  link?: "verify" | "yes" | "start" | "reset" | "beta";
}
/** Long texts that somebody agreed to, word for word. Read when the letter is made: these files know each other. */
const WHOLE: Record<string, () => string> = {
  notice: () => NOTICE.join("\n\n"),
  beta: () => BETA_TEXT.map((t) => `- ${t}`).join("\n"),
  betaAlone: () => BETA_TEXT_ALONE.map((t) => `- ${t}`).join("\n"),
};
/** What may be filled in, and the only forms it may have: words cannot get into a letter this way. */
export interface Values { link?: string; date?: string; born?: number[] }
const FILL: { [K in keyof Required<Values>]: (v: NonNullable<Values[K]>, l: Letter) => string | null } = {
  link: (v, l) => (/^https:\/\/games\.marshellis\.com\/family#(\w+)=[\w~:.%-]+$/.exec(v)?.[1] === l.link ? v : null),
  date: (v) => (/^\d{4}-\d\d-\d\d$/.test(v) ? v : null),
  born: (v) => (v.length && v.every((y) => Number.isInteger(y) && y > 1900 && y < 2200) ? v.map((y) => `- a child born in ${y}`).join("\n") : null),
};

export const LETTERS = {
  /** Opening its link is the parent's yes (consent.ts `verify`), so the whole notice comes with it: in the small print, below the button. */
  verify: { asks: "button", link: "verify", subject: "Verify your Marshellis Games account", button: "Verify my account",
    text: `Hello,\n\nOpen this link to verify your family account on Marshellis Games and agree to the small print below:\n\n{link}\n\nThe link works for 7 days. If you did not sign up, ignore this email. We then delete your address after 7 days.\n\nThe small print:\n\nBy verifying, you say that you are a parent or guardian and agree to this. Until then we save nothing about your child.\n\n{notice}\n\nPrivacy policy: ${SITE}/privacy\n` },
  /** A family that is there already, asked again: nothing of theirs ends. */
  askedAgain: { asks: "button", link: "yes", subject: "Please check your family account on Marshellis Games", button: "Read it and answer",
    text: `Hello,\n\nPlease read what we save about your child, and tell us if it is OK:\n\n{link}\n\nThe link works for 7 days. Until you agree, everything you have goes on as before.\n\nPrivacy policy: ${SITE}/privacy\n` },
  /** The second email of "email plus": what they said yes to, whole, and how to take it back. */
  saidYes: { asks: "nothing", subject: "Your Marshellis Games family account is verified",
    text: `Hello,\n\nThank you, your family account is verified. There is nothing more you need to do. This email is for your records.\n\nYour family page: ${SITE}/family\n\nYou can take this back at any time: on that page, press "Take back my yes and delete everything", or write to privacy@marshellis.com. Write to us there too if it was not you who agreed.\n\nThis is what you agreed to on {date}:\n\n{notice}\n` },
  prepared: { asks: "button", link: "start", subject: "Your family account on Marshellis Games", button: "Choose a password",
    text: `Hello,\n\nWe were asked to prepare a family account for you on Marshellis Games.\n\nOpen this link to choose a password and start:\n\n{link}\n\nThe link works once, for 7 days. The page shows what we save about your child. We save nothing else about them until you agree there.\n\nIf you do not want this, ignore this email. We delete what is in it, and your address, after 7 days.\n\nPrivacy policy: ${SITE}/privacy\n` },
  preparedWithChildren: { asks: "button", link: "start", subject: "Your family account on Marshellis Games", button: "Choose a password",
    text: `Hello,\n\nWe were asked to prepare a family account for you on Marshellis Games. Open this link to choose a password and start:\n\n{link}\n\nThe account is for:\n\n{born}\n\nThe link works once, for 7 days. The page shows what we save about your child. We save nothing else about them until you agree there.\n\nIf you do not want this, ignore this email. We delete what is in it, and your address, after 7 days.\n\nPrivacy policy: ${SITE}/privacy\n` },
  moreChildren: { asks: "button", link: "start", subject: "Add children to your Marshellis Games family?", button: "See it and answer",
    text: `Hello,\n\nWe were asked to add children to your family account on Marshellis Games. Open this link to say yes:\n\n{link}\n\nWe were asked to add:\n\n{born}\n\nThe link works once, for 7 days. Nothing is added before you say yes.\n\nIf you do not want this, do nothing.\n` },
  newPassword: { asks: "button", link: "reset", subject: "A new password for Marshellis Games", button: "Choose a new password",
    text: `Hello,\n\nSomebody asked for a new password for the family account with this address on ${SITE}.\n\nTo choose one, open this link. It works once, for one hour:\n{link}\n\nIf this was not you, do nothing. Your password stays as it is.\n` },
  passwordChanged: { asks: "nothing", subject: "Your password was changed",
    text: `Hello,\n\nThe password of your family account on ${SITE} was just changed. If you did that, there is nothing more to do.\n\nIf this was not you, write to privacy@marshellis.com right away.\n` },
  betaAsk: { asks: "button", link: "beta", subject: "Please confirm: beta tester on Marshellis Games", button: "Read it and answer",
    text: `Hello,\n\nYou asked to be a beta tester on Marshellis Games. To agree, open this link and press the button there:\n\n{link}\n\nThe link works for 7 days. That page shows everything you would agree to, and it is below too.\n\nIf this was not you, or you do not agree, do nothing. Nothing changes then.\n\nThis is what you would agree to:\n\n{beta}\n\nOur full privacy policy: ${SITE}/privacy\n` },
  betaAskAlone: { asks: "button", link: "beta", subject: "Please confirm: beta tester on Marshellis Games", button: "Read it and answer",
    text: `Hello,\n\nYou asked to be a beta tester on Marshellis Games. To agree, open this link and press the button there:\n\n{link}\n\nThe link works for 7 days. That page shows everything you would agree to, and it is below too.\n\nIf this was not you, or you do not agree, do nothing. Nothing changes then.\n\nThis is what you would agree to:\n\n{betaAlone}\n\nOur full privacy policy: ${SITE}/privacy\n` },
  betaYes: { asks: "nothing", subject: "You are a beta tester on Marshellis Games",
    text: `Hello,\n\nThank you. On {date} you agreed to this for your family:\n\n{beta}\n\nYou can stop at any time. Log in at ${SITE}/family and press "Stop being a beta tester". You lose nothing by it. To delete everything we keep about your family, press "Take back my yes and delete everything" there, or write to privacy@marshellis.com.\n\nIf you did not agree to this, press the same button, or write to us at that address.\n` },
  betaYesAlone: { asks: "nothing", subject: "You are a beta tester on Marshellis Games",
    text: `Hello,\n\nThank you, you are a beta tester now. There is nothing more you need to do. This email is for your records.\n\nYou can stop at any time. Log in at ${SITE}/family and press "Stop being a beta tester". You lose nothing by it. To delete everything we keep about you, press "Take back my yes and delete everything" there, or write to privacy@marshellis.com.\n\nIf you did not agree to this, press the same button, or write to us at that address.\n\nOn {date} you agreed to this:\n\n{betaAlone}\n` },
  /** 30 days before the clean-up deletes a family nobody has used for 12 months (privacy/retention.ts). */
  unused: { asks: "button", subject: "Your Marshellis Games family will be deleted in 30 days", button: "Log in and keep it",
    text: `Hello,\n\nNobody in your family has used Marshellis Games for 12 months, so we will delete the account and everything in it in 30 days.\n\nTo keep it, log in before then:\n\n${SITE}/family\n\nIf you do not want to keep it, do nothing. To delete it now, press "Take back my yes and delete everything" on that page.\n` },
} satisfies Record<string, Letter>;
export type LetterName = keyof typeof LETTERS;

/** One letter with its values filled in. Throws on a value that is missing, left over or not of its form: then nothing is sent. */
export function write(letter: Letter, values: Values = {}): { subject: string; text: string; button?: string } {
  const given = new Set(Object.keys(values));
  const text = letter.text.replace(/\{(\w+)\}/g, (_, name: string) => {
    if (Object.hasOwn(WHOLE, name)) return WHOLE[name]!();
    given.delete(name);
    const v = values[name as keyof Values], words = v === undefined || !Object.hasOwn(FILL, name) ? null : (FILL[name as keyof Values] as (v: unknown, l: Letter) => string | null)(v, letter);
    if (words === null) throw new Error(`letter: bad ${name}`);
    return words;
  });
  if (given.size) throw new Error(`letter: no place for ${[...given].join()}`);
  return { subject: letter.subject, text, ...(letter.button !== undefined && { button: letter.button }) };
}
export const letter = (name: LetterName, values?: Values) => {
  if (!Object.hasOwn(LETTERS, name)) throw new Error("letter: no such letter");
  return write(LETTERS[name], values);
};
