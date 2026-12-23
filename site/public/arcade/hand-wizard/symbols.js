// The spell runes and wizard gloves. All drawn by code, so they glow, spin and stay sharp at any size.
import { SHAPES } from "./hands.js";

const ring = (n, f) => Array.from({ length: n }, (_, i) => f((i / n) * Math.PI * 2, i));
const P = (x, y) => `${x.toFixed(1)} ${y.toFixed(1)}`;
const snow = ring(6, (a) => { const c = Math.cos(a), s = Math.sin(a), at = (r, w) => P(50 + c * r - s * w, 50 + s * r + c * w); return `M50 50L${at(38, 0)}M${at(33, 10)}L${at(22, 0)}L${at(33, -10)}M${at(20, 7)}L${at(12, 0)}L${at(20, -7)}`; }).join("");
const star = (n, R, r) => "M" + ring(n * 2, (a, i) => P(50 + Math.cos(a - 1.571) * (i % 2 ? r : R), 50 + Math.sin(a - 1.571) * (i % 2 ? r : R))).join("L") + "Z";
const small = (x) => `M${x} 20C${x + 4} 36 ${x + 18} 42 ${x + 16} 60C${x + 15} 72 ${x + 8} 80 ${x} 80C${x - 9} 80 ${x - 16} 72 ${x - 16} 60C${x - 16} 46 ${x - 2} 40 ${x} 20Z`;

function small3() { const one = (x, y, R) => "M" + ring(10, (a, i) => P(x + Math.cos(a - 1.571) * (i % 2 ? R * 0.42 : R), y + Math.sin(a - 1.571) * (i % 2 ? R * 0.42 : R))).join("L") + "Z"; return one(62, 34, 26) + one(28, 62, 19) + one(68, 78, 14) + "M8 88L20 72L24 76ZM36 66L46 50L50 55Z"; }
function snowy() { const f = (x, y, r) => ring(3, (a) => `M${P(x - Math.cos(a) * r, y - Math.sin(a) * r)}L${P(x + Math.cos(a) * r, y + Math.sin(a) * r)}`).join(""); return ring(6, (a) => `M50 42L${P(50 + Math.cos(a) * 32, 42 + Math.sin(a) * 32)}`).join("") + f(18, 78, 11) + f(80, 82, 13) + f(86, 18, 8); }

/** f = filled shape (holes allowed), s = lines. Drawn on a 100 x 100 square. */
const GLYPH = {
  fire: { f: "M52 10C58 28 76 38 74 61C72 78 62 88 50 88C37 88 26 78 26 62C26 50 34 44 37 32C43 38 45 43 45 49C52 38 54 25 52 10ZM50 80C58 80 62 73 61 66C60 58 53 56 51 47C45 56 38 61 38 69C38 76 43 80 50 80Z" },
  shield: { f: "M50 10L82 22V48C82 69 68 83 50 91C32 83 18 69 18 48V22ZM50 22L29 30V48C29 63 38 73 50 79C62 73 71 63 71 48V30ZM50 32L56 45L68 50L56 55L50 69L44 55L32 50L44 45Z" },
  ice: { s: snow, w: 6 },
  meteor: { f: "M15 66a19 19 0 1 0 38 0a19 19 0 1 0 -38 0ZM26 66a8 8 0 1 0 16 0a8 8 0 1 0 -16 0ZM32 42L62 10L44 43ZM49 47L90 10L60 56ZM57 66L88 42L58 76Z" },
  bolt: { f: "M60 6L22 55H46L36 94L79 41H54Z" },
  web: { s: "M50 50L88.8 66.0M50 50L66.2 88.8M50 50L34.0 88.8M50 50L11.2 66.2M50 50L11.2 34.0M50 50L33.8 11.2M50 50L66.0 11.2M50 50L88.8 33.8M63.9 55.7Q57.9 57.8 55.8 63.8Q50.1 61.1 44.3 63.9Q42.2 57.9 36.2 55.8Q38.9 50.1 36.1 44.3Q42.1 42.2 44.2 36.2Q49.9 38.9 55.7 36.1Q57.8 42.1 63.8 44.2Q61.1 49.9 63.9 55.7M75.9 60.6Q64.7 64.6 60.8 75.8Q50.1 70.7 39.4 75.9Q35.4 64.7 24.2 60.8Q29.3 50.1 24.1 39.4Q35.3 35.4 39.2 24.2Q49.9 29.3 60.6 24.1Q64.6 35.3 75.8 39.2Q70.7 49.9 75.9 60.6M87.0 65.2Q71.0 70.8 65.4 86.9Q50.2 79.6 34.8 87.0Q29.2 71.0 13.1 65.4Q20.4 50.2 13.0 34.8Q29.0 29.2 34.6 13.1Q49.8 20.4 65.2 13.0Q70.8 29.0 86.9 34.6Q79.6 49.8 87.0 65.2", w: 3.4 },
  gun: { f: "M50 14a36 36 0 1 0 .1 0ZM50 24a26 26 0 1 1 -.1 0ZM46 4H54V34H46ZM46 66H54V96H46ZM4 46H34V54H4ZM66 46H96V54H66ZM50 41a9 9 0 1 0 .1 0Z" },
  wind: { s: "M16 24C30 8 70 8 84 22C78 36 34 38 26 30M27 44C40 34 66 34 74 44C68 54 42 55 36 49M37 63C45 55 60 56 64 63C60 71 48 71 45 67M47 80C52 76 57 78 57 82C55 88 50 90 46 93", w: 6.5 },
  quake: { f: "M8 84L28 38L41 60L55 10L72 56L80 42L93 84ZM45 84L52 68L44 58L54 38L60 58L54 67L62 84Z" },
  beam: { f: "M50 36a14 14 0 1 0 .1 0ZM18 8C4 38 10 74 40 94C27 70 24 42 18 8ZM82 8C96 38 90 74 60 94C73 70 76 42 82 8ZM50 6L57 27H43Z" },
  blade: { f: "M14 82C44 84 78 62 88 14C92 60 62 98 14 82ZM10 60C34 58 58 42 66 12C74 46 46 76 10 60Z" },
  punch: { f: "M22 40C22 30 34 28 37 34C38 25 51 24 53 32C56 25 68 26 69 35C74 30 84 33 83 43V62C83 78 70 90 53 90C34 90 22 78 22 60ZM30 58C30 52 36 50 42 51H60V59H46C46 66 38 68 34 66ZM36 20L30 6L44 16ZM52 18L54 2L61 17ZM68 21L80 9L77 25Z" },
  geyser: { f: "M40 92C46 70 44 56 34 40C46 46 48 40 50 10C52 40 54 46 66 40C56 56 54 70 60 92ZM22 50a7 7 0 1 0 .1 0ZM78 50a7 7 0 1 0 .1 0ZM27 24a5 5 0 1 0 .1 0ZM73 24a5 5 0 1 0 .1 0ZM12 92C18 80 28 80 32 92ZM68 92C72 80 82 80 88 92Z" },
  stars: { f: small3() },
  swords: { f: "M46 8L54 8V62H64V69H54V84H46V69H36V62H46ZM18 26L25 26V66H33V72H25V86H18V72H10V66H18ZM75 26L82 26V66H90V72H82V86H75V72H67V66H75Z" },
  hole: { f: "M50 28a22 22 0 1 0 .1 0ZM50 36a14 14 0 1 1 -.1 0ZM6 58C24 20 70 12 94 40C74 26 40 26 6 58ZM94 42C76 80 30 88 6 60C26 74 60 74 94 42Z" },
  rock: { s: "M50 90V60M34 62V26M66 62V26M34 62C36 78 64 78 66 62M20 20C10 34 10 52 20 66M80 20C90 34 90 52 80 66", w: 8 },
  laser: { f: "M8 26L70 40L70 45L8 34ZM8 74L70 60L70 55L8 66ZM78 50m-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0ZM78 50m-6 0a6 6 0 1 1 12 0a6 6 0 1 1 -12 0ZM82 28L88 14L90 30ZM82 72L88 86L90 70Z" },
  blizzard: { s: snowy(), w: 5 },
  storm: { f: "M24 48a15 15 0 0 1 4 -29a21 21 0 0 1 40 -2a16 16 0 0 1 9 31ZM38 54L26 76H36L30 94L50 68H40L46 54ZM64 54L56 70H64L60 84L76 64H67L71 54Z" },
  heart: { f: "M50 88L18 54C5 37 20 14 38 20C45 23 48 28 50 34C52 28 55 23 62 20C80 14 95 37 82 54ZM50 72L70 50C76 41 69 30 62 33C55 36 54 44 50 50C46 44 45 36 38 33C31 30 24 41 30 50Z" },
  leaf: { f: "M16 90C12 44 40 14 88 12C88 62 60 88 28 78L56 44L22 74Z" },
  burst: { f: star(9, 42, 21) + "M50 40a10 10 0 1 0 .1 0Z" },
  quick: { f: "M12 18L44 50L12 82H32L62 50L32 18ZM46 18L78 50L46 82H64L94 50L64 18Z" },
  twin: { f: small(34) + small(67) },
  lock: { f: "M28 46V34a22 22 0 0 1 44 0V46H80V88H20V46ZM40 46H60V34a10 10 0 0 0 -20 0ZM50 56a7 7 0 0 0 -4 13V78H54V69a7 7 0 0 0 -4 -13Z" },
};
export const TINT = { blade: ["#f4f0ff", "#7f7bff"], punch: ["#ffe9a0", "#ff4a1a"], geyser: ["#fff0a0", "#ff5a10"], stars: ["#fffbe0", "#ffc02a"], swords: ["#ffffff", "#4fd8c8"], hole: ["#f0c8ff", "#8a30ff"], rock: ["#ffd0f4", "#ff3ab8"], laser: ["#e8ffe0", "#3aff5a"], blizzard: ["#ffffff", "#8ac8ff"], storm: ["#fdf6c0", "#6a8cff"], fire: ["#fff1a8", "#ff6a1f"], shield: ["#e2f8ff", "#2f9dff"], ice: ["#ffffff", "#5fd4ff"], meteor: ["#ffe0a8", "#d44dff"], bolt: ["#ffffff", "#ffd21f"], web: ["#ffffff", "#a9b8ff"], gun: ["#fff0c0", "#ff4326"], wind: ["#eafff4", "#2fe0a0"], quake: ["#ffe3b8", "#d9803a"], beam: ["#fff6c8", "#ff3a6a"], heart: ["#ffd0da", "#ff3a5c"], leaf: ["#eaffc8", "#48cf5a"], burst: ["#fff0a8", "#ff7a2a"], quick: ["#fffbd0", "#ffb62e"], twin: ["#fff1a8", "#ff5a2f"], lock: ["#aaa2cc", "#6c6494"] };

const paths = {};
const path = (k, d) => (paths[k] ??= new Path2D(d));
/** Just the glyph, centred on x, y. */
export function drawRune(pen, id, x, y, size, glow = true) {
  const g = GLYPH[id], [hi, lo] = TINT[id]; pen.save(); pen.translate(x, y); pen.scale(size / 100, size / 100); pen.translate(-50, -50);
  const fill = pen.createLinearGradient(0, 8, 0, 94); fill.addColorStop(0, hi); fill.addColorStop(1, lo); if (glow) { pen.shadowColor = lo; pen.shadowBlur = size * 0.16; }
  pen.lineCap = pen.lineJoin = "round";
  if (g.f) { pen.fillStyle = fill; pen.fill(path(id, g.f), "evenodd"); } else { pen.strokeStyle = fill; pen.lineWidth = g.w; pen.stroke(path(id, g.s)); }
  pen.restore();
}
/** A turning magic circle: rings, rune marks and a many-pointed star. Each spell gets its own star. */
const POINTS = { blade: 3, punch: 5, geyser: 7, stars: 5, swords: 4, hole: 9, rock: 6, laser: 4, blizzard: 6, storm: 8, fire: 3, shield: 6, ice: 6, meteor: 5, bolt: 4, web: 8, gun: 3, wind: 7, quake: 4, beam: 8 };
export function drawCircle(pen, id, x, y, r, now, alpha = 1) {
  const [hi, lo] = TINT[id], n = POINTS[id] || 5, t = now / 1000, skip = n > 4 ? (n % 2 && n > 6 ? 3 : 2) : 1;
  pen.save(); pen.translate(x, y); pen.globalAlpha = alpha; pen.globalCompositeOperation = "lighter"; pen.strokeStyle = lo; pen.lineJoin = "round";
  const arc = (k, w) => { pen.lineWidth = r * w; pen.beginPath(); pen.arc(0, 0, r * k, 0, 6.2832); pen.stroke(); }; arc(1, 0.035); arc(0.8, 0.018);
  pen.strokeStyle = hi; pen.lineWidth = r * 0.03; for (let i = 0; i < 16; i++) { const a = t * 0.6 + i * 0.3927, c = Math.cos(a), s = Math.sin(a), k = i % 4 ? 0.86 : 0.83; pen.beginPath(); pen.moveTo(c * r * k, s * r * k); pen.lineTo(c * r * 0.95, s * r * 0.95); if (i % 2) pen.lineTo(Math.cos(a + 0.12) * r * 0.9, Math.sin(a + 0.12) * r * 0.9); pen.stroke(); }
  pen.strokeStyle = lo; pen.lineWidth = r * 0.024; for (const dir of n <= 4 || n % 2 === 0 ? [1, -1] : [1]) { pen.beginPath(); const loops = skip > 1 && n % skip === 0 ? skip : 1; for (let l = 0; l < loops; l++) for (let i = 0; i <= n; i++) { const a = -t * 0.8 * dir + ((i * skip + l) / n) * 6.2832; pen[i ? "lineTo" : "moveTo"](Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.8); } pen.stroke(); }
  pen.restore();
}

const FING = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16], [17, 18, 19, 20]];
/** A wizard glove from 21 hand points already in pixels. w = finger thickness, c = magic colour. */
export function drawGlove(pen, P, w, c, now) {
  const line = (pts, lw, col) => { pen.strokeStyle = col; pen.lineWidth = lw; pen.beginPath(); pts.forEach((p, i) => (i ? pen.lineTo(p.x, p.y) : pen.moveTo(p.x, p.y))); pen.stroke(); };
  pen.lineCap = pen.lineJoin = "round"; const palm = [0, 1, 5, 9, 13, 17].map((i) => P[i]), ux = P[0].x - P[9].x, uy = P[0].y - P[9].y, ul = Math.hypot(ux, uy) || 1, a = { x: P[0].x + (ux / ul) * w * 0.4, y: P[0].y + (uy / ul) * w * 0.4 }, b = { x: P[0].x + (ux / ul) * w * 1.9, y: P[0].y + (uy / ul) * w * 1.9 };
  const poly = (grow, col) => { pen.fillStyle = pen.strokeStyle = col; pen.lineWidth = grow; pen.beginPath(); palm.forEach((p, i) => (i ? pen.lineTo(p.x, p.y) : pen.moveTo(p.x, p.y))); pen.closePath(); pen.fill(); pen.stroke(); };
  line([a, b], w * 2.5, "#1a0f3c"); for (const f of FING) line(f.map((i) => P[i]), w * 1.32, "#1a0f3c"); poly(w * 1.5, "#1a0f3c"); line([a, b], w * 2.1, "#ffc84a"); poly(w * 1.1, "#7a5ce0");
  for (const f of FING) { const q = f.map((i) => P[i]); line(q, w * 0.95, "#8f72f2"); line(q.map((p) => ({ x: p.x - w * 0.14, y: p.y - w * 0.16 })), w * 0.26, "rgba(255,255,255,.42)"); pen.fillStyle = c; pen.beginPath(); pen.arc(q[3].x, q[3].y, w * 0.38, 0, 7); pen.fill(); }
  const mx = palm.reduce((s, p) => s + p.x, 0) / 6, my = palm.reduce((s, p) => s + p.y, 0) / 6; pen.fillStyle = "#ffe27a"; pen.beginPath(); for (let i = 0; i < 10; i++) { const A = now / 900 + (i * Math.PI) / 5, q = i % 2 ? w * 0.36 : w * 0.85; pen.lineTo(mx + Math.cos(A) * q, my + Math.sin(A) * q); } pen.closePath(); pen.fill();
}
const canvas = (w, h) => { const c = document.createElement("canvas"), k = 2; c.width = w * k; c.height = h * k; c.style.width = w + "px"; c.style.height = h + "px"; const p = c.getContext("2d"); p.scale(k, k); return [c, p]; };
/** A rune as a picture for buttons and cards. */
export function runeIcon(id, size, circle = false) { const [c, p] = canvas(size, size); if (circle) drawCircle(p, id, size / 2, size / 2, size * 0.47, 700, 0.75); drawRune(p, id, size / 2, size / 2, size * (circle ? 0.5 : 0.86)); c.setAttribute("aria-hidden", "true"); return c; }
/** The hand shape that casts a spell, in front of its magic circle. */
export const POSE = { blade: ["point"], punch: ["fist"], geyser: ["open"], stars: ["point", "point"], swords: ["open"], hole: ["ok"], rock: ["horns", "horns"], laser: ["gun", "gun"], blizzard: ["peace", "peace"], storm: ["pinky", "pinky"], fire: ["open"], shield: ["fist"], ice: ["peace"], meteor: ["point"], bolt: ["pinky"], web: ["horns"], gun: ["gun"], wind: ["open"], quake: ["fist", "fist"], beam: ["open", "open"] };
export function handIcon(id, size, circle = true) {
  const [c, p] = canvas(size, size), poses = POSE[id], two = poses.length > 1, k = size * (two ? 0.17 : 0.235), col = TINT[id][1]; if (circle) drawCircle(p, id, size / 2, size / 2, size * 0.47, 900, 0.8);
  if (id === "wind" || id === "meteor") { p.strokeStyle = TINT[id][0]; p.lineWidth = size * 0.026; p.lineCap = "round"; if (id === "wind") for (const [y, a, b] of [[0.3, 0.06, 0.26], [0.46, 0.02, 0.2], [0.62, 0.06, 0.24]]) { p.beginPath(); p.moveTo(size * a, size * y); p.lineTo(size * b, size * y); p.stroke(); } else { p.beginPath(); p.arc(size * 0.48, size * 0.3, size * 0.2, 0.5, 5.6); p.stroke(); } }
  const go = { geyser: [[0.14, 0.72], [0.14, 0.22]], swords: [[0.14, 0.24], [0.14, 0.74]], blade: [[0.12, 0.34], [0.9, 0.12]] }[id]; if (go) { const [[ax, ay], [bx, by]] = go, a = Math.atan2(by - ay, bx - ax); p.strokeStyle = TINT[id][0]; p.lineWidth = size * 0.04; p.lineCap = p.lineJoin = "round"; p.beginPath(); p.moveTo(size * ax, size * ay); p.lineTo(size * bx, size * by); for (const s of [-1, 1]) { p.moveTo(size * bx, size * by); p.lineTo(size * (bx - Math.cos(a + s * 0.6) * 0.13), size * (by - Math.sin(a + s * 0.6) * 0.13)); } p.stroke(); }
  if (id === "punch") { p.strokeStyle = TINT[id][0]; p.lineWidth = size * 0.03; p.lineCap = "round"; for (let i = 0; i < 8; i++) { const a = i * 0.785 + 0.39; p.beginPath(); p.moveTo(size * (0.5 + Math.cos(a) * 0.36), size * (0.52 + Math.sin(a) * 0.36)); p.lineTo(size * (0.5 + Math.cos(a) * 0.47), size * (0.52 + Math.sin(a) * 0.47)); p.stroke(); } }
  poses.forEach((s, i) => { const gun = s === "gun" && two, ox = size * (two ? (i ? 0.68 : 0.32) : id === "wind" ? 0.58 : 0.5), oy = size * 0.55; drawGlove(p, SHAPES[s].map((q) => ({ x: ox + (two && (gun ? i : !i) ? -q.x : q.x) * k * (gun ? 0.8 : 1), y: oy + q.y * k })), k * 0.27, col, 0); });
  c.setAttribute("aria-hidden", "true"); return c;
}
