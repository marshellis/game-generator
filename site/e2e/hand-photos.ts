// Real hands for the camera games: photos of strangers' hands (test/fixtures/hands, licences in its credits.json), shown to a game's own tracker
// one picture at a time. The clock is ours, 33 ms a picture, so a slow computer sees the same film as a fast one.
import fs from "node:fs";
import path from "node:path";
import type { Page } from "@playwright/test";

export const HANDS = path.resolve(import.meta.dirname, "../test/fixtures/hands");
export type Photo = "two-together" | "two-apart" | "point" | "fist" | "open";
/** One hand in the camera picture: turned clockwise by `turn` degrees, the middle of its palm at x, y (0 to 1), `size` = wrist to knuckles against the
 *  picture's height. Every photo is placed by its palm ("palm" in credits.json), so changing photos is one hand moving its fingers, not a new hand. */
export type Held = { photo: Photo; turn?: number; x?: number; y?: number; size?: number };

/** Loads `module`'s tracker class and the photos on an empty page of the games' address: beside a game drawing 3D without a graphics card, a look
 *  takes twenty times as long. After it, `window.hands.show([...])` is one camera picture and `window.hands.tracker` the game's own tracker. */
export async function openTracker(page: Page, origin: string, module: string, name: string) {
  await page.route("**/arcade/hand-wizard/ski/photos.html", (r) => r.fulfill({ contentType: "text/html", body: "<!doctype html><title>photos</title>" }));
  await page.goto(`${origin}/arcade/hand-wizard/ski/photos.html`);
  const photos = Object.fromEntries(fs.readdirSync(HANDS).filter((f) => f.endsWith(".jpg")).map((f) => [f.slice(0, -4), `data:image/jpeg;base64,${fs.readFileSync(path.join(HANDS, f), "base64")}`]));
  const palms = Object.fromEntries(JSON.parse(fs.readFileSync(path.join(HANDS, "credits.json"), "utf8")).map((c: { file: string; palm: number[] }) => [c.file.slice(0, -4), c.palm]));
  await page.evaluate(async ({ photos, palms, module, name }) => {
    // Without a graphics card one look takes seconds, so take the way the game itself takes when graphics fail.
    const { HandLandmarker: H } = await import(/* @vite-ignore */ "/arcade/hand-wizard/vendor/vision.mjs" as string), make = H.createFromOptions.bind(H);
    H.createFromOptions = (files: any, o: any) => { if (o.baseOptions.delegate === "GPU") throw new Error("no graphics card here"); return make(files, o); };
    const c = Object.assign(document.createElement("canvas"), { width: 640, height: 480, videoWidth: 640, videoHeight: 480, readyState: 4, currentTime: 0 }) as any, g = c.getContext("2d");
    const images: Record<string, HTMLImageElement> = {};
    for (const [k, src] of Object.entries(photos)) { images[k] = Object.assign(new Image(), { src }); await images[k].decode(); }
    const paper: Record<string, string> = {}; // each photo's own background, so its edge is not a line in the picture
    for (const [k, im] of Object.entries(images)) { g.drawImage(im, 0, 0); paper[k] = `rgb(${[...g.getImageData(3, 3, 1, 1).data].slice(0, 3)})`; }
    g.fillRect(0, 0, 640, 480);
    const tracker = new (await import(/* @vite-ignore */ module))[name](); tracker.video = c; await tracker.load(); tracker.ready?.();
    let t = 0;
    const show = (hands: any[]) => {
      g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = paper[hands[0]?.photo] ?? "#999"; g.fillRect(0, 0, 640, 480);
      for (const h of hands) {
        const im = images[h.photo], [px, py, long] = palms[h.photo], k = ((h.size ?? 0.22) * 480) / long; // k = the photo's height on the picture
        g.setTransform(1, 0, 0, 1, (h.x ?? 0.5) * 640, (h.y ?? 0.62) * 480); g.rotate(((h.turn ?? 0) * Math.PI) / 180); g.drawImage(im, -px * k, -py * k, (im.width / im.height) * k, k);
      }
      c.currentTime += 0.033; tracker.update((t += 33));
    };
    Object.assign(window, { hands: { tracker, show } });
  }, { photos, palms, module, name });
}
