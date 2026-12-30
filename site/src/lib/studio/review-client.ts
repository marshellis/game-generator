// The owner's page: what waits, play it, what the check and our agent found, and a yes or a no (review.ts decides, on the server).
import { show, type Added } from "./add-client";
import { api, h } from "./dom";
import { findings } from "./played-client";
import { answerGame, robotPlays, type Played } from "./try-client";
const box = document.getElementById("waiting")!, said = document.getElementById("said")!, { origin = "", allow = "" } = box.dataset;
const WORDS: Record<string, string> = {
  "password-required": "That password is not right.", locked: "Too many wrong tries. Wait 15 minutes.", "another-version": "The family changed what they ask for. Look at the new version.", "no-such-game": "This game does not wait any more.", "say-why": "Write why, so the family knows what to change.",
  "only-older": "You can make the age higher, not lower.", "check-failed": "This version does not pass the site's check any more.", moved: "This game changed on the site since the family started. They have to bring in the newest version first.", "not-found": "You were logged out. Log in on the family page and come back.", "parent-required": "You were logged out. Log in on the family page and come back.",
};
interface Waits { id: string; release: string; n: number; at: number; title: string; short: string; description: string; controls: string; emoji: string; minAge: number; age: number; maker: string; together: { max: number; words: string[] } | null; phone: boolean; played: Played | null; own: string | null; from: string; before: { at: number; minAge: number } | null; errors: string[]; look: string[]; found: { at: number; said: string[] } | null; src: string; assets: Added[]; moved: boolean }
const when = (t: number) => new Date(t).toLocaleString(undefined, { month: "long", day: "numeric", hour: "numeric", minute: "2-digit" });
const list = (title: string, lines: string[], none: string) => h("div", {}, h("h3", { class: "mt-4 font-bold" }, title), lines.length ? h("ul", { class: "studio-notice" }, ...lines.map((x) => h("li", {}, x))) : h("p", {}, none));

function card(w: Waits): HTMLElement {
  const stage = h("div", { class: "studio-stage" }), errors = h("p", { role: "status", class: "studio-said" }), no = h("p", { role: "alert", class: "studio-said" });
  const play = async () => {
    const r = await api("GET", "/owner/waiting"), now = r.ok && (r.json.waiting as Waits[]).find((x) => x.id === w.id && x.release === w.release);   // the address of a version ends after a while
    if (!now) { errors.textContent = WORDS["another-version"]!; return; }
    const frame = h("iframe", { title: w.title, sandbox: "allow-scripts allow-pointer-lock", allow }), games = answerGame(frame, null, w.together ? { together: w.together, version: w.release } : undefined), broke: string[] = [];
    addEventListener("message", (e) => { games(e); if (frame.contentWindow && e.source === frame.contentWindow && e.data?.mgStudio === 1 && e.data.kind === "error" && broke.length < 5) { broke.push(String(e.data.text).slice(0, 200)); errors.textContent = `The browser complained: ${broke.join(" / ")}`; } });
    frame.src = origin + now.src; stage.replaceChildren(frame); frame.focus({ preventScroll: true });
  };
  stage.append(h("button", { type: "button", class: "studio-play", onclick: play }, h("span", { class: "studio-emoji", "aria-hidden": "true" }, w.emoji), h("b", {}, "Play")));
  // Theirs is from their own browser, so it can say anything. Here it plays in ours.
  const robot = h("div", {}, h("h3", { class: "mt-4 font-bold" }, "The robot, in the family's browser"), findings(w.played, false, null)), here = h("div", {});
  const send2 = async () => { here.replaceChildren(findings(null, true, null)); const r = await api("GET", "/owner/waiting"), now = r.ok && (r.json.waiting as Waits[]).find((x) => x.id === w.id && x.release === w.release); here.replaceChildren(now ? h("div", {}, h("h3", { class: "mt-4 font-bold" }, "The robot, here just now"), findings(await robotPlays(origin + now.src, allow, w.phone), false, null)) : h("p", {}, WORDS["another-version"]!)); };
  robot.append(h("button", { type: "button", class: "studio-quiet", onclick: send2 }, "Let the robot play it here"), here);
  const age = h("select", { class: "studio-input" }, ...[3, 5, 7, 10, 13].filter((a) => a >= w.minAge).map((a) => h("option", { value: a, selected: a === w.age }, a === w.minAge ? `${a} and up, as its maker says` : a === w.age ? `${a} and up, as we said last time` : `${a} and up`)));
  const why = h("textarea", { class: "studio-input", rows: 3, maxlength: 500 }), pw = h("input", { type: "password", autocomplete: "current-password", class: "studio-input" });
  const send = async (say: "yes" | "no", b: HTMLButtonElement) => {
    b.disabled = true; const r = await api("POST", "/owner/decide", { game: w.id, release: w.release, say, ...(say === "yes" ? { minAge: Number(age.value) } : { why: why.value }), password: pw.value }); b.disabled = false;
    if (!r.ok) { no.textContent = [WORDS[r.json?.error] ?? "That did not work. Try again.", ...(r.json?.errors ?? [])].join(" "); return; }
    said.textContent = say === "yes" ? `${w.title} is on the site now.` : `The family sees why ${w.title} is not on the site.`; await load(); said.scrollIntoView({ block: "center" });
  };
  const go = (say: "yes" | "no", text: string, cls: string) => h("button", { type: "button", class: cls, onclick: (e: Event) => send(say, e.currentTarget as HTMLButtonElement) }, text);
  return h("section", { class: "studio-review", "aria-label": w.title }, h("h2", { class: "text-xl font-bold" }, `${w.emoji} ${w.title}`),
    h("p", {}, `${w.before ? "A new version of a game that is on the site" : w.own ? "A change to a game that is on the site" : "New"}. Asked ${when(w.at)} by ${w.from}. `, (w.before || w.own) && h("a", { class: "underline", href: w.own ?? `/made/${w.id}` }, "See what is there now")),
    stage, errors, h("p", {}, w.short), h("p", {}, w.description), w.controls && h("p", {}, h("b", {}, "Controls: "), w.controls), h("p", {}, h("b", {}, "Shown as made by "), w.maker), w.together && h("p", {}, h("b", {}, "Online with friends"), `, up to ${w.together.max}. The only words that travel: ${w.together.words.join(", ") || "none"}`),
    w.errors.length > 0 && list("This does not pass the check", w.errors, ""), robot, list("The site's check asks you to look at", w.look, "Nothing special."),
    w.found ? list(`Our agent looked at it ${when(w.found.at)}`, w.found.said, "") : h("div", {}, h("h3", { class: "mt-4 font-bold" }, "Our agent"), h("p", {}, "It has not looked at this version yet.")),
    w.assets.length > 0 && h("div", {}, h("h3", { class: "mt-4 font-bold" }, "Pictures and sounds the family added"), h("ul", { class: "studio-list" }, ...w.assets.map((a) => h("li", {}, h("span", { class: "studio-asset" }, show(a, origin), a.path))))),
    h("div", { class: "studio-decide" }, h("h3", { class: "font-bold" }, "Your answer"), w.moved && h("p", {}, WORDS.moved!), h("label", {}, "Your own password", pw), !w.own && h("label", {}, "For players of", age), go("yes", "Yes, put it on the site", "studio-go"), h("label", {}, "Or say what has to change. The family reads this.", why), go("no", "No, not like this", "studio-quiet"), no));
}
async function load(): Promise<void> {
  const r = await api("GET", "/owner/waiting");
  if (!r.ok) { box.replaceChildren(h("p", {}, WORDS[r.json?.error] ?? "We could not reach the site. Reload the page.")); return; }
  const all = r.json.waiting as Waits[]; box.replaceChildren(...(all.length ? all.map(card) : [h("p", {}, "Nothing waits.")]));
}
void load();
