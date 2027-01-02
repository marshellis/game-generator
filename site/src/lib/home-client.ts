// The front page in the browser: search and filters (kept in the address), "Keep playing", and coming back to the same place.
import { asksNothing, find, readAsk, writeAsk, type Ask, type Findable } from "./find";
import { forget, recent, who } from "./recent";
import { arrive } from "./way-back";
import { me } from "./me";
import { inApp } from "./in-app";
import { olderClass, shownTo, tooOldForApp } from "./ages";
import { agesNow, settled } from "./ages-client";

const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!;
const every = (JSON.parse($("#find-list").textContent || "[]") as Findable[]).filter((g) => !((g.camera || !g.phone) && inApp())), games = () => every.filter((g) => shownTo(g.age, agesNow()));
const results = $("#results"), title = $("#results-title"), q = $<HTMLInputElement>("#q"), kind = $<HTMLSelectElement>("#kind"), only = [...document.querySelectorAll<HTMLButtonElement>("[data-only]")];
/** A copy of a game's cartridge, wherever on the shelves it stands. */
function cartridge(id: string): HTMLLIElement | null {
  const from = document.querySelector<HTMLElement>(`#shelves [data-shelf] .cart[data-id="${CSS.escape(id)}"]`);
  if (!from) return null;
  const li = document.createElement("li"); li.append(from.cloneNode(true)); return li;
}
let ask: Ask = readAsk(location.search);
if (!ask.q) ask.q = q.value.trim(); // typed before this script was here
const sheets = JSON.parse($("#make-list").textContent || "[]") as Findable[], makeBox = $("#results-make");
/** Exact exercises and puzzles by name ("math snake", "times tables"), made on demand at /make. Best first. Only when somebody typed something. */
function makeable(): Findable[] {
  const found = ask.q.trim() && !ask.only.size && (!ask.shelf || ask.shelf === "puzzles") ? find(sheets, { ...ask, shelf: "" }).slice(0, 6) : [];
  const list = makeBox.querySelector("ul")!, rows = new Map([...list.children].map((li) => [(li as HTMLElement).dataset.make!, li as HTMLElement]));
  rows.forEach((li) => { li.hidden = true; }); found.forEach((m) => { const li = rows.get(m.id)!; li.hidden = false; list.append(li); });
  makeBox.hidden = !found.length;
  return found;
}

function show(): void {
  const nothing = asksNothing(ask), found = nothing ? [] : find(games(), ask), none = !nothing && found.length === 0;
  $("#front").hidden = !nothing; $("#shelves").hidden = !nothing; results.hidden = nothing;
  if (q.value.trim() !== ask.q) q.value = ask.q;
  kind.value = ask.shelf;
  for (const b of only) b.setAttribute("aria-pressed", String(ask.only.has(b.dataset.only!)));
  $("[data-all]").setAttribute("aria-pressed", String(nothing));
  if (nothing) return;
  const makeOnly = makeable().length > 0 && none; // nothing but something to make: no "try one of these" over the very thing they asked for
  title.textContent = makeOnly ? "Found it" : none ? "No game like that. Try one of these." : `${found.length} ${found.length === 1 ? "game" : "games"}`;
  $("#results-older").hidden = !none || makeOnly || find(every, ask).length === 0;
  $("#find-said").textContent = title.textContent + ($("#results-older").hidden ? "" : " There is one for older players.");
  results.querySelector("ul")!.replaceChildren(...(makeOnly ? [] : none ? ["laser-hop", "flappy", "maze", "hoop-heat", "cop-chase"] : found.map((g) => g.id)).map(cartridge).filter((x) => x !== null));
}
function change(next: Partial<Ask>, push = true): void {
  ask = { ...ask, ...next };
  history[push ? "pushState" : "replaceState"](null, "", "/" + writeAsk(ask)); show();
}

let typing = 0;
q.addEventListener("input", () => { clearTimeout(typing); typing = window.setTimeout(() => change({ q: q.value.trim() }, false), 120); });
q.form!.addEventListener("submit", (e) => { e.preventDefault(); clearTimeout(typing); change({ q: q.value.trim() }, false); q.blur(); results.scrollIntoView({ block: "nearest" }); });
kind.addEventListener("change", () => change({ shelf: kind.value }));
for (const b of only) b.addEventListener("click", () => { const s = new Set(ask.only); if (!s.delete(b.dataset.only!)) s.add(b.dataset.only!); change({ only: s }); });
const clear = () => change({ q: "", shelf: "", only: new Set() });
$("[data-all]").addEventListener("click", clear);
$("[data-clear]").addEventListener("click", () => { clear(); q.focus(); });
document.querySelectorAll<HTMLAnchorElement>("a[data-ask]").forEach((a) => a.addEventListener("click", (e) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault(); change(readAsk(a.search)); $("#finder").scrollIntoView(); title.tabIndex = -1; title.focus({ preventScroll: true });
}));
addEventListener("popstate", () => { ask = readAsk(location.search); show(); });
show();

// ---- Keep playing: from this browser only, apart for each player ----
const keep = document.getElementById("keep");
function keepPlaying(player: string): void {
  if (!keep) return;
  const cards = recent(localStorage, player).filter((id) => shownTo(every.find((g) => g.id === id)?.age, agesNow())).map((id) => {
    const li = cartridge(id); if (!li) return null;
    const name = li.querySelector(".cart-title")!.textContent, b = document.createElement("button");
    b.type = "button"; b.className = "cart-remove"; b.textContent = "Remove"; b.setAttribute("aria-label", `Remove ${name} from Keep playing`);
    b.addEventListener("click", () => { forget(localStorage, player, id); li.remove(); if (!keep.querySelector("li")) { keep.hidden = true; q.focus({ preventScroll: true }); } else document.getElementById("keep-title")!.focus({ preventScroll: true }); });
    li.append(b); return li;
  }).filter((x) => x !== null);
  keep.querySelector("ul")!.replaceChildren(...cards); keep.hidden = cards.length === 0;
}
const back = arrive();
void Promise.all([me(), settled]).then(([m]) => { show(); try { keepPlaying(who(m?.username)); } catch { /* storage blocked */ } back(); });

// ---- Made by families: put on the site from the studio, so they are not in the built page (docs/studio.md) ----
const made = document.getElementById("made")!;
interface Made { id: string; title: string; short: string; emoji: string; maker: string; minAge: number; phone: boolean; notes: string[]; cover?: string }
void fetch("/api/made").then((r) => (r.ok ? r.json() : { games: [] })).then(({ games: list }: { games: Made[] }) => {
  const el = (tag: string, cls: string, text = "") => { const e = document.createElement(tag); e.className = cls; e.textContent = text; return e; };   // their words are only ever text
  made.querySelector("ul")!.replaceChildren(...list.map((g) => {
    const li = document.createElement("li"), a = el("a", `cart in-tap ${olderClass(g.minAge) ?? ""} ${!g.phone || tooOldForApp(g) ? "out-of-app" : ""}`) as HTMLAnchorElement, label = el("span", "cart-label"), text = el("span", "cart-text");
    a.href = `/made/${g.id}`; a.dataset.id = `made-${g.id}`;
    if (g.cover) { const img = document.createElement("img"); img.src = made.dataset.origin + g.cover; img.alt = ""; img.width = 480; img.height = 576; img.loading = "lazy"; label.append(img); } else label.append(el("span", "cart-emoji", g.emoji));
    const age = el("span", "age", `${g.minAge}+`); age.setAttribute("aria-label", `Ages ${g.minAge} and up`); age.setAttribute("role", "img"); label.append(age);
    text.append(el("h3", "cart-title", g.title), el("span", "cart-by", `by ${g.maker}`), el("span", "cart-short", g.short));
    if (g.notes.length || !g.phone) { const n = el("span", "cart-notes"); n.append(...g.notes.map((x) => el("span", "", x)), ...(g.phone ? [] : [el("span", "cart-desk", "Best on a computer")])); text.append(n); }
    a.append(label, text, el("span", "cart-pins")); li.append(a); return li;
  }));
  made.hidden = list.length === 0;
}).catch(() => { /* the shelf stays away */ });
