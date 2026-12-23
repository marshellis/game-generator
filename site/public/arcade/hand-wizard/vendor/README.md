Third-party code for Hand Wizard, all served from this folder (nothing loads from a CDN).

- `three.mjs`: three 0.188.0 (+ BufferGeometryUtils.mergeGeometries), bundled with esbuild. MIT.
- `vision.mjs`, `vision_wasm.js`, `vision_wasm.bin` (gzipped wasm): @mediapipe/tasks-vision 1.5.0. Apache-2.0.
  **Patched:** the library's usage logger (it POSTs to Google) is disabled in `vision.mjs` (`flush()` returns at once).
  Re-apply when upgrading. The page's CSP (`connect-src 'self'`) blocks it too, and a test checks both.
- `hand_landmarker.task`: Google's hand landmark model (float16, v1), used by Hand Wizard and Finger Ski (`ski/`). Apache-2.0.
- `pose_landmarker_lite.task`: Google's body landmark model (lite, float16, v1), used by Temple Escape in `run/` and by Blade Storm, Dragon Wings and Super Goalie (through `kit/`). Apache-2.0.
- `face_landmarker.task`: Google's face and iris landmark model (float16, v1), used by Eye Racer in `race/`. Apache-2.0.
