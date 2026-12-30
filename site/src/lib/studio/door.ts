// The second way into a studio game: from canopy, where somebody talks to Bailey or Game Maker (docs/studio.md "From canopy"). The maker makes a
// link on the page and gives it to the agent. The link opens that one game for a day: read it, and bring a version to try. It says nothing about
// the family, and cannot keep, publish, take down or delete: the version waits until somebody in the family tries it on the page.
import { randomBytes } from "node:crypto";
import type { FamilyDeps, FamilyResult } from "../family/accounts";
import { signToken, verifyToken } from "../family/token";
import { err, hasAccess, limits, NOT_HERE, studioFamily, type Member } from "./access";
import { kindOf, putAsset, readAsset, weight, type Asset } from "./assets";
import { countBuild, mayBuild } from "./chat";
import { applyChange, check, forReading, getFiles, nameOf, putFiles, readList, SLUG, whole, type Change } from "./files";
import { changeGame, factsOf, getGame, type Draft } from "./games";
import { kitFor } from "./kit";
import { our } from "./ours";
import { draftToken, FOLDER } from "./serve";

export const DOOR_SEC = 24 * 3600;
const KIND = "studiodoor", sec = (d: { now: number }) => Math.floor(d.now / 1000);
export const doorWord = () => randomBytes(9).toString("base64url");
export const doorToken = (id: string, word: string, d: FamilyDeps) => signToken(KIND, `${id}.${word}`, d.secret, sec(d));

const ok = (json: object): FamilyResult => ({ status: 200, json });
export async function throughTheDoor(method: string, token: string, q: { paths?: string }, body: Record<string, unknown>, d: FamilyDeps): Promise<FamilyResult> {
  const [id = "", word] = (verifyToken(KIND, token, d.secret, sec(d), DOOR_SEC) ?? "").split("."), g = id ? await getGame(d.kv, id) : null;
  if (!g || !word || g.door !== word) return NOT_HERE;
  const m: Member = { hid: g.hid, family: await studioFamily(g.hid, d), access: await hasAccess(d.kv, g.hid), parent: null, child: false };
  const why = await mayBuild(m, method === "POST" ? 1 : 0, d), l = await limits(d.kv);
  if (why) return err(why.startsWith("enough") ? 429 : 403, why);
  // Goes on from what it brought before, else from the version the family plays.
  const from = g.brought ?? g.drafts.find((x) => x.release === g.draft), had = from ? await getFiles(d.kv, g, from.release) : null, assets = (from && g.held?.[from.release]) ?? (from ? [] : g.assets ?? []);
  if (method === "GET") {
    const paths = q.paths?.split("\n").filter(Boolean);
    return ok({
      slug: g.slug ?? null, files: forReading(had ?? [], paths), kit: kitFor(l, g.bundle ? our(g.bundle)?.author : undefined), waiting: g.brought ? { release: g.brought.release, errors: g.broughtErrors ?? null } : null,
      assets: assets.map(({ path, bytes, size }) => ({ path, kind: kindOf(path), bytes, ...(size && { size }), ...(from && { src: `${FOLDER}/d/${draftToken(g.id, from.release, d)}/${path}` }) })),
    });
  }
  const bad = (...errors: string[]) => ok({ ok: false, errors }), slug = g.slug ?? String(body.slug ?? "");
  if (!SLUG.test(slug) || slug.length > 40 || (body.slug !== undefined && body.slug !== slug)) return bad(g.slug ? `this link is for "${g.slug}"` : 'slug: lower-case words joined by "-", 40 letters at most');
  await countBuild(m, d);
  const change = body.change as Change | undefined, given = change ? (had ? applyChange(had, change) : "there is no game here yet: send the whole game") : body.files;
  if (typeof given === "string") return bad(given);
  const files = readList(given, l);
  if (typeof files === "string") return bad(files);
  const added: { asset: Asset; bytes: Buffer }[] = [];
  for (const a of Array.isArray(body.assets) ? body.assets.slice(0, l.files) : []) { const x = readAsset(a?.path, a?.data, a?.size, l); if (typeof x === "string") return bad(`${String(a?.path).slice(0, 60)}: ${x}`); added.push(x); }
  const drop = Array.isArray(body.dropAssets) ? body.dropAssets : [], all = [...assets.filter((a) => !drop.includes(a.path) && !added.some((x) => x.asset.path === a.path)), ...added.map((x) => x.asset)];
  if (added.length && weight([all]) > l.gameAssets) return bad("the pictures and sounds together are too big");
  for (const x of added) await putAsset(d.kv, g.id, x.asset, x.bytes);
  const bytes = await whole(d.kv, g.id, files, all);
  if (!bytes) return bad("a picture or a sound of this game is gone");
  const base = from?.base, c = check(bytes, slug, g.homes?.[base ?? ""]);
  if (!c.entry || c.errors.length) return bad(...c.errors);
  const brought: Draft = { ...factsOf(c.entry, g.bundle ? null : g.id), release: nameOf(files, all), at: d.now, ...(base && { base }) };
  const saved = await changeGame(g.id, d, async (now) => {
    if (now.door !== word) return { result: false };
    await putFiles(d.kv, g.id, files, all);
    return { game: { ...now, slug, brought, broughtErrors: undefined, updatedAt: d.now, held: { ...now.held, [brought.release]: all } }, result: true };
  });
  return saved ? ok({ ok: true, errors: [], release: brought.release, look: c.look }) : NOT_HERE;
}
