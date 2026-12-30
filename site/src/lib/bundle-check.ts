/**
 * The automatic check of a game's files before a person looks at them (docs/publishing.md): npm run check:bundle <folder>.
 *
 * It says two things. `refused`: a rule is broken, the files are not taken. `look`: a program cannot tell, so the reviewer opens that line.
 * It reads text, and text can be disguised, so it is NOT what keeps a player safe: that is the frame without an origin, the policy on the
 * game's files and the page's short list of what a game may ask for. This check keeps honest mistakes out and shows a reviewer where to look.
 * Plain types and node: imports only: Node runs this file as it is.
 */
import { missingLibraries } from "./arcade-libs.ts";
import { parseManifest } from "./arcade-manifest.ts";
import { releaseOf, type Files } from "./arcade-release.ts";

export interface Finding { rule: string; file: string; line?: number; why: string; /** The address, where that is what is wrong. */ what?: string }
export interface Report { /** The name of exactly these files. An approval is for this and nothing else. */ release: string; refused: Finding[]; look: Finding[] }

export const LIMITS = { files: 500, file: 10 * 1024 * 1024, all: 50 * 1024 * 1024 };
const TEXT = new Set(["html", "js", "mjs", "css", "json", "txt", "svg", "gltf", "fnt", "atlas"]);
const starts = (...b: number[]) => (f: Buffer) => b.every((x, i) => f[i] === x);
const tag = (s: string, at = 0) => (f: Buffer) => f.toString("latin1", at, at + s.length) === s;
/** A file must be what its name says: a picture that is really a page or a program is refused. */
const BINARY: Record<string, (f: Buffer) => boolean> = {
  png: starts(0x89, 0x50, 0x4e, 0x47), jpg: starts(0xff, 0xd8, 0xff), jpeg: starts(0xff, 0xd8, 0xff), gif: tag("GIF8"), webp: (f) => tag("RIFF")(f) && tag("WEBP", 8)(f),
  wav: (f) => tag("RIFF")(f) && tag("WAVE", 8)(f), ogg: tag("OggS"), m4a: tag("ftyp", 4), mp3: (f) => tag("ID3")(f) || (f[0] === 0xff && (f[1] & 0xe0) === 0xe0),
  woff: tag("wOFF"), woff2: tag("wOF2"), ttf: starts(0, 1, 0, 0), glb: tag("glTF"), wasm: starts(0, 0x61, 0x73, 0x6d),
};

/** The studio takes these one at a time, before there is a game around them (lib/studio/assets.ts). */
export const isWhatItSays = (path: string, f: Buffer): boolean => !!BINARY[ext(path)]?.(f);

type Rule = [rule: string, pattern: RegExp, why: string];
/** Quoted, or in url(): an address the game would use, not one in a comment. The names w3.org gives to SVG and XML are not addresses. */
const OUTSIDE = /(?:["'`]|url\()\s*(?:(?:https?|wss?|ftp):)?\/\/(?!www\.w3\.org\/)[a-z0-9\[][^\s"'`)]*/gi;
const REFUSE: Rule[] = [
  ["outside-address", OUTSIDE, "loads from or links to another site; everything the game needs must be in its folder"],
  ["code-from-text", /\beval\s*\(|\bnew\s+Function\b|\bset(?:Timeout|Interval)\s*\(\s*["'`]/g, "runs text as code"],
  ["player-to-player", /\b(?:webkit|moz)?RTC(?:PeerConnection|DataChannel)\b|\bWebTransport\b/g, "connects to another player directly, which shows each the other's address"],
  ["background-code", /\bserviceWorker\b|\bSharedWorker\b/g, "leaves code behind in the browser"],
  ["own-storage", /\b(?:localStorage|sessionStorage|indexedDB)\b|\bdocument\s*\.\s*cookie\b|\bcaches\s*\.\s*open\b/g, "keeps its own storage, which it does not have here; use mg.save() and mg.load()"],
  ["leaves-the-page", /\bwindow\s*\.\s*open\s*\(|\b(?:top|parent)\s*\.\s*location\b|target\s*=\s*["']?_(?:blank|top|parent)|http-equiv\s*=\s*["']?refresh/gi, "opens or moves a page"],
  ["page-in-a-page", /<\s*(?:iframe|object|embed|frame|base|portal)\b|createElement\s*\(\s*["'`](?:iframe|object|embed|frame|base|portal)\b/gi, "puts another page inside the game, or moves its addresses"],
  ["device", /\bgetUserMedia\b|\bgetDisplayMedia\b|\bnavigator\s*\.\s*(?:geolocation|bluetooth|usb|serial|hid|contacts|clipboard|credentials|sendBeacon)\b/g, "asks for the camera, the place, the clipboard or a device"],
  ["asks-for-secrets", /type\s*=\s*["']?(?:password|email|tel)\b|autocomplete\s*=\s*["']?(?:cc-|email|tel|name|street|current-password)|<\s*form\b[^>]*\baction\b/gi, "asks a player for a password, a card or how to reach them"],
];
const LOOK: Rule[] = [
  ["typing", /<\s*(?:textarea|input(?![^>]*type\s*=\s*["']?(?:range|checkbox|radio|button|color)))\b|contenteditable|createElement\s*\(\s*["'`](?:input|textarea)|\bprompt\s*\(/gi, "a place to type: no names and no chat"],
  ["money", /\b(?:buy now|purchase|paypal|stripe|credit card|in-app|usd|real money)\b|[$€£]\s?\d/gi, "sounds like buying something with money"],
  ["chance", /\b(?:loot ?box|gacha|mystery (?:box|egg|pack)|lucky (?:spin|wheel)|jackpot|slot machine)\b/gi, "a random reward: free, with its odds shown, and named in \"rewards\""],
  ["knows-where", /\b(?:location|document)\s*\.\s*(?:href|pathname|URL|documentURI|baseURI|referrer)\b/g, "reads its own address: it could behave otherwise while somebody checks it"],
  ["disguised", /(?:\\x[0-9a-f]{2}){6}|(?:\\u00[0-9a-f]{2}){6}|\bfromCharCode\b|\batob\s*\(|\[\s*(["'`])[^"'`]*\1\s*\+\s*["'`]/gi, "text put together so that it cannot be read"],
  ["address-in-text", /\b(?:https?|wss?):\/\/(?!www\.w3\.org\/)[^\s"'`)<]+/gi, "an address: only a comment?"],
];

const ext = (p: string) => (/\.([a-z0-9]+)$/i.exec(p)?.[1] ?? "").toLowerCase();
const PATH = /^(?:[A-Za-z0-9_][A-Za-z0-9_ .-]*\/){0,8}[A-Za-z0-9_][A-Za-z0-9_ .-]*$/;

/** `id`: the name of the game's folder. */
export function checkBundle(files: Files, id: string): Report {
  const refused: Finding[] = [], look: Finding[] = [], no = (rule: string, file: string, why: string, line?: number, what?: string) => { refused.push({ rule, file, why, ...(line && { line }), ...(what && { what }) }); };
  const texts = new Map<string, string>(), seen = new Set<string>(); let all = 0;
  if (files.size > LIMITS.files) no("too-many-files", "", `${files.size} files; at most ${LIMITS.files}`);
  for (const [p, f] of files) {
    all += f.length;
    if (f.length > LIMITS.file) no("too-big", p, `${(f.length / 1048576).toFixed(1)} MB; at most ${LIMITS.file / 1048576} MB a file`);
    if (!PATH.test(p)) no("file-name", p, "letters, digits, - _ . and spaces only, never hidden, never outside the folder");
    if (seen.has(p.toLowerCase())) no("file-name", p, "two files whose names differ only in capitals"); else seen.add(p.toLowerCase());
    const kind = ext(p);
    if (TEXT.has(kind)) {
      let t: string; try { t = new TextDecoder("utf-8", { fatal: true }).decode(f); } catch { no("not-what-it-says", p, "not readable text"); continue; }
      if (t.includes("\0")) no("not-what-it-says", p, "not readable text"); else texts.set(p, t);
    } else if (!BINARY[kind]) no("file-type", p, `a game has no use for ".${kind}" files here`);
    else if (!BINARY[kind](f)) no("not-what-it-says", p, `not a .${kind} file inside`);
  }
  if (all > LIMITS.all) no("too-big", "", `${(all / 1048576).toFixed(0)} MB in all; at most ${LIMITS.all / 1048576} MB`);

  for (const [p, t] of texts) {
    const line = (at: number) => t.slice(0, at).split("\n").length, used = new Set<number>();
    for (const [rule, re, why] of REFUSE) for (const m of t.matchAll(re)) { used.add(line(m.index)); no(rule, p, why, line(m.index), rule === "outside-address" ? m[0].slice(0, 120) : undefined); }
    for (const [rule, re, why] of LOOK) for (const m of t.matchAll(re)) if (rule !== "address-in-text" || !used.has(line(m.index))) look.push({ rule, file: p, line: line(m.index), why });
    for (const src of missingLibraries(t)) no("no-such-library", p, `${src} is not one of the site's shared libraries`);
    if (ext(p) === "svg" && /<\s*(?:script|foreignObject)\b|\bon[a-z]+\s*=|javascript:/i.test(t)) no("code-in-a-picture", p, "a picture with code in it");
    const long = t.split("\n").findIndex((l) => l.length > 2000);
    if (long >= 0 && /^(?:html|m?js)$/.test(ext(p))) look.push({ rule: "squeezed", file: p, line: long + 1, why: "squeezed code that nobody can read: ask for the original" });
  }

  let raw: unknown; const manifest = texts.get("game.json");
  try { raw = JSON.parse(manifest ?? ""); } catch { no("game.json", "game.json", manifest === undefined ? "missing" : "not valid JSON"); }
  if (raw !== undefined) try {
    const b = parseManifest(raw, id), c = b.capabilities, mine = (why: string) => no("game.json", "game.json", why);
    if (b.schema !== 2) mine(`must be written in version 2 ("schema": 2)`);
    if (!b.isolated) mine(`must say "isolated": true`);
    if (c.camera || c.peer || c.connect.length || c.rooms.length) mine(`asks for a camera, a server or a room: a game from outside gets none of these`);
    if (b.rewards.purchases) mine("has purchases: there are none");
    if (b.rewards.random) look.push({ rule: "chance", file: "game.json", why: "says it has random rewards: free, and with its odds shown" });
    if (b.sharesBuildWith.length || b.retiredBoards.length || b.checks.bigFiles.length || b.checks.slow || b.checks.rounds !== "helper") mine(`asks for an exception ("checks", "sharesBuildWith" or "retiredBoards"): those are ours to give`);
    // The page types the code of a room for the players. A place to type in such a game would be a place to write to somebody.
    if (b.entries.some((e) => e.together)) for (const l of look.filter((x) => x.rule === "typing")) no("typing-online", l.file, "a game played with friends has no place to type: let them pick from buttons (the page itself asks for the code of a room)", l.line);
    const pages = new Set(b.entries.map((e) => e.path.split("#")[0]));
    for (const e of b.entries) {
      if (e.minAge === undefined) mine(`${e.slug}: "minAge" is missing`);
      if (!e.input.length || !e.phone) mine(`${e.slug}: say how it is played ("input") and whether it works on a phone ("phone")`);
      if (!e.controls) mine(`${e.slug}: "controls" is missing`);
      if (!e.cover) mine(`${e.slug}: "cover" is missing`); else if (!files.has(e.cover)) mine(`names "${e.cover}", which is not in the folder`);
    }
    for (const p of pages) {
      const t = texts.get(p);
      if (t === undefined) mine(`names "${p}", which is not in the folder`);
      else if (!/<script\s+src="\/arcade\/_sdk\/marshellis\.js"/.test(t) || !/<script\s+src="\/arcade\/_sdk\/rounds\.js"/.test(t)) no("learning-loop", p, "does not load /arcade/_sdk/marshellis.js and /arcade/_sdk/rounds.js");
    }
    if (![...texts].some(([p, t]) => /^(?:html|m?js)$/.test(ext(p)) && /\bMGRounds\s*\.\s*end\s*\(/.test(t))) no("learning-loop", "", "never says that a round ended (MGRounds.end())");
    for (const p of texts.keys()) if (ext(p) === "html" && !pages.has(p)) look.push({ rule: "extra-page", file: p, why: "a page that game.json does not name" });
  } catch (e) { no("game.json", "game.json", (e as Error).message); }
  return { release: releaseOf(files), refused, look };
}
