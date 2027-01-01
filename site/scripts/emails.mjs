// npm run emails                          every email the site writes, and whether a fresh reader found it clear. Exit 1 when one is not.
// npm run emails -- ask <name>            the question for a fresh reader: give it, as it is, to an agent that knows nothing of this work
// npm run emails -- record <name> <file>  its answer (the JSON), held against the email and kept in test/emails/readings.json
// An answer that says "not clear" is kept too, and the same words are not read again until they change: rewrite, don't ask around. docs/emails.md
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { runnerImport } from "vite";
import { define } from "../vite.shared.mjs";

const at = (p) => fileURLToPath(new URL(p, import.meta.url)), FILE = at("../test/emails/readings.json"), BACK = at("../test/emails/back.json");
const load = async (p) => (await runnerImport(at(p), { configFile: false, define, logLevel: "error" })).module;
const { answerTo, judge, left, openIn, question } = await load("../test/emails/reading.ts"), { LETTERS } = await load("../src/lib/letters.ts");
const stop = (why) => { console.error(why); process.exit(2); };
const readings = JSON.parse(fs.readFileSync(FILE, "utf8")), [what, name, file, by = "a fresh agent"] = process.argv.slice(2);
const open = openIn(fs.readFileSync(at("../src/lib/family/beta.ts"), "utf8")), stays = (n) => left(n, LETTERS[n], open);
const line = (n, v) => console.log(`${v.ok ? "CLEAR " : stays(n) ? "LEFT  " : v.unread ? "UNREAD" : "BACK  "}  ${n.padEnd(22)}${v.seconds === null ? "   - " : `${String(v.seconds).padStart(3)} s`}  ${v.why.join(" | ")}`);

if (!what) {
  const all = Object.entries(LETTERS).map(([n, l]) => [n, judge(l, readings[n])]);
  for (const [n, v] of all) line(n, v);
  process.exit(all.every(([n, v]) => v.ok || stays(n)) ? 0 : 1);
}
if (!["ask", "record"].includes(what)) stop("npm run emails [-- ask <name> | -- record <name> <answer file>]");
if (!Object.hasOwn(LETTERS, name ?? "")) stop(`No such email. There are: ${Object.keys(LETTERS).join(", ")}`);
const letter = LETTERS[name], now = judge(letter, readings[name]);
if (!now.unread) { line(name, now); stop(now.ok ? "These words have been read, and are clear." : "These words went back. Change them before somebody else reads them."); }
if (what === "ask") console.log(question(letter));
else {
  let said = null;
  try { const raw = fs.readFileSync(file, "utf8"); said = JSON.parse(raw.slice(raw.indexOf("{"), raw.lastIndexOf("}") + 1)); } catch { /* no answer */ }
  const answer = answerTo(letter, said);
  if (!answer) stop("That is no answer about this email (empty, not the JSON, for other words, or quoting words that are not in it). Nothing is recorded: ask another fresh reader.");
  const next = { ...readings, [name]: { ...answer, by, on: new Date().toISOString().slice(0, 10) } };
  fs.writeFileSync(FILE, JSON.stringify(Object.fromEntries(Object.keys(LETTERS).filter((n) => next[n]).map((n) => [n, next[n]])), null, 1) + "\n");
  const v = judge(letter, next[name]); line(name, v);
  if (!v.ok) fs.writeFileSync(BACK, JSON.stringify([...JSON.parse(fs.readFileSync(BACK, "utf8")), { name, code: answer.code, why: v.why.join(" | ") }], null, 1) + "\n"); process.exit(v.ok ? 0 : 1);
}
