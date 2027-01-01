// An email to a parent is released only when somebody fresh has read exactly those words and it was clear (docs/emails.md). On 2027-01-01 the first email
// a parent gets went live with the whole legal notice above its one link, and the owner had to send it back.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { NOTICE, WAIT_SEC } from "../src/lib/family/consent";
import { RESET_SEC } from "../src/lib/family/reset";
import { letter, LETTERS, write, type Letter, type LetterName } from "../src/lib/letters";
import { posting, type Mail } from "../src/lib/mail";
import { IDLE_MONTHS, NOTICE_DAYS } from "../src/lib/privacy/retention";
import { answerTo, codeOf, flaws, judge, LEFT, left, openIn, seen, type Reading } from "./emails/reading";
import readings from "./emails/readings.json";

const BETA = openIn(fs.readFileSync(new URL("../src/lib/family/beta.ts", import.meta.url), "utf8"));
const SRC = fileURLToPath(new URL("../src", import.meta.url)), names = Object.keys(LETTERS) as LetterName[], LINK = "https://games.marshellis.com/family#yes=a.b~c:d-e_f";
const files = fs.readdirSync(SRC, { recursive: true }).map(String).filter((f) => /\.(ts|js|mjs|astro)$/.test(f)).map((f) => [f.split(path.sep).join("/"), fs.readFileSync(path.join(SRC, f), "utf8")] as const);

describe("before a release", () => {
  it.each(names)("%s: a fresh reader read exactly these words, and there is one clear thing to do, or none", (name) => {
    const v = judge(LETTERS[name], (readings as Record<string, unknown>)[name]);
    if (left(name, LETTERS[name], BETA)) return expect(v.unread).toBeUndefined();   // read, went back, and may not be changed by us: see LEFT
    expect(v.why, `${name}: see docs/emails.md, and \`npm run emails\``).toEqual([]); expect(v.ok).toBe(true);
  });
  it("one email stays as it is though it went back: these words only, and only while the beta is closed", () => {
    const l = LETTERS.betaYes; expect(Object.keys(LEFT)).toEqual(["betaYes"]); expect(left("betaYes", l, false)).toBe(true); expect(left("betaYes", l, true)).toBe(false);
    expect(left("betaYes", { ...l, text: `${l.text}More.\n` }, false)).toBe(false); expect(left("betaAsk", l, false)).toBe(false); expect(left("toString", l, false)).toBe(false);
    expect(openIn("const OPEN = false;\n")).toBe(false); for (const src of ["const OPEN = true;\n", "// const OPEN = false;\nconst OPEN = true;", ""]) expect(openIn(src)).toBe(true);
  });
  it("no reading is kept for an email that is gone", () => { expect(Object.keys(readings).filter((n) => !names.includes(n as LetterName))).toEqual([]); });
  it("every email there is goes through letters.ts: only mail.ts can send, and it takes a letter's name", async () => {
    const where = (re: RegExp) => files.filter(([, t]) => re.test(t)).map(([f]) => f);
    expect(where(/canopyMailer|product\/v1\/mail|\bposting\b|\bsetMailer\b/)).toEqual(["lib/mail.ts"]);
    expect(where(/["'][^"']*\/letters(\.ts)?["']/)).toEqual(["lib/mail.ts"]);
    const sent: Mail[] = [], post = posting(async (m) => !!sent.push(m));
    for (const own of [{ to: "a@b.c", subject: "x", text: "y" }, "no-such", "toString", undefined]) await expect(post("a@b.c", own as never)).rejects.toThrow("no such letter");
    await post("a@b.c", "passwordChanged"); expect(sent).toEqual([{ to: "a@b.c", ...letter("passwordChanged") }]);
  });
  it("words cannot get in with the values", () => {
    for (const link of ["https://games.marshellis.com/family#yes=a\n\nAnd read this", "https://evil.example/family#yes=a", "Please read all of this", undefined]) expect(() => letter("verify", { link })).toThrow("bad link");
    for (const date of ["today", "2027-01-01: and also", ""]) expect(() => letter("saidYes", { date })).toThrow("bad date");
    for (const born of [[], ["2014 and more"], [NaN]]) expect(() => letter("moreChildren", { link: LINK, born: born as never })).toThrow("bad born");
    expect(() => letter("verify", { link: LINK, note: "More words" } as never)).toThrow("no place for note"); expect(letter("verify", { link: LINK }).text).toContain(`\n${LINK}\n`);
  });
  it("a letter says what the code does", () => {
    expect(NOTICE_DAYS).toBe(30); expect(IDLE_MONTHS).toBe(12); expect(WAIT_SEC).toBe(7 * 86400); expect(RESET_SEC).toBe(3600);
    for (const n of NOTICE) expect(letter("saidYes", { date: "2027-01-15" }).text).toContain(n);
  });
});

/** The best answer anybody could give about an email. */
const best = (l: Letter, over: Partial<Reading> = {}) => ({ code: codeOf(l), what: "An email", do: "Press it", press: l.button ?? "nothing", where: l.subject, also: [], clear: true, in_the_way: "", ...over });
const good: Letter = { asks: "button", subject: "Verify your account", button: "Verify", text: "Hello,\n\nOpen this link to verify your account:\n\n{link}\n\nThe link works for 7 days.\n" };

describe("what it sends back", () => {
  it("the email of 2027-01-01: the whole notice above the link, even if a reader liked it", () => {
    const wall: Letter = { asks: "button", subject: "Please say yes before your child joins Marshellis Games", button: "Read it and answer",
      text: `Hello,\n\nSomebody used this address to make a family account on https://games.marshellis.com. Before we save anything about your child, we need your yes:\n\n{notice}\n\nOur full privacy policy: https://games.marshellis.com/privacy\n\nTo say yes, open this link and agree there. It works for 7 days:\n{link}\n\nIf this was not you, or you do not agree, do nothing. We then delete this address after 7 days and will not write again.\n` };
    const v = judge(wall, best(wall)); expect(v.ok).toBe(false); expect(v.seconds).toBeGreaterThan(40); expect(v.why.join()).toMatch(/the button comes after \d+ seconds/);
    expect(judge(good, best(good))).toEqual({ ok: true, seconds: 5, why: [] });
  });
  it("one changed word, subject, button or purpose: read it again. An unchanged one: not", () => {
    const said = best(good); expect(judge({ ...good }, said).ok).toBe(true);
    for (const other of [{ text: good.text.replace("7 days", "8 days") }, { subject: "Verify your account now" }, { button: "Verify it" }, { asks: "nothing" as const }]) expect(judge({ ...good, ...other }, said)).toMatchObject({ ok: false, unread: true });
  });
  it("a text put together from parts: a changed part is a changed email", () => {
    const l: Letter = { asks: "nothing", subject: "For your records", text: "Hello,\n\nThere is nothing to do.\n\n{notice}\n" }, said = best(l), was = NOTICE[0]!; expect(judge(l, said).ok).toBe(true);
    try { NOTICE[0] = `${was} And more.`; expect(judge(l, said)).toMatchObject({ ok: false, unread: true }); } finally { NOTICE[0] = was; }
    expect(judge(l, said).ok).toBe(true);
  });
  it("no answer, half an answer, or one about something else is no reading", () => {
    for (const a of [undefined, null, "", "sorry", {}, [], best(good, { code: "0".repeat(16) }), best(good, { what: " " }), best(good, { where: "words that are not in it" }), best(good, { where: '""' }), best(good, { also: "none" as never }), best(good, { clear: "yes" as never }), { ...best(good), in_the_way: undefined }]) {
      expect(answerTo(good, a)).toBeNull(); expect(judge(good, a)).toMatchObject({ ok: false, unread: true });
    }
  });
  it("a reader who was not sure, would press something else, saw more to do, or found out late", () => {
    for (const [over, why] of [[{ clear: false, in_the_way: "two links" }, "two links"], [{ press: "nothing" }, 'would press "nothing"'], [{ press: "Privacy policy" }, "Privacy policy"], [{ also: ["Tell your child"] }, "Tell your child"]] as const) {
      const v = judge(good, best(good, over as never)); expect(v.ok).toBe(false); expect(v.unread).toBeUndefined(); expect(v.why.join()).toContain(why);
    }
    const late: Letter = { asks: "nothing", subject: "News", text: `Hello,\n\n${"word ".repeat(57)}\n\nNothing to do.\n` }, said = (l: Letter) => judge(l, best(l, { where: "Nothing to do." }));
    expect(said(late)).toMatchObject({ ok: false, seconds: 17 }); expect(said({ ...late, text: late.text.replace("word ".repeat(8), "") })).toMatchObject({ ok: true, seconds: 15 });
  });
  it("an email with nothing to do: fine when the reader says nothing, and it may not hide a button", () => {
    const l: Letter = { asks: "nothing", subject: "Your password was changed", text: "Hello,\n\nIt was changed. There is nothing to do.\n" };
    expect(judge(l, best(l)).ok).toBe(true); expect(judge(l, best(l, { press: "Log in" })).ok).toBe(false);
    for (const bad of [{ ...l, button: "Go" }, { ...l, text: "Open this:\n\n{link}\n" }]) expect(flaws(bad)).toHaveLength(1);
  });
  it("two links to press, or none, is not one thing to do; a policy link at the foot is no second one", () => {
    expect(flaws({ ...good, text: `${good.text}\nOr this:\n\nhttps://games.marshellis.com/join\n` })[0]).toContain("it has 2"); expect(flaws({ ...good, text: "Go to our site.\n" })[0]).toContain("it has 0"); expect(flaws({ ...good, button: undefined })).toHaveLength(1);
    const foot = { ...good, text: `${good.text}\nPrivacy policy: https://games.marshellis.com/privacy\n` }; expect(judge(foot, best(foot)).ok).toBe(true); expect(seen(foot)).toContain("[ Verify ]"); expect(seen(foot)).not.toContain("sample");
  });
});
