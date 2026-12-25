// A player without a family looks after their own record: read it, take it away, change the nickname. A child in a family asks their parent,
// who has the same three on /family.
import type { Deps, HandlerResult } from "./types";
import type { KV } from "../family/kv";
import { verifyPin, normalizeUsername } from "./auth";
import { pinTries, sessionCookie, authed } from "./handlers";
import { limited } from "./tries";
import { isNickname } from "./nicknames";
import { deletePlayer, exportPlayer, renamePlayer } from "./records";

type Full = Deps & { kv: KV };
const no = (status: number, error: string): HandlerResult => ({ status, json: { error } });

async function self(token: string | undefined, d: Full) {
  const u = authed(token, d), user = u ? await d.store.getUser(u) : null;
  if (!u || !user) return { stop: no(401, "unauthenticated") };
  if (await d.kv.get(`profile:${u}`)) return { stop: no(403, "ask-parent") };
  return { u, user };
}
async function withPin(token: string | undefined, pin: unknown, d: Full) {
  const s = await self(token, d);
  if ("stop" in s) return s;
  const tried = await limited([pinTries(s.u, d.store)], () => verifyPin(String(pin ?? "").trim(), s.user.pinHash));
  if (tried === "locked") return { stop: no(429, "locked") };
  return tried === "wrong" ? { stop: no(403, "bad-pin") } : s;
}

export async function exportSelf(token: string | undefined, d: Full): Promise<HandlerResult> {
  const s = await self(token, d);
  return "stop" in s ? s.stop! : { status: 200, json: await exportPlayer(s.u, d) };
}
export async function deleteSelf(token: string | undefined, input: { pin?: unknown }, d: Full): Promise<HandlerResult> {
  const s = await withPin(token, input.pin, d);
  if ("stop" in s) return s.stop!;
  await deletePlayer(s.u, d);
  return { status: 200, json: { ok: true }, cookie: { clear: true } };
}
export async function renameSelf(token: string | undefined, input: { nickname?: unknown; pin?: unknown }, d: Full): Promise<HandlerResult> {
  const to = normalizeUsername(String(input.nickname ?? ""));
  if (!isNickname(to)) return no(400, "pick-a-nickname");
  const s = await withPin(token, input.pin, d);
  if ("stop" in s) return s.stop!;
  if (!(await renamePlayer(s.u, to, d))) return no(409, "taken");
  return { status: 200, json: { username: to }, cookie: sessionCookie(to, d) };
}
