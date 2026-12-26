// The front page in the browser: search and filters (kept in the address), "Keep playing", and coming back to the same place.
import { asksNothing, find, readAsk, writeAsk, type Ask, type Findable } from "./find";
import { forget, recent, who } from "./recent";
import { arrive } from "./way-back";
import { me } from "./me";
import { inApp } from "./in-app";
import { shownTo } from "./ages";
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

function show(): void {
  const nothing = asksNothing(ask), found = nothing ? [] : find(games(), ask), none = !nothing && found.length === 0;
  $("#front").hidden = !nothing; $("#shelves").hidden = !nothing; results.hidden = nothing;
  if (q.value.trim() !== ask.q) q.value = ask.q;
  kind.value = ask.shelf;
  for (const b of only) b.setAttribute("aria-pressed", String(ask.only.has(b.dataset.only!)));
  $("[data-all]").setAttribute("aria-pressed", String(nothing));
  if (nothing) return;
  title.textContent = none ? "No game like that. Try one of these." : `${found.length} ${found.length === 1 ? "game" : "games"}`;
  $("#results-older").hidden = !none || find(every, ask).length === 0;
  $("#find-said").textContent = title.textContent + ($("#results-older").hidden ? "" : " There is one for older players.");
  results.querySelector("ul")!.replaceChildren(...(none ? ["laser-hop", "flappy", "maze", "hoop-heat", "cop-chase"] : found.map((g) => g.id)).map(cartridge).filter((x) => x !== null));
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
