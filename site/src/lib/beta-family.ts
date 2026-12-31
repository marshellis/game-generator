// /family: the beta testers' part (docs/beta-testers.md). The page leaves an empty box with what the site knows; this fills it, and draws the page behind the emailed link.
import { call, esc } from "./learner-shared";
interface Beta { on: boolean; since: number | null; waiting: boolean; left: boolean; grew: boolean; changes: { day: string; text: string }[] }
interface Words { version: string; text: string[]; sign: string; alone: { text: string[]; sign: string } }

const card = "card mb-4";   // the shared parts: docs/look.md
const p = (t: string, more = "") => `<p class="mt-1 ${more}">${t}</p>`;
const date = (t: number | string) => new Date(typeof t === "string" ? `${t}T12:00:00` : t).toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" });
const WHY: Record<string, string> = { "password-required": "Your child is signed in on this device. Type your parent password, then press the button again.", locked: "Too many wrong tries. Wait 15 minutes.", "email-just-sent": "We just sent one. Wait a minute, then try again.", "email-failed": "We could not send the email. Try again later.", "no-email": "We cannot send email right now. Try again later.", "consent-needed": "First agree to the text about your family's account, on your family page.", "notice-changed": "The text has changed. Reload this page and read it again.", "parent-required": "Your parent log-in timed out. Reload this page and log in again.", "link-ended": "This link has ended. Log in on the family page to get a new one, if you are still invited.", "not-found": "This invitation has ended. Reload this page.", "has-children": "There is a child on this account now. Reload this page and agree as their parent.", "not-open-yet": "Beta testing is not open yet. Nothing was changed." };
const why = (r: { json: any }) => WHY[r.json?.error] ?? "That did not work. Try again.";
const list = (w: { text: string[] }) => `<ul class="mt-3 max-w-2xl list-disc space-y-2 pl-5">${w.text.map((t) => { const i = t.indexOf(":"); return `<li><b>${esc(t.slice(0, i + 1))}</b>${esc(t.slice(i + 1))}</li>`; }).join("")}</ul>`;

async function draw(el: HTMLElement): Promise<void> {
  const b = JSON.parse(el.dataset.beta!) as Beta;
  el.className = card;
  if (b.on) {
    el.innerHTML = `<h2>You are a beta tester</h2>${p(`Since ${date(b.since!)}. You try new things first, and we do not ask you again when they change.`)}
      <h3 class="mt-3 font-bold">What changed</h3>${b.changes.length ? `<ul class="mt-1 list-disc space-y-1 pl-5">${b.changes.map((c) => `<li>${esc(date(c.day))}: ${esc(c.text)}</li>`).join("")}</ul>` : p("Nothing since you joined.")}
      <button data-stop class="btn-line mt-4">Stop being a beta tester</button>${p("You lose nothing. We then ask you before changes, like everybody else.", "hint")}<p role="alert" data-said class="said bad"></p>`;
  } else {
    const w = (await call("beta")).json as Words | null;
    if (!w) return;
    const children = Number(el.dataset.children) > 0;
    el.innerHTML = (b.waiting ? `<h2>Check your email</h2>${p("We sent you a link. Open it and agree there to become a beta tester.")}`
      : b.left ? `<h2>You stopped being a beta tester</h2>${p("Nothing of yours was lost. You can come back whenever you like.")}`
      : b.grew ? `<h2>There is a child on your account now</h2>${p("You were a beta tester only for yourself. To go on, please agree again as their parent.")}`
      : `<h2>You are invited to be a beta tester</h2>${p("Try new things here before other families do. It is free, and it is your choice.")}`) +
      `<details class="mt-2"><summary class="min-h-11 cursor-pointer link py-2">Read it, then decide</summary>${children ? "" : `<fieldset class="mt-2"><legend class="font-bold">Who is it for?</legend><label class="tick"><input type="radio" name="beta-for" value="" checked>My family. I have a child who plays here, or will.</label><label class="tick"><input type="radio" name="beta-for" value="alone">Only me</label></fieldset>`}<div data-text>${list(w)}</div><p class="mt-3"><a class="btn-text" href="/privacy" target="_blank">Full privacy policy</a></p>
      <form data-sign method="post"><label data-pw hidden class="field-label mt-2 max-w-xs">Your parent password<input type="password" name="current-password" autocomplete="current-password" maxlength="200" class="field"></label>
      <button data-ask class="btn-go mt-2">${b.waiting ? "Send the email again" : "Send me the email to agree"}</button></form></details>
      <button data-no class="btn-line mt-3">${b.left ? "Do not show this again" : "No, thank you"}</button><p role="alert" data-said class="said bad mt-1"></p>`;
    const alone = () => !!el.querySelector<HTMLInputElement>('input[value="alone"]')?.checked;
    el.querySelectorAll<HTMLInputElement>("[name=beta-for]").forEach((x) => (x.onchange = () => { el.querySelector("[data-text]")!.innerHTML = list(alone() ? w.alone : w); }));
    el.querySelector<HTMLFormElement>("[data-sign]")!.onsubmit = (e) => { e.preventDefault(); void press("beta/ask", { version: w.version, alone: alone(), password: el.querySelector<HTMLInputElement>("[type=password]")!.value || undefined }); };
  }
  async function press(path: string, body: object): Promise<void> {
    const all = [...el.querySelectorAll("button")], said = el.querySelector<HTMLElement>("[data-said]")!; all.forEach((x) => (x.disabled = true)); said.textContent = "";
    const r = await call(path, "POST", body); all.forEach((x) => (x.disabled = false));
    if (r.ok && path === "beta/leave") return location.reload();   // what the rest of the page asks may be different now
    if (r.ok) { el.dataset.beta = JSON.stringify(r.json.beta); await draw(el); el.tabIndex = -1; el.focus(); return; }
    said.textContent = why(r); const pw = el.querySelector<HTMLElement>("[data-pw]");
    if (pw && r.json?.error === "password-required") { pw.hidden = false; pw.querySelector("input")!.focus(); }
  }
  const on = (what: string, body: object) => { const x = el.querySelector<HTMLButtonElement>(what); if (x) x.onclick = () => press("beta/leave", body); };
  on("[data-stop]", {}); on("[data-no]", { forget: true });
}

/** Behind the link in our email. A person presses the button: a mail program that opens links by itself agrees to nothing. */
async function agree(root: HTMLElement, token: string): Promise<void> {
  const all = (await call("beta")).json as Words | null, w = all && (token.split("~")[1]?.endsWith(":alone") ? all.alone : all);   // the words that were in their email
  if (!w) return void (root.textContent = "That did not work. Reload this page.");
  root.innerHTML = `<div class="${card} max-w-2xl"><h2>Become a beta tester</h2>${p("Please read this first. It is the same text as in our email.")}${list(w)}<p class="mt-3"><a class="btn-text" href="/privacy" target="_blank">Full privacy policy</a></p><p class="mt-2 font-semibold">${esc(w.sign)}</p>
    <button class="btn-go mt-3">I agree</button><p role="alert" class="said bad mt-2"></p><p class="hint mt-2">If you do not agree, close this page. Nothing changes.</p></div>`;
  const b = root.querySelector("button")!;
  b.onclick = async () => {
    b.disabled = true; const r = await call("beta/confirm", "POST", { token }); b.disabled = false;
    if (!r.ok) return void (root.querySelector("[role=alert]")!.textContent = why(r));
    history.replaceState(null, "", "/family");
    root.innerHTML = `<div class="${card} max-w-xl" role="status"><h2>Thank you. You are a beta tester now</h2>${p("We sent you an email that says what you agreed to and how to stop.")}<p class="mt-3"><a class="btn-line" href="/family">Go to your family page</a></p></div>`;
  };
}

const start = () => document.querySelectorAll<HTMLElement>("[data-beta]").forEach((el) => void draw(el));
document.addEventListener("family:drawn", start);
const link = /^#beta=(.+)$/.exec(location.hash);
if (link) void agree(document.getElementById("fam")!, link[1]!); else start(); // the page may have drawn before this script arrived
