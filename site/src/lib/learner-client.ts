// /profile for a child whose parent turned learning profiles on: my goals, what I have learned, what is next, and my choices.
import { bar, call, chip, day, esc, goalForm, goalFrom, openSkills, toggle, why, type LearnerView } from "./learner-shared";

type Game = { title: string; emoji: string; url: string; tags: string[] };
const box = (title: string, inner: string) => `<section class="mb-4 rounded-2xl border border-slate-200 bg-white p-4"><h2 class="mb-2 text-lg font-extrabold text-slate-900">${title}</h2>${inner}</section>`;

export async function renderLearner(root: HTMLElement | null): Promise<void> {
  if (!root) return;
  const r = await call("me/learner");
  if (!r.ok) return; // a standalone account or a guest: there is nothing to show
  if (!r.json.on) { root.innerHTML = `<p class="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">Want learning goals and badges here? Ask your parent to turn them on from the Family page.</p>`; return; }
  const games = JSON.parse(root.dataset.games ?? "[]") as Game[];
  draw(root, r.json, games);
}

function draw(root: HTMLElement, v: LearnerView, games: Game[], note = ""): void {
  const goals = v.goals, mine = v.goals.some((g) => g.by === "child");
  const learned = v.skills.filter((s) => s.state === "strong"), growing = v.skills.filter((s) => s.state === "growing" || s.state === "practice");
  const fresh = v.skills.filter((s) => s.state === "new" && s.ask).slice(0, 4);
  const tags = new Set(v.lists.interests.filter((i) => v.interests.includes(i.id)).flatMap((i) => i.tags)), like = games.filter((g) => g.tags.some((t) => tags.has(t))).slice(0, 6);
  const pills = (list: { label: string }[], cls: string) => `<div class="flex flex-wrap gap-2">${list.map((s) => `<span class="rounded-full px-3 py-1.5 text-sm ${cls}">${esc(s.label)}</span>`).join("")}</div>`;
  root.innerHTML =
    box("🎯 My goals",
      (goals.map((g) => `<div class="mb-3"><div class="flex items-baseline gap-2"><b class="text-slate-800">${esc(g.label)}</b><span class="text-xs text-slate-500">${esc(g.text)}${g.until ? ` · by ${day(g.until)}` : ""}</span>${g.by === "child" ? `<button type="button" data-drop="${g.id}" class="ml-auto text-xs text-slate-500 underline">change</button>` : ""}</div>${bar(g.share)}</div>`).join("")
        || `<p class="text-sm text-slate-600">No goals yet. Pick one of your own!</p>`) +
      (mine ? "" : `<p class="mt-3 text-sm font-semibold text-slate-700">Pick a goal of your own</p>${goalForm(v, false)}`) + `<p role="status" class="mt-1 text-sm text-amber-700">${esc(note)}</p>`) +
    (v.badges.length ? box("🏅 Goal badges", `<div class="flex flex-wrap gap-2">${v.badges.map((b) => `<span class="rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-slate-800">${b.emoji} <b>${esc(b.label)}</b>${b.times > 1 ? ` ×${b.times}` : ""}</span>`).join("")}</div>`) : "") +
    box("🌟 What I have learned", learned.length ? pills(learned, "bg-emerald-100 text-emerald-900") : `<p class="text-sm text-slate-600">Skills you have learned show up here. Brain breaks and puzzles get you there.</p>`) +
    box("🚀 What is next", pills([...growing, ...(growing.length < 4 ? fresh : [])].slice(0, 6), "bg-sky-100 text-sky-900") +
      `<p class="mt-3 text-sm text-slate-600">${v.subjects.filter((s) => s.on && s.tried).map((s) => `${esc(s.label)}: <b>level ${s.level}</b>`).join(" · ")}</p>`) +
    box("💪 I want to get better at", `<p class="mb-2 text-sm text-slate-600">Pick up to ${v.lists.max.wants}.</p><div class="flex flex-wrap gap-2">${openSkills(v).map((s) => chip("wants", s.id, s.label, v.wants.includes(s.id))).join("")}</div>`) +
    box("❤️ Things I like", `<p class="mb-2 text-sm text-slate-600">Pick up to ${v.lists.max.interests}. They show up in your word problems.</p><div class="flex flex-wrap gap-2">${v.lists.interests.map((i) => chip("interests", i.id, `${i.emoji} ${i.label}`, v.interests.includes(i.id))).join("")}</div>` +
      (like.length ? `<p class="mb-2 mt-4 text-sm font-semibold text-slate-700">Games you might like</p><div class="flex flex-wrap gap-2">${like.map((g) => `<a href="${esc(g.url)}" class="rounded-xl border border-slate-200 px-3 py-2 text-sm no-underline hover:bg-slate-50">${esc(g.emoji)} ${esc(g.title)}</a>`).join("")}</div>` : "")) +
    `<label class="mb-6 flex items-center gap-2 text-sm text-slate-700"><input type="checkbox" data-aloud${v.readAloud ? " checked" : ""}> Read questions to me</label>`;

  const send = async (path: string, method: string, body?: object) => { const r = await call(path, method, body); draw(root, r.ok ? r.json : v, games, r.ok ? "" : why(r)); };
  root.onclick = (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>("[data-pick],[data-drop]"); if (!b) return;
    if (b.dataset.drop) return void send(`me/goals/${b.dataset.drop}`, "DELETE");
    const kind = b.dataset.pick as "wants" | "interests"; // a tapped wish that has since been learned makes way for a new one
    const now = kind === "wants" ? v.wants.filter((w) => openSkills(v).some((s) => s.id === w)) : v.interests;
    void send("me/learner", "PATCH", { [kind]: toggle(now, b.dataset.id!, v.lists.max[kind]) });
  };
  root.onchange = (e) => { const t = e.target as HTMLInputElement; if (t.matches("[data-aloud]")) void send("me/learner", "PATCH", { readAloud: t.checked }); };
  root.onsubmit = (e) => { e.preventDefault(); void send("me/goals", "POST", goalFrom(e.target as HTMLFormElement)); };
}
