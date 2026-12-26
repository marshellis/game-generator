// /join (docs/onboarding.md). `/join#CODE` comes from a parent's QR code; `/join#ask` from the "time is up" screen.
const root = document.getElementById("join")!;
const big = "block w-full rounded-xl px-4 py-3 text-center text-lg font-bold min-h-12";
const main = `${big} bg-brand-600 text-white hover:bg-brand-700`, second = `${big} border border-slate-300 bg-white text-slate-800 hover:bg-slate-50`;
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const title = (t: string) => `<h1 tabindex="-1" class="outline-none! shadow-none! text-3xl font-extrabold tracking-tight">${t}</h1>`;
/** ABC123 is easier to read out as ABC 123. */
export const spaced = (code: string) => `${code.slice(0, 3)} ${code.slice(3)}`;
const post = async (path: string, body: object = {}) => {
  try {
    const r = await fetch(`/api/family/device/${path}`, { method: "POST", credentials: "same-origin", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    return { status: r.status, ok: r.ok, json: await r.json().catch(() => null) };
  } catch { return { status: 0, ok: false, json: null }; }
};
/** Each screen gets a number, so an answer that arrives late cannot draw over a newer one. */
let screen = 0;
const draw = (html: string, focus = true) => { screen++; root.innerHTML = html; if (focus) root.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true }); return screen; };
const on = (sel: string, f: () => void) => root.querySelector<HTMLElement>(sel)?.addEventListener("click", f);

function start(focus = true): void {
  draw(`${title("Join your family")}<p class="mt-2 text-lg text-slate-700">Play as yourself on this device. No email needed.</p>
    <div class="mt-6 space-y-3"><button type="button" data-ask class="${main}">Show a code to my grown-up</button>
    <button type="button" data-type class="${second}">My grown-up gave me a code</button></div>
    <p class="mt-6 text-slate-600">Are you the grown-up? <a class="font-semibold text-brand-700 underline" href="/family">Set up your family</a></p>`, focus);
  on("[data-ask]", () => void ask()); on("[data-type]", () => type());
}

function type(code = "", error = ""): void {
  draw(`${title("Type the code")}<form class="mt-4"><label class="block font-semibold text-slate-800">The code on your grown-up's screen
      <input id="code" class="mt-2 block w-full rounded-xl border-2 border-slate-400 px-4 py-3 text-center text-3xl font-bold uppercase tracking-widest" maxlength="9" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc(code)}"></label>
    <p role="alert" class="mt-2 font-semibold text-red-700">${esc(error)}</p><button class="${main} mt-3">Join</button></form><button type="button" data-back class="${second} mt-3">Go back</button>`, false);
  const input = root.querySelector<HTMLInputElement>("#code")!; input.focus();
  root.querySelector("form")!.addEventListener("submit", (e) => { e.preventDefault(); void use(input.value); });
  on("[data-back]", () => start());
}

/** From a scanned code: a press joins, so nothing that only opens links can use the code up. */
function scanned(code: string): void {
  draw(`${title("Join your family")}<p class="mt-2 text-lg text-slate-700">Your grown-up's code is <b class="whitespace-nowrap">${esc(spaced(code))}</b>.</p><button type="button" data-go class="${main} mt-6">Join on this device</button>`);
  on("[data-go]", () => void use(code));
}

async function use(code: string): Promise<void> {
  const button = root.querySelector<HTMLButtonElement>("form button, [data-go]"); if (button) button.disabled = true;
  const r = await post("use", { code });
  if (r.ok) return joined(r.json.username);
  type(code.trim(), r.status === 429 ? "Too many tries. Wait 15 minutes." : r.status === 410 ? "That code did not work. Check it, or ask for a new one." : "We could not reach the site. Try again.");
}

async function ask(): Promise<void> {
  const mine = draw(`${title("Show this to your grown-up")}<p class="mt-4">Getting a code…</p>`);
  const r = await post("ask");
  if (screen !== mine) return;
  if (!r.ok) {
    draw(`${title("No code right now")}<p class="mt-2 text-lg text-slate-700">${r.status === 429 ? "Too many codes from here. Wait 15 minutes." : "We could not reach the site."}</p><button type="button" data-again class="${main} mt-6">Try again</button>`);
    return on("[data-again]", () => void ask());
  }
  const now = draw(`${title("Show this to your grown-up")}
    <ol class="mt-4 list-decimal space-y-1 pl-6 text-lg text-slate-700"><li>They point their phone's camera at the square.</li><li>They set up your family, or log in.</li><li>They pick you. Then this screen changes by itself.</li></ol>
    <div data-qr class="mx-auto mt-4 w-56 rounded-xl border border-slate-200 bg-white p-2">${r.json.qr}</div>
    <p class="mt-3 text-center text-slate-700">No camera? They go to <b>games.marshellis.com/family</b> and type</p>
    <p data-code class="text-center text-4xl font-extrabold tracking-widest text-slate-900">${esc(spaced(r.json.code))}</p>
    <p role="status" class="mt-2 text-center text-slate-600">Waiting for your grown-up. Keep this screen open.</p>
    <a class="${second} mt-6" href="/family">My grown-up is here, with this device</a>
    <button type="button" data-back class="mt-2 min-h-12 w-full font-semibold text-brand-700 underline">Go back</button>`);
  on("[data-back]", () => start());
  const began = Date.now();
  const look = async (): Promise<void> => {
    if (screen !== now) return;
    if (!document.hidden) {
      const t = await post("take", { token: r.json.token });
      if (screen !== now) return;
      if (t.ok && t.json.username) return joined(t.json.username);
      if (t.status === 410) {
        draw(`${title("That code has ended")}<p class="mt-2 text-lg text-slate-700">Codes work for an hour.</p><button type="button" data-again class="${main} mt-6">Show a new code</button>`);
        return on("[data-again]", () => void ask());
      }
    }
    setTimeout(() => void look(), Date.now() - began < 180_000 ? 3000 : 10_000);
  };
  setTimeout(() => void look(), 3000);
}

function joined(name: string): void {
  history.replaceState(null, "", "/join");
  draw(`${title("You're in!")}<p class="mt-2 text-lg text-slate-700">You are <b>${esc(name)}</b> on this device now.</p><a class="${main} mt-6" href="/">Pick a game</a>`);
}

const from = location.hash.slice(1);
if (from === "ask") void ask();
else if (/^[0-9A-Z]{6}$/i.test(from)) scanned(from.toUpperCase());
else start(false);
