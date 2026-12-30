import { ask } from "../ask-client";
import { api, h } from "./dom";
const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T, said = $("said"), password = $<HTMLInputElement>("password"), email = $<HTMLInputElement>("email");
const WORDS: Record<string, string> = { "not-confirmed": "That account has not said yes to the family notice yet. They do that by email first.", "not-open-yet": "Real families cannot be invited yet.", "bad-limit": "A limit is a whole number of dollars, from 0 to 10000.", "no-such-account": "No family account uses that address. They make one at games.marshellis.com/family first.", "password-required": "That password is not right.", locked: "Too many wrong tries. Wait 15 minutes.", "not-found": "You were logged out. Log in on the family page and come back.", "parent-required": "You were logged out. Log in on the family page and come back." };
interface Sum { usd: number; messages: number; tokens: number; unpriced: number }
interface View { beta: { email: string; invited: number; since: number | null; alone: boolean; left: number | null }[]; betaOpen: boolean; usageRead: number | null; families: { email: string; since: number; games: number; month: Sum; dollars: number; own: boolean }[]; live: { id: string; title: string; emoji: string; maker: string }[]; linked: { id: string; title: string; emoji: string; maker: string }[] }
const usd = (micro: number) => (micro / 1e6).toLocaleString(undefined, { style: "currency", currency: "USD" });
const day = (t: number) => new Date(t).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
const stop = async (g: View["live"][number], title: string, words: string, go: string) => { if (await ask({ title, words, go, gone: true })) done(await api("POST", "/owner", { action: "stop", game: g.id }), `${g.title}: nobody outside the family can play it now.`); };
function show(v: View): void {
  $("linked").replaceChildren(...(v.linked.length ? v.linked.map((g) => h("li", {}, h("div", {}, h("b", {}, `${g.emoji} ${g.title}`), h("span", {}, `by ${g.maker}`)), h("button", { type: "button", class: "btn-danger", "aria-label": `End the link to ${g.title}`, onclick: () => stop(g, `End the link to "${g.title}" now?`, "The family cannot make a new one, or put the game on the site, until we allow it.", "End the link") }, "End the link"))) : [h("li", {}, "None.")]));
  $("read").textContent = v.usageRead ? `Last read ${new Date(v.usageRead).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}.` : "Nobody has talked to Game Maker yet.";
  $("families").replaceChildren(...(v.families.length ? v.families.map((f) => h("li", {}, h("div", {}, h("b", {}, f.email), h("span", {}, `Since ${day(f.since)}. ${f.games} ${f.games === 1 ? "game" : "games"}.`),
      h("span", {}, `Game Maker this month: ${usd(f.month.usd)} of $${f.dollars}${f.own ? " (their own limit)" : ""}, ${f.month.messages} ${f.month.messages === 1 ? "answer" : "answers"}.${f.month.unpriced ? ` ${f.month.unpriced} of them have no price yet and are not in it.` : ""}`)),
    h("button", { type: "button", class: "btn-line", "aria-label": `Change the monthly limit of ${f.email}`, onclick: () => cap(f) }, "Change limit"),
    h("button", { type: "button", class: "btn-danger", "aria-label": `Take access away from ${f.email}`, onclick: () => take(f.email) }, "Take away"))) : [h("li", {}, "Nobody yet.")]));
  $("beta-form").hidden = !v.betaOpen; if (!v.betaOpen) $("beta-what").textContent = "Not open yet: no family can be invited until the owner has approved the agreement.";
  $("beta").replaceChildren(...(v.beta.length ? v.beta.map((b) => h("li", {}, h("div", {}, h("b", {}, b.email), h("span", {}, b.since ? `Signed on ${day(b.since)}${b.alone ? ", only for themself" : ""}.` : b.left ? `Stopped on ${day(b.left)}. They can come back.` : `Invited on ${day(b.invited)}. Not signed yet.`)),
    h("button", { type: "button", class: "btn-danger", "aria-label": `${b.since ? "End beta testing for" : "Take back the invitation of"} ${b.email}`, onclick: () => endBeta(b) }, b.since ? "End" : "Take back"))) : [h("li", {}, "Nobody yet.")]));
  $("live").replaceChildren(...(v.live.length ? v.live.map((g) => h("li", {}, h("div", {}, h("a", { href: `/made/${g.id}`, class: "link" }, `${g.emoji} ${g.title}`), h("span", {}, `by ${g.maker}`)),
    h("button", { type: "button", class: "btn-danger", "aria-label": `Take ${g.title} off the site`, onclick: () => stop(g, `Take "${g.title}" off the site now?`, "The family cannot put it back until we allow it.", "Take off the site") }, "Take off the site"))) : [h("li", {}, "None yet.")]));
}
async function cap(f: View["families"][number]): Promise<void> {
  if (!needPassword("Change limit")) return;
  let given = "";
  if (!await ask({ title: "Change the monthly limit", words: `The most for ${f.email} in a month. 0 closes the chat for them. Leave it empty for the usual limit.`, go: "Change limit", field: { label: "Whole dollars", kind: "text", value: String(f.dollars), empty: true },
    run: (typed) => { given = typed.trim().replace(/^\$/, ""); return /^\d{0,5}$/.test(given) ? undefined : WORDS["bad-limit"]; } })) return;
  done(await api("POST", "/owner", { action: "cap", email: f.email, dollars: given === "" ? null : Number(given), password: password.value }), `The limit for ${f.email} is changed.`);
}
const needPassword = (then: string): boolean => { if (password.value) return true; said.textContent = `Type your own password above first, then press ${then} again.`; password.focus(); return false; };
function done(r: Awaited<ReturnType<typeof api>>, words: string): void { said.textContent = r.ok ? words : WORDS[r.json?.error] ?? "That did not work. Try again."; if (r.ok) show(r.json as View); }
async function take(who: string): Promise<void> {
  if (!needPassword("Take away")) return;
  if (await ask({ title: "Take the studio away?", words: `Take the studio away from ${who}?`, go: "Take away", gone: true })) done(await api("POST", "/owner", { action: "take", email: who, password: password.value }), `${who} no longer has it.`);
}
const betaDone = (r: Awaited<ReturnType<typeof api>>, words: string) => { done(r, ""); $("beta-said").textContent = r.ok ? words : said.textContent; said.textContent = ""; };
const betaPassword = (then: string) => { if (needPassword(then)) return true; $("beta-said").textContent = said.textContent; return false; };
async function endBeta(b: View["beta"][number]): Promise<void> {
  const go = b.since ? "End" : "Take back"; if (!betaPassword(go)) return;
  if (await ask({ title: b.since ? "End beta testing?" : "Take back the invitation?", words: b.since ? `End beta testing for ${b.email}? They get the ordinary questions again and lose nothing.` : `Take back the invitation of ${b.email}?`, go, gone: true })) betaDone(await api("POST", "/owner", { action: "uninvite", email: b.email, password: password.value }), `${b.email} is not a beta tester any more.`);
}
$<HTMLFormElement>("beta-form").addEventListener("submit", async (e) => {
  e.preventDefault(); if (!betaPassword("Invite")) return; const to = $<HTMLInputElement>("beta-email"), who = to.value.trim(), r = await api("POST", "/owner", { action: "invite", email: who, password: password.value });
  betaDone(r, `${who} is invited. They see it on their family page.`); if (r.ok) to.value = "";
});
$<HTMLFormElement>("give").addEventListener("submit", async (e) => {
  e.preventDefault(); const who = email.value.trim(), r = await api("POST", "/owner", { action: "give", email: who, password: password.value });
  done(r, `${who} has the studio now. They find it on their family page.`); if (r.ok) email.value = "";
});
void api("GET", "/owner").then((r) => done(r, ""));
