// "Pictures and sounds" on the studio page: the maker adds a file, names it, and tells Game Maker what it is for (docs/studio.md).
// A photo is drawn anew before it leaves the device: that makes it smaller, and leaves behind what a camera writes into it (when and where).
import { api, h } from "./dom";

export interface Added { path: string; kind: string; bytes: number; size?: string; src: string }
const KINDS: Record<string, string> = { mp3: "sound", ogg: "sound", wav: "sound", m4a: "sound", woff2: "font", woff: "font", ttf: "font", glb: "model", gif: "picture" };
const MOST = 1600;   // pixels, the longer side
const blobOf = (c: HTMLCanvasElement, type: string) => new Promise<Blob | null>((yes) => c.toBlob(yes, type, 0.9));

async function drawn(file: File): Promise<{ data: Blob; ext: string; size: string } | null> {
  const img = new Image(), url = URL.createObjectURL(file);
  try {
    img.src = url; await img.decode();
    const by = Math.min(1, MOST / Math.max(img.naturalWidth, img.naturalHeight)), c = h("canvas", { width: Math.max(1, Math.round(img.naturalWidth * by)), height: Math.max(1, Math.round(img.naturalHeight * by)) });
    c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
    let b = await blobOf(c, "image/webp");   // Safari makes a png of it, which can be big for a photo
    if (b && b.type === "image/png" && b.size > 2_500_000) b = await blobOf(c, "image/jpeg");
    return b && { data: b, ext: b.type === "image/webp" ? "webp" : b.type === "image/png" ? "png" : "jpg", size: `${c.width}x${c.height}` };
  } catch { return null; } finally { URL.revokeObjectURL(url); }
}
const base64 = (b: Blob) => new Promise<string>((yes, no) => { const r = new FileReader(); r.onload = () => yes(String(r.result).replace(/^[^,]*,/, "")); r.onerror = no; r.readAsDataURL(b); });

export const show = (a: Added, origin: string) => (a.kind === "picture" ? h("img", { src: origin + a.src, alt: "", crossorigin: "anonymous", loading: "lazy" }) : a.kind === "sound" ? h("audio", { src: origin + a.src, controls: true, preload: "none", crossorigin: "anonymous", "aria-label": a.path }) : h("span", { "aria-hidden": "true" }, a.kind === "font" ? "Aa" : "🧊"));

/** `changed` gets the game as the server has it now; `again` makes a new version when a file the game may use was replaced. */
export function pictures(o: { at: string; list: Added[]; origin: string; words: (r: { json: any }) => string; changed: (g: any) => void; again: () => void; making: boolean }): HTMLElement {
  const said = h("p", { role: "status", class: "said" }), box = h("details", { class: "studio-old studio-assets" }, h("summary", {}, `Pictures and sounds${o.list.length ? ` (${o.list.length})` : ""}`));
  if (o.list.length) box.append(h("ul", { class: "studio-list" }, ...o.list.map((a) => h("li", {}, h("span", { class: "studio-asset" }, show(a, o.origin), h("b", {}, a.path)), o.making && h("button", { type: "button", class: "btn-danger", onclick: async () => { const r = await api("POST", `${o.at}/drop`, { path: a.path }); if (r.ok) o.changed(r.json); else said.textContent = o.words(r); } }, `Remove ${a.path}`)))));
  if (!o.making) return box;
  const file = h("input", { type: "file", required: true, class: "field", accept: "image/*,.mp3,.ogg,.wav,.m4a,.woff2,.woff,.ttf,.glb" }), name = h("input", { type: "text", required: true, maxlength: 30, pattern: "[a-z0-9]+(-[a-z0-9]+)*", autocomplete: "off", autocapitalize: "none", spellcheck: "false", class: "field", placeholder: "dragon" });
  box.append(h("p", {}, "Add your own drawing, sound, font or 3D model, then tell Game Maker what to do with it. No photos of people, and no recordings of anybody's voice."),
    h("form", { class: "studio-add", onsubmit: async (e: Event) => {
      e.preventDefault(); const f = file.files?.[0], go = (e.currentTarget as HTMLElement).querySelector("button")!; if (!f) return;
      const ext = /\.([a-z0-9]+)$/i.exec(f.name)?.[1]?.toLowerCase() ?? "", kind = KINDS[ext]; go.disabled = true; said.textContent = "Adding…";
      try {
        const ready = kind ? { data: f as Blob, ext, size: undefined } : await drawn(f);
        if (!ready) { said.textContent = o.words({ json: { error: "not-that-kind" } }); return; }
        if (ready.data.size > 3_000_000) { said.textContent = o.words({ json: { error: "file-too-big" } }); return; }
        const path = `${name.value}.${ready.ext}`, had = o.list.some((a) => a.path === path), r = await api("POST", `${o.at}/assets`, { path, data: await base64(ready.data), size: ready.size });
        if (!r.ok) { said.textContent = o.words(r); return; }
        o.changed(r.json); if (had) o.again();
      } finally { go.disabled = false; }
    } }, h("label", { class: "field-label" }, "File", file), h("label", { class: "field-label" }, "What is it? One word, like dragon (small letters, no names of people)", name), h("button", { class: "btn-line" }, "Add it to the game")), said);
  return box;
}
