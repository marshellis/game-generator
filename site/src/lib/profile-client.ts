// Browser-side personalization: header chip + menu, login/signup modal, solve
// recording (with a sign-in nudge for logged-out players), solved badges on
// grade lists, home count, and the /profile listing. All network calls degrade
// silently — gameplay never depends on them.
import { groupByGame, type GameGroup } from "./profile/completions";
import { deriveBadges, earnedBadgeIds, currentStreak, type Badge } from "./profile/badges";
import { sanitizeAvatar, sanitizeColor } from "./profile/avatars";
import { nickname } from "./profile/nicknames";
import type { Completion } from "./profile/types";
import { moveSaved } from "../games/typing/saved";
import { renderLearner } from "./learner-client";
import { me, type Me } from "./me";
import { players, whoIsPlaying } from "./who-client";

type Meta = { game?: string; puzzleId?: string; grade?: string };

/** A solid-color circle holding the avatar emoji — reused in chip, modal, profile. */
function avatarCircle(avatar: string, color: string, size = 28): string {
  return `<span class="avatar" style="width:${size}px;height:${size}px;background:${color};font-size:${Math.round(size * 0.58)}px">${avatar}</span>`;
}

const GAME_META: Record<string, { label: string; emoji: string; path: string }> = {
  "logic-grid": { label: "Logic Grid", emoji: "🧩", path: "/logic-grid" },
  "math-packet": { label: "Math Worksheets", emoji: "🔢", path: "/math" },
  "maze": { label: "Mazes", emoji: "🌀", path: "/maze" },
  "sudoku": { label: "Sudoku", emoji: "⭐", path: "/sudoku" },
  "word-search": { label: "Word Search", emoji: "🔎", path: "/word-search" },
  "kenken": { label: "Number Cages", emoji: "✖️", path: "/number-cages" },
  "typing": { label: "Typing", emoji: "⌨️", path: "/typing" },
};

const STAR_AT = 5;
const SEEN_KEY = "mg_seen_badges";

// In-memory completion list, seeded once and kept current so the solve handler
// can derive badges optimistically (the server write may not have landed yet).
let completionsCache: Completion[] | null = null;
async function getCompletions(): Promise<Completion[]> {
  if (completionsCache) return completionsCache;
  completionsCache = await fetchCompletions();
  return completionsCache;
}

function loadSeen(): Set<string> {
  try { return new Set(JSON.parse(localStorage.getItem(SEEN_KEY) ?? "[]") as string[]); }
  catch { return new Set(); }
}
function saveSeen(ids: Iterable<string>): void {
  try { localStorage.setItem(SEEN_KEY, JSON.stringify([...ids])); } catch { /* ignore */ }
}

// Set once at init; lets the solve handler decide record-vs-nudge without a round trip.
let currentMe: Me = null;
// A solve made while logged out, held so we can save it the moment the player signs in.
let pendingCompletion: Meta | null = null;

async function fetchCompletions(): Promise<Completion[]> {
  try {
    const r = await fetch("/api/me/completions", { credentials: "same-origin" });
    if (!r.ok) return [];
    const j = (await r.json()) as { completions: Completion[] };
    return j.completions ?? [];
  } catch {
    return [];
  }
}

async function postCompletion(meta: Meta): Promise<void> {
  try {
    await fetch("/api/completions", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(meta),
    });
    // Also feed the learning framework: a finished puzzle counts toward its skill and earns play time.
    // Unmanaged (standalone) accounts get a harmless no-op answer.
    await report({ game: meta.game, puzzleId: meta.puzzleId });
  } catch {
    // ignore — recording is best-effort
  }
}

async function report(body: object): Promise<void> {
  const r = await fetch("/api/family/learn/report", {
    method: "POST",
    credentials: "same-origin",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
    keepalive: true, // a worksheet's marks can go out as the page closes
  });
  const j = r.ok ? ((await r.json()) as { celebrate?: { emoji: string; label: string }[] }) : {};
  j.celebrate?.forEach((c, i) => setTimeout(() => toastBadge(c, "Goal reached!"), 700 + i * 600));
}

// ---- header chip + menu ---------------------------------------------------
function renderChip(me: Me): void {
  const slot = document.getElementById("profile-chip");
  if (!slot) return;
  slot.style.position = "relative";
  slot.innerHTML = "";
  if (!me && location.pathname.replace(/\/$/, "") === "/family") return; // the grown-up's account has its own log-in: "Sign in" up here is the children's
  const btn = document.createElement("button");
  btn.type = "button";
  btn.setAttribute("data-chip", "");
  btn.className = "who";
  if (me) {
    btn.innerHTML = `${avatarCircle(sanitizeAvatar(me.avatar), sanitizeColor(me.avatarColor), 24)}<span class="who-name">${me.username}</span><span aria-hidden="true">▾</span>`;
    btn.addEventListener("click", (e) => { e.stopPropagation(); toggleMenu(); });
  } else {
    btn.textContent = "Sign in";
    btn.addEventListener("click", () => void signIn());
  }
  slot.appendChild(btn);
}

/** On a device that belongs to a family a child picks themselves; anywhere else it is a username and a PIN. */
async function signIn(): Promise<void> {
  const list = await players();
  if (list.length) whoIsPlaying(list, () => openAuthModal()); else openAuthModal();
}

function toggleMenu(): void {
  const slot = document.getElementById("profile-chip");
  if (!slot) return;
  const existing = slot.querySelector("[data-menu]");
  if (existing) { existing.remove(); return; }

  const menu = document.createElement("div");
  menu.setAttribute("data-menu", "");
  menu.className = "menu";
  menu.innerHTML =
    `<a href="/profile">My profile</a>` +
    `<a href="/profile#nickname">Change my nickname</a>` +
    (currentMe?.studio ? `<a href="/studio">Make a game</a>` : "") +
    `<button type="button" data-switch hidden>Someone else is playing</button>` +
    `<a href="/family">Family account</a>` +
    `<button type="button" data-logout>Log out</button>`;
  slot.appendChild(menu);

  menu.querySelector<HTMLButtonElement>("[data-logout]")!.addEventListener("click", () => {
    void fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" })
      .finally(() => location.reload());
  });

  void players().then((list) => { // only a family's own device has anybody to switch to
    const b = menu.querySelector<HTMLButtonElement>("[data-switch]")!;
    b.hidden = !list.some((p) => p.username !== currentMe?.username);
    b.addEventListener("click", () => { cleanup(); whoIsPlaying(list, () => openAuthModal()); });
  });

  const cleanup = () => {
    menu.remove();
    document.removeEventListener("mousedown", onDoc);
    document.removeEventListener("keydown", onKey);
  };
  const onDoc = (e: MouseEvent) => { if (!slot.contains(e.target as Node)) cleanup(); };
  const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") cleanup(); };
  setTimeout(() => {
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
  }, 0);
}

// ---- auth modal -----------------------------------------------------------
function openAuthModal(): void {
  const overlay = document.createElement("div");
  overlay.className = "dialog-back !z-[10050] on-paper";
  overlay.innerHTML = `
    <div role="dialog" aria-modal="true" aria-labelledby="mg-auth-title" class="dialog">
      <h2 id="mg-auth-title">Sign in</h2>
      <p class="mt-1">Username + PIN. No email needed. <b>You don't need an account to play</b> &mdash; guests can play. An account keeps your scores, and a grown-up makes it for you.</p>
      <a href="/join" class="btn-line mt-4 w-full">Did a grown-up add you? Join your family</a>
      <label for="mg-username" class="field-label mt-4">Username</label>
      <input id="mg-username" data-username autocomplete="username" maxlength="20" class="field mt-1 w-full" />
      <label for="mg-pin" class="field-label mt-3">PIN <span class="font-normal">(4 to 8 numbers)</span></label>
      <input id="mg-pin" data-pin inputmode="numeric" autocomplete="off" data-1p-ignore maxlength="8" class="field mt-1 w-full" />
      <p data-error role="alert" class="said bad mt-2"></p>
      <button data-submit class="btn-go mt-3 w-full">Sign in</button>
      <a href="/join#ask" class="btn-text mt-3 w-full">New here? Ask my grown-up</a>
      <button data-cancel class="btn-text w-full">Keep playing as a guest</button>
    </div>`;
  document.body.appendChild(overlay);

  const $ = <T extends HTMLElement>(sel: string) => overlay.querySelector<T>(sel)!;
  const error = $("[data-error]");
  const submit = $<HTMLButtonElement>("[data-submit]");
  const usernameEl = $<HTMLInputElement>("[data-username]");
  const pinEl = $<HTMLInputElement>("[data-pin]");

  const from = document.activeElement as HTMLElement | null;
  const close = () => {
    overlay.remove();
    from?.focus?.();
    document.removeEventListener("keydown", onKey);
  };
  const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", onKey);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });
  $("[data-cancel]").addEventListener("click", close);
  // PINs are numeric only — strip anything else as the player types.
  pinEl.addEventListener("input", () => { pinEl.value = pinEl.value.replace(/\D/g, ""); });

  const doSubmit = async () => {
    const username = usernameEl.value.trim();
    const pin = pinEl.value.trim();
    error.textContent = "";
    submit.disabled = true;
    try {
      const r = await fetch("/api/auth/login", {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ username, pin }),
      });
      if (r.ok) {
        // Save a solve the player made before signing in, then refresh everything.
        if (pendingCompletion) { await postCompletion(pendingCompletion); pendingCompletion = null; }
        location.reload();
        return;
      }
      error.textContent =
        r.status === 401 ? "Wrong username or PIN." :
        r.status === 429 ? "Too many tries. Wait 15 minutes." :
        "Check your username (3-20) and PIN (4-8 digits).";
    } catch {
      error.textContent = "Network error — try again.";
    } finally {
      submit.disabled = false;
    }
  };
  submit.addEventListener("click", () => void doSubmit());
  for (const el of [usernameEl, pinEl]) {
    el.addEventListener("keydown", (e) => { if (e.key === "Enter") void doSubmit(); });
  }
  usernameEl.focus();
}

// ---- solve recording + sign-in nudge --------------------------------------
function readSolvedMeta(): Meta | null {
  const el = document.getElementById("puzzle-meta");
  if (!el?.textContent) return null;
  try { return JSON.parse(el.textContent) as Meta; } catch { return null; }
}

// Add a "save your progress" prompt into the win splash (built by win.ts on solve).
function injectSaveNudge(): void {
  // win.ts splash overlay has role="dialog"; its inner card is the first div.
  const host = document.querySelector<HTMLElement>('[role="dialog"]');
  const target = host?.querySelector<HTMLElement>("div") ?? host;
  if (!target || target.querySelector("[data-save-nudge]")) return;
  const wrap = document.createElement("div");
  wrap.setAttribute("data-save-nudge", "");
  wrap.className = "mt-4 border-t-2 border-slate-200 pt-4";
  wrap.innerHTML = `<p class="mb-2">Want to keep track of what you've solved?</p>`;
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = "Sign in to save your progress";
  b.className = "btn-line w-full";
  b.addEventListener("click", () => openAuthModal());
  wrap.appendChild(b);
  target.appendChild(wrap);
}

function wireSolveRecording(): void {
  document.addEventListener("puzzle:solved", () => {
    const meta = readSolvedMeta();
    if (!meta) return;
    if (currentMe) {
      void postCompletion(meta);
      void maybeCelebrateBadges(meta);
    } else {
      pendingCompletion = meta;
      // Splash overlay is appended synchronously right after this event fires.
      setTimeout(injectSaveNudge, 0);
    }
  });
  // How a worksheet's answers went, skill by skill (games/math-packet/player.ts). Only for somebody signed in: a guest's answers are nobody's.
  document.addEventListener("puzzle:marked", (e) => {
    const meta = readSolvedMeta();
    if (meta && currentMe) report({ ...meta, player: currentMe.username, marks: (e as CustomEvent).detail }).catch(() => { /* best-effort */ });
  });
}

/**
 * After a logged-in solve, optimistically fold the just-solved puzzle into the
 * cached completions, recompute earned badges, and toast any that are newly
 * earned. Purely client-side and best-effort — never blocks gameplay.
 */
async function maybeCelebrateBadges(meta: Meta): Promise<void> {
  if (!meta.game || !meta.puzzleId) return;
  const cache = await getCompletions();
  const field = `${meta.game}:${meta.puzzleId}`;
  if (!cache.some((c) => `${c.game}:${c.puzzleId}` === field)) {
    cache.push({ game: meta.game, puzzleId: meta.puzzleId, grade: meta.grade ?? "", ts: Date.now() });
  }
  const seen = loadSeen();
  const earnedNow = earnedBadgeIds(cache, Date.now());
  const fresh = earnedNow.filter((id) => !seen.has(id));
  saveSeen(earnedNow);
  if (fresh.length === 0) return;
  const byId = new Map(deriveBadges(cache, Date.now()).map((b) => [b.id, b]));
  // Win splash lands first; stack badge toasts above it, one after another.
  setTimeout(() => fresh.forEach((id, i) => { const b = byId.get(id); if (b) setTimeout(() => toastBadge(b), i * 600); }), 700);
}

function toastBadge(b: Pick<Badge, "emoji" | "label">, title = "New badge!"): void {
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  const t = document.createElement("div");
  t.className = "toast"; t.setAttribute("role", "status");
  t.innerHTML = `<span class="text-3xl leading-none" aria-hidden="true">${b.emoji}</span><span><span class="block text-sm font-bold">${title}</span><b class="block text-lg leading-tight">${b.label}</b></span>`;
  if (!reduce) t.animate(
    [{ transform: "translateX(-50%) translateY(-16px)", opacity: 0 }, { transform: "translateX(-50%) translateY(0)", opacity: 1 }],
    { duration: 260, easing: "cubic-bezier(.2,.9,.3,1.3)" },
  );
  document.body.appendChild(t);
  setTimeout(() => {
    const done = () => t.remove();
    if (reduce) return done();
    t.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300 }).finished.then(done, done);
  }, 3200);
}

// ---- solved badges on grade lists ----------------------------------------
async function markSolvedCards(): Promise<void> {
  const cards = Array.from(document.querySelectorAll<HTMLElement>("a[data-puzzle-id]"));
  if (cards.length === 0) return;
  const done = new Set((await getCompletions()).map((c) => `${c.game}:${c.puzzleId}`));
  for (const card of cards) {
    const key = `${card.dataset.game}:${card.dataset.puzzleId}`;
    if (done.has(key)) {
      const badge = card.querySelector<HTMLElement>("[data-solved-badge]");
      if (badge) badge.hidden = false;
    }
  }
}

// ---- home count -----------------------------------------------------------
async function renderHomeCount(): Promise<void> {
  const el = document.getElementById("solved-count");
  if (!el) return;
  const cs = await getCompletions();
  const streak = currentStreak(cs, Date.now());
  if (cs.length > 0) {
    el.textContent = streak > 1 ? `✓ ${cs.length} solved · 🔥 ${streak}-day streak` : `✓ ${cs.length} puzzles solved`;
    el.hidden = false;
  }
}

// ---- /profile listing -----------------------------------------------------
const esc = (s: string) => s.replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]!));

function badgeChip(b: Badge): string {
  return `<div class="card grid content-start justify-items-center gap-1 !p-3 text-center${b.earned ? " !border-[var(--yellow)] !bg-note-bg" : ""}">
    <span class="text-3xl leading-none${b.earned ? "" : " opacity-50 grayscale"}" aria-hidden="true">${b.emoji}</span>
    <b class="leading-tight">${esc(b.label)}</b><span class="text-sm">${esc(b.description)}</span>
    ${b.earned ? "" : `<span class="bar mt-1 w-full"><span style="width:${Math.min(100, Math.round((b.have / b.need) * 100))}%"></span></span>`}
  </div>`;
}

async function renderProfile(me: Me): Promise<void> {
  const root = document.getElementById("profile-root");
  if (!root) return;
  if (!me) {
    root.innerHTML = `<div class="card max-w-xl">
      <h2>Nothing here yet</h2>
      <p class="mb-4 mt-2">Puzzles you solve, badges and high scores show up here when you sign in. You can play every game without signing in.</p>
      <div class="flex flex-wrap gap-3"><button id="profile-signin" type="button" class="btn-go">Sign in</button><a href="/" class="btn-line">Pick a game</a></div></div>`;
    document.getElementById("profile-signin")?.addEventListener("click", () => openAuthModal());
    return;
  }
  const completions = await getCompletions();
  const groups: GameGroup[] = groupByGame(completions);
  const total = groups.reduce((s, g) => s + g.count, 0);
  const badges = deriveBadges(completions, Date.now());
  const earnedCount = badges.filter((b) => b.earned).length;
  const streak = currentStreak(completions, Date.now());

  const av = sanitizeAvatar(me.avatar), avc = sanitizeColor(me.avatarColor);
  const header = `<div class="mb-5 flex items-center gap-3">${avatarCircle(av, avc, 56)}<b class="min-w-0 break-words text-2xl">${esc(me.username)}</b></div>`;

  if (total === 0) {
    root.innerHTML = header + `<div class="card max-w-xl"><h2>No trophies yet</h2><p class="mb-4 mt-2">Solve your first puzzle to start your collection.</p><a href="/" class="btn-go">Pick a game</a></div>`;
    return;
  }

  const stat = (big: string, small: string) =>
    `<div class="card min-w-24 flex-1 !p-3 text-center"><b class="block text-3xl leading-none">${big}</b><span class="mt-1 block text-sm">${small}</span></div>`;

  const cards = groups.map((g) => {
    const meta = GAME_META[g.game] ?? { label: g.game, emoji: "🎮", path: "/" };
    const star = g.count >= STAR_AT;
    const progress = star
      ? `<span class="tag good">⭐ Star</span>`
      : `<span class="bar"><span style="width:${Math.round((g.count / STAR_AT) * 100)}%"></span></span><span class="text-sm">${g.count} of ${STAR_AT} solved for a star</span>`;
    return `<a href="${meta.path}" class="card-link gap-3"><span class="flex items-center gap-3"><span class="text-3xl leading-none" aria-hidden="true">${meta.emoji}</span><span><b class="block">${esc(meta.label)}</b><small>${g.count} solved</small></span></span><span>${progress}</span></a>`;
  }).join("");

  root.innerHTML = header + `
    <div class="mb-8 flex flex-wrap gap-3">
      ${stat(String(total), "puzzles solved")}
      ${stat(`${earnedCount}/${badges.length}`, "badges earned")}
      ${stat(streak > 0 ? `🔥 ${streak}` : "—", streak > 0 ? "day streak" : "no streak yet")}
    </div>
    <h2 class="mb-3">🏆 Trophy shelf</h2>
    <div class="mb-8 grid grid-cols-[repeat(auto-fill,minmax(140px,1fr))] gap-3">${badges.map(badgeChip).join("")}</div>
    <h2 class="mb-3">By game</h2>
    <div class="grid grid-cols-[repeat(auto-fill,minmax(210px,1fr))] gap-4">${cards}</div>`;

  // Earned badges shown here count as "seen" so the next solve only toasts new ones.
  saveSeen(earnedBadgeIds(completions, Date.now()));
}

// ---- /profile: my nickname; and an account without a family looks after the rest of itself too ----
async function renderOwnAccount(me: NonNullable<Me>): Promise<void> {
  const root = document.getElementById("account-root");
  if (!root) return;
  const st = await fetch("/api/family/play/status", { credentials: "same-origin" }).then((r) => r.json(), () => null) as { unmanaged?: boolean; alone?: boolean } | null;
  if (!st) return;
  const family = !st.unmanaged && !st.alone, asksPin = !family || !!me.pin; // in a family the parent does the rest, on /family
  const change = `<button type="button" data-do="nick" class="btn-line">Change my nickname</button>`;
  root.innerHTML = family ? `<h2>My nickname</h2><p class="mb-3 mt-2">You are <b>${esc(me.username)}</b>. You can take another nickname and keep everything you have.</p>${change}<form hidden class="card mt-4 max-w-md"></form>` : `<h2>My account</h2>
    <p class="mb-3 mt-2">${st.alone ? 'You get the same play time as a guest each day. For more, <a href="/family" class="link">ask a grown-up to add you</a>. ' : '<a href="/family" class="link">Ask a grown-up to add you</a> to a family. '}</p>
    <div class="flex flex-wrap gap-3"><a href="/api/me/export" download="${esc(me.username)}-data.json" class="btn-line">Download my data</a>
      ${change}<button type="button" data-do="gone" class="btn-danger">Delete my account</button></div>
    <form hidden class="card mt-4 max-w-md"></form>`;
  const form = root.querySelector("form")!;
  root.querySelectorAll<HTMLElement>("[data-do]").forEach((b) => b.addEventListener("click", () => {
    const rename = b.dataset.do === "nick";
    form.hidden = false;
    form.innerHTML = (rename
      ? `<p>Your new nickname. Your scores and puzzles come with you.</p><div class="mt-2 flex items-center gap-3"><b data-nick aria-live="polite" class="flex-1 text-lg">${nickname()}</b><button type="button" data-reroll class="btn-line">Another one</button></div>`
      : `<p>This deletes <b>${esc(me.username)}</b>, your scores and your puzzles for good. Nobody can bring them back.</p>`) +
      (asksPin ? `<label class="field-label mt-3">Your PIN<input data-pin inputmode="numeric" autocomplete="off" data-1p-ignore maxlength="8" required class="field"></label>` : "") + `
      <p role="alert" class="said bad my-2"></p><button class="${rename ? "btn-go" : "btn-delete"}">${rename ? "Use this nickname" : "Delete for good"}</button>`;
    form.querySelector("[data-reroll]")?.addEventListener("click", () => { form.querySelector("[data-nick]")!.textContent = nickname(); });
    const pin = form.querySelector<HTMLInputElement>("[data-pin]");
    (pin ?? form.querySelector<HTMLElement>("[data-reroll]"))?.focus();
    form.onsubmit = async (e) => {
      e.preventDefault(); const go = form.querySelector<HTMLButtonElement>("button:not([type])")!; go.disabled = true; // a double tap must not count as two tries
      const r = await fetch("/api/me", { method: rename ? "PATCH" : "DELETE", credentials: "same-origin", headers: { "content-type": "application/json" },
        body: JSON.stringify({ pin: pin?.value.trim(), nickname: form.querySelector("[data-nick]")?.textContent }) }).catch(() => null);
      if (r?.ok) { moveSaved(localStorage, me.username, rename ? form.querySelector("[data-nick]")!.textContent : null); if (rename) { history.replaceState(null, "", "/profile"); location.reload(); } else { try { localStorage.removeItem(SEEN_KEY); } catch { /* ignore */ } location.href = "/"; } return; }
      go.disabled = false; form.querySelector("[role=alert]")!.textContent = r?.status === 403 ? "That is not your PIN." : r?.status === 429 ? "Too many tries. Wait 15 minutes." : r?.status === 409 ? "Somebody has that nickname already. Pick another one." : "That did not work. Try again.";
    };
  }));
  // "Change my nickname" in the menu, from any page and from this one.
  const asked = () => { if (location.hash !== "#nickname") return; document.getElementById("learner-root")?.before(root); // first on the page: what loads later cannot push it away
    root.querySelector<HTMLElement>("[data-do=nick]")!.click(); window.scrollTo(0, 0); };
  asked(); window.addEventListener("hashchange", asked);
}

// ---- bootstrap ------------------------------------------------------------
declare global {
  interface Window {
    /** Open the shared login/signup modal — used by other islands (arcade trophy case). */
    mgSignIn?: () => void;
  }
}

async function init(): Promise<void> {
  window.mgSignIn = () => openAuthModal();
  wireSolveRecording();
  currentMe = await me();
  renderChip(currentMe);
  // Seed the "seen" set once so badges earned before this load never toast —
  // only genuinely new ones earned during this session pop.
  void getCompletions().then((cs) => {
    if (loadSeen().size === 0) saveSeen(earnedBadgeIds(cs, Date.now()));
  });
  void markSolvedCards();
  void renderHomeCount();
  void renderProfile(currentMe);
  if (currentMe) void renderOwnAccount(currentMe);
  // Older pages of ours had a "Make a profile" link that lands here.
  if (!currentMe && location.hash === "#new") location.replace("/join");
  if (currentMe) void renderLearner(document.getElementById("learner-root"));
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => void init());
} else {
  void init();
}
