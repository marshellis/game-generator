/**
 * game.json: everything the site knows about a game, in the game's own folder.
 *
 * A BUNDLE is one folder under public/arcade: one set of files, one release. An ENTRY is one thing to play in it: one card, one page
 * (/arcade/<slug>/play) and its own boards. Most bundles have one entry; hand-wizard has eleven. Version 2 is written out below and in
 * public/arcade/README.md. A key it does not know is an error, and whatever a game does not declare it does not get: no camera, no boards,
 * no rooms, no other host. Version 1 (title, description, emoji, author, createdAt, tags) still loads, as a game that asks for nothing.
 *
 * The lists the site needs (boards, cameras, slugs, test exceptions) are read from here: there is no second place to edit.
 * Plain types only, no imports from the site: Node runs this file as it is (vite.shared.mjs).
 */
import fs from "node:fs";
import path from "node:path";

export const SHELVES = ["move", "sports", "racing", "jump", "party", "adventure", "think", "battle"] as const;
export type Shelf = (typeof SHELVES)[number];
/** How it can be played. "keys" is a keyboard or mouse; "pencil" is a stylus. */
export const INPUTS = ["camera", "keys", "tap", "pencil"] as const;
export type Input = (typeof INPUTS)[number];
export const AGES = [3, 5, 7, 10, 13] as const;
export type Order = "higher" | "lower";
export interface Players { min: number; /** Left out when nobody has counted. */ max?: number; online?: true; sameDevice?: true }
/** `pairs`: a co-op board, kept for two players together. */
export interface Board { id: string; order: Order; pairs?: true; /** What it is for, where a game has several: the trophy case shows it after the game's name. */ title?: string }

/** One thing to play: what a card and a play page show. */
export interface ArcadeGame {
  /** The address: /arcade/<slug>/play. */
  slug: string;
  /** The folder it lives in, and the file in it that starts it. */
  bundle: string; path: string;
  title: string; /** 60 characters or fewer. */ short: string; description: string; emoji: string; author: string;
  /** YYYY-MM-DD; drives the NEW badge. */
  createdAt: string;
  tags: string[];
  shelf?: Shelf; input: Input[]; players?: Players; phone?: "yes" | "no" | "unsure"; minAge?: number;
  /** What a parent wants to know first: "Scary", "Shooting". */
  notes: string[];
  controls?: string;
  /** A picture in the game's folder. */
  cover?: string;
  /** Plays online with friends through mg.playTogether(): how many, and the only words it may send (docs/online-rooms.md). */
  together?: Together;
  /** What its parts are called (levels, waves), for MGRounds.end({ won, at }): whoever made it sees by name where players lose. */
  stages?: string[];
  /** A page that leads to the other entries of its bundle. */
  collection: boolean;
  /** Its own boards; the first is the one "Challenge a friend" is about. */
  boards: Board[];
}
export interface Together { max: number; words: string[] }
export interface Capabilities {
  camera: boolean;
  /** Its own servers, as wss:// or https:// origins. */
  connect: string[];
  /** Rooms it may ask a signed game pass for. */
  rooms: string[];
  /** Talks straight to another player's browser (WebRTC). */
  peer: boolean;
}
/** Known exceptions the tests make for a bundle. */
export interface Checks { bigFiles: string[]; slow: boolean; rounds: "helper" | "sdk" | "none" }
export interface Bundle {
  id: string; schema: 1 | 2; engine: "web" | "unity" | "godot"; capabilities: Capabilities; entries: ArcadeGame[];
  /** Boards of a game that is gone: no new scores, but deleting a profile still deletes its old ones. */
  retiredBoards: string[];
  /** Other bundles whose files it uses. */
  sharesBuildWith: string[];
  /** Runs with no origin of its own: no storage, nothing another game could read (it saves through the page, mg.save()), and served from a
   *  release that never changes (arcade-release.ts). How a game from outside always runs. */
  isolated: boolean;
  /** An isolated game written for localStorage (_sdk/storage.js): the names of the keys it kept there before, `*` at the end for a family of them. */
  storage: string[] | null;
  /** Built in another repository: which, from which commit (null: nobody wrote it down), and what the built files were then (arcade-release.ts
   *  builtFiles). None: these files are the source. Written by `npm run label`. */
  source: { repo: string; commit: string | null; files: string } | null;
  rewards: { random: boolean; purchases: boolean };
  checks: Checks;
}

const DATE = /^\d{4}-\d{2}-\d{2}$/, SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const fail = (m: string): never => { throw new Error(m); };
type Obj = Record<string, unknown>;

function obj(v: unknown, where: string, keys?: readonly string[]): Obj {
  if (typeof v !== "object" || v === null || Array.isArray(v)) return fail(`${where} must be a JSON object`);
  if (keys) for (const k of Object.keys(v)) if (!keys.includes(k)) fail(`${where}: unknown key "${k}" (allowed: ${keys.join(", ")})`);
  return v as Obj;
}
function text(o: Obj, key: string, max = Infinity): string {
  const v = o[key];
  if (typeof v !== "string" || v.trim() === "") return fail(`"${key}" is required and must be a non-empty string`);
  if (v.length > max) fail(`"${key}" must be ${max} characters or fewer (it has ${v.length})`);
  return v;
}
const optional = (o: Obj, key: string, max?: number) => (o[key] === undefined ? undefined : text(o, key, max));
function flag(o: Obj, key: string): boolean {
  if (o[key] !== undefined && typeof o[key] !== "boolean") fail(`"${key}" must be true or false`);
  return o[key] === true;
}
function strings(o: Obj, key: string, ok: (s: string) => boolean = () => true, what = "strings"): string[] {
  const v = o[key] === undefined ? [] : o[key];
  if (!Array.isArray(v) || v.some((t) => typeof t !== "string" || !ok(t))) return fail(`"${key}" must be an array of ${what}`);
  if (new Set(v).size !== v.length) fail(`"${key}" lists something twice`);
  return v as string[];
}
function oneOf<T>(o: Obj, key: string, all: readonly T[]): T | undefined {
  if (o[key] !== undefined && !all.includes(o[key] as T)) fail(`"${key}" must be one of: ${all.join(", ")}`);
  return o[key] as T | undefined;
}
function date(o: Obj): string {
  const v = text(o, "createdAt");
  if (!DATE.test(v) || Number.isNaN(Date.parse(v))) fail(`"createdAt" must be a valid YYYY-MM-DD date (got "${v}")`);
  return v;
}
/** An address of another host with nothing after the name, and no wildcard. */
export const isOrigin = (s: string, protocols: string[]) => { try { const u = new URL(s); return protocols.includes(u.protocol) && s === `${u.protocol}//${u.host}` && !u.host.includes("*"); } catch { return false; } };
/** A path that stays inside the game's folder. */
const inside = (s: string) => /^[A-Za-z0-9_][A-Za-z0-9_./-]*$/.test(s) && !s.split("/").some((p) => p === "" || p.startsWith("."));
/** A bundle's boards carry its name, so no game can name another's. */
export const ownBoard = (bundle: string, id: string) => SLUG.test(id) && id.length <= 40 && (id === bundle || id.startsWith(`${bundle}-`));

function cut(s: string, max = 60): string {
  if (s.length <= max) return s;
  return s.slice(0, s.lastIndexOf(" ", max - 1)).replace(/[\s,;:—-]+$/, "") + "…";
}

function version1(m: Obj, id: string): Bundle {
  const g = { title: text(m, "title"), description: text(m, "description"), emoji: text(m, "emoji"), author: text(m, "author"), createdAt: date(m) };
  return {
    id, schema: 1, engine: "web", retiredBoards: [], sharesBuildWith: [], isolated: false, storage: null, source: null, rewards: { random: false, purchases: false },
    capabilities: { camera: false, connect: [], rooms: [], peer: false }, checks: { bigFiles: [], slow: false, rounds: "helper" },
    entries: [{ ...g, slug: id, bundle: id, path: "index.html", short: cut(g.description), tags: strings(m, "tags"), input: [], notes: [], collection: false, boards: [] }],
  };
}

const TOP = ["schema", "engine", "capabilities", "entries", "retiredBoards", "sharesBuildWith", "isolated", "storage", "source", "rewards", "checks"];
const ENTRY = ["slug", "path", "title", "short", "description", "emoji", "author", "createdAt", "tags", "shelf", "input", "players", "phone", "minAge", "notes", "controls", "cover", "collection", "boards", "together", "stages"];

function entry(raw: unknown, id: string, i: number): ArcadeGame {
  const e = obj(raw, `entries[${i}]`, ENTRY);
  const slug = text(e, "slug", 40), file = text(e, "path");
  if (!SLUG.test(slug)) fail(`"slug" must be lower-case words joined by "-" (got "${slug}")`);
  if (!inside(file.replace(/#[a-z0-9-]+$/, "")) || !/\.html(#[a-z0-9-]+)?$/.test(file)) fail(`"path" must be an .html file in the game's folder (got "${file}")`);
  const players = e.players === undefined ? undefined : obj(e.players, '"players"', ["min", "max", "online", "sameDevice"]);
  if (players) {
    const { min, max } = players as { min: number; max?: number };
    if (!Number.isInteger(min) || min < 1 || (max !== undefined && (!Number.isInteger(max) || max < min))) fail(`"players" needs whole numbers with 1 <= min <= max`);
  }
  const t = e.together === undefined ? undefined : obj(e.together, '"together"', ["max", "words"]);
  if (t) {
    if (!Number.isInteger(t.max) || (t.max as number) < 2 || (t.max as number) > 8) fail(`"together" needs "max": a whole number from 2 to 8`);
    if (!players || players.online !== true) fail(`"together" goes with "players": { "min": 1, "max": ${t.max}, "online": true }`);
  }
  // Whole words of the game: with single letters somebody could spell.
  const together = t && { max: t.max as number, words: strings(t, "words", (s) => /^[a-z][a-zA-Z0-9_-]{2,23}$/.test(s), "words of 3 to 24 letters, like \"jump\"") };
  if (together && together.words.length > 60) fail(`"words" has at most 60 words`);
  const stages = strings(e, "stages", (s) => s.trim() !== "" && s.length <= 30, "names of 30 letters or fewer");
  if (stages.length > 20) fail(`"stages" has at most 20 names`);
  const cover = optional(e, "cover");
  if (cover && !(inside(cover) && /\.(webp|png|jpg|svg)$/.test(cover))) fail(`"cover" must be a picture in the game's folder`);
  const listed = e.boards === undefined ? [] : e.boards;
  if (!Array.isArray(listed)) return fail(`"boards" must be an array`);
  const boards = listed.map((b) => {
    const o = obj(b, '"boards"', ["id", "order", "pairs", "title"]), board = text(o, "id");
    if (!ownBoard(id, board)) fail(`board "${board}" must be "${id}" or start with "${id}-"`);
    return { id: board, order: oneOf<Order>(o, "order", ["higher", "lower"]) ?? "higher", ...(flag(o, "pairs") && { pairs: true as const }), ...(o.title !== undefined && { title: text(o, "title", 40) }) };
  });
  return {
    slug, bundle: id, path: file, title: text(e, "title", 60), short: text(e, "short", 60), description: text(e, "description"), emoji: text(e, "emoji", 16), author: text(e, "author", 60),
    createdAt: date(e), tags: strings(e, "tags"), shelf: oneOf(e, "shelf", SHELVES), input: strings(e, "input", (s) => INPUTS.includes(s as Input), INPUTS.join(", ")) as Input[],
    ...(players && { players: { min: players.min as number, ...(players.max !== undefined && { max: players.max as number }), ...(flag(players, "online") && { online: true as const }), ...(flag(players, "sameDevice") && { sameDevice: true as const }) } }),
    phone: oneOf(e, "phone", ["yes", "no", "unsure"] as const), minAge: oneOf<number>(e, "minAge", AGES), notes: strings(e, "notes", (s) => s.trim() !== "" && s.length <= 24, "short labels (24 characters or fewer)"),
    controls: optional(e, "controls"), cover, ...(together && { together }), ...(stages.length && { stages }), collection: flag(e, "collection"), boards,
  };
}

/** One parsed game.json, checked on its own. Throws an Error that says which key is wrong. */
function source(v: unknown): Bundle["source"] {
  const s = obj(v, '"source"', ["repo", "commit", "files"]), is = (k: string, re: RegExp) => typeof s[k] === "string" && re.test(s[k] as string);
  if (!is("repo", /^[\w-]+\/[\w.-]+$/) || !(s.commit === null || is("commit", /^[0-9a-f]{40}$/)) || !is("files", /^[0-9a-f]{16}$/)) fail(`"source" is written by "npm run label": repo, commit (40 letters, or null), files`);
  return s as unknown as Bundle["source"];
}

export function parseManifest(raw: unknown, id: string): Bundle {
  const m = obj(raw, "game.json");
  if (m.schema === undefined) return version1(m, id);
  if (m.schema !== 2) fail(`"schema" must be 2 (or left out, for version 1)`);
  obj(m, "game.json", TOP);
  const c = obj(m.capabilities === undefined ? {} : m.capabilities, '"capabilities"', ["camera", "connect", "rooms", "peer"]);
  const k = obj(m.checks === undefined ? {} : m.checks, '"checks"', ["bigFiles", "slow", "rounds"]);
  const r = obj(m.rewards === undefined ? {} : m.rewards, '"rewards"', ["random", "purchases"]);
  const rewards = { random: flag(r, "random"), purchases: flag(r, "purchases") };
  if (rewards.random && rewards.purchases) fail(`"rewards": nothing random may be bought, so a game with random rewards may not have purchases (docs/publishing.md)`);
  if (!Array.isArray(m.entries) || !m.entries.length) fail(`"entries" must list at least one thing to play`);
  const entries = (m.entries as unknown[]).map((e, i) => { try { return entry(e, id, i); } catch (err) { const x = e as { slug?: unknown } | null; return fail(`entry ${typeof x?.slug === "string" ? x.slug : i}: ${(err as Error).message}`); } });
  if (entries[0].slug !== id) fail(`the first entry's "slug" must be the folder's name, "${id}", so that links to the game keep working`);
  const bundle: Bundle = {
    id, schema: 2, engine: oneOf(m, "engine", ["web", "unity", "godot"] as const) ?? fail(`"engine" is required: web, unity or godot`), entries, rewards, isolated: flag(m, "isolated"),
    storage: m.storage === undefined ? null : strings(m, "storage", (s) => /^[\w:.-]{2,40}\*?$/.test(s), "names of localStorage keys"),
    source: m.source === undefined ? null : source(m.source),
    capabilities: {
      camera: flag(c, "camera"), peer: flag(c, "peer"), rooms: strings(c, "rooms", (s) => SLUG.test(s) && s.length <= 40, "room names"),
      connect: strings(c, "connect", (s) => isOrigin(s, ["wss:", "https:"]), "wss:// or https:// hosts, nothing after the name"),
    },
    retiredBoards: strings(m, "retiredBoards", (s) => ownBoard(id, s), `boards named "${id}" or "${id}-..."`), sharesBuildWith: strings(m, "sharesBuildWith", (s) => SLUG.test(s), "folder names"),
    checks: { bigFiles: strings(k, "bigFiles", inside, "paths in the game's folder"), slow: flag(k, "slow"), rounds: oneOf(k, "rounds", ["helper", "sdk", "none"] as const) ?? "helper" },
  };
  if (entries.some((e) => e.input.includes("camera")) && !bundle.capabilities.camera) fail(`an entry plays with the camera, but "capabilities" does not ask for it`);
  if (bundle.isolated && (bundle.engine !== "web" || bundle.capabilities.camera || bundle.sharesBuildWith.length)) fail(`an "isolated" game is a web game on its own: no camera, no files of another game`);
  if (bundle.storage && !bundle.isolated) fail(`"storage" is for an "isolated" game: any other has localStorage itself`);
  const ids = [...entries.flatMap((e) => e.boards.map((b) => b.id)), ...bundle.retiredBoards];
  if (new Set(ids).size !== ids.length) fail(`a board is listed twice`);
  return bundle;
}

/** Every game folder in `dir` (not `_template` and other `_` or `.` folders). Throws, naming the folder, on the first problem. */
export function loadBundles(dir: string): Bundle[] {
  if (!fs.existsSync(dir)) return [];
  const out: Bundle[] = [];
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!f.isDirectory() || /^[_.]/.test(f.name)) continue;
    const at = (p: string) => path.join(dir, f.name, p);
    try {
      if (!fs.existsSync(at("index.html"))) fail("missing index.html (a big game? its files are not in git: npm run games)");
      if (!fs.existsSync(at("game.json"))) fail("missing game.json");
      let raw: unknown;
      try { raw = JSON.parse(fs.readFileSync(at("game.json"), "utf8")); } catch (e) { fail(`game.json is not valid JSON — ${(e as Error).message}`); }
      const b = parseManifest(raw, f.name);
      for (const p of [...b.entries.flatMap((e) => [e.path.split("#")[0], ...(e.cover ? [e.cover] : [])]), ...b.checks.bigFiles]) if (!fs.existsSync(at(p))) fail(`game.json names "${p}", which is not in the folder`);
      out.push(b);
    } catch (e) { throw new Error(`arcade/${f.name}: ${(e as Error).message}`); }
  }
  const ids = new Set(out.map((b) => b.id)), slugs = new Set<string>(), boards = new Set<string>();
  for (const b of out) {
    for (const s of b.sharesBuildWith) if (!ids.has(s) || s === b.id) throw new Error(`arcade/${b.id}: "sharesBuildWith" names "${s}", which is not another game`);
    for (const e of b.entries) {
      if (slugs.has(e.slug) || (e.slug !== b.id && ids.has(e.slug))) throw new Error(`arcade/${b.id}: the slug "${e.slug}" is already taken`);
      slugs.add(e.slug);
    }
    for (const x of [...b.entries.flatMap((e) => e.boards.map((y) => y.id)), ...b.retiredBoards]) {
      if (boards.has(x)) throw new Error(`arcade/${b.id}: the board "${x}" is already taken`);
      boards.add(x);
    }
  }
  return out;
}

export interface BoardRow extends Board { retired?: true }
/** Every board there is: what the score API accepts. */
export const allBoards = (bundles: Bundle[]): BoardRow[] =>
  bundles.flatMap((b) => [...b.entries.flatMap((e) => e.boards), ...b.retiredBoards.map((id) => ({ id, order: "higher" as const, retired: true as const }))]);
