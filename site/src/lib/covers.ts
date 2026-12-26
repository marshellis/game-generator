// Cover pictures live in src/covers/<id>.webp (600 x 720) and, for the featured spot, <id>-wide.webp (1200 x 660). Made by e2e/covers*.mjs.
import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";
const files = import.meta.glob<{ default: ImageMetadata }>("../covers/*.webp", { eager: true });
const find = (name: string) => files[`../covers/${name}.webp`]?.default;
export interface Cover { src: string; srcset: string }

async function sized(meta: ImageMetadata, widths: number[], ratio: number): Promise<Cover> {
  const made = await Promise.all(widths.map(async (w) => ({ w, img: await getImage({ src: meta, width: w, height: Math.round(w / ratio), fit: "cover", format: "webp", quality: 72 }) })));
  return { src: made.at(-1)!.img.src, srcset: made.map((m) => `${m.img.src} ${m.w}w`).join(", ") };
}
export const hasCover = (id: string): boolean => !!find(id);
export const cover = async (id: string): Promise<Cover | null> => { const m = find(id); return m ? sized(m, [240, 480], 5 / 6) : null; };
export const wideCover = async (id: string): Promise<Cover | null> => { const m = find(`${id}-wide`) ?? find(id); return m ? sized(m, [480, 960], 20 / 11) : null; };
import site from "../images/share.jpg";
/** What a message or a post shows beside a link: 1200 x 630, a JPEG because some apps still show no other kind. */
export const sharePicture = async (id?: string): Promise<string> => {
  const m = id ? find(`${id}-wide`) ?? find(id) : undefined;
  return (await getImage({ src: m ?? site, width: 1200, height: 630, fit: "cover", format: "jpeg", quality: 78 })).src;
};
