// "Back to games" returns to the same view, shelf and place. Kept for this tab only (sessionStorage).
const PLACE = "mg_place", COMING = "mg_back";
interface Place { url: string; y: number; rows: Record<string, number> }
const rows = () => [...document.querySelectorAll<HTMLElement>("[data-shelf]")];
const store = (f: (s: Storage) => void) => { try { f(sessionStorage); } catch { /* blocked: the top of the page will do */ } };

/** On the front page: remember the place when leaving; if somebody just pressed "Back to games", go there. Returns what puts the scroll back. */
export function arrive(): () => void {
  addEventListener("pagehide", () => store((s) => s.setItem(PLACE, JSON.stringify({ url: location.search, y: scrollY, rows: Object.fromEntries(rows().map((r) => [r.dataset.shelf, r.querySelector(".row")!.scrollLeft]).filter(([, x]) => x)) } satisfies Place))));
  let place: Place | null = null;
  store((s) => { if (s.getItem(COMING)) { s.removeItem(COMING); place = JSON.parse(s.getItem(PLACE) ?? "null") as Place | null; } });
  return () => { if (!place) return; for (const r of rows()) { const x = place.rows?.[r.dataset.shelf!]; if (x) r.querySelector(".row")!.scrollLeft = x; } scrollTo(0, place.y || 0); };
}
/** On every other page: a link to the front page inside the page itself is a way back, not a fresh start. */
export function wayBack(): void {
  document.addEventListener("click", (e) => {
    const a = (e.target as Element).closest?.<HTMLAnchorElement>("main a[href='/']"); if (!a) return;
    store((s) => { const place = JSON.parse(s.getItem(PLACE) ?? "null") as Place | null; if (place) { s.setItem(COMING, "1"); a.href = "/" + (/^\?[\w=&%,.+-]*$/.test(place.url) ? place.url : ""); } });
  }, true);
}
