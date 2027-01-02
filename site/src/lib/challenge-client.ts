// The button and the "a friend challenged you" line (components/ChallengeFriend.astro). Says two things to the site: a link was shared, a link was opened.
import { challengeLink, readChallenge, samePuzzle } from "./challenge";

const root = document.querySelector<HTMLElement>("[data-challenge]");
const tell = (share: "sent" | "opened") => { if (!navigator.webdriver) navigator.sendBeacon?.("/api/beacon", JSON.stringify({ share })); };

if (root) {
  const el = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const here = readChallenge(location.search);
  if (here) {
    el("[data-arrived]").textContent = here.beat ? `👋 A friend challenged you! Score to beat: ${here.beat.toLocaleString()}` : "👋 A friend wants you to try this one!";
    el("[data-arrived]").hidden = false;
    if (here.fresh) { tell("opened"); const keep = [samePuzzle(location.pathname, location.search), here.beat ? `beat=${here.beat}` : ""].filter(Boolean).join("&"); history.replaceState(null, "", location.pathname + (keep && `?${keep}`)); }
  }

  let score = 0;
  document.addEventListener("mg:score", (e) => { // the best score of this visit, told to the page by the game's own score call
    const n = Number((e as CustomEvent).detail);
    if (!Number.isInteger(n) || n <= score) return;
    score = n;
    el("[data-score]").textContent = n.toLocaleString();
    el("[data-with]").hidden = false;
  });

  el<HTMLButtonElement>("[data-share]").onclick = async () => {
    const withScore = score > 0 && el<HTMLInputElement>("[data-with] input").checked, url = challengeLink(location.origin, location.pathname, withScore ? score : undefined, location.search);
    const say = (t: string) => { el("[data-said]").textContent = t; };
    if (navigator.share) {
      try { await navigator.share({ url }); tell("sent"); say("Shared!"); return; }
      catch (e) { if ((e as Error).name === "AbortError") return; } // they changed their mind
    }
    try { await navigator.clipboard.writeText(url); tell("sent"); say("Link copied. Send it to a friend!"); }
    catch { say(url); } // no clipboard here: show the link to copy by hand
  };
}
