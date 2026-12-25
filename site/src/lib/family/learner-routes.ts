// Routes for a child's learning profile and goals: the parent's view of each child, and the child's own.
import { randomBytes } from "node:crypto";
import { parentFrom, profileKey, dataKey, householdKey, type FamilyDeps, type FamilyResult } from "./accounts";
import { normalizeUsername } from "../profile/auth";
import type { Household, ProfileRecord } from "./types";
import { register, type Req } from "./router";
import { SUBJECTS } from "./settings";
import { WARMUP } from "./level";
import { ctx, err, levelKey, learnerFacts, loadLearner, loadLevels, saveLearner, weekStats, type Ctx } from "./play";
import { locked } from "./lock";
import * as L from "./learner";
import * as W from "./wallet";

/** The parent's child named in the path, or the refusal. */
async function parentsChild(r: Req, d: FamilyDeps): Promise<Ctx | FamilyResult> {
  const parent = await parentFrom(r.tokens, d);
  if (!parent) return err(401, "parent-required");
  const profile = await d.kv.get<ProfileRecord>(profileKey(normalizeUsername(decodeURIComponent(r.path[1]))));
  if (!profile || profile.householdId !== parent.householdId) return err(404, "not-found");
  const hh = await d.kv.get<Household>(householdKey(profile.householdId));
  return hh ? { username: profile.username, profile, hh, day: W.dayKey(d.now, hh.timezone) } : err(409, "household-missing");
}
async function theChild(r: Req, d: FamilyDeps): Promise<Ctx | FamilyResult> {
  const c = await ctx(r, d);
  return !c || c === "unmanaged" ? err(401, "unauthenticated") : c === "orphaned" ? err(409, "household-missing") : c;
}
const notice = { version: L.NOTICE_VERSION, text: L.NOTICE };

async function view(c: Ctx, l: L.Learner | null, d: FamilyDeps, by: L.By): Promise<FamilyResult> {
  if (!l) return { status: 200, json: by === "parent" ? { on: false, notice } : { on: false } };
  const monday = L.weekOf(c.day), [week, last] = await Promise.all([weekStats(c.username, monday, d), weekStats(c.username, L.addDays(monday, -7), d)]);
  const consent = by === "parent" ? { notice, consent: (await loadLearner(c.username, d))!.consent } : {};
  const all = L.learnerView(l, await learnerFacts(c, d), week, last);
  // A goal whose date passed is between the parent and the settings page: a child is never shown one they missed.
  return { status: 200, json: { ...all, goals: all.goals.filter((g) => by === "parent" || !g.ended), ...consent } };
}

/** Load, change and save one child's profile, one request at a time. `change` returns the new profile or a refusal. */
function edit(who: (r: Req, d: FamilyDeps) => Promise<Ctx | FamilyResult>, by: L.By, change: (l: L.Learner, r: Req, c: Ctx, d: FamilyDeps) => Promise<L.Learner | FamilyResult> | L.Learner | FamilyResult) {
  return async (r: Req, d: FamilyDeps): Promise<FamilyResult> => {
    const c = await who(r, d);
    if ("status" in c) return c;
    return locked(dataKey(c.username, "lock"), d, async () => {
      const rec = await loadLearner(c.username, d), l = L.active(rec);
      if (!l) return err(409, "learner-off");
      const next = await change(l, r, c, d);
      if ("status" in next) return next;
      await saveLearner(c.username, { ...rec!, learner: next }, d);
      return view(c, next, d, by);
    });
  };
}
const read = (who: typeof theChild, by: L.By) => async (r: Req, d: FamilyDeps) => {
  const c = await who(r, d);
  return "status" in c ? c : view(c, L.active(await loadLearner(c.username, d)), d, by);
};
const addGoal = (by: L.By) => async (l: L.Learner, r: Req, c: Ctx, d: FamilyDeps) => {
  const g = L.newGoal(l, by, r.body, await learnerFacts(c, d), randomBytes(4).toString("hex"));
  return "error" in g ? err(g.error === "invalid" ? 400 : 409, g.error) : { ...l, goals: [...l.goals, g.goal] };
};
/** A parent may drop any goal, a child only their own. */
const dropGoal = (by: L.By, at: number) => (l: L.Learner, r: Req) => {
  const g = l.goals.find((x) => x.id === r.path[at]);
  return !g || (by === "child" && g.by !== "child") ? err(404, "not-found") : { ...l, goals: l.goals.filter((x) => x !== g) };
};

const parentEdit = edit(parentsChild, "parent", async (l, r, c, d) => {
  let next = L.changeLearner(l, r.body, "parent");
  const set = r.body.level as { subject?: unknown; level?: unknown } | undefined;
  if (set !== undefined) {
    const subject = String(set?.subject), lv = Number(set?.level);
    if (!(SUBJECTS as readonly string[]).includes(subject) || !Number.isInteger(lv) || lv < 1 || lv > 8) return err(400, "invalid");
    await d.kv.set(levelKey(c.username), { ...(await loadLevels(c.username, d)), [subject]: { lv, n: WARMUP } }); // no warm-up: the parent said where
    next = L.afterLevelSet(next, subject, lv);
  }
  return next;
});

async function parentPatch(r: Req, d: FamilyDeps): Promise<FamilyResult> {
  if (typeof r.body.on !== "boolean") return parentEdit(r, d);
  const c = await parentsChild(r, d);
  if ("status" in c) return c;
  const on = r.body.on;
  // Yes only to the text that is current, so a page left open since before it changed cannot agree to something unread.
  if (on && r.body.textVersion !== L.NOTICE_VERSION) return { status: 409, json: { error: "notice-changed", notice } };
  return locked(dataKey(c.username, "lock"), d, async () => {
    const old = await loadLearner(c.username, d), consent = { on, textVersion: L.NOTICE_VERSION, ts: d.now };
    const rec: L.LearnerRecord = on ? { consent, learner: (old?.consent.on && old.learner) || L.emptyLearner() } : { consent }; // off: what was kept goes now
    await saveLearner(c.username, rec, d);
    return view(c, L.active(rec), d, "parent");
  });
}

register({
  "GET me/learner": read(theChild, "child"),
  "PATCH me/learner": edit(theChild, "child", (l, r) => L.changeLearner(l, r.body, "child")),
  "POST me/goals": edit(theChild, "child", addGoal("child")),
  "DELETE me/goals/*": edit(theChild, "child", dropGoal("child", 2)),
  "GET profiles/*/learner": read(parentsChild, "parent"),
  "PATCH profiles/*/learner": parentPatch,
  "POST profiles/*/goals": edit(parentsChild, "parent", addGoal("parent")),
  "DELETE profiles/*/goals/*": edit(parentsChild, "parent", dropGoal("parent", 3)),
});
