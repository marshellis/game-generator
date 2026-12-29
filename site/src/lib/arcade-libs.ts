/**
 * The libraries this site hosts once for every game, in public/arcade/_lib/<name>-<version>/ (docs: public/arcade/README.md, "Shared libraries").
 * A game loads them with a script tag; they do not count to its size. A folder never changes once it is here: a newer version is a new folder,
 * and the old one stays, because games that are out there load it. The test holds each file to its `sha256`.
 * This list is also what Game Maker is told, on every read of a game (lib/studio/kit.ts): add a library here and it knows it the same day.
 * Plain types: Node runs this file as it is.
 */
export interface Library { src: string; sha256: string; bytes: number; gives: string; /** What it needs before it, by `src`. */ after?: string; licence: string }
const THREE = "/arcade/_lib/three-0.128.0/", MIT = "MIT, three.js authors";
export const LIBRARIES: Library[] = [
  { src: `${THREE}three.min.js`, sha256: "9274bbcec8d96168626c732b5d31c775aa8cfb7eaa0599bec0c175908a2c1ce2", bytes: 603445, gives: "three.js r128, as the global THREE: 3D scenes, cameras, lights, shapes, pictures on them", licence: MIT },
  { src: `${THREE}GLTFLoader.js`, sha256: "5c15967ba830918a9caea6338712c994c354bccd4edc4569bde411c3ec06a3e6", bytes: 96550, gives: "THREE.GLTFLoader: loads a 3D model (.glb) from the game's folder", after: `${THREE}three.min.js`, licence: MIT },
  { src: `${THREE}SkeletonUtils.js`, sha256: "cc2e2e1a3183ab55169d185565f86f43f80c6dfafe73610d991e741ea990ac1a", bytes: 11872, gives: "THREE.SkeletonUtils.clone(model): copies of one model that each move by themselves", after: `${THREE}three.min.js`, licence: MIT },
  { src: `${THREE}effects.js`, sha256: "d695831e9ea0fd0e1d82748d6c4d850b6a023c95f762c78a82aaff1838a3ef14", bytes: 73824, gives: "THREE.EffectComposer, RenderPass, ShaderPass, UnrealBloomPass, FXAAShader and RoomEnvironment: glow, smooth edges, soft light", after: `${THREE}three.min.js`, licence: MIT },
];
const known = new Set(LIBRARIES.map((l) => l.src));
/** Shared files a text asks for that are not here: a wrong address would only show as a game that does not start. */
export const missingLibraries = (text: string): string[] => [...new Set([...text.matchAll(/\/arcade\/_lib\/[^\s"'`)<>?#]*/g)].map((m) => m[0]))].filter((src) => !known.has(src));
