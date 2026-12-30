// How far a child is in a game, kept with their account, so another device can go on from there. A game saves through the page around it
// (mg.save() in _sdk/marshellis.js); the page keeps it on the device first and sends it here. Only for a child in a family whose parent has
// agreed to the text as it is today (consent.ts): for a guest, or an account without a family, it stays on the device.
// We never look inside: a game gets back the words it gave us, and nobody else does.
import { GAMES } from "../game-state";
import { getGame, liveVersion, madeId } from "../studio/games";
import { dataKey, parentIdKey, profileKey, householdKey, type FamilyDeps, type FamilyResult } from "./accounts";
import { agreed } from "./consent";
import { locked } from "./lock";
import { register, type Req } from "./router";
import type { Household, ParentRecord, ProfileRecord } from "./types";
import { verifySession } from "../profile/session";

/** As mg.save() allows: 64 KB of JSON. */
export const SAVE_MAX = 65536;
const PER_MINUTE = 30;
/** `rev`: when it was saved, and which one it is. Every save has a higher one than the last. */
export interface GameSave { value: string; rev: number }
const err = (status: number, error: string): FamilyResult => ({ status, json: { error } });
const saveKey = (u: string, game: string) => dataKey(u, `save:${game}`);

async function childWithYes(r: Req, d: FamilyDeps): Promise<string | null> {
  const s = verifySession(r.childToken, d.secret, Math.floor(d.now / 1000));
  const profile = s && (await d.kv.get<ProfileRecord>(profileKey(s.username)));
  const hh = profile && (await d.kv.get<Household>(householdKey(profile.householdId)));
  const parent = hh && (await d.kv.get<ParentRecord>(parentIdKey(hh.parentIds[0]!)));
  return parent && agreed(parent) ? s!.username : null;
}
/** One of ours, or a game from the studio that is on the site now. */
async function known(game: unknown, d: FamilyDeps): Promise<string | null> {
  const made = madeId(game);
  return GAMES.some((g) => g.bundle === game) || (made && liveVersion(await getGame(d.kv, made))) ? String(game) : null;
}

register({
  /** `on: false`: this player's saves stay on the device. */
  "GET save": async (r, d) => {
    const game = await known(r.query.game, d);
    if (!game) return err(400, "no-such-game");
    const u = await childWithYes(r, d);
    return { status: 200, json: u ? { on: true, save: await d.kv.get<GameSave>(saveKey(u, game)) } : { on: false } };
  },
  /** `base`: the save this one follows (0 for none). 409 when another device has saved since: nothing is lost, and the page asks the player. */
  "POST save": async (r, d) => {
    const { value, base } = r.body, game = await known(r.body.game, d);
    if (!game) return err(400, "no-such-game");
    if (typeof value !== "string" || Buffer.byteLength(value) > SAVE_MAX) return err(413, "too-big");
    try { JSON.parse(value); } catch { return err(400, "not-json"); }
    const u = await childWithYes(r, d);
    if (!u) return err(403, "device-only");
    if ((await d.kv.incr(`lock:saves:${u}`, 60)) > PER_MINUTE) return err(429, "slow-down");
    return locked(`lock:save:${u}:${game}`, d, async () => {
      const now = await d.kv.get<GameSave>(saveKey(u, game));
      if (now && now.value === value) return { status: 200, json: { rev: now.rev } };
      if ((now?.rev ?? 0) !== base) return { status: 409, json: { error: "another-device", save: now } };
      const rev = Math.max(d.now, (now?.rev ?? 0) + 1);
      await d.kv.set(saveKey(u, game), { value, rev } satisfies GameSave);
      return { status: 200, json: { rev } };
    });
  },
});
