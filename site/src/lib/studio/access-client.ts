import { api, h } from "./dom";
const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T, said = $("said"), password = $<HTMLInputElement>("password"), email = $<HTMLInputElement>("email");
const WORDS: Record<string, string> = { "no-such-account": "No family account uses that address. They make one at games.marshellis.com/family first.", "password-required": "That password is not right.", locked: "Too many wrong tries. Wait 15 minutes.", "not-found": "You were logged out. Log in on the family page and come back.", "parent-required": "You were logged out. Log in on the family page and come back." };
interface View { families: { email: string; since: number; games: number }[]; live: { id: string; title: string; emoji: string; maker: string }[] }
const day = (t: number) => new Date(t).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
function show(v: View): void {
  $("families").replaceChildren(...(v.families.length ? v.families.map((f) => h("li", {}, h("div", {}, h("b", {}, f.email), h("span", {}, `Since ${day(f.since)}. ${f.games} ${f.games === 1 ? "game" : "games"}.`)),
    h("button", { type: "button", class: "studio-quiet", "aria-label": `Take access away from ${f.email}`, onclick: () => take(f.email) }, "Take away"))) : [h("li", {}, "Nobody yet.")]));
  $("live").replaceChildren(...(v.live.length ? v.live.map((g) => h("li", {}, h("div", {}, h("a", { href: `/made/${g.id}`, class: "underline font-bold" }, `${g.emoji} ${g.title}`), h("span", {}, `by ${g.maker}`)),
    h("button", { type: "button", class: "studio-quiet", "aria-label": `Take ${g.title} off the site`, onclick: async () => { if (confirm(`Take "${g.title}" off the site now? The family cannot put it back until we allow it.`)) done(await api("POST", "/owner", { action: "stop", game: g.id }), `${g.title} is off the site.`); } }, "Take off the site"))) : [h("li", {}, "None yet.")]));
}
function done(r: Awaited<ReturnType<typeof api>>, words: string): void { said.textContent = r.ok ? words : WORDS[r.json?.error] ?? "That did not work. Try again."; if (r.ok) show(r.json as View); }
async function take(who: string): Promise<void> {
  if (!password.value) { said.textContent = "Type your own password above first, then press Take away again."; password.focus(); return; }
  if (confirm(`Take the studio away from ${who}?`)) done(await api("POST", "/owner", { action: "take", email: who, password: password.value }), `${who} no longer has it.`);
}
$<HTMLFormElement>("give").addEventListener("submit", async (e) => {
  e.preventDefault(); const who = email.value.trim(), r = await api("POST", "/owner", { action: "give", email: who, password: password.value });
  done(r, `${who} has the studio now. They find it on their family page.`); if (r.ok) email.value = "";
});
void api("GET", "/owner").then((r) => done(r, ""));
