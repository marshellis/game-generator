// Browser-side personalization: header chip + menu, login/signup modal, solve
// recording (with a sign-in nudge for logged-out players), solved badges on
// grade lists, home count, and the /profile listing. All network calls degrade
// silently — gameplay never depends on them.
import { groupByGame, type GameGroup } from "./profile/completions";
import { deriveBadges, earnedBadgeIds, currentStreak, type Badge } from "./profile/badges";
import { AVATARS, AVATAR_COLORS, DEFAULT_AVATAR, DEFAULT_COLOR, sanitizeAvatar, sanitizeColor } from "./profile/avatars";
import { nickname } from "./profile/nicknames";
import type { Completion } from "./profile/types";
import { moveSaved } from "../games/typing/saved";
import { renderLearner } from "./learner-client";
import { me, type Me } from "./me";
import { players, whoIsPlaying } from "./who-client";

type Meta = { game?: string; puzzleId?: string; grade?: string };

/** A solid-color circle holding the avatar emoji — reused in chip, modal, profile. */
function avatarCircle(avatar: string, color: string, size = 28): string {
  return `<span style="display:inline-flex;align-items:center;justify-content:center;flex:none;` +
    `width:${size}px;height:${size}px;border-radius:9999px;background:${color};font-size:${Math.round(size * 0.58)}px;line-height:1;">${avatar}</span>`;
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

const MASTERY_NEED = 5;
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

const FONT =
  "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";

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
    const r = await fetch("/api/family/learn/report", {
      method: "POST",
      credentials: "same-origin",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ game: meta.game, puzzleId: meta.puzzleId }),
    });
    const j = r.ok ? ((await r.json()) as { celebrate?: { emoji: string; label: string }[] }) : {};
    j.celebrate?.forEach((c, i) => setTimeout(() => toastBadge(c, "Goal reached!"), 700 + i * 600));
  } catch {
    // ignore — recording is best-effort
  }
}

// One-time inline <style> for hover states (inline element styles can't do :hover,
// and a dedicated style block can't be stripped by Tailwind purging).
function ensureStyles(): void {
  if (document.getElementById("mg-profile-styles")) return;
  const s = document.createElement("style");
  s.id = "mg-profile-styles";
  s.textContent =
    "#profile-chip [data-chip]:hover{background:#f8fafc;border-color:#94a3b8}" +
    "[data-menu] a:hover,[data-menu] [data-logout]:hover{background:#f1f5f9}";
  document.head.appendChild(s);
}

// ---- header chip + menu ---------------------------------------------------
function renderChip(me: Me): void {
  const slot = document.getElementById("profile-chip");
  if (!slot) return;
  ensureStyles();
  slot.style.position = "relative";
  slot.innerHTML = "";
  const btn = document.createElement("button");
  btn.type = "button";
  btn.setAttribute("data-chip", "");
  if (me) {
    btn.style.cssText =
      "display:inline-flex;align-items:center;gap:6px;border:1px solid #cbd5e1;background:#fff;border-radius:9999px;" +
      `min-height:44px;padding:3px 14px 3px 8px;font-size:16px;font-weight:600;color:#334155;cursor:pointer;transition:background .15s,border-color .15s;font-family:${FONT};`;
    btn.innerHTML = `${avatarCircle(sanitizeAvatar(me.avatar), sanitizeColor(me.avatarColor), 24)}<span>${me.username}</span><span aria-hidden="true" style="color:#475569;">▾</span>`;
    btn.addEventListener("click", (e) => { e.stopPropagation(); toggleMenu(); });
  } else {
    btn.style.cssText =
      "border:1px solid #cbd5e1;background:#fff;border-radius:9999px;padding:0 18px;min-height:44px;" +
      `font-size:16px;font-weight:600;color:#334155;cursor:pointer;transition:background .15s,border-color .15s;font-family:${FONT};`;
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
  menu.style.cssText =
    "position:absolute;right:0;top:calc(100% + 6px);min-width:170px;background:#fff;" +
    "border:1px solid #e2e8f0;border-radius:10px;box-shadow:0 10px 30px rgba(0,0,0,.12);" +
    `padding:6px;z-index:10020;font-family:${FONT};`;
  const item =
    "display:block;width:100%;box-sizing:border-box;text-align:left;min-height:44px;padding:11px 12px;" +
    "border:none;background:none;border-radius:7px;font-size:16px;color:#334155;cursor:pointer;text-decoration:none;";
  menu.innerHTML =
    `<a href="/profile" style="${item}">My profile</a>` +
    `<button type="button" data-switch hidden style="${item}display:none;">Someone else is playing</button>` +
    `<a href="/family" style="${item}">For parents</a>` +
    `<button type="button" data-logout style="${item}color:#dc2626;">Log out</button>`;
  slot.appendChild(menu);

  menu.querySelector<HTMLButtonElement>("[data-logout]")!.addEventListener("click", () => {
    void fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" })
      .finally(() => location.reload());
  });

  void players().then((list) => { // only a family's own device has anybody to switch to
    const b = menu.querySelector<HTMLButtonElement>("[data-switch]")!;
    b.hidden = !list.some((p) => p.username !== currentMe?.username); if (b.hidden) b.style.display = "none"; else b.style.display = "block";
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
function openAuthModal(start: "login" | "signup" = "login"): void {
  const overlay = document.createElement("div");
  overlay.style.cssText =
    "position:fixed;inset:0;z-index:10050;display:flex;align-items:center;justify-content:center;" +
    `padding:24px;background:rgba(15,23,42,.6);font-family:${FONT};`;
  const label = "display:block;margin-top:14px;font-size:16px;font-weight:700;color:#0f172a;";
  const input = "width:100%;box-sizing:border-box;min-height:44px;padding:10px 12px;border:1px solid #64748b;border-radius:10px;font-size:16px;margin-top:4px;";
  const btn = "display:block;width:100%;box-sizing:border-box;padding:11px 16px;border-radius:10px;font-size:15px;font-weight:600;cursor:pointer;border:none;";
  overlay.innerHTML = `
    <div role="dialog" aria-modal="true" aria-labelledby="mg-auth-title" style="max-height:100%;overflow:auto;width:100%;max-width:340px;background:#fff;border-radius:16px;padding:28px;box-shadow:0 20px 50px rgba(0,0,0,.25);">
      <h2 id="mg-auth-title" style="margin:0 0 4px;font-size:20px;font-weight:800;color:#0f172a;" data-title>Sign in</h2>
      <p style="margin:0;font-size:16px;line-height:1.45;color:#475569;">Username + PIN. No email needed. <b>You don't need an account to play</b> &mdash; guests can play every game; an account just saves your scores.</p>
      <a href="/join" style="display:block;margin-top:12px;padding:12px;border:2px solid #4f46e5;border-radius:12px;font-size:16px;font-weight:700;color:#4338ca;text-align:center;text-decoration:none;">Did a grown-up add you? Join your family</a>
      <div data-name-typed><label for="mg-username" style="${label}">Username</label>
      <input id="mg-username" data-username autocomplete="username" maxlength="20" style="${input}" /></div>
      <div data-name-picked hidden><p style="${label}margin-bottom:0;">Your nickname</p>
        <div style="display:flex;align-items:center;gap:10px;"><b data-nick aria-live="polite" style="flex:1;font-size:18px;color:#0f172a;"></b>
        <button type="button" data-reroll style="min-height:44px;padding:0 14px;border:1px solid #64748b;border-radius:10px;background:#fff;font-size:16px;font-weight:600;color:#334155;cursor:pointer;">Another one</button></div>
        <p style="margin:4px 0 0;font-size:16px;line-height:1.45;color:#475569;">We pick it, so nobody can tell who you are. Write it down with your PIN: we can't look them up for you.</p></div>
      <label for="mg-pin" style="${label}">PIN <span data-pin-hint style="font-weight:400;">(4 to 8 numbers)</span></label>
      <input id="mg-pin" data-pin inputmode="numeric" autocomplete="off" maxlength="8" style="${input}" />
      <div data-avatar-picker hidden style="margin-top:14px;">
        <p style="margin:0 0 8px;font-size:13px;font-weight:600;color:#334155;">Pick your character</p>
        <div data-av-preview style="display:flex;justify-content:center;margin-bottom:10px;"></div>
        <div data-av-grid style="display:grid;grid-template-columns:repeat(auto-fill,minmax(44px,1fr));gap:4px;"></div>
        <div data-col-row style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:10px;"></div>
      </div>
      <p data-alone hidden style="margin:14px 0 0;font-size:16px;line-height:1.45;color:#475569;">You get the same play time as a guest, and your nickname and best scores go on the leaderboards. For more play time, <a href="/family" style="color:#4338ca;font-weight:600;">ask a grown-up to add you</a>. <a href="/privacy" target="_blank" style="color:#4338ca;font-weight:600;">What we keep about you</a></p>
      <p data-error role="alert" style="margin:10px 0 0;font-size:16px;color:#b91c1c;min-height:16px;"></p>
      <button data-submit style="${btn}background:#4f46e5;color:#fff;margin-top:8px;">Sign in</button>
      <button data-toggle style="background:none;border:none;margin-top:8px;min-height:44px;width:100%;font-size:16px;font-weight:600;color:#4338ca;cursor:pointer;">New here? Create a profile</button>
      <button data-cancel style="background:none;border:none;min-height:44px;width:100%;font-size:16px;color:#475569;cursor:pointer;">Keep playing as a guest</button>
    </div>`;
  document.body.appendChild(overlay);

  let mode: "login" | "signup" = "login";
  const $ = <T extends HTMLElement>(sel: string) => overlay.querySelector<T>(sel)!;
  const error = $("[data-error]");
  const submit = $<HTMLButtonElement>("[data-submit]");
  const usernameEl = $<HTMLInputElement>("[data-username]");
  const pinEl = $<HTMLInputElement>("[data-pin]");

  // Avatar picker (signup only). Defaults to a random character so each new kid
  // starts unique. Selection is held locally and sent with the signup request.
  const picker = $("[data-avatar-picker]");
  const preview = $("[data-av-preview]");
  const avGrid = $("[data-av-grid]");
  const colRow = $("[data-col-row]");
  let selAvatar = AVATARS[Math.floor(Math.random() * AVATARS.length)] ?? DEFAULT_AVATAR;
  let selColor = AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)] ?? DEFAULT_COLOR;
  const syncSel = () => {
    preview.innerHTML = avatarCircle(selAvatar, selColor, 52);
    avGrid.querySelectorAll<HTMLElement>("[data-av-opt]").forEach((el) => {
      const on = el.getAttribute("data-av-opt") === selAvatar;
      el.style.borderColor = on ? "#4f46e5" : "transparent";
      el.style.background = on ? "#eef2ff" : "#f8fafc";
    });
    colRow.querySelectorAll<HTMLElement>("[data-col-opt]").forEach((el) => {
      el.style.borderColor = el.getAttribute("data-col-opt") === selColor ? "#0f172a" : "#e2e8f0";
    });
  };
  for (const a of AVATARS) {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = a; b.setAttribute("data-av-opt", a); b.setAttribute("aria-label", `Character ${a}`);
    b.style.cssText = "display:flex;align-items:center;justify-content:center;height:44px;border-radius:9px;border:2px solid transparent;background:#f8fafc;font-size:20px;line-height:1;cursor:pointer;";
    b.addEventListener("click", () => { selAvatar = a; syncSel(); });
    avGrid.appendChild(b);
  }
  for (const c of AVATAR_COLORS) {
    const b = document.createElement("button");
    b.type = "button"; b.setAttribute("data-col-opt", c); b.setAttribute("aria-label", `Colour ${colRow.children.length + 1}`);
    b.style.cssText = `width:44px;height:44px;border-radius:9999px;background:${c};border:2px solid #e2e8f0;cursor:pointer;`;
    b.addEventListener("click", () => { selColor = c; syncSel(); });
    colRow.appendChild(b);
  }
  syncSel();

  const setMode = (m: "login" | "signup") => {
    mode = m;
    $("[data-title]").textContent = m === "login" ? "Sign in" : "Create a profile";
    submit.textContent = m === "login" ? "Sign in" : "Create profile";
    $("[data-toggle]").textContent = m === "login" ? "New here? Create a profile" : "Have a profile? Sign in";
    picker.hidden = m === "login";
    for (const [sel, on] of [["[data-name-typed]", m === "login"], ["[data-name-picked]", m === "signup"], ["[data-alone]", m === "signup"]] as const) $(sel).hidden = !on;
    $("[data-pin-hint]").textContent = m === "login" ? "(4 to 8 numbers)" : "(6 numbers)";
    pinEl.maxLength = m === "login" ? 8 : 6;
  };
  const nick = $("[data-nick]"), reroll = () => { nick.textContent = nickname(); };
  reroll();
  $("[data-reroll]").addEventListener("click", reroll);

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
  $("[data-toggle]").addEventListener("click", () => { setMode(mode === "login" ? "signup" : "login"); (mode === "login" ? usernameEl : pinEl).focus(); });
  // PINs are numeric only — strip anything else as the player types.
  pinEl.addEventListener("input", () => { pinEl.value = pinEl.value.replace(/\D/g, ""); });

  const doSubmit = async () => {
    const username = mode === "login" ? usernameEl.value.trim() : nick.textContent!;
    const pin = pinEl.value.trim();
    error.textContent = "";
    submit.disabled = true;
    try {
      const r = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        credentials: "same-origin",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(mode === "signup" ? { username, pin, avatar: selAvatar, avatarColor: selColor } : { username, pin }),
      });
      if (r.ok) {
        // Save a solve the player made before signing in, then refresh everything.
        if (pendingCompletion) { await postCompletion(pendingCompletion); pendingCompletion = null; }
        location.reload();
        return;
      }
      const why = ((await r.json().catch(() => null)) as { error?: string } | null)?.error;
      if (r.status === 409) reroll();
      error.textContent =
        r.status === 409 ? "Somebody has that nickname already. Here is another one." :
        r.status === 401 ? "Wrong username or PIN." :
        why === "too-many-new" ? "Too many new profiles from here today. Try again tomorrow." :
        r.status === 429 ? "Too many tries. Wait 15 minutes." :
        why === "pin-six" ? "Pick 6 numbers for your PIN, not in a row like 123456." :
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
  setMode(start);
  (start === "login" ? usernameEl : pinEl).focus();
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
  wrap.style.cssText = "margin-top:18px;padding-top:16px;border-top:1px solid #e2e8f0;";
  wrap.innerHTML = `<p style="margin:0 0 8px;font-size:16px;color:#475569;">Want to keep track of what you've solved?</p>`;
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = "Sign in to save your progress";
  b.style.cssText =
    "display:block;width:100%;box-sizing:border-box;padding:10px 16px;border-radius:10px;" +
    `font-size:14px;font-weight:600;cursor:pointer;border:1px solid #c7d2fe;background:#eef2ff;color:#4f46e5;font-family:${FONT};`;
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
  t.style.cssText =
    "position:fixed;left:50%;top:24px;transform:translateX(-50%);z-index:10080;" +
    "display:flex;align-items:center;gap:10px;background:#fff;border-radius:14px;padding:12px 18px;" +
    `box-shadow:0 16px 40px rgba(15,23,42,.28);font-family:${FONT};border:2px solid #facc15;max-width:90vw;`;
  t.innerHTML =
    `<span style="font-size:30px;line-height:1;">${b.emoji}</span>` +
    `<span style="text-align:left;"><span style="display:block;font-size:11px;font-weight:700;letter-spacing:.04em;color:#854d0e;">${title}</span>` +
    `<span style="display:block;font-size:16px;font-weight:800;color:#0f172a;">${b.label}</span></span>`;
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
  const ring = b.earned ? "#facc15" : "#e2e8f0";
  const bg = b.earned ? "#fffbeb" : "#f8fafc";
  const titleColor = b.earned ? "#0f172a" : "#475569";
  const emoji = b.earned
    ? `<span style="font-size:30px;line-height:1;">${b.emoji}</span>`
    : `<span style="font-size:30px;line-height:1;filter:grayscale(1);opacity:.45;">${b.emoji}</span>`;
  const sub = b.earned
    ? `<span style="font-size:14px;color:#854d0e;font-weight:600;">${esc(b.description)}</span>`
    : `<span style="font-size:14px;color:#475569;">${esc(b.description)}</span>` +
      `<span style="display:block;margin-top:4px;height:5px;border-radius:9999px;background:#e2e8f0;overflow:hidden;">` +
        `<span style="display:block;height:100%;width:${Math.min(100, Math.round((b.have / b.need) * 100))}%;background:#cbd5e1;"></span></span>`;
  return `<div title="${esc(b.label)}" style="border:2px solid ${ring};background:${bg};border-radius:14px;padding:12px;display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;">
    ${emoji}
    <span style="font-size:13px;font-weight:800;color:${titleColor};line-height:1.15;">${esc(b.label)}</span>
    ${sub}
  </div>`;
}

async function renderProfile(me: Me): Promise<void> {
  const root = document.getElementById("profile-root");
  if (!root) return;
  if (!me) {
    root.innerHTML = `<div style="background:#fff;border:1px solid #cbd5e1;border-radius:14px 14px 6px 6px;padding:24px;max-width:36rem;">
      <h2 style="margin:0;font-size:20px;font-weight:800;color:#0f172a;">Nothing here yet</h2>
      <p style="margin:8px 0 16px;font-size:16px;line-height:1.5;color:#334155;">Puzzles you solve, badges and high scores show up here when you sign in. You can play every game without signing in.</p>
      <div style="display:flex;flex-wrap:wrap;gap:12px;">
        <button id="profile-signin" type="button" style="min-height:44px;padding:0 20px;border:none;border-radius:10px;background:#17245c;color:#fff;font-size:16px;font-weight:700;cursor:pointer;">Sign in</button>
        <a href="/" style="display:inline-flex;align-items:center;min-height:44px;padding:0 20px;border-radius:10px;border:2px solid #17245c;color:#17245c;font-size:16px;font-weight:700;text-decoration:none;">Pick a game</a>
      </div></div>`;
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
  const header = `<div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;">
      ${avatarCircle(av, avc, 56)}
      <span style="font-size:22px;font-weight:800;color:#0f172a;">${esc(me.username)}</span>
    </div>`;

  if (total === 0) {
    root.innerHTML = header + `<div style="text-align:center;padding:32px 16px;background:#f8fafc;border-radius:16px;">
      <div style="font-size:48px;">🎯</div>
      <p style="font-size:17px;font-weight:700;margin:10px 0 4px;color:#0f172a;">No trophies yet, ${esc(me.username)}!</p>
      <p style="color:#475569;margin:0 0 16px;">Solve your first puzzle to start your collection.</p>
      <a href="/" style="display:inline-block;background:#4f46e5;color:#fff;text-decoration:none;font-weight:600;padding:10px 18px;border-radius:10px;">Pick a game →</a>
    </div>`;
    return;
  }

  const stat = (big: string, small: string) =>
    `<div style="flex:1;min-width:96px;background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:14px 12px;text-align:center;">
      <div style="font-size:26px;font-weight:800;color:#0f172a;line-height:1;">${big}</div>
      <div style="font-size:14px;color:#475569;margin-top:4px;">${small}</div></div>`;

  const cards = groups.map((g) => {
    const meta = GAME_META[g.game] ?? { label: g.game, emoji: "🎮", path: "/" };
    const mastered = g.count >= MASTERY_NEED;
    const progress = mastered
      ? `<span style="font-size:14px;color:#854d0e;font-weight:700;">⭐ Mastered</span>`
      : `<span style="display:block;margin-top:6px;height:6px;border-radius:9999px;background:#eef2f7;overflow:hidden;">
           <span style="display:block;height:100%;width:${Math.round((g.count / MASTERY_NEED) * 100)}%;background:#4f46e5;"></span></span>
         <span style="font-size:14px;color:#475569;">${g.count}/${MASTERY_NEED} to master</span>`;
    return `<a href="${meta.path}" style="display:block;text-decoration:none;background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:14px;">
      <div style="display:flex;align-items:center;gap:10px;">
        <span style="font-size:26px;line-height:1;">${meta.emoji}</span>
        <span style="flex:1;"><span style="display:block;font-size:15px;font-weight:800;color:#0f172a;">${esc(meta.label)}</span>
        <span style="font-size:14px;color:#475569;">${g.count} solved</span></span>
      </div>
      <div style="margin-top:10px;">${progress}</div>
    </a>`;
  }).join("");

  root.innerHTML = header + `
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:24px;">
      ${stat(String(total), "puzzles solved")}
      ${stat(`${earnedCount}<span style="font-size:16px;color:#475569;">/${badges.length}</span>`, "badges earned")}
      ${stat(streak > 0 ? `🔥 ${streak}` : "—", streak > 0 ? "day streak" : "no streak yet")}
    </div>

    <h2 style="font-size:16px;font-weight:800;color:#0f172a;margin:0 0 12px;">🏆 Trophy shelf</h2>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:10px;margin-bottom:28px;">
      ${badges.map(badgeChip).join("")}
    </div>

    <h2 style="font-size:16px;font-weight:800;color:#0f172a;margin:0 0 12px;">By game</h2>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:10px;">
      ${cards}
    </div>`;

  // Earned badges shown here count as "seen" so the next solve only toasts new ones.
  saveSeen(earnedBadgeIds(completions, Date.now()));
}

// ---- /profile: an account without a family looks after itself ----------------
async function renderOwnAccount(me: NonNullable<Me>): Promise<void> {
  const root = document.getElementById("account-root");
  if (!root) return;
  const st = await fetch("/api/family/play/status", { credentials: "same-origin" }).then((r) => r.json(), () => null) as { unmanaged?: boolean; alone?: boolean } | null;
  if (!st?.unmanaged && !st?.alone) return; // in a family: the parent does this on /family
  const btn = "min-height:44px;padding:0 16px;border-radius:10px;border:1px solid #64748b;background:#fff;font-size:16px;font-weight:600;color:#334155;cursor:pointer;";
  root.innerHTML = `<h2 style="font-size:20px;font-weight:800;color:#0f172a;margin:0;">My account</h2>
    <p style="margin:6px 0 12px;font-size:16px;line-height:1.5;color:#334155;">${st.alone ? 'You get the same play time as a guest each day. For more, <a href="/family" style="color:#4338ca;font-weight:600;">ask a grown-up to add you</a>. ' : '<a href="/family" style="color:#4338ca;font-weight:600;">Ask a grown-up to add you</a> to a family. '}</p>
    <div style="display:flex;flex-wrap:wrap;gap:10px;"><a href="/api/me/export" download="${esc(me.username)}-data.json" style="${btn}display:inline-flex;align-items:center;text-decoration:none;">Download my data</a>
      <button type="button" data-do="nick" style="${btn}">Change my nickname</button><button type="button" data-do="gone" style="${btn}color:#b91c1c;">Delete my account</button></div>
    <form hidden style="margin-top:14px;max-width:28rem;border:1px solid #cbd5e1;border-radius:14px;background:#fff;padding:16px;"></form>`;
  const form = root.querySelector("form")!;
  root.querySelectorAll<HTMLElement>("[data-do]").forEach((b) => b.addEventListener("click", () => {
    const rename = b.dataset.do === "nick";
    form.hidden = false;
    form.innerHTML = (rename
      ? `<p style="margin:0;font-size:16px;color:#334155;">Your new nickname. Your scores and puzzles come with you.</p><div style="display:flex;align-items:center;gap:10px;margin-top:6px;"><b data-nick aria-live="polite" style="flex:1;font-size:18px;">${nickname()}</b><button type="button" data-reroll style="${btn}">Another one</button></div>`
      : `<p style="margin:0;font-size:16px;color:#334155;">This deletes <b>${esc(me.username)}</b>, your scores and your puzzles for good. Nobody can bring them back.</p>`) +
      `<label style="display:block;margin-top:12px;font-size:16px;font-weight:700;">Your PIN<input data-pin inputmode="numeric" autocomplete="off" maxlength="8" required style="display:block;width:100%;box-sizing:border-box;min-height:44px;margin-top:4px;padding:10px 12px;border:1px solid #64748b;border-radius:10px;font-size:16px;"></label>
      <p role="alert" style="margin:8px 0;font-size:16px;color:#b91c1c;"></p><button style="${btn}border:none;color:#fff;background:${rename ? "#17245c" : "#b91c1c"};">${rename ? "Use this nickname" : "Delete for good"}</button>`;
    form.querySelector("[data-reroll]")?.addEventListener("click", () => { form.querySelector("[data-nick]")!.textContent = nickname(); });
    const pin = form.querySelector<HTMLInputElement>("[data-pin]")!;
    pin.focus();
    form.onsubmit = async (e) => {
      e.preventDefault();
      const r = await fetch("/api/me", { method: rename ? "PATCH" : "DELETE", credentials: "same-origin", headers: { "content-type": "application/json" },
        body: JSON.stringify({ pin: pin.value.trim(), nickname: form.querySelector("[data-nick]")?.textContent }) }).catch(() => null);
      if (r?.ok) { moveSaved(localStorage, me.username, rename ? form.querySelector("[data-nick]")!.textContent : null); if (rename) location.reload(); else { try { localStorage.removeItem(SEEN_KEY); } catch { /* ignore */ } location.href = "/"; } return; }
      form.querySelector("[role=alert]")!.textContent = r?.status === 403 ? "That is not your PIN." : r?.status === 429 ? "Too many tries. Wait 15 minutes." : r?.status === 409 ? "Somebody has that nickname already. Pick another one." : "That did not work. Try again.";
    };
  }));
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
  // A game's "Make a profile" link lands here.
  if (!currentMe && location.hash === "#new") openAuthModal("signup");
  if (currentMe) void renderLearner(document.getElementById("learner-root"));
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => void init());
} else {
  void init();
}
