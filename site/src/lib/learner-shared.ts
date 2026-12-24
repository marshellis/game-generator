// What the child's page and the parent's page share: the shape the API returns and a few drawing helpers.
export interface LearnerView {
  on: boolean;
  interests: string[]; wants: string[]; readAloud: boolean; shortBreaks: boolean;
  subjects: { id: string; label: string; on: boolean; level: number; tried: boolean }[];
  skills: { id: string; label: string; subject: string; ask: boolean; state: "strong" | "growing" | "practice" | "new" }[];
  goals: { id: string; by: "parent" | "child"; kind: string; label: string; until?: string; ended: boolean; share: number; text: string }[];
  badges: { emoji: string; label: string; day: string; times: number }[];
  week: Week; last: Week;
  lists: { interests: { id: string; label: string; emoji: string; tags: string[] }[]; max: { interests: number; wants: number; goals: { parent: number; child: number } } };
  notice?: { version: string; text: string[] };
  consent?: { ts: number };
}
export interface Week { days: number; questions: number; correct: number }

export const esc = (s: unknown) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
export const day = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString(undefined, { month: "short", day: "numeric" });

export async function call(path: string, method = "GET", body?: object): Promise<{ ok: boolean; status: number; json: any }> {
  try {
    const r = await fetch(`/api/family/${path}`, { method, credentials: "same-origin", headers: body ? { "content-type": "application/json" } : undefined, body: body && JSON.stringify(body) });
    return { ok: r.ok, status: r.status, json: await r.json().catch(() => null) };
  } catch { return { ok: false, status: 0, json: null }; }
}
export const WHY: Record<string, string> = {
  "too-many": "That is the most goals at once. Remove one first.", "already-learned": "That one is already learned. Pick another!", "already-set": "That goal is already there.",
  "subject-off": "That subject is switched off in the settings.", invalid: "Please check the goal and its date.", "learner-off": "This was switched off. Reload the page.",
};
export const why = (r: { json: any }) => WHY[r.json?.error] ?? "That did not work. Please try again.";

export const bar = (share: number) =>
  `<span role="progressbar" aria-valuenow="${Math.round(share * 100)}" aria-valuemin="0" aria-valuemax="100" class="mt-1 block h-2 overflow-hidden rounded bg-slate-200"><span class="block h-2 rounded bg-emerald-500" style="width:${share ? Math.max(4, Math.round(share * 100)) : 0}%"></span></span>`;
const chipCls = (on: boolean) => `rounded-full border px-3 py-1.5 text-sm ${on ? "border-indigo-600 bg-indigo-50 font-semibold text-indigo-800" : "border-slate-300 bg-white text-slate-700"}`;
export const chip = (kind: string, id: string, label: string, on: boolean) => `<button type="button" data-pick="${kind}" data-id="${esc(id)}" aria-pressed="${on}" class="${chipCls(on)}">${esc(label)}</button>`;
/** The list after tapping one chip; at the limit the oldest choice makes room. */
export const toggle = (list: string[], id: string, max: number) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id].slice(-max));
/** Skills a goal or a wish can be about: not learned yet, in a subject that is on. */
export const openSkills = (v: LearnerView) => v.skills.filter((s) => s.ask && s.state !== "strong");

/** The three kinds of goal as one small form. */
export function goalForm(v: LearnerView, withDate: boolean): string {
  const sel = "rounded-lg border border-slate-300 bg-white px-2 py-2 text-sm";
  const levels = v.subjects.filter((s) => s.on && s.level < 8);
  return `<form data-goal-form class="mt-2 flex flex-wrap items-center gap-2">
    <select name="goal" aria-label="Goal" class="${sel}">
      <optgroup label="Learn a skill">${openSkills(v).map((s) => `<option value="skill:${s.id}">Learn ${esc(s.label)}</option>`).join("")}</optgroup>
      <optgroup label="Practice every week">${[2, 3, 4, 5].map((n) => `<option value="days:${n}">Practice ${n} days a week</option>`).join("")}</optgroup>
      <optgroup label="Move up a level">${levels.map((s) => `<option value="level:${s.id}">Reach level ${s.level + 1} in ${esc(s.label)}</option>`).join("")}</optgroup>
    </select>
    ${withDate ? `<label class="text-xs text-slate-600">by (optional) <input name="until" type="date" class="${sel}"></label>` : ""}
    <button class="rounded-lg bg-slate-800 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-700">Set goal</button></form>`;
}
export function goalFrom(form: HTMLFormElement): object {
  const f = new FormData(form), [kind, what] = String(f.get("goal")).split(":"), until = f.get("until") || undefined;
  return kind === "skill" ? { kind, skill: what, until } : kind === "days" ? { kind, days: Number(what), until } : { kind, subject: what, until };
}
