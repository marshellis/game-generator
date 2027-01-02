// An email to a parent is released only when somebody fresh has read exactly those words and it was clear (docs/emails.md). On 2027-01-01 the first email
// a parent gets went live with the whole legal notice above its one link, and the owner had to send it back.
import { generateKeyPairSync } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it, vi } from "vitest";
import { NOTICE, WAIT_SEC } from "../src/lib/family/consent";
import { RESET_SEC } from "../src/lib/family/reset";
import { letter, LETTERS, write, type Letter, type LetterName } from "../src/lib/letters";
import { memoryKV } from "../src/lib/family/kv";
import * as mail from "../src/lib/mail";
import type { Mail } from "../src/lib/mail";
import { mailHtml } from "../src/lib/mail-html";
import { IDLE_MONTHS, NOTICE_DAYS } from "../src/lib/privacy/retention";
import { answerTo, codeOf, flaws, judge, LEFT, left, openIn, samples, seen, shown, went, type Reading } from "./emails/reading";
import backs from "./emails/back.json";
import readings from "./emails/readings.json";

const BETA = openIn(fs.readFileSync(new URL("../src/lib/family/beta.ts", import.meta.url), "utf8"));
const ROOT = fileURLToPath(new URL("..", import.meta.url)), names = Object.keys(LETTERS) as LetterName[], LINK = "https://games.marshellis.com/family#verify=a.b~c:d-e_f";
const files = ["src", "server"].flatMap((dir) => fs.readdirSync(ROOT + dir, { recursive: true }).map((f) => `${dir}/${String(f).split(path.sep).join("/")}`)).filter((f) => /\.([cm]?[jt]sx?|astro)$/.test(f)).map((f) => [f, fs.readFileSync(ROOT + f, "utf8")] as const);
const LOOK = [
  '<a style="color:#33479e">',
  '<a style="display:inline-block;padding:14px 24px;background:#ffd23f;color:#141c4a;border:2px solid #141c4a;border-radius:8px;font-weight:bold;text-decoration:none">',
  '<b>',
  '<li style="margin:0 0 8px">',
  '<p style="margin:0 0 16px">',
  '<p style="margin:0 0 20px;font-size:18px;font-weight:bold">',
  '<p style="margin:0 0 8px;font-size:13px;color:#46527f">',
  '<p style="margin:24px 0 0;font-size:13px;color:#46527f">',
  '<p style="margin:24px 0">',
  '<table role="presentation" width="100%" style="max-width:560px;border-collapse:collapse">',
  '<td style="padding:16px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;color:#141c4a;background:#ffffff">',
  '<tr>',
  '<ul style="margin:0 0 16px;padding-left:20px">',
];

describe("before a release", () => {
  it.each(names)("%s: a fresh reader read exactly these words, and there is one clear thing to do, or none", (name) => {
    const v = judge(LETTERS[name], (readings as Record<string, unknown>)[name]);
    if (left(name, LETTERS[name], BETA)) return expect(v.unread).toBeUndefined();   // read, went back, and may not be changed by us: see LEFT
    expect(v.why, `${name}: see docs/emails.md, and \`npm run emails\``).toEqual([]); expect(v.ok).toBe(true);
  });
  it("one email stays as it is though it went back: these words only, and only while the beta is closed", () => {
    const l = LETTERS.betaYes; expect(Object.keys(LEFT)).toEqual(["betaYes"]); expect(left("betaYes", l, false)).toBe(true); expect(left("betaYes", l, true)).toBe(false);
    expect(left("betaYes", { ...l, text: `${l.text}More.\n` }, false)).toBe(false); expect(left("betaAsk", l, false)).toBe(false); expect(left("toString", l, false)).toBe(false);
    const beta = fs.readFileSync(`${ROOT}src/lib/family/beta.ts`, "utf8"); expect(openIn(beta)).toBe(false); for (const src of ["", beta.replace("const OPEN = false;", "const OPEN = true;"), beta.replace("OPEN || inMemory()", "OPEN || process.env.BETA === \"1\" || inMemory()"), beta.replace("open() || (await", "true || (await")]) expect(openIn(src)).toBe(true);
  });
  it("no reading is kept for an email that is gone", () => { expect(Object.keys(readings).filter((n) => !names.includes(n as LetterName))).toEqual([]); });
  it("there is one way to send: a letter's name to mail.ts", async () => {
    // Another way out would be a new export of mail.ts, another name taken from it, or another file that signs requests to canopy. Each is written down here.
    expect(Object.keys(mail).sort()).toEqual(["askMail", "canopyMailer", "forgetMail", "mailer", "posting", "readMail", "setMailer"]);
    const taken = files.flatMap(([f, t]) => [...t.matchAll(/(?:import|export)\s+(?:type\s*(?=\{))?([^;"']*?)\s*from\s*["'][^"']*\/mail(?:\.\w+)?["']|import\(\s*[^)]*\/mail(?:\.\w+)?["'`]/g)].flatMap((m) => (m[1] ?? "*").replace(/[{}]/g, "").split(",").map((n) => `${n.trim()}`).filter(Boolean).filter((n) => !["mailer", "readMail", "askMail", "Post", "type Post"].includes(n)).map((n) => `${f}: ${n}`)));
    expect(taken).toEqual([]);
    const where = (re: RegExp) => files.filter(([, t]) => re.test(t)).map(([f]) => f).sort();
    expect(where(/\brequestToken\b/)).toEqual(["src/lib/mail.ts", "src/lib/report/canopy.ts"]); expect(where(/\bsigningKey\b/)).toEqual(["src/lib/mail.ts", "src/lib/report/canopy.ts", "src/lib/studio/canopy.ts", "src/pages/.well-known/jwks.json.ts", "src/pages/api/admin/canopy-report.ts"]); expect(where(/product\/v1\/mail/)).toEqual(["src/lib/mail.ts"]);
    expect(where(/["'][^"']*\/letters(\.\w+)?["']/)).toEqual(["src/lib/mail.ts"]); expect(where(/\bsetBetaOpen\b/)).toEqual(["src/lib/family/beta.ts"]);
    const sent: Mail[] = [], post = mail.posting(async (m) => !!sent.push(m));
    for (const own of [{ to: "a@b.c", subject: "x", text: "y" }, "no-such", "toString", undefined]) await expect(post("a@b.c", own as never)).rejects.toThrow("no such letter"); expect(sent).toEqual([]);
  });
  it.each(names)("%s: what leaves for canopy is word for word what was read, with its own link and any number of children", async (name) => {
    vi.stubEnv("CANOPY_SIGNING_KEY", generateKeyPairSync("ed25519").privateKey.export({ format: "der", type: "pkcs8" }).toString("base64"));
    const out: { subject: string; text: string; html: string }[] = [], kv = memoryKV(), net = vi.spyOn(globalThis, "fetch").mockImplementation(async (_, i) => { if (i?.body) out.push(JSON.parse(String(i.body))); return Response.json({ ready: true, status: "sent" }); });
    try {
      await mail.askMail(kv, generateKeyPairSync("ed25519").privateKey); await mail.readMail(kv, 1e12);
      const l = LETTERS[name], all = samples(l); for (const v of all) expect(await mail.mailer()!("a@b.c", name, v)).toBe(true);
      expect(out).toHaveLength(all.length);
      all.forEach((v, n) => { const { subject, text } = write(l, v); expect([out[n]!.subject, out[n]!.text]).toEqual([subject, text]); expect(shown(out[n]!.subject, out[n]!.html)).toBe(seen(l, v)); });
    } finally { net.mockRestore(); vi.unstubAllEnvs(); mail.forgetMail(); }
  });
  it("how an email looks is part of reading it: a change here means looking at one on a phone first, then writing the new look down", () => {
    const html = names.flatMap((n) => samples(LETTERS[n]).map((v) => { const m = write(LETTERS[n], v); return mailHtml(m.text, m.button); })).join("\n");
    expect([...new Set([...html.matchAll(/<[a-z][^>]*>/g)].map(([t]) => t.replace(/ href="[^"]*"/, "")))].sort()).toEqual(LOOK);
  });
  it("words cannot get in with the values", () => {
    for (const link of ["https://games.marshellis.com/family#verify=a\n\nAnd read this", "https://games.marshellis.com/family#yes=a", "https://evil.example/family#verify=a", "Please read all of this", undefined]) expect(() => letter("verify", { link })).toThrow("bad link");
    for (const date of ["today", "2027-01-01: and also", ""]) expect(() => letter("saidYes", { date })).toThrow("bad date");
    for (const born of [[], ["2014 and more"], [NaN]]) expect(() => letter("moreChildren", { link: LINK.replace("verify", "start"), born: born as never })).toThrow("bad born");
    expect(() => letter("verify", { link: LINK, note: "More words" } as never)).toThrow("no place for note"); expect(letter("verify", { link: LINK }).text).toContain(`\n${LINK}\n`);
  });
  it("a letter says what the code does", () => {
    expect(NOTICE_DAYS).toBe(30); expect(IDLE_MONTHS).toBe(12); expect(WAIT_SEC).toBe(7 * 86400); expect(RESET_SEC).toBe(3600);
    for (const n of NOTICE) for (const t of [letter("saidYes", { date: "2027-01-15" }), letter("verify", { link: LINK })]) expect(t.text).toContain(n);
  });
});

/** The best answer anybody could give about an email. */
const best = (l: Letter, over: Partial<Reading> = {}) => ({ code: codeOf(l), what: "An email", do: "Press it", press: l.button ?? "nothing", where: l.subject, also: [], clear: true, in_the_way: "", ...over });
const good: Letter = { asks: "button", link: "yes", subject: "Verify your account", button: "Verify", text: "Hello,\n\nOpen this link to verify your account:\n\n{link}\n\nThe link works for 7 days.\n" };

describe("what it sends back", () => {
  it("the email of 2027-01-01: the whole notice above the link, even if a reader liked it", () => {
    const wall: Letter = { asks: "button", link: "yes", subject: "Please say yes before your child joins Marshellis Games", button: "Read it and answer",
      text: `Hello,\n\nSomebody used this address to make a family account on https://games.marshellis.com. Before we save anything about your child, we need your yes:\n\n{notice}\n\nOur full privacy policy: https://games.marshellis.com/privacy\n\nTo say yes, open this link and agree there. It works for 7 days:\n{link}\n\nIf this was not you, or you do not agree, do nothing. We then delete this address after 7 days and will not write again.\n` };
    const v = judge(wall, best(wall)); expect(v.ok).toBe(false); expect(v.seconds).toBeGreaterThan(40); expect(v.why.join()).toMatch(/the button comes after \d+ seconds/);
    expect(judge(good, best(good))).toEqual({ ok: true, seconds: 5, why: [] });
  });
  it("one changed word, subject, button or purpose: read it again. An unchanged one: not", () => {
    const said = best(good); expect(judge({ ...good }, said).ok).toBe(true);
    for (const other of [{ text: good.text.replace("7 days", "8 days") }, { subject: "Verify your account now" }, { button: "Verify it" }]) expect(judge({ ...good, ...other }, said)).toMatchObject({ ok: false, unread: true });
    expect(judge({ ...good, asks: "nothing" }, said).ok).toBe(false);
  });
  it("a text put together from parts: a changed part is a changed email", () => {
    const l: Letter = { asks: "nothing", subject: "For your records", text: "Hello,\n\nThere is nothing to do.\n\n{notice}\n" }, said = best(l), was = NOTICE[0]!; expect(judge(l, said).ok).toBe(true);
    try { NOTICE[0] = `${was} And more.`; expect(judge(l, said)).toMatchObject({ ok: false, unread: true }); } finally { NOTICE[0] = was; }
    expect(judge(l, said).ok).toBe(true);
  });
  it("words that went back once stay back, whoever likes them later", () => {
    for (const b of backs) expect(b.code).toMatch(/^[0-9a-f]{16}$/);
    const l: Letter = { ...good, text: good.text.replace("7", "6") }, had = backs.length; expect(judge(l, best(l)).ok).toBe(true);
    try { backs.push({ name: "x", code: codeOf(l), why: "two links" }); expect(went(l)).toBe("two links"); expect(judge(l, best(l)).why.join()).toContain("went back before: two links"); expect(judge(l, undefined).unread).toBeUndefined(); } finally { backs.length = had; }
  });
  it("any number of children is timed, not only the two a reader gets", () => {
    const l: Letter = { ...good, text: "Hello,\n\nWe add:\n\n{born}\n\nOpen this:\n\n{link}\n" }; expect(flaws(l).join()).toMatch(/the button comes after \d\d seconds/); expect(flaws({ ...l, text: "Hello,\n\nOpen this:\n\n{link}\n\nWe add:\n\n{born}\n" })).toEqual([]);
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
