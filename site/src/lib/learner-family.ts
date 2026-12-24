// /family: each child's learning profile and goals, under their settings. Off until the parent has read the notice and turned it on.
import { bar, call, chip, day, esc, goalForm, goalFrom, openSkills, toggle, why, type LearnerView, type Week } from "./learner-shared";

const btn = "rounded-lg bg-slate-800 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-700", sel = "rounded-lg border border-slate-300 bg-white px-2 py-1 text-sm";
const h = (t: string) => `<h5 class="mb-1 mt-4 text-sm font-bold text-slate-700">${t}</h5>`;

function start(): void { document.querySelectorAll<HTMLElement>("[data-learner]").forEach((el) => void load(el)); }
document.addEventListener("family:drawn", start);
start(); // the page may have drawn before this script arrived

async function load(el: HTMLElement): Promise<void> {
  const r = await call(`profiles/${encodeURIComponent(el.dataset.learner!)}/learner`);
  if (r.ok) draw(el, r.json);
}

function week(a: Week, b: Week): string {
  const line = (w: Week) => (w.questions ? `<b>${w.days}</b> practice day${w.days === 1 ? "" : "s"}, <b>${w.questions}</b> questions, <b>${Math.round((w.correct / w.questions) * 100)}%</b> right` : "no questions");
  return `<p class="text-sm text-slate-600">This week: ${line(a)}.<br>Last week: ${line(b)}.</p>`;
}

function draw(el: HTMLElement, v: LearnerView, note = ""): void {
  const path = `profiles/${encodeURIComponent(el.dataset.learner!)}`, title = `<h4 class="font-bold">Learning profile and goals</h4>`;
  const send = async (p: string, method: string, body?: object) => {
    const r = await call(`${path}${p}`, method, body);
    if (r.json?.error === "notice-changed") return draw(el, { ...v, on: false, notice: r.json.notice }, "This text has changed since you opened the page. Please read it again.");
    draw(el, r.ok ? r.json : v, r.ok ? "" : why(r));
  };
  el.onchange = el.onsubmit = null;
  if (!v.on) {
    el.innerHTML = `${title}<p class="mt-1 text-sm text-slate-600">Set goals, see strengths and what needs work, and let your child choose what to get better at. It is off for ${esc(el.dataset.learner)} until you turn it on.</p>
      <details class="mt-2"${note ? " open" : ""}><summary class="cursor-pointer text-sm font-semibold text-indigo-700">Read what is kept, then turn it on</summary>
      <ul class="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">${v.notice!.text.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      <p class="mt-2 text-xs text-slate-500">Draft wording, pending final review.</p>
      <button type="button" data-on class="mt-3 ${btn}">I have read this. Turn it on for ${esc(el.dataset.learner)}</button></details><p role="status" class="mt-1 text-sm text-amber-700">${esc(note)}</p>`;
    el.onclick = (e) => { if ((e.target as HTMLElement).closest("[data-on]")) void send("/learner", "PATCH", { on: true, textVersion: v.notice!.version }); };
    return;
  }
  const names = (state: string) => v.skills.filter((s) => s.state === state).map((s) => esc(s.label)).join(", ");
  const row = (label: string, state: string, cls: string) => { const n = names(state); return n ? `<li class="flex gap-2"><span class="w-28 shrink-0 font-semibold ${cls}">${label}</span><span>${n}</span></li>` : ""; };
  const room = v.goals.filter((g) => g.by === "parent").length < v.lists.max.goals.parent;
  el.innerHTML = `${title}${h("This week")}${week(v.week, v.last)}
    ${h(`Goals (up to ${v.lists.max.goals.parent} from you, 1 of their own)`)}
    ${v.goals.map((g) => `<div class="mb-2 max-w-xl"><div class="flex items-baseline gap-2 text-sm"><b>${esc(g.label)}</b><span class="text-xs text-slate-500">${g.by === "child" ? "their own · " : ""}${esc(g.text)}${g.until ? (g.ended ? ` · the date (${day(g.until)}) has passed; remove it or set it again` : ` · by ${day(g.until)}`) : ""}</span><button type="button" data-drop="${g.id}" class="ml-auto text-xs text-slate-500 underline">remove</button></div>${bar(g.share)}</div>`).join("") || `<p class="text-sm text-slate-600">No goals yet.</p>`}
    ${room ? goalForm(v, true) : ""}<p role="status" class="text-sm text-amber-700">${esc(note)}</p>
    ${v.badges.length ? h("Goals reached") + `<p class="text-sm">${v.badges.map((b) => `${b.emoji} ${esc(b.label)}${b.times > 1 ? ` ×${b.times}` : ""} <span class="text-xs text-slate-500">(${day(b.day)})</span>`).join(" · ")}</p>` : ""}
    ${h("How it is going")}<ul class="space-y-1 text-sm">${row("Strong", "strong", "text-emerald-700")}${row("Growing", "growing", "text-sky-700")}${row("Needs practice", "practice", "text-amber-700")}${row("Not tried yet", "new", "text-slate-500")}</ul>
    ${h("Working level (moves with their answers; change it if it is off)")}<div class="flex flex-wrap gap-3 text-sm">${v.subjects.filter((s) => s.on).map((s) => `<label>${esc(s.label)} <select data-level="${s.id}" class="${sel}">${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<option${n === s.level ? " selected" : ""}>${n}</option>`).join("")}</select></label>`).join("")}</div>
    ${h("Wants to get better at (up to 2)")}<div class="flex flex-wrap gap-2">${openSkills(v).map((s) => chip("wants", s.id, s.label, v.wants.includes(s.id))).join("")}</div>
    ${h("Interests (up to 5)")}<div class="flex flex-wrap gap-2">${v.lists.interests.map((i) => chip("interests", i.id, `${i.emoji} ${i.label}`, v.interests.includes(i.id))).join("")}</div>
    <div class="mt-4 flex flex-wrap gap-4 text-sm"><label><input type="checkbox" data-set="readAloud"${v.readAloud ? " checked" : ""}> Read questions aloud</label><label><input type="checkbox" data-set="shortBreaks"${v.shortBreaks ? " checked" : ""}> Shorter breaks (half the questions)</label></div>
    <p class="mt-4 text-xs text-slate-500">Turned on ${new Date(v.consent!.ts).toLocaleDateString()}. <button type="button" data-off class="underline">Turn off and delete these choices, goals and badges</button></p>`;
  el.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>("[data-pick],[data-drop],[data-off]"); if (!b) return;
    if (b.dataset.drop) return void send(`/goals/${b.dataset.drop}`, "DELETE");
    if (b.dataset.off !== undefined) { if (confirm("Turn this off? The interests, goals and badges are deleted now.")) void send("/learner", "PATCH", { on: false }); return; }
    const kind = b.dataset.pick as "wants" | "interests", now = kind === "wants" ? v.wants.filter((w) => openSkills(v).some((s) => s.id === w)) : v.interests;
    void send("/learner", "PATCH", { [kind]: toggle(now, b.dataset.id!, v.lists.max[kind]) });
  };
  el.onchange = (e) => {
    const t = e.target as HTMLInputElement;
    if (t.dataset.set) void send("/learner", "PATCH", { [t.dataset.set]: t.checked });
    else if (t.dataset.level) void send("/learner", "PATCH", { level: { subject: t.dataset.level, level: Number(t.value) } });
  };
  el.onsubmit = (e) => { e.preventDefault(); void send("/goals", "POST", goalFrom(e.target as HTMLFormElement)); };
}
