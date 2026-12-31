// The studio page in the browser (docs/studio.md). It draws what the server says, offers Game Maker a few things to do with the
// open game (`offer`), and keeps everything about the site itself (publishing, taking down, deleting) between the grown-up and the server: none of
// that is offered to Game Maker or in what it is told about the page.
import { pictures, show, type Added } from "./add-client";
import { api, h } from "./dom";
import { answerGame, kept, robotPlays, tryRun, type Played } from "./try-client";
import { findings } from "./played-client";
import { plays } from "./plays-client";
import { KINDS } from "./start-kinds";

const root = document.getElementById("studio")!, { origin = "", allow = "", canopy = "" } = root.dataset;
interface Brief { id: string; title: string; emoji: string; updatedAt: number; playable: boolean; live: boolean; stopped: boolean; changed: boolean; /** Our yes: asked for, or refused and why. */ waiting: { at: number; n: number; this: boolean } | null; no: { at: number; why: string } | null; /** One of the site's own games. */ own?: { url: string; author: string; mine: boolean; moved: boolean } }
interface Our { bundle: string; title: string; emoji: string; author: string; url: string; why?: string }
interface Version { release: string; at: number; title: string }
interface Full extends Brief { slug: string | null; session: string | null; maker: string | null; assets: Added[]; door: boolean; link: { path: string; this: boolean } | null; brought: (Version & { src: string; failed: string[] | null }) | null; draft: (Version & { src: string; short: string; minAge: number; controls: string; phone: boolean; played: Played | null; untouched?: boolean; together?: { max: number; words: string[] } }) | null; drafts: Version[]; published: (Version & { n: number; maker: string; ok: boolean; live: boolean })[] }
interface Studio { access: boolean; chat: { ok: boolean; why?: string; left?: number }; games: Brief[]; ours: Our[]; limits: { games: number }; names: string[]; grownUp: boolean; child: boolean; familyYes: boolean | null; notice: { version: string; text: string[]; agreed: boolean } }
interface Widget { registerAction(name: string, fn: (a: any) => unknown, o: object): void; setPageState(s: object): void; openSession(id: string): void; destroy(): void }

const WORDS: Record<string, string> = {
  "wish-words": "say it in one sentence of 10 to 200 letters, about the game only: no names, addresses or numbers",
  moved: "This game was changed somewhere else since you started. Bring in the newest version first.", "cannot-open": "The newest version of this game could not be opened. Try again in a few minutes.",
  "parent-required": "A grown-up has to log in first. Open the family page, log in, and come back here.", "password-required": "That password is not right.", locked: "Too many wrong tries. Wait 15 minutes.",
  "file-name": "Give it a short name in small letters, like dragon or jump-sound.", "file-too-big": "That file is too big. A file can be 3 MB.", "not-that-kind": "That file does not work here. Pictures, sounds (mp3, ogg, wav, m4a), fonts and .glb models do.",
  "file-tells-more": "This file says where or when it was made, so we did not take it. Save a copy without that, and add the copy.", "game-full": "This game has as many pictures and sounds as fit. Remove one first.", "family-full": "Your games together have as many pictures and sounds as fit. Remove some, or delete a game.",
  "another-version": "The game has changed since you opened this. Look at the new version first.", "too-many-games": "You have as many games as fit here. Delete one to make room.", "enough-today": "That is all for today. Game Maker is back tomorrow.", "enough-month": "Game Maker has done all it can for your family this month. It is back on the first of next month.",
  deleting: "Your messages are being deleted. You can talk to Game Maker again when that is done, within an hour.",
  paused: "The studio is closed for your family right now. Your games are still here.", "stopped-by-us": "We took this game off the site. Write to games@marshellis.com to ask why.", "pick-a-name": "Pick one of the names.",
  "no-such-kind": "That kind of game is not here. Pick another one.", "started-already": "This game has begun already.",
  "said-no": "We said no to this version. Change it first, then ask again.", "not-this-one": "This game is on the site already.",
  "notice-changed": "The text has changed. Reload the page and read it again.", "consent-needed": "First say yes to the family account itself, on the family page.", "check-failed": "This version does not pass the site's check. Ask Game Maker to mend it.", "agree-first": "A grown-up has to say yes to the studio first.",
};
const say = (r: { json: any }) => WORDS[r.json?.error] ?? "That did not work. Check your connection and try again.";
const when = (t: number) => new Date(t).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
const button = (text: string, onclick: () => unknown, cls = "btn-line") => h("button", { type: "button", class: cls, onclick: async (e: Event) => { const b = e.currentTarget as HTMLButtonElement; b.disabled = true; try { await onclick(); } finally { b.disabled = false; } } }, text);
const toFamily = () => h("a", { class: "btn-line", href: "/family" }, "Open the family page");
const passwordField = () => { const input = h("input", { type: "password", name: "current-password", autocomplete: "current-password", required: true, maxlength: 200, class: "field" }); return { input, row: h("label", { class: "field-label" }, "Your family account password", input) }; };

async function start(): Promise<void> {
  const r = await api("GET", "");
  if (r.status === 404) return location.replace("/");
  if (!r.ok) { root.replaceChildren(h("h1", {}, "Game studio"), h("div", { class: "card studio-card" }, h("p", {}, "We could not reach the site."), button("Try again", start))); return; }
  const s = r.json as Studio, id = new URLSearchParams(location.search).get("g");
  if (s.access && !s.notice.agreed) return askFirst(s);
  if (id && s.games.some((g) => g.id === id)) return gameView(s, id);
  if (!id && new URLSearchParams(location.search).has("new") && s.chat.ok) return pick();
  if (location.search) history.replaceState(null, "", "/studio");
  list(s);
}

// ---- before the first word
function askFirst(s: Studio): void {
  const head = h("h1", {}, "Game studio");
  if (!s.grownUp) { root.replaceChildren(head, h("div", { class: "card studio-card" }, h("h2", {}, "Ask your grown-up first"), h("p", {}, "Here you make your own game by telling Game Maker what you want. Before you start, a grown-up in your family reads what happens with what you type, and says yes."), h("p", {}, "Grown-up: log in on the family page, then open the game studio there."), toFamily())); return; }
  const said = h("p", { role: "alert", class: "said bad" }), pw = passwordField();
  const form = h("form", { method: "post", class: "card studio-card", onsubmit: async (e: Event) => {
    e.preventDefault(); const a = await api("POST", "/agree", { version: s.notice.version, ...(s.child && { password: pw.input.value }) });
    if (a.ok) await start(); else said.textContent = say(a);
  } }, h("h2", {}, "For the grown-up: please read this first"),
  h("ul", { class: "studio-notice" }, ...s.notice.text.map((t) => { const at = t.indexOf(":") + 1; return h("li", {}, h("b", {}, t.slice(0, at)), t.slice(at)); })),
  s.familyYes === false && h("p", {}, h("b", {}, "You still have to say yes to the family account itself. Do that on the family page first.")),
  s.child && pw.row, h("button", { class: "btn-go" }, "I am their parent or guardian, and I agree"), " ", h("a", { class: "link", href: "/privacy", target: "_blank" }, "Full privacy policy"), said);
  root.replaceChildren(head, form);
}

// ---- all the family's games
const page = (g: Brief) => g.own?.url ?? `/made/${g.id}`;
/** Why one of the site's own games is not changed here, in the words of whoever wants to change it. */
const ELSEWHERE: Record<string, string> = {
  engine: "It is made with Unity or Godot, which take minutes to build a game.", server: "It is played online through a server of its own.", built: "It is put together from a project of its own.", older: "It is made in an older way.",
};
const sign = (g: Brief) => (g.waiting && !g.stopped ? "We are looking at it" : g.no && !g.stopped ? "We said no: open it to see why" : g.own && !g.stopped ? (g.changed ? "On the site, with changes here" : "On the site") : g.stopped ? "Taken off by us" : g.live ? (g.changed ? "On the site, with newer changes here" : "On the site") : g.playable ? "Not on the site" : "Not started yet");
function list(s: Studio): void {
  document.title = "Game studio · Marshellis Games";
  const said = h("p", { role: "status", class: "said" });
  const clear = () => {
    const pw = passwordField(), no = h("p", { role: "alert", class: "said bad" });
    const d = dialog("Delete all messages?", h("form", { method: "post", onsubmit: async (e: Event) => { e.preventDefault(); const r = await api("POST", "/forget", { password: pw.input.value }); if (!r.ok) { no.textContent = say(r); return; } d.close(); await start(); document.getElementById("forgotten")!.textContent = r.json.done ? "All messages are deleted." : WORDS.deleting!; } },
      h("p", {}, "Everything your family typed to Game Maker, and its answers, is gone for good, within an hour. Until then you cannot talk to Game Maker. Your games stay."), pw.row, no, h("div", { class: "studio-row" }, h("button", { class: "btn-delete" }, "Delete all messages"), button("Cancel", () => d.close()))));
  };
  root.replaceChildren(h("h1", {}, "Game studio"), h("p", { class: "lead" }, "Tell Game Maker about a game. It builds it, you play it, and you say what to change."),
    s.chat.ok ? h("a", { class: "btn-go", href: "/studio?new" }, "Make a new game") : h("p", { class: "said" }, s.chat.why === "deleting" ? "" : WORDS[s.chat.why!] ?? ""), h("p", { id: "forgotten", role: "status", class: "said" }, s.chat.why === "deleting" ? WORDS.deleting! : ""), said,
    s.games.length ? h("ul", { class: "studio-games" }, ...s.games.map((g) => h("li", {}, h("a", { href: `/studio?g=${g.id}` }, h("span", { class: "studio-emoji", "aria-hidden": "true" }, g.emoji), h("span", {}, h("b", {}, g.title), h("span", {}, sign(g)), h("span", {}, `Changed ${when(g.updatedAt)}`)))))) : h("div", { class: "card studio-none" }, h("span", { "aria-hidden": "true" }, "🎮"), h("p", {}, "Your games will be here.")), ...before(s, said), ...(s.grownUp && s.notice.agreed ? [h("p", { class: "studio-clear" }, button("Delete all messages to Game Maker", clear, "btn-danger"))] : []));
}
/** What a new game starts from: one that plays already, or nothing. */
const COVERS = import.meta.glob("../../starts/*/cover.svg", { query: "?url&no-inline", import: "default", eager: true }) as Record<string, string>;
function pick(): void {
  document.title = "Make a new game · Game studio"; const said = h("p", { role: "status", class: "said" }); let going = false;
  const make = async (kind?: string) => { if (going) return; going = true; said.textContent = "Making your game…"; const r = await api("POST", "/games", kind ? { kind } : {}); if (r.ok) return open(r.json.id); going = false; said.textContent = say(r); said.scrollIntoView({ block: "center" }); };
  root.replaceChildren(h("a", { class: "link", href: "/studio" }, "All your games"), h("h1", {}, "Pick a game to start from"), h("p", { class: "lead" }, "Each one plays already. Then you tell Game Maker what to change, and it becomes your own."), said,
    h("ul", { class: "studio-kinds" }, ...KINDS.map((k) => h("li", {}, h("button", { type: "button", onclick: () => make(k.kind) }, h("img", { src: COVERS[`../../starts/${k.kind}/cover.svg`], alt: "", width: 640, height: 400 }), h("b", {}, k.name), h("span", {}, k.what)))),
      h("li", {}, h("button", { type: "button", onclick: () => make() }, h("span", { class: "studio-blank", "aria-hidden": "true" }, "💡"), h("b", {}, "Something else"), h("span", {}, "Start with nothing and tell Game Maker your idea.")))));
}
/** The family's games that were on the site before there was a studio. */
function before(s: Studio, said: HTMLElement): Node[] {
  if (!s.ours?.length) return [];
  const row = (o: Our, last: Node | false) => h("li", {}, h("span", { class: "studio-own" }, h("span", { "aria-hidden": "true" }, o.emoji), h("span", {}, h("a", { class: "link", href: o.url }, o.title), h("span", {}, `Made by ${o.author}`))), last);
  const here = s.ours.filter((o) => !o.why), not = s.ours.filter((o) => o.why), reasons = [...new Set(not.map((o) => o.why!))];
  return [h("h2", { class: "studio-before" }, "Your games that are already on the site"),
    ...(here.length ? [h("p", {}, "Open one to change it here. The site keeps the version it has until a grown-up puts yours on it. If somebody else in your family made the game, ask them first."),
      h("ul", { class: "studio-list" }, ...here.map((o) => row(o, s.access && s.chat.why !== "agree-first" && button("Change it here", async () => { said.textContent = `Opening ${o.title}…`; const r = await api("POST", "/ours", { bundle: o.bundle }); if (r.ok) open(r.json.id); else { said.textContent = say(r); said.scrollIntoView({ block: "center" }); } }, "btn-line"))))] : []),
    ...(not.length ? [h("h3", {}, "Changed by asking Bailey in canopy"), h("p", {}, "These cannot be changed on this page yet."), ...reasons.flatMap((why) => [h("p", { class: "studio-why" }, ELSEWHERE[why] ?? ""), h("ul", { class: "studio-list" }, ...not.filter((o) => o.why === why).map((o) => row(o, false)))])] : [])];
}
const open = (id: string) => location.assign(`/studio?g=${id}`);

// ---- one game: playing it on one side, the chat on the other (on a phone: one at a time)
async function gameView(s: Studio, id: string): Promise<void> {
  const first = await api("GET", `/games/${id}`);
  if (!first.ok) { list(s); return; }
  let g = first.json as Full, shown = "", widget: Widget | null = null, playing: ((e: MessageEvent) => void) | null = null;
  let robot: { release: string; done: Promise<void>; busy: boolean } | null = null, mends = 0, mended = 0;
  const seen: string[] = [];   // what the browser said while they played, for Game Maker when they ask about it
  const title = h("h1", {}), stage = h("div", { class: "studio-stage" }), status = h("p", { role: "status", class: "said" }), more = h("div", { class: "studio-more" }), chat = h("div", { class: "studio-chat-box" }), chatSaid = h("p", { role: "status", class: "said" });

  const play = async (fresh: boolean) => {
    if (!g.draft) return;
    if (fresh) { const r = await api("GET", `/games/${id}`); if (r.ok) g = r.json; }   // the address of a draft ends after a while
    if (!g.draft) return;
    const frame = h("iframe", { id: "studio-frame", title: g.draft.title, sandbox: "allow-scripts allow-pointer-lock", allow, name: kept(id) });
    if (playing) removeEventListener("message", playing);
    const games = answerGame(frame, id, g.draft.together && { together: g.draft.together, version: g.draft.release }); seen.length = 0;
    playing = (ev) => { games(ev); if (frame.contentWindow && ev.source === frame.contentWindow && ev.data?.mgStudio === 1 && ev.data.kind === "error" && seen.length < 8) { seen.push(String(ev.data.text).slice(0, 200)); tellPage(); } };
    addEventListener("message", playing); shown = g.draft.release; frame.src = origin + g.draft.src;
    stage.replaceChildren(frame); frame.focus({ preventScroll: true }); draw();
  };
  /** What Game Maker is told about this page. Not a word about the site: whether, when or as whom a game is published is not its business. */
  const tellPage = () => widget?.setPageState({ resource: `marshellis-studio://game/${id}`, page: "Game studio", game: { slug: g.slug, title: g.draft?.title ?? null, started: !!g.draft, ...(g.draft?.untouched && { untouchedStart: true }), version: g.draft?.release.slice(0, 8) ?? null, assets: g.assets.map((a) => a.path).slice(0, 80) }, errorsWhilePlaying: [...seen] });
  /** The totals of how it is played, once a page view, and only while it is on the site. */
  let numbers: HTMLElement | null = null, counting = false;
  const count = async () => { if (counting || !g.live) return; counting = true; const r = await api("GET", `/games/${id}/plays`); if (r.ok && r.json.on) { numbers = plays(r.json.plays, r.json.stages); draw(); } };
  const draw = () => {
    void count();
    title.textContent = g.draft ? g.title : "Your new game"; document.title = `${title.textContent} · Game studio`;
    if (!g.draft) stage.replaceChildren(h("div", { class: "studio-empty" }, h("span", { "aria-hidden": "true" }, "🎮"), h("p", {}, "Tell Game Maker what your game is about. It shows up here when it is ready to play.")));
    else if (shown !== g.draft.release) stage.replaceChildren(h("button", { type: "button", class: "studio-play", onclick: () => play(true) }, h("span", { class: "studio-emoji", "aria-hidden": "true" }, g.emoji), h("b", {}, shown ? "Play the new version" : "Play"), g.draft.short && h("span", {}, g.draft.short)));
    const was = [...more.querySelectorAll("details")].map((x) => x.open), now = (x: Full) => { g = x; draw(); };
    
    more.replaceChildren(...(g.draft?.untouched ? [h("p", { class: "note" }, h("b", {}, "This game works already. "), "Play it, then tell Game Maker what to change. For example who you are in the game, what you collect, or how hard it is.")] : []), ...panel(s, g, now, g.draft && shown === g.draft.release ? () => play(true) : null, g.draft && findings(g.draft.played, robot?.release === g.draft.release && robot.busy, s.access ? sendRobot : null), g.live ? numbers : null, s.access ? sendRobot : null, pictures({ at: `/games/${id}`, list: g.assets, origin, words: say, changed: now, making: s.access, again: () => { if (g.draft) void send({ slug: g.slug, change: { same: true } }); } })));
    more.querySelectorAll("details").forEach((x, i) => { x.open = was[i] ?? false; }); tellPage();
  };

  /** The robot plays the version that is open, on a laptop's and a phone's screen, out of sight. What it found is kept with the version. */
  const sendRobot = (): Promise<void> => {
    const v = g.draft; if (!v || !s.access) return Promise.resolve(); if (robot?.release === v.release && robot.busy) return robot.done;
    const mine = { release: v.release, busy: true, done: Promise.resolve() }; robot = mine;
    mine.done = (async () => {
      const fresh = await api("GET", `/games/${id}`), src = (fresh.json as Full | null)?.draft; if (!fresh.ok || src?.release !== v.release) return;
      const played = await robotPlays(origin + src.src, allow, src.phone), r = await api("POST", `/games/${id}/played`, { release: v.release, played });
      if (r.ok && g.draft?.release === v.release) g = r.json;
    })().catch(() => {}).finally(() => { mine.busy = false; draw(); });
    draw(); return mine.done;
  };
  const tabs = h("div", { class: "tabs studio-tabs", role: "group", "aria-label": "Show" }), look = (which: "chat" | "game") => { root.dataset.show = which; for (const b of tabs.children) b.setAttribute("aria-pressed", String((b as HTMLElement).dataset.tab === which)); };
  tabs.append(h("button", { type: "button", "data-tab": "chat", onclick: () => look("chat") }, "Chat"), h("button", { type: "button", "data-tab": "game", onclick: () => look("game") }, "Game"));
  root.replaceChildren(h("a", { class: "link", href: "/studio" }, "All your games"), title, tabs,
    h("div", { class: "studio-two" },
      h("section", { class: "studio-side-game", "aria-label": "The game" }, stage, status, more),
      h("section", { class: "studio-side-chat", "aria-label": "Game Maker" }, h("p", { class: "note studio-ai" }, h("b", {}, "Game Maker is a computer (AI), not a person. "), "It can be wrong. Do not type your name, your school, where you live, or anything else about you."), chatSaid, chat)));
  look(g.draft ? "game" : "chat"); draw();

  // ---- what Game Maker may do here: these few, one at a time
  let last: Promise<unknown> = Promise.resolve();
  const inTurn = <T,>(f: () => Promise<T>) => { const p = last.then(f, f); last = p.catch(() => {}); return p; };
  const refused = (r: { status: number; json: any }) => { throw new Error(r.status === 0 ? "the page could not reach the site; try again" : WORDS[r.json?.error] ?? `the site refused: ${r.json?.error ?? r.status}`); };
  const send = (body: object) => inTurn(async () => {
    status.textContent = "Trying a new version…";
    try {
      const t = await api("POST", `/games/${id}/try`, body);
      if (!t.ok) return refused(t);
      if (!t.json.ok) return { ok: false, errors: t.json.errors };
      const errors = await tryRun(origin + t.json.src, allow);
      if (errors.length) return { ok: false, errors };
      const k = await api("POST", `/games/${id}/keep`, { release: t.json.release });
      if (!k.ok) return refused(k);
      g = k.json; void sendRobot(); draw(); tabs.querySelector('[data-tab="game"]')!.textContent = "Game: new version"; return { ok: true, errors: [], next: "The robot is playing it now. Call robotSays before you tell the maker that it is done." };
    } finally { status.textContent = ""; }
  });
  tabs.lastElementChild!.addEventListener("click", () => { tabs.lastElementChild!.textContent = "Game"; });
  const files = { type: "array", items: { type: "object", properties: { path: { type: "string" }, text: { type: "string" } }, required: ["path", "text"] } }, slug = { type: "string", description: "The game's folder name: lower-case words joined by -" };
  function offer(w: Widget): void {
    w.registerAction("readGame", (a) => inTurn(async () => { const r = await api("GET", `/games/${id}/files${a?.paths?.length ? `?paths=${encodeURIComponent(a.paths.join("\n"))}` : ""}`); return r.ok ? r.json : refused(r); }), { description: "The open game's files as they are now, and what a game here can use: {slug, files: [{path, text}], kit}. No files: a new game. In a big game a file may come as {path, bytes}: ask for it by its path. Read `kit` every time: it is always up to date.", parameters: { type: "object", properties: { paths: { type: "array", items: { type: "string" }, description: "Only these files" } } } });
    w.registerAction("startFrom", (a) => inTurn(async () => {
      const r = await api("POST", `/games/${id}/start`, { kind: a?.kind }); if (!r.ok) return refused(r);
      g = r.json; draw(); tabs.querySelector('[data-tab="game"]')!.textContent = "Game: new version"; const f = await api("GET", `/games/${id}/files`); return f.ok ? f.json : refused(f);
    }), { description: "Only while this page has no game yet: begin with a whole game that plays well already, the closest to what the maker wants (kit.starts). The maker can play it at once. Answers like readGame, so go on with changeGame to make it what they asked for. We have tried it: call robotSays after your own change.", parameters: { type: "object", properties: { kind: { type: "string", enum: KINDS.map((k) => k.kind) } }, required: ["kind"] } });
    w.registerAction("tryGame", (a) => send({ slug: a?.slug, files: a?.files }), { description: "Send the whole game. It is checked, runs for a few seconds in the maker's browser, and is then the game they see. Answers {ok, errors}. Then call robotSays.", parameters: { type: "object", properties: { slug, files }, required: ["slug", "files"] } });
    w.registerAction("changeGame", (a) => send({ slug: a?.slug, change: { edits: a?.edits, files: a?.files, remove: a?.remove } }), { description: "Change the open game and keep the rest of it. `edits`: each `old` is in its file exactly once. `files`: whole files that are new or replace one. `remove`: paths. Then the same as tryGame. Answers {ok, errors}. Then call robotSays.", parameters: { type: "object", properties: { slug, files, remove: { type: "array", items: { type: "string" } }, edits: { type: "array", items: { type: "object", properties: { path: { type: "string" }, old: { type: "string" }, new: { type: "string" } }, required: ["path", "old", "new"] } } }, required: ["slug"] } });
    // canopy waits 20 seconds for an answer, and the robot can need a little longer.
    w.registerAction("robotSays", async () => {
      if (!g.draft) throw new Error("there is no game yet"); const v = g.draft.release; if (!g.draft.played && !(robot?.release === v)) void sendRobot();
      if (robot?.busy) await Promise.race([robot.done, new Promise((yes) => setTimeout(yes, 14_000))]);
      if (robot?.busy) return { playing: true, next: "It is still playing. Ask again." };
      const p = g.draft?.release === v ? g.draft.played : null; if (!p) return { playing: false, next: "It could not play this version. Say to the maker that nobody has tried it yet." };
      if (!p.fix.length) mends = 0; else if (p.at && mended !== p.at) { mends = p.at - mended > 600_000 ? 1 : mends + 1; mended = p.at; }   // after a while it is another request
      return { mend: p.fix, works: p.fine, couldNotTell: p.unknown, next: !p.fix.length ? "Nothing to mend. Say in one or two sentences what was tried, and what it could not tell." : mends < 3 ? "Mend these with changeGame, then ask again. If one of them is meant to be so, leave it and tell the maker." : "That is enough mending for now: it costs the family's monthly work. Tell the maker plainly what still does not work, and ask what they want." };
    }, { description: "What the robot found when it played the newest version of this game on a laptop's and a phone's screen: {mend, works, couldNotTell, next}. Call it after every tryGame or changeGame that was ok, before you tell the maker it is done, and mend what it found. It can win, lose and try each control only when the game has MGPlay (see kit.can).", parameters: { type: "object", properties: {} } });
    w.registerAction("makeWish", async (a) => { const r = await api("POST", "/wish", { about: a?.about, wish: a?.wish }); return r.ok ? { ok: true } : refused(r); }, { description: "The maker wants something the studio cannot do (see kit.cannot). Tell them so, then send it once to the people who build this site: one sentence about the game, in your own words. Never a name, an age, a place or anything else about the maker.", parameters: { type: "object", properties: { about: { type: "string", enum: ["online", "graphics", "sound", "controls", "library", "engine", "saving", "learning", "other"] }, wish: { type: "string", maxLength: 200 } }, required: ["about", "wish"] } });
  }

  // ---- the chat
  const closed = (why: string | undefined) => { chatSaid.textContent = WORDS[why ?? ""] ?? "The chat is closed right now."; if (!why?.startsWith("enough")) { widget?.destroy(); widget = null; chat.replaceChildren(); } };
  const openChat = async () => {
    if (!s.chat.ok) return closed(s.chat.why);
    chatSaid.textContent = "";
    try { await new Promise((yes, no) => { document.head.append(h("script", { src: `${canopy}/embed/widget.js`, onload: yes, onerror: no })); }); } catch { chatSaid.textContent = "Game Maker cannot be reached right now. Reload the page to try again."; return; }
    const w: Widget = (window as any).canopy.init({
      baseUrl: canopy, app: "marshellis-games", agent: "game-maker", tokenUrl: "/api/family/studio/pass", mode: "inline", target: chat, title: "Game Maker", theme: { mode: "dark", accent: "#ffd23f", radius: 10 },
      onSession: (x: { id: string; resource?: string } | null) => {
        if (!x?.id || x.id === g.session) return;
        // Another game's conversation, picked from the panel's own list: go to that game, so the two never mix.
        const other = /^marshellis-studio:\/\/game\/([a-f0-9]{12})$/.exec(x.resource ?? "")?.[1];
        if (other && other !== id && s.games.some((y) => y.id === other)) return open(other);
        g.session = x.id; void api("POST", `/games/${id}/chat`, { session: x.id });
      },
    });
    widget = w; offer(w); tellPage();
    if (g.session) { w.openSession(g.session); void api("POST", `/games/${id}/chat`, { session: g.session }); }
  };
  void openChat();
  // A version that somebody sends in from canopy, and our yes or no, show up by themselves.
  const news = (x: Full) => JSON.stringify([x.brought?.release, x.waiting, x.no, x.live, x.stopped]);
  setInterval(async () => { if (document.hidden || !(g.door || g.waiting)) return; const r = await api("GET", `/games/${id}`); if (r.ok && news(r.json) !== news(g)) { g = r.json; draw(); } }, 20_000);
  // Taken away, or enough for today: the page says so within a minute. (The server refuses either way.)
  setInterval(async () => { if (document.hidden) return; const r = await api("GET", ""); if (r.status === 404) return location.replace("/"); if (r.ok) { const c = (r.json as Studio).chat; if (!c.ok) { if (c.why === "deleting") g.session = null; s.chat = c; closed(c.why); } else if (!widget && s.chat.why === "deleting") { s.chat = c; void openChat(); } else if (widget) chatSaid.textContent = c.left! <= 10 ? `${c.left} more messages today.` : ""; } }, 60_000);
}

// ---- for the grown-up, and older versions
const block = (...parts: Node[]) => h("section", { class: "card studio-block" }, ...parts);
function dialog(title: string, ...parts: (Node | string | false)[]): HTMLDialogElement {
  const d = h("dialog", { class: "dialog on-paper studio-dialog", "aria-label": title }, h("h2", {}, title), ...parts);
  d.addEventListener("close", () => d.remove()); document.body.append(d); d.showModal(); return d;
}
function panel(s: Studio, g: Full, changed: (g: Full) => void, play: (() => void) | null, robot: Node | null, numbers: Node | null, robotAgain: (() => unknown) | null, assets: Node): Node[] {
  const at = `/games/${g.id}`, said = h("p", { role: "status", class: "said" }), out: Node[] = [];
  const act = async (path: string, body: object) => { const r = await api("POST", at + path, body); if (r.ok) changed(r.json); else said.textContent = say(r); return r; };
  /** The password too, when a child is signed in on this device. `always`: also without one, because something is deleted. */
  const withPassword = (title: string, words: string, go: string, run: (password?: string) => Promise<{ ok: boolean; json: any }>, always = false) => {
    if (!s.child && !always) return run();
    const pw = passwordField(), no = h("p", { role: "alert", class: "said bad" });
    const d = dialog(title, h("form", { method: "post", onsubmit: async (e: Event) => { e.preventDefault(); const r = await run(pw.input.value); if (r.ok) d.close(); else no.textContent = say(r); } }, h("p", {}, words), pw.row, no, h("div", { class: "studio-row" }, h("button", { class: always ? "btn-delete" : "btn-go" }, go), button("Cancel", () => d.close()))));
    return undefined;
  };
  if (g.brought && s.access) {
    const b = g.brought, tried = h("p", { role: "status", class: "said" });
    out.push(h("div", { class: "note studio-moved" }, h("h2", {}, "A version came in from canopy"), h("p", {}, `${b.title}, ${when(b.at)}. ${b.failed ? "It did not run here, so your game stayed as it was. Whoever made it can read why." : "Try it: if it runs, it is the version you see here. Your version stays in the list."}`),
      button(b.failed ? "Try it again" : "Try it", async () => {
        tried.textContent = "Trying it…"; const fresh = await api("GET", at), src = (fresh.json as Full | null)?.brought?.src; if (!fresh.ok || !src) { tried.textContent = say(fresh); return; }
        const errors = await tryRun(origin + src, allow), release = fresh.json.brought.release, r = errors.length ? await api("POST", `${at}/brought`, { release, errors }) : await api("POST", `${at}/keep`, { release });
        if (r.ok) { changed(r.json); if (!errors.length) robotAgain?.(); } else tried.textContent = say(r);
      }, "btn-go"), tried));
  }
  if (g.own?.moved && s.access) {
    out.push(h("div", { class: "note studio-moved" }, h("h2", {}, "There is a newer version"), h("p", {}, `${g.title} was changed somewhere else since you started. Bring that in before yours can go on the site. We try to keep both changes.`), button("Bring in the newest version", async () => {
      said.textContent = "Bringing them together…"; const r = await api("POST", `${at}/newest`, {}); if (!r.ok) { said.textContent = say(r); return; }
      let done = r.json; if (done.src) { const errors = await tryRun(origin + done.src, allow), k = errors.length ? await api("POST", `${at}/newest`, { plain: true }) : await api("POST", `${at}/keep`, { release: done.release }); if (!k.ok) { said.textContent = say(k); return; } done = errors.length ? k.json : { together: true, game: k.json }; }
      changed(done.game); dialog(done.together ? "Both changes are in" : "The newest version is open", h("p", {}, done.together ? "Play it once to see that everything still works." : "Both of you changed the same part, so we could not join them. Yours is still under \"Older versions\". Tell Game Maker what to add again."), button("OK", () => document.querySelector("dialog")?.close(), "btn-go"));
    }, "btn-go")));
  }
  if (g.draft && play) out.push(h("div", { class: "studio-row" }, button("Play again from the start", play)));
  // One of our starting games as we gave it: first they make it their own.
  if (g.draft && !(g.draft.untouched && !g.live && !g.link && !g.waiting)) {
    if (robot) out.push(robot);
    const up = g.own ? g.own.mine : g.live, asking = g.waiting?.this;
    const site: Node[] = [h("h2", {}, "On the site"), h("p", {}, g.stopped ? WORDS["stopped-by-us"]! : g.own ? (g.changed ? (g.own.mine ? "A version from here is on the site. You have newer changes. " : "The site has the version from before your changes. ") : "This version is on the site. ") : g.live ? "Everybody can play it. " : g.link ? "Only your family, and people who have your link, can play this game. " : "Only your family can play this game. ", g.live && h("a", { class: "link", href: page(g) }, "See it on the site"))];
    if (g.waiting && !g.stopped) site.push(h("div", { class: "note studio-moved" }, h("h3", {}, asking ? "We are looking at this version" : "We are looking at an older version"), h("p", {}, `You asked us ${when(g.waiting.at)}. A person here plays it before everybody can. ${up ? "Until we say yes, the site keeps the version it has." : ""}${asking ? "" : " Ask again if you want this newer one there instead."}`), s.grownUp && button("Stop asking", () => act("/down", { only: "asking" }), "btn-line")));
    if (g.no && !g.stopped) site.push(h("div", { class: "note studio-moved" }, h("h3", {}, "We said no to this version"), h("p", {}, "This is why: ", h("b", {}, g.no.why)), h("p", {}, "Tell Game Maker what to change, and then ask us again.")));
    if (!g.stopped && s.access) site.push(s.grownUp ? h("div", { class: "studio-row" }, (!g.live || g.changed) && !g.own?.moved && !asking && !g.no && button(g.live ? "Put the new version on the site" : "Put it on the site", () => publish(s, g, changed), "btn-go"), g.own ? g.own.mine && button("Go back to the version from before", () => act("/down", {})) : g.live && button("Take it off the site", () => act("/down", {}), "btn-danger"))
      : h("p", {}, "A grown-up in your family puts games on the site, or takes them off. ", h("a", { class: "link", href: "/family" }, "Grown-up: log in on the family page"), ", then come back here."));
    else if (up && s.grownUp) site.push(button(g.own ? "Go back to the version from before" : "Take it off the site", () => act("/down", {}), g.own ? "btn-line" : "btn-danger"));
    out.push(block(...site));
    if (!g.own && !g.stopped && (s.access || g.link)) { const people = sharing(s, g, act); if (people.length) out.push(block(...people)); }
    out.push(said);
    if (numbers) out.push(numbers);
  }
  out.push(assets);
  if (s.access) out.push(fromCanopy(g, at, changed));
  const older = h("details", { class: "studio-old" }, h("summary", {}, "Older versions, and deleting"));
  if (g.drafts.length > 1 && s.access) older.append(h("h3", {}, "Go back to an older version here"), h("ul", { class: "studio-list" }, ...g.drafts.filter((v) => v.release !== g.draft?.release).map((v) => h("li", {}, h("span", {}, `${v.title}, ${when(v.at)}`), button("Go back to this one", () => act("/back", { release: v.release }), "btn-line")))));
  if (g.published.length && s.grownUp && s.access && !g.stopped) older.append(h("h3", {}, "Versions you put forward"), h("ul", { class: "studio-list" }, ...g.published.map((v) => h("li", {}, h("span", {}, `Version ${v.n}, ${when(v.at)}${v.live ? ". This one is on the site now" : ""}`), !v.live && button("Put this one on the site", () => withPassword("Put an old version on the site", v.ok ? "Everybody then plays this version." : "First a person here plays it. After a yes, everybody plays this version.", v.ok ? "Put it on the site" : "Ask to put it on the site", (password) => act("/put-back", { n: v.n, password })), "btn-line")))));
  older.append(h("div", { class: "studio-end" }, s.grownUp ? button(g.own ? "Stop changing it here" : "Delete this game", () => withPassword(g.own ? "Stop changing it here?" : "Delete this game?", g.own ? "Your changes here are gone for good. The game stays on the site, as it was before the studio." : "The game and all its versions are gone for good, here and on the site.", g.own ? "Delete my changes" : "Delete it", async (password) => { const r = await api("DELETE", at, { password }); if (r.ok) location.assign("/studio"); return r; }, true), "btn-danger") : h("p", {}, "Only a grown-up can delete a game.")));
  out.push(older); return out;
}
/** A link for whoever would rather work on this game in canopy, with Bailey or Game Maker. */
function fromCanopy(g: Full, at: string, changed: (g: Full) => void): Node {
  const said = h("div", { role: "status" }), box = h("details", { class: "studio-old studio-door" }, h("summary", {}, "Work on it in canopy"));
  const link = button("Make a link for canopy", async () => {
    const r = await api("POST", `${at}/door`, { open: true }); if (!r.ok) { said.textContent = say(r); return; }
    const field = h("input", { type: "text", readonly: true, class: "field", value: location.origin + r.json.link, "aria-label": "The link" });
    said.replaceChildren(h("p", {}, "Give this link to Bailey or Game Maker in canopy, and to nobody else. It works for one day."), field, button("Copy", async () => { try { await navigator.clipboard.writeText(field.value); } catch { field.select(); return; } said.querySelector("button")!.textContent = "Copied"; }, "btn-line")); field.select();
  }, "btn-line");
  box.append(h("p", {}, "In canopy you can ask for bigger changes. With a link, the agent can read this game and send a new version here for you to try. It cannot put anything on the site or delete anything."), h("div", { class: "studio-row" }, link, g.door && button("End the link for canopy", async () => { const r = await api("POST", `${at}/door`, { open: false }); if (r.ok) changed(r.json.game); }, "btn-danger")), said);
  return box;
}
/** The link for people the family chooses: they play it without waiting for us. */
function sharing(s: Studio, g: Full, act: (path: string, body: object) => Promise<{ ok: boolean; json: any }>): Node[] {
  const url = g.link && location.origin + g.link.path, done = h("p", { role: "status", class: "said" });
  const send = (same: boolean) => { const pw = passwordField(), no = h("p", { role: "alert", class: "said bad" });
    const d = dialog(same ? "Let the link play this version" : "Make a link to play", h("form", { method: "post", onsubmit: async (e: Event) => { e.preventDefault(); const r = await act("/share", { on: true, same, release: g.draft!.release, maker: g.maker ?? s.names[0], ...(s.child && { password: pw.input.value }) }); if (r.ok) d.close(); else no.textContent = [say(r), ...(r.json?.errors ?? [])].join(" "); } },
      h("p", {}, "Whoever has the link can play the game, and can pass the link on. Send it only to people you know. We have not looked at the game."), h("label", { class: "tick" }, h("input", { type: "checkbox", required: true }), "I played it. There is no real name, school, address, photo of a person or voice in it."), s.child && pw.row, no, h("div", { class: "studio-row" }, h("button", { class: "btn-go" }, same ? "Use this version" : "Make the link"), button("Cancel", () => d.close())))); };
  if (!url && !s.grownUp) return [];
  return [h("h2", {}, "For people you choose"), ...(url ? [h("p", {}, "Whoever has this link can play it:"), h("p", {}, h("a", { class: "link studio-url", href: url }, url)),
    h("div", { class: "studio-row" }, button("Copy the link", async () => { try { await navigator.clipboard.writeText(url); done.textContent = "Copied."; } catch { done.textContent = "Select the link and copy it."; } }), s.grownUp && s.access && !g.link!.this && button("Let the link play this version", () => send(true)), s.grownUp && button("End the link to play", () => act("/share", { on: false }), "btn-danger")), done]
    : [h("p", {}, "Grandparents or a friend can play it with a link. It is not on the site then, and nobody finds it."), h("div", { class: "studio-row" }, button("Make a link to play", () => send(false)))])];
}
async function publish(s: Studio, g: Full, changed: (g: Full) => void): Promise<void> {
  const c = await api("GET", `/games/${g.id}/check`), no = h("p", { role: "alert", class: "said bad" }, c.ok ? "" : say(c)), pw = passwordField(), names = h("fieldset", {}, h("legend", {}, "Shown as made by"));
  const offer = (list: string[]) => { names.querySelectorAll("label").forEach((x) => x.remove()); names.append(...list.map((n, i) => h("label", { class: "tick" }, h("input", { type: "radio", name: "maker", value: n, required: true, checked: i === 0 }), n))); };
  offer([...new Set([...(g.maker ? [g.maker] : []), ...s.names])].slice(0, 6));
  const read = h("input", { type: "checkbox", required: true });
  const d = dialog(g.live ? "Put the new version on the site" : "Put it on the site", c.ok ? h("form", { method: "post", onsubmit: async (e: Event) => {
    e.preventDefault(); const maker = new FormData(e.currentTarget as HTMLFormElement).get("maker"), r = await api("POST", `/games/${g.id}/publish`, { release: c.json.release, maker, ...(s.child && { password: pw.input.value }) });
    if (!r.ok) { no.textContent = [say(r), ...(r.json?.errors ?? [])].join(" "); return; }
    changed(r.json);
    if (r.json.waiting) { d.replaceChildren(h("h2", {}, "We got it"), h("p", {}, "A person here plays it before everybody can. You see on this page when we say yes, or what to change."), button("Done", () => d.close(), "btn-go")); return; }
    d.replaceChildren(h("h2", {}, "It is on the site"), h("p", {}, "Everybody can play it now, at:"), h("p", {}, h("a", { class: "link", href: page(g) }, `${location.host}${page(g)}`)), button("Done", () => d.close(), "btn-go"));
  } }, h("p", {}, "First a person here plays it, and says yes or what to change. After a yes, everybody sees: ", h("b", {}, c.json.title), `. ${c.json.short} Ages ${c.json.minAge} and up${c.json.notes.length ? `. ${c.json.notes.join(", ")}` : ""}.`), h("p", {}, c.json.description),
  c.json.look.length > 0 && h("div", {}, h("h3", {}, "Our check asks you to look at"), h("ul", { class: "studio-notice" }, ...c.json.look.map((x: string) => h("li", {}, x)))),
  findings(c.json.played, false, null),
  c.json.assets.length > 0 && h("div", {}, h("h3", {}, "Pictures and sounds your family added"), h("ul", { class: "studio-list" }, ...c.json.assets.map((a: Added) => h("li", {}, h("span", { class: "studio-asset" }, show(a, origin), a.path))))),
  g.own ? h("p", {}, `Shown as made by ${g.own.author}, as before. If that is not you, did you ask them?`) : names, !g.own && button("Show other names", async () => { const r = await api("GET", ""); if (r.ok) offer((r.json as Studio).names); }, "btn-line"),
  h("label", { class: "tick" }, read, "I played it. There is no real name, school, address, photo of a person or voice in it, and it is fine for other children."), s.child && pw.row, no,
  h("div", { class: "studio-row" }, h("button", { class: "btn-go" }, "Ask to put it on the site"), button("Cancel", () => d.close()))) : no, !c.ok && button("Close", () => d.close()));
}
void start();
