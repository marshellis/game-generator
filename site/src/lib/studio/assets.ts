// Pictures, sounds, fonts and 3D models a family adds to its game (docs/studio.md). They never travel through the chat: the maker adds one on
// the page, Game Maker is told its name, kind and size, and uses it by name. Kept once each, named by what is in it.
import { createHash } from "node:crypto";
import { isWhatItSays } from "../bundle-check";
import type { KV } from "../family/kv";
import type { Limits } from "./access";

export interface Asset { path: string; sha: string; bytes: number; /** "640x480", for a picture. */ size?: string }
const TYPE: Record<string, [kind: string, type: string]> = {
  png: ["picture", "image/png"], jpg: ["picture", "image/jpeg"], gif: ["picture", "image/gif"], webp: ["picture", "image/webp"],
  mp3: ["sound", "audio/mpeg"], ogg: ["sound", "audio/ogg"], wav: ["sound", "audio/wav"], m4a: ["sound", "audio/mp4"],
  woff: ["font", "font/woff"], woff2: ["font", "font/woff2"], ttf: ["font", "font/ttf"], glb: ["model", "model/gltf-binary"],
};
const of = (path: string) => TYPE[/\.([a-z0-9]+)$/.exec(path)?.[1] ?? ""];
export const assetType = (path: string) => of(path)?.[1];
export const kindOf = (path: string) => of(path)?.[0];
/** In the folder itself, named by the maker in small letters: never the name the file had on their device, which can say who somebody is. */
const NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*\.[a-z0-9]{3,5}$/;

const key = (game: string, sha: string) => `studio:asset:${game}:${sha}`;
const shaOf = (b: Buffer) => createHash("sha256").update(b).digest("hex");
/** Where and when a photo or a recording was made can be written inside the file. The page takes it out; what still has it is refused here. */
const TELLS = ["Exif\0\0", "EXIF", "eXIf", "ns.adobe.com/xap", "\u00a9xyz", "loci", "com.apple.quicktime.location", "GEOB"];
const tellsMore = (b: Buffer, path: string) => /^(?:picture|sound)$/.test(kindOf(path) ?? "") && TELLS.some((t) => [b.subarray(0, 65536), b.subarray(-65536)].some((part) => part.includes(Buffer.from(t, "latin1"))));

/** A new one, or what is wrong with it (a word the page has a sentence for). */
export function readAsset(path: unknown, data: unknown, size: unknown, l: Limits): { asset: Asset; bytes: Buffer } | string {
  if (typeof path !== "string" || path.length > 44 || !NAME.test(path) || !assetType(path)) return "file-name";
  if (typeof data !== "string" || !data || data.length > l.assetBytes * 1.4) return "file-too-big";
  const bytes = Buffer.from(data, "base64");
  if (bytes.length > l.assetBytes) return "file-too-big";
  if (!isWhatItSays(path, bytes)) return "not-that-kind";
  if (tellsMore(bytes, path)) return "file-tells-more";
  return { bytes, asset: { path, sha: shaOf(bytes), bytes: bytes.length, ...(typeof size === "string" && /^\d{1,5}x\d{1,5}$/.test(size) && { size }) } };
}
export const putAsset = async (kv: KV, game: string, a: Asset, bytes: Buffer) => { await kv.set(key(game, a.sha), { b: bytes.toString("base64") }, { nx: true }); };
/** Null when it is not there, or is not what its name says. */
export async function getAsset(kv: KV, game: string, a: Asset): Promise<Buffer | null> {
  const v = await kv.get<{ b: string }>(key(game, a.sha)), b = v && Buffer.from(v.b, "base64");
  return b && shaOf(b) === a.sha ? b : null;
}
export const dropAsset = (kv: KV, game: string, sha: string) => kv.del(key(game, sha));
/** What they take up, each one once. */
export const weight = (lists: Asset[][]): number => [...new Map(lists.flat().map((a) => [a.sha, a.bytes])).values()].reduce((a, b) => a + b, 0);
