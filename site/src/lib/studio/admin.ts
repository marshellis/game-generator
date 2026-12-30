// What our own machines may do in the studio (/api/admin/studio, docs/runbook.md): the same as an owner on the page, and say who the owners are.
import type { FamilyDeps } from "../family/accounts";
import { aheadOf, OURS, own } from "./ours";
import { changeAccess, familyOf, limits, listAccess, setLimits, setMonthCap, setOwners } from "./access";
import { stillToForget } from "./forget";
import { linked, shelf, stopGame } from "./games";
import { lastRead } from "./usage";
import { dropWish, wishes } from "./wishes";
import { invite, testers, uninvite } from "../family/beta";
import { inMemory } from "../e2e";
import { forAgent, setFound, waitingList } from "./review";

export async function admin(b: Record<string, unknown>, d: FamilyDeps): Promise<{ status: number; json: object }> {
  const no = (status: number, error: string) => ({ status, json: { error } });
  switch (b.action) {
    case undefined: break;
    // An owner says which games everybody can play, so no key of ours names one once there is one: that takes the database itself.
    case "owners": if (!inMemory() && ((await d.kv.get<string[]>("studio:owners")) ?? []).length) return no(403, "there is an owner already"); if (!(await setOwners(d.kv, b.emails))) return no(400, "emails: a list of at most 5"); break;
    case "give": case "take": if (!(await changeAccess(b.action, b.email, d, b.test === true))) return no(404, "no-such-account"); break;
    // Beta testers: until they are open this can only be our own test family (family/beta.ts).
    case "invite": { const why = await invite(b.email, d); if (why) return no(why === "no-such-account" ? 404 : 409, why); break; }
    case "uninvite": if (!(await uninvite(b.email, d))) return no(404, "no-such-account"); break;
    case "own": {
      const hid = await familyOf(b.email, d), games = Array.isArray(b.games) ? b.games.map(String) : [];
      if (!hid) return no(404, "no-such-account");
      if (!games.length || !games.every((g) => OURS.some((o) => o.bundle === g))) return no(400, "games: folders of games on the site");
      await own(hid, games, d); break;
    }
    case "cap": if (!(await setMonthCap(b.email, b.dollars, d))) return no(400, "email of a family with the studio; dollars: a whole number, or null for the usual limit"); break;
    case "wish-done": if (!(await dropWish(String(b.wish), d))) return no(404, "no-such-wish"); break;
    case "look": { const g = await forAgent(String(b.game), d); return g ? { status: 200, json: g } : no(404, "that game does not wait"); }
    case "found": if (!(await setFound(String(b.game), b.release, b.said, d))) return no(400, "game, the release that waits, and said: a list of sentences"); break;
    case "stop": case "start": if (!(await stopGame(String(b.game), b.action === "stop", d))) return no(404, "no-such-game"); break;
    case "limits": if (!(await setLimits(d.kv, b.limits))) return no(400, "limits: whole numbers, by their names"); break;
    default: return no(400, "owners, give, take, cap, invite, uninvite, own, look, found, stop, start, wish-done or limits");
  }
  return { status: 200, json: { owners: ((await d.kv.get<string[]>("studio:owners")) ?? []).length, families: await listAccess(d), beta: await testers(d), live: await shelf(d.kv), /** Games that wait for an owner's yes. */ waiting: await waitingList(d), /** Games that somebody can play with a link. */ linked: await linked(d.kv), /** The site's own games with a version from the studio. */ ahead: await aheadOf(d.kv), wishes: await wishes(d.kv), /** Families whose messages canopy has still to delete: 0, but for a moment. */ forgetting: await stillToForget(d.kv), /** When canopy last said what was used (usage.ts); null: nobody has chatted yet. */ usageRead: (await lastRead(d.kv))?.at ?? null, limits: await limits(d.kv) } };
}
