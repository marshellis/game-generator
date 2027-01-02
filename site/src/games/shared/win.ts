// site/src/games/shared/win.ts
// Shared "you won!" celebration: confetti + a splash overlay that points the
// player back to the grade list (pick another puzzle) or the all-games home.
// The back links are read from the GameHeader breadcrumb already on the page, so
// this works for every game with no per-route wiring. Its look: .dialog in styles/parts.css.

const reduceMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

export function confetti(): void {
  if (reduceMotion()) return;
  const colors = ["--yellow", "--coral", "--mint", "--sky", "--edge"];
  for (let i = 0; i < 90; i++) {
    const d = document.createElement("div");
    const size = 7 + Math.random() * 9;
    d.style.cssText =
      `position:fixed;top:-24px;left:${Math.random() * 100}vw;width:${size}px;height:${size}px;` +
      `background:var(${colors[i % colors.length]});z-index:10001;border-radius:2px;pointer-events:none;`;
    document.body.appendChild(d);
    const dur = 1400 + Math.random() * 1500;
    d.animate(
      [{ transform: "translateY(0) rotate(0deg)", opacity: 1 },
       { transform: `translateY(110vh) rotate(${(Math.random() < 0.5 ? -1 : 1) * (360 + Math.random() * 540)}deg)`, opacity: 0.9 }],
      { duration: dur, easing: "cubic-bezier(.18,.6,.4,1)" },
    );
    setTimeout(() => d.remove(), dur);
  }
}

// Kept in this entry of the browser's history, so loading the page again does not forget it, and nothing is stored on the device.
let shown = false, won = false, peeked = typeof history !== "undefined" && !!history.state?.peeked;
// Every puzzle's "Reveal" button has this id. Somebody who saw the answers before finishing has not solved it, and it is not recorded as solved.
if (typeof document !== "undefined") document.addEventListener("click", (e) => { if (!won && (e.target as Element | null)?.closest?.("#reveal")) { peeked = true; history.replaceState({ ...history.state, peeked }, ""); } }, true);
/** Did they look at the answers before finishing? */
export const looked = () => peeked;
let hints = 0;
/** A hint was given. Hints are fine and the puzzle still counts; many of them, and the next one offered is easier. */
export const countHint = () => { hints++; };

const MAKE: Record<string, string> = { sudoku: "sudoku", kenken: "number-cages", maze: "maze", "word-search": "word-search", "math-packet": "math-mix" };
/** The address of a new one, one grade up or down. Nothing when there is none (logic grids are written by hand). */
export function stepUrl(game: string, grade: number, by: 1 | -1, another?: string, grades: number[] = [1, 2, 3, 4, 5, 6, 7, 8]): string | null {
  const to = grade + by;
  if (!grades.includes(to) || !(another || MAKE[game])) return null;
  const [path, query] = (another ?? `/make/${MAKE[game]}`).split("?"), q = new URLSearchParams(query);
  q.set("grade", String(to)); q.delete("only");
  return `${path}?${q}`;
}

/** Show the win splash once. `title` is the celebratory headline. */
export function celebrate(title = "You solved it!"): void {
  if (shown) return;
  shown = true;
  // Single recording chokepoint for every game — the profile client listens for this.
  if (!peeked) { won = true; document.dispatchEvent(new CustomEvent("puzzle:solved")); confetti(); }

  // GameHeader breadcrumb is [All games / <Game> / <grade>]. Last link = grade list
  // (pick another puzzle); middle link names the game.
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>("header nav a"));
  const gradeLink = links[links.length - 1];
  const gameLink = links.length >= 2 ? links[links.length - 2] : null;
  const backHref = gradeLink?.getAttribute("href") || "/";
  const gameName = gameLink?.textContent?.trim() || "another puzzle";
  // A puzzle made on demand: one tap makes the next one like it.
  const next = document.querySelector<HTMLElement>("[data-another]")?.dataset.another;

  const easier = peeked || hints >= 4;
  let step: string | null = null;
  try {
    const meta = JSON.parse(document.getElementById("puzzle-meta")!.textContent!), grades = [...document.querySelectorAll<HTMLOptionElement>("[data-make] [name=grade] option")].map((o) => +o.value);
    step = stepUrl(meta.game, Number(String(meta.grade).replace(/^g/, "")), easier ? -1 : 1, next, grades.length ? grades : undefined);
  } catch { /* no grade on this page */ }

  const overlay = document.createElement("div");
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true"); overlay.setAttribute("aria-label", peeked ? "All filled in" : title);
  overlay.className = "dialog-back on-paper";
  overlay.innerHTML = `
    <div class="dialog text-center" tabindex="-1">
      <div class="text-6xl leading-none" aria-hidden="true">${peeked ? "👀" : "🎉"}</div>
      <h2 class="mt-3">${peeked ? "All filled in" : title}</h2>
      <p class="mt-1">${peeked ? "You looked at the answers, so this one does not count as solved. Try a new one!" : "Great job! Ready for another?"}</p>
      <div class="mt-6 grid gap-3">
        ${next ? `<a href="${next.replace(/&/g, "&amp;")}" class="btn-go">Make another one</a><a href="${backHref}" class="btn-line">Pick something else</a>` : `<a href="${backHref}" class="btn-go">Play another ${gameName}</a>`}
        ${step ? `<a href="${step.replace(/&/g, "&amp;")}" class="btn-line">${easier ? "Try an easier one" : "Try a harder one"}</a>` : ""}
        <a href="/" class="btn-line">All games</a>
        <button type="button" class="win-stay btn-text">Stay on this puzzle</button>
      </div>
    </div>`;

  const dismiss = () => { overlay.remove(); shown = false; };
  overlay.addEventListener("click", (e) => { if (e.target === overlay) dismiss(); });
  overlay.querySelector<HTMLButtonElement>(".win-stay")?.addEventListener("click", dismiss);
  document.addEventListener("keydown", function esc(e) {
    if (e.key === "Escape") { dismiss(); document.removeEventListener("keydown", esc); }
  });
  document.body.appendChild(overlay);
  overlay.querySelector<HTMLElement>(".dialog")!.focus();
}
