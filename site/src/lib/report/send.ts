// What the five-minute caller does: send the errors since the last time (or none: that is how canopy knows we are alive), the list of
// areas when it changed, last week once it is over, and this week so far a few times a day. A refusal changes nothing here: it waits.
import { randomBytes } from "node:crypto";
import { MANIFEST_TEXT } from "./areas";
import { addUp, closeWeek, DEFINITIONS, weekKeys, weekOf } from "./count";
import { digest, PRODUCT, type Answer, type Send } from "./canopy";
import { kindOf, PENDING, problemsIn, type Problem } from "./errors";
import type { ReportStore } from "./store";

const SENDING = "rep:sending", PART_WEEK_EVERY = 6 * 3600;
export interface Outcome { errors: string; problems: number; areas?: string; week?: string; so_far?: string }
const word = (a: Answer) => (a.ok ? "sent" : a.code);

const report = (problems: Problem[], release: string, id = randomBytes(16).toString("hex")) => ({ product: PRODUCT, report_id: id, ...(release ? { release } : {}), source: "web", problems });

export async function sendErrors(store: ReportStore, send: Send, release: string): Promise<{ answer: Answer; problems: number }> {
  // Errors move to `sending` with a report id of their own and stay until canopy has them, so a retry is the same report and counts once.
  if (!(await store.get(`${SENDING}:id`)) && (await store.rename(PENDING, SENDING))) await store.set(`${SENDING}:id`, `r${randomBytes(16).toString("hex")}`);
  const id = (await store.get(`${SENDING}:id`))?.slice(1), problems = id ? problemsIn(await store.hgetall(SENDING)) : [];
  const answer = await send("errors", report(problems, release, id));
  if (answer.ok && id) await store.del(SENDING, `${SENDING}:id`);
  return { answer, problems: problems.length };
}

function weekBody(week: string, r: Awaited<ReturnType<typeof addUp>>, nowMs: number, complete?: boolean) {
  return {
    product: PRODUCT, week_start: week, generated_at: new Date(nowMs).toISOString(), source: ["site_api", "page_beacon"], areas: r.areas,
    unmapped: { requests: r.unmapped }, definitions: DEFINITIONS, areas_version: digest(MANIFEST_TEXT), ...(complete === undefined ? {} : { complete }),
  };
}

export async function runReport(x: { store: ReportStore; send: Send; now: number; release: string }): Promise<Outcome> {
  const { store, send, now, release } = x;
  let first;
  try { first = await sendErrors(store, send, release); }
  catch (e) { // our own storage is down: the one error that cannot wait in it
    const at = new Date(now).toISOString();
    const a = await send("errors", report([{ ...kindOf(e), count: 1, first_at: at, last_at: at }], release));
    return { errors: word(a), problems: 1 };
  }
  const out: Outcome = { errors: word(first.answer), problems: first.problems };
  if (!first.answer.ok) return out; // not linked yet, or canopy is away: the rest would be refused too

  const version = digest(MANIFEST_TEXT);
  if ((await store.get("rep:manifest")) !== version) {
    const a = await send("manifest", { manifest: MANIFEST_TEXT }); out.areas = word(a);
    if (a.ok) await store.set("rep:manifest", version);
  }
  const started = await store.get("rep:start");
  if (!started) return out;
  const last = weekOf(now - 7 * 86400_000);
  if (weekOf(Date.parse(started)) <= last && (await store.get("rep:week")) !== last) {
    const whole = Date.parse(started) <= Date.parse(`${last}T00:00:00Z`);
    const a = await send("area-usage", weekBody(last, await closeWeek(last, store), now, whole)); out.week = word(a);
    if (a.ok) { await store.set("rep:week", last); await store.del(weekKeys(last).final); }
  }
  if (await store.set("rep:sofar", "1", { nx: true, ttlSec: PART_WEEK_EVERY })) {
    const week = weekOf(now), a = await send("area-usage", weekBody(week, await addUp(week, store), now)); out.so_far = word(a);
    if (!a.ok) await store.del("rep:sofar");
  }
  return out;
}

/** Proves the connection without making a problem (canopy only notes when it arrived). */
export async function sendTestError(send: Send, nowMs: number, release: string): Promise<Answer> {
  const at = new Date(nowMs).toISOString(), place = { file: "site/src/lib/report/send.ts", function: "sendTestError", line: 1 };
  return send("errors", report([{ type: "CanopyTestError", ...place, count: 1, first_at: at, last_at: at, frames: [place] }], release));
}
