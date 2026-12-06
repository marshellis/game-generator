/* Tower of Anything - the fighters: procedural articulated humanoids with keyframed, eased, blended poses,
 * a spring-physics cape, glowing eyes, armor trim, per-player looks and status visuals.
 *
 * Pose = Float32Array(54): 16 joints x (rx, ry, rz), then root offset (forward, up, side) and root rotation (pitch, yaw, roll).
 * Poses are authored for the LEFT fighter (facing +x on screen, right arm nearest the camera); the right fighter is mirrored.
 */
(function () {
  'use strict';
  const TOA = window.TOA;
  const U = TOA.U, G = TOA.G;

  const J = ['spine', 'chest', 'neck', 'head', 'sL', 'eL', 'hL', 'sR', 'eR', 'hR', 'lL', 'kL', 'fL', 'lR', 'kR', 'fR'];
  const JI = {}; J.forEach((n, i) => { JI[n] = i; });
  const PL = 54, RO = 48; // root offset index (x fwd, y up, z side), RO+3 root rot
  const HIP_H = 1.1;

  function mkPose(base, o) {
    const p = new Float32Array(PL);
    if (base) p.set(base);
    if (!o) return p;
    for (const k in o) {
      const v = o[k];
      if (k === 'root') { p[RO] = v[0] || 0; p[RO + 1] = v[1] || 0; p[RO + 2] = v[2] || 0; continue; }
      if (k === 'rot') { p[RO + 3] = v[0] || 0; p[RO + 4] = v[1] || 0; p[RO + 5] = v[2] || 0; continue; }
      const i = JI[k] * 3; p[i] = v[0] || 0; p[i + 1] = v[1] || 0; p[i + 2] = v[2] || 0;
    }
    return p;
  }
  const NEUTRAL = mkPose(null, { sL: [0, 0, 0.12], sR: [0, 0, -0.12], eL: [-0.15], eR: [-0.15] });
  const STANCE = mkPose(NEUTRAL, {
    spine: [0.1, 0.18, 0], chest: [0.04, 0.12, 0], head: [-0.05, -0.28, 0],
    sL: [-0.6, 0, 0.28], eL: [-1.95, 0, 0], sR: [-0.4, 0, -0.32], eR: [-2.05, 0, 0], hL: [0, 0, 0.2], hR: [0, 0, -0.2],
    lL: [-0.38, 0, 0.12], kL: [0.5, 0, 0], fL: [-0.12, 0, 0], lR: [0.32, 0, -0.12], kR: [0.4, 0, 0], fR: [-0.25, 0, 0], root: [0, -0.08, 0],
  });
  const P = {
    stance: STANCE, neutral: NEUTRAL,
    chMelee: mkPose(STANCE, { chest: [0.05, -0.6, 0], spine: [0.18, -0.25, 0], sR: [0.55, 0, -0.35], eR: [-2.2, 0, 0], sL: [-0.95, 0, 0.2], eL: [-1.4, 0, 0], root: [-0.1, -0.18, 0], lL: [-0.55, 0, 0.12], kL: [0.75, 0, 0], lR: [0.4, 0, -0.12], kR: [0.65, 0, 0] }),
    punch: mkPose(STANCE, { chest: [0.1, 0.7, 0], spine: [0.25, 0.3, 0], sR: [-1.58, 0, 0.1], eR: [-0.04, 0, 0], hR: [0, 0, 0], sL: [0.3, 0, 0.35], eL: [-1.9, 0, 0], lL: [-0.85, 0, 0.1], kL: [0.55, 0, 0], lR: [0.55, 0, -0.1], kR: [0.25, 0, 0], root: [0.3, -0.14, 0] }),
    jab: mkPose(STANCE, { chest: [0.1, -0.45, 0], spine: [0.22, -0.2, 0], sL: [-1.58, 0, -0.1], eL: [-0.04, 0, 0], sR: [-0.4, 0, -0.35], eR: [-2.1, 0, 0], lL: [-0.75, 0, 0.1], kL: [0.5, 0, 0], root: [0.25, -0.12, 0] }),
    uppercut: mkPose(STANCE, { sR: [-2.95, 0, 0.15], eR: [-0.35, 0, 0], chest: [-0.25, 0.55, 0], spine: [-0.15, 0.25, 0], root: [0.15, 0.4, 0], lR: [-0.3, 0, -0.1], kR: [1.3, 0, 0], lL: [-0.1, 0, 0.1], kL: [0.2, 0, 0], sL: [0.3, 0, 0.5], eL: [-1.2, 0, 0] }),
    kick: mkPose(STANCE, { spine: [-0.4, 0, 0], chest: [-0.1, 0, 0], lR: [-1.7, 0, -0.05], kR: [0.05, 0, 0], fR: [0.6, 0, 0], lL: [0.15, 0, 0.1], kL: [0.35, 0, 0], sL: [-0.4, 0, 0.95], eL: [-0.6, 0, 0], sR: [0.6, 0, -0.7], eR: [-0.9, 0, 0], root: [0.1, 0.05, 0] }),
    slap: mkPose(STANCE, { chest: [0.1, 0.95, 0], spine: [0.15, 0.35, 0], sR: [-1.45, 0, 0.45], eR: [-0.25, 0, 0], hR: [0, 0, 0.6], root: [0.2, -0.1, 0] }),
    headbutt: mkPose(STANCE, { spine: [0.6, 0, 0], chest: [0.3, 0, 0], neck: [0.4, 0, 0], head: [0.35, 0, 0], sR: [0.55, 0, -0.3], sL: [0.55, 0, 0.3], eR: [-0.6, 0, 0], eL: [-0.6, 0, 0], root: [0.35, -0.1, 0] }),
    clawUp: mkPose(STANCE, { sR: [-2.7, 0, -0.25], eR: [-0.6, 0, 0], hR: [0.7, 0, 0], sL: [-2.4, 0, 0.35], eL: [-0.6, 0, 0], chest: [-0.2, -0.2, 0], root: [0, 0.05, 0] }),
    clawDown: mkPose(STANCE, { sR: [-0.6, 0, 0.2], eR: [-0.2, 0, 0], hR: [-0.4, 0, 0], sL: [-0.8, 0, -0.1], eL: [-0.3, 0, 0], chest: [0.35, 0.4, 0], spine: [0.4, 0.1, 0], root: [0.25, -0.25, 0] }),
    bite: mkPose(STANCE, { spine: [0.55, 0, 0], neck: [0.4, 0, 0], head: [-0.15, 0, 0], sR: [0.5, 0, -0.4], sL: [0.5, 0, 0.4], eR: [-1, 0, 0], eL: [-1, 0, 0], root: [0.35, -0.15, 0] }),
    grab: mkPose(STANCE, { sL: [-1.5, 0, -0.12], sR: [-1.5, 0, 0.12], eL: [-0.35, 0, 0], eR: [-0.35, 0, 0], chest: [0.2, 0, 0], spine: [0.2, 0, 0], root: [0.25, -0.1, 0] }),
    weaponUp: mkPose(STANCE, { sR: [-3.05, 0, -0.2], eR: [-0.6, 0, 0], chest: [-0.2, -0.35, 0], spine: [-0.12, -0.1, 0], sL: [-1.0, 0, 0.3], eL: [-1.0, 0, 0], root: [0, 0.05, 0] }),
    weaponDown: mkPose(STANCE, { sR: [-0.95, 0, 0.2], eR: [-0.08, 0, 0], chest: [0.4, 0.55, 0], spine: [0.38, 0.2, 0], sL: [0.3, 0, 0.5], eL: [-1.4, 0, 0], lL: [-0.95, 0, 0.1], kL: [0.8, 0, 0], lR: [0.55, 0, -0.1], kR: [0.4, 0, 0], root: [0.25, -0.3, 0] }),
    chBeam: mkPose(STANCE, { sR: [0.45, 0, -0.15], eR: [-1.7, 0, 0], sL: [0.35, 0, 0.15], eL: [-1.7, 0, 0], hR: [0, 0, -0.4], hL: [0, 0, 0.4], chest: [0, -0.6, 0], spine: [0.1, -0.25, 0], root: [-0.1, -0.22, 0], lL: [-0.6, 0, 0.2], kL: [0.7, 0, 0], lR: [0.45, 0, -0.2], kR: [0.6, 0, 0] }),
    beam: mkPose(STANCE, { sL: [-1.56, 0, -0.2], sR: [-1.56, 0, 0.2], eL: [-0.02, 0, 0], eR: [-0.02, 0, 0], hL: [0.3, 0, 0], hR: [0.3, 0, 0], chest: [0, 0.1, 0], spine: [-0.15, 0, 0], lL: [-0.65, 0, 0.2], kL: [0.55, 0, 0], lR: [0.55, 0, -0.2], kR: [0.3, 0, 0], root: [0, -0.2, 0] }),
    chEyes: mkPose(STANCE, { sL: [0.15, 0, 0.5], sR: [0.15, 0, -0.5], eL: [-0.7, 0, 0], eR: [-0.7, 0, 0], spine: [-0.12, 0, 0], head: [-0.2, -0.2, 0], chest: [-0.1, 0, 0], root: [0, -0.12, 0] }),
    eyes: mkPose(STANCE, { sL: [0.25, 0, 0.6], sR: [0.25, 0, -0.6], eL: [-0.5, 0, 0], eR: [-0.5, 0, 0], spine: [0.08, 0, 0], head: [0.05, -0.25, 0], root: [0, -0.1, 0] }),
    chSky: mkPose(STANCE, { sL: [-2.95, 0, 0.35], sR: [-2.95, 0, -0.35], eL: [-0.2, 0, 0], eR: [-0.2, 0, 0], head: [-0.5, 0, 0], chest: [-0.25, 0, 0], spine: [-0.12, 0, 0], root: [0, 0.05, 0], lL: [-0.3, 0, 0.18], lR: [0.25, 0, -0.18], kL: [0.25, 0, 0], kR: [0.2, 0, 0] }),
    sky: mkPose(STANCE, { sR: [-1.95, 0, 0.05], eR: [-0.02, 0, 0], sL: [-2.8, 0, 0.55], eL: [-0.2, 0, 0], chest: [0.15, 0.35, 0], head: [-0.15, -0.2, 0], root: [0.05, -0.05, 0] }),
    chGround: mkPose(STANCE, { root: [0, -0.45, 0], lL: [-1.25, 0, 0.15], kL: [1.7, 0, 0], fL: [-0.35, 0, 0], lR: [-0.15, 0, -0.15], kR: [1.95, 0, 0], fR: [0.4, 0, 0], spine: [0.55, 0, 0], chest: [0.2, 0, 0], sR: [-0.65, 0, 0.1], eR: [-0.25, 0, 0], sL: [-0.3, 0, 0.45], eL: [-1.1, 0, 0], head: [-0.45, -0.2, 0] }),
    ground: mkPose(STANCE, { root: [0.1, -0.55, 0], lL: [-1.3, 0, 0.15], kL: [1.8, 0, 0], fL: [-0.35, 0, 0], lR: [-0.1, 0, -0.15], kR: [2.0, 0, 0], fR: [0.4, 0, 0], spine: [0.75, 0, 0], chest: [0.25, 0.3, 0], sR: [-0.55, 0, 0.1], eR: [-0.05, 0, 0], sL: [0.4, 0, 0.6], eL: [-0.8, 0, 0], head: [-0.6, -0.2, 0] }),
    chThrow: mkPose(STANCE, { sR: [-2.5, 0, -0.25], eR: [-1.8, 0, 0], chest: [-0.12, -0.75, 0], spine: [-0.18, -0.35, 0], sL: [-1.35, 0, 0.2], eL: [-0.3, 0, 0], lL: [-0.65, 0, 0.1], kL: [0.35, 0, 0], lR: [0.45, 0, -0.1], kR: [0.55, 0, 0], root: [-0.15, -0.05, 0] }),
    throw: mkPose(STANCE, { sR: [-1.0, 0, 0.3], eR: [-0.08, 0, 0], chest: [0.38, 0.75, 0], spine: [0.38, 0.32, 0], sL: [0.45, 0, 0.45], eL: [-0.8, 0, 0], lL: [-0.85, 0, 0.1], kL: [0.6, 0, 0], lR: [0.65, 0, -0.1], kR: [0.2, 0, 0], root: [0.25, -0.15, 0] }),
    chCharge: mkPose(STANCE, { spine: [0.65, 0, 0], chest: [0.2, 0, 0], sR: [0.95, 0, -0.2], sL: [0.95, 0, 0.2], eL: [-0.45, 0, 0], eR: [-0.45, 0, 0], root: [-0.1, -0.32, 0], lL: [-0.95, 0, 0.1], kL: [1.35, 0, 0], lR: [0.55, 0, -0.1], kR: [0.95, 0, 0], head: [-0.55, 0, 0] }),
    charge: mkPose(STANCE, { spine: [0.5, 0.45, 0], chest: [0.2, 0.35, 0], sR: [-0.25, 0, 0.35], eR: [-2.0, 0, 0], sL: [-0.25, 0, -0.3], eL: [-2.0, 0, 0], lL: [-1.05, 0, 0.1], kL: [0.85, 0, 0], lR: [0.65, 0, -0.1], kR: [0.6, 0, 0], root: [0.2, -0.22, 0], head: [-0.4, 0, 0] }),
    chWave: mkPose(STANCE, { sR: [0.75, 0, -0.45], sL: [0.55, 0, 0.05], eR: [-0.5, 0, 0], eL: [-0.6, 0, 0], chest: [0, -0.85, 0], spine: [0.05, -0.3, 0], root: [-0.1, -0.28, 0], lL: [-0.6, 0, 0.22], kL: [0.7, 0, 0], lR: [0.45, 0, -0.22], kR: [0.6, 0, 0] }),
    wave: mkPose(STANCE, { sR: [-1.45, 0, -0.6], sL: [-1.45, 0, 0.6], eR: [-0.1, 0, 0], eL: [-0.1, 0, 0], chest: [0.1, 0.45, 0], spine: [0.18, 0.1, 0], root: [0.15, -0.2, 0], lL: [-0.8, 0, 0.15], kL: [0.6, 0, 0] }),
    chSummon: mkPose(STANCE, { sR: [-2.75, 0, -0.45], eR: [-0.3, 0, 0], sL: [-0.6, 0, 0.55], eL: [-1.2, 0, 0], head: [-0.35, 0, 0], chest: [-0.18, 0, 0], root: [0, 0, 0] }),
    summon: mkPose(STANCE, { sR: [-1.62, 0, 0.1], eR: [-0.02, 0, 0], hR: [0.4, 0, 0], chest: [0.12, 0.45, 0], sL: [0.3, 0, 0.45], eL: [-1.2, 0, 0], root: [0.1, -0.08, 0] }),
    chSelf: mkPose(STANCE, { sL: [-1.2, 0, -0.55], sR: [-1.2, 0, 0.55], eL: [-1.9, 0, 0], eR: [-1.9, 0, 0], root: [0, -0.18, 0], spine: [0.18, 0, 0], head: [0.18, 0, 0] }),
    block: mkPose(STANCE, { sL: [-1.55, 0, -0.4], sR: [-1.55, 0, 0.4], eL: [-2.15, 0, 0], eR: [-2.15, 0, 0], root: [-0.05, -0.22, 0], spine: [0.22, 0, 0], head: [0.2, 0, 0], lL: [-0.55, 0, 0.15], kL: [0.85, 0, 0], lR: [0.4, 0, -0.15], kR: [0.75, 0, 0] }),
    heal: mkPose(STANCE, { sL: [-0.55, 0, 1.25], sR: [-0.55, 0, -1.25], eL: [-0.6, 0, 0], eR: [-0.6, 0, 0], hL: [0, 0, -0.5], hR: [0, 0, 0.5], head: [-0.45, 0, 0], chest: [-0.2, 0, 0], spine: [-0.05, 0, 0], root: [0, 0.08, 0], lL: [-0.1, 0, 0.1], kL: [0.1, 0, 0], lR: [0.1, 0, -0.1], kR: [0.1, 0, 0] }),
    power: mkPose(STANCE, { sL: [-0.1, 0, 1.45], eL: [-2.3, 0, 0], sR: [-0.1, 0, -1.45], eR: [-2.3, 0, 0], chest: [-0.18, 0, 0], head: [-0.25, 0, 0], spine: [0, 0, 0], root: [0, -0.28, 0], lL: [-0.45, 0, 0.38], kL: [0.65, 0, 0], lR: [0.4, 0, -0.38], kR: [0.65, 0, 0] }),
    hitSmall: mkPose(STANCE, { spine: [-0.32, -0.2, 0], head: [-0.5, 0, 0], chest: [-0.15, 0, 0], sL: [0.4, 0, 0.65], sR: [0.4, 0, -0.65], eL: [-0.8, 0, 0], eR: [-0.8, 0, 0], root: [-0.18, -0.05, 0] }),
    hitBig: mkPose(STANCE, { spine: [-0.6, -0.3, 0.2], head: [-0.75, 0.3, 0], chest: [-0.3, 0, 0], sL: [0.9, 0, 1.25], sR: [0.6, 0, -1.35], eL: [-0.4, 0, 0], eR: [-0.4, 0, 0], lL: [-0.65, 0, 0.1], kL: [0.3, 0, 0], lR: [0.25, 0, -0.1], kR: [0.9, 0, 0], root: [-0.5, -0.12, 0], rot: [-0.28, 0, 0] }),
    lifted: mkPose(NEUTRAL, { spine: [-0.25, 0, 0.12], head: [-0.35, 0, 0], sL: [-0.6, 0, 0.95], sR: [-0.4, 0, -0.85], eL: [-0.6, 0, 0], eR: [-0.5, 0, 0], lL: [-0.45, 0, 0.1], kL: [0.95, 0, 0], lR: [0.2, 0, -0.1], kR: [0.5, 0, 0], fL: [0.5, 0, 0], fR: [0.6, 0, 0] }),
    pulled: mkPose(STANCE, { spine: [0.55, 0, 0], chest: [0.1, 0, 0], sL: [0.9, 0, 0.6], sR: [1.0, 0, -0.6], eL: [-0.3, 0, 0], eR: [-0.3, 0, 0], lL: [-0.85, 0, 0.1], kL: [0.45, 0, 0], lR: [0.7, 0, -0.1], kR: [0.2, 0, 0], head: [-0.4, 0, 0], root: [0, -0.1, 0] }),
    koLie: mkPose(NEUTRAL, { root: [-0.3, -0.86, 0], rot: [-1.52, 0, 0], sL: [-0.35, 0, 1.55], sR: [-0.35, 0, -1.6], eL: [-0.3, 0, 0], eR: [-0.4, 0, 0], lL: [0.05, 0, 0.25], lR: [-0.1, 0, -0.22], kL: [0.25, 0, 0], kR: [0.5, 0, 0], head: [0.25, 0.6, 0], fL: [0.6, 0, 0], fR: [0.6, 0, 0] }),
    koFall: mkPose(NEUTRAL, { root: [-0.4, -0.3, 0], rot: [-0.7, 0, 0.1], spine: [-0.3, 0, 0], head: [-0.6, 0, 0], sL: [-1.5, 0, 0.9], sR: [-1.4, 0, -1.0], eL: [-0.4, 0, 0], eR: [-0.4, 0, 0], lL: [-0.6, 0, 0.1], kL: [0.8, 0, 0], kR: [0.3, 0, 0] }),
    victory: mkPose(STANCE, { sR: [-3.05, 0, -0.22], eR: [-0.12, 0, 0], hR: [0, 0, 0], sL: [0.25, 0, 0.55], eL: [-1.7, 0, 0], chest: [-0.2, -0.35, 0], spine: [-0.05, -0.2, 0], head: [-0.38, -0.3, 0], root: [0, 0.0, 0], lL: [-0.2, 0, 0.12], kL: [0.15, 0, 0], lR: [0.2, 0, -0.12], kR: [0.15, 0, 0] }),
    victory2: mkPose(STANCE, { sL: [-2.85, 0, 0.6], sR: [-2.85, 0, -0.6], eL: [-0.15, 0, 0], eR: [-0.15, 0, 0], chest: [-0.25, 0, 0], head: [-0.45, -0.2, 0], root: [0, 0.32, 0], lL: [-0.6, 0, 0.1], kL: [1.2, 0, 0], lR: [0.1, 0, -0.1], kR: [1.0, 0, 0] }),
    crouch: mkPose(STANCE, { root: [0, -0.42, 0], lL: [-1.15, 0, 0.12], kL: [1.6, 0, 0], fL: [-0.4, 0, 0], lR: [-0.35, 0, -0.12], kR: [1.45, 0, 0], spine: [0.45, 0, 0], sL: [0.65, 0, 0.3], sR: [0.65, 0, -0.3], eL: [-0.3, 0, 0], eR: [-0.3, 0, 0] }),
    leap: mkPose(STANCE, { lL: [-1.25, 0, 0.1], kL: [1.7, 0, 0], lR: [0.35, 0, -0.1], kR: [0.85, 0, 0], sL: [-2.6, 0, 0.45], sR: [-2.6, 0, -0.45], eL: [-0.2, 0, 0], eR: [-0.2, 0, 0], spine: [-0.1, 0, 0], head: [-0.3, 0, 0] }),
    tuck: mkPose(STANCE, { lL: [-1.9, 0, 0.1], kL: [2.3, 0, 0], lR: [-1.85, 0, -0.1], kR: [2.3, 0, 0], sL: [-1.0, 0, 0.3], sR: [-1.0, 0, -0.3], eL: [-1.6, 0, 0], eR: [-1.6, 0, 0], spine: [0.5, 0, 0], head: [0.3, 0, 0] }),
    fallOff: mkPose(NEUTRAL, { sL: [-2.6, 0, 1.05], sR: [-2.4, 0, -1.2], eL: [-0.6, 0, 0], eR: [-0.5, 0, 0], lL: [-0.55, 0, 0.15], kL: [1.0, 0, 0], lR: [0.45, 0, -0.1], kR: [0.45, 0, 0], spine: [-0.4, 0, 0], head: [-0.55, 0, 0] }),
    side: mkPose(STANCE, { root: [0, -0.22, 0], spine: [0.2, 0, 0.35], sL: [-0.8, 0, -0.3], sR: [-0.8, 0, 0.3], eL: [-2.0, 0, 0], eR: [-2.0, 0, 0], lL: [-0.6, 0, 0.45], kL: [0.9, 0, 0], lR: [0.4, 0, -0.35], kR: [0.8, 0, 0] }),
    dizzy: mkPose(STANCE, { spine: [0.05, 0, 0.15], head: [0.15, 0, 0.3], sL: [0.1, 0, 0.35], sR: [0.1, 0, -0.35], eL: [-0.5, 0, 0], eR: [-0.5, 0, 0], root: [0, -0.15, 0], lL: [-0.3, 0, 0.2], kL: [0.6, 0, 0], lR: [0.2, 0, -0.2], kR: [0.7, 0, 0] }),
    // special-move poses (moves.js FX specials)
    knee: mkPose(STANCE, { lR: [-1.9, 0, -0.05], kR: [2.3, 0, 0], fR: [0.5, 0, 0], lL: [0.35, 0, 0.1], kL: [0.25, 0, 0], sR: [0.7, 0, -0.5], eR: [-0.6, 0, 0], sL: [0.7, 0, 0.5], eL: [-0.6, 0, 0], spine: [-0.15, 0, 0], chest: [-0.1, 0, 0], root: [0.25, 0.15, 0] }),
    xspread: mkPose(NEUTRAL, { sL: [0, 0, 2.3], sR: [0, 0, -2.3], eL: [-0.1, 0, 0], eR: [-0.1, 0, 0], lL: [0, 0, 0.6], lR: [0, 0, -0.6], kL: [0.1, 0, 0], kR: [0.1, 0, 0], head: [-0.2, 0, 0] }),
    meditate: mkPose(NEUTRAL, { root: [0, -0.2, 0], lL: [-1.45, 0.7, 0.75], kL: [2.4, 0, 0], lR: [-1.45, -0.7, -0.75], kR: [2.4, 0, 0], sL: [-0.25, 0, 0.35], sR: [-0.25, 0, -0.35], eL: [-1.1, 0, 0], eR: [-1.1, 0, 0], hL: [0, 0, 0.6], hR: [0, 0, -0.6], head: [0.12, 0, 0], spine: [-0.05, 0, 0] }),
    shout: mkPose(STANCE, { chest: [-0.35, 0, 0], spine: [-0.2, 0, 0], head: [-0.45, 0, 0], neck: [-0.2, 0, 0], sL: [0.55, 0, 1.0], sR: [0.55, 0, -1.0], eL: [-0.5, 0, 0], eR: [-0.5, 0, 0], lL: [-0.6, 0, 0.3], kL: [0.5, 0, 0], lR: [0.45, 0, -0.3], kR: [0.5, 0, 0], root: [-0.05, -0.2, 0] }),
    hug: mkPose(STANCE, { sL: [-1.4, 0.6, -0.5], sR: [-1.4, -0.6, 0.5], eL: [-1.5, 0, 0], eR: [-1.5, 0, 0], chest: [0.15, 0, 0], spine: [0.15, 0, 0], root: [0.3, -0.05, 0] }),
    elbowDrop: mkPose(STANCE, { sR: [-0.3, 0, -1.3], eR: [-2.4, 0, 0], sL: [-2.6, 0, 0.5], eL: [-0.3, 0, 0], spine: [0.5, 0, 0.3], chest: [0.3, 0, 0], lL: [-0.9, 0, 0.2], kL: [1.2, 0, 0], lR: [-0.4, 0, -0.2], kR: [1.4, 0, 0], head: [0.2, 0, 0] }),
    walk1: mkPose(STANCE, { lL: [-0.6, 0, 0.05], kL: [0.3, 0, 0], lR: [0.5, 0, -0.05], kR: [0.6, 0, 0], sL: [0.5, 0, 0.2], sR: [-0.6, 0, -0.2], eL: [-0.5, 0, 0], eR: [-0.6, 0, 0] }),
  };

  // ---------------------------------------------------------------- looks
  const LOOKS = {
    you: { suit: '#1c3f8f', armor: '#e8edf5', trim: '#33e1ff', eyes: '#7ff6ff', cape: '#d4283c', glove: '#14254f', crest: 'fin', emblem: '#ffd34d' },
    rival: { suit: '#7a1717', armor: '#2d2d35', trim: '#ff7a1a', eyes: '#ffb02e', cape: '#1a1a24', glove: '#3a0c0c', crest: 'horns', emblem: '#ff4d1a' },
    floors: [
      null,
      { name: 'Cliff Scout', suit: '#9a4d1c', armor: '#d9b27a', trim: '#ffb347', eyes: '#ffe08a', cape: '#5a2a10', glove: '#4a2510', crest: 'fin', scale: 1 },
      { name: 'Garden Warden', suit: '#2d6b2a', armor: '#c9e6a3', trim: '#7dff6a', eyes: '#d4ff8a', cape: '#1f4d1c', glove: '#1d3a17', crest: 'leaf', scale: 1.02 },
      { name: 'Crystal Knight', suit: '#4b2a8a', armor: '#cfc4ff', trim: '#b98cff', eyes: '#e6d2ff', cape: '#2a1a55', glove: '#24164a', crest: 'crystals', scale: 1.05 },
      { name: 'Forge Brute', suit: '#3a2a26', armor: '#4a4a52', trim: '#ff4a12', eyes: '#ff6a1a', cape: '#2a0d06', glove: '#1a1210', crest: 'horns', scale: 1.14 },
      { name: 'Frost Ranger', suit: '#e8f4ff', armor: '#9fd6ff', trim: '#5cd8ff', eyes: '#c4f4ff', cape: '#3a78b8', glove: '#5a7fa5', crest: 'icecrown', scale: 1.06 },
      { name: 'Storm Caller', suit: '#1b2547', armor: '#8a96b8', trim: '#ffe94a', eyes: '#fff59a', cape: '#121a33', glove: '#0f1530', crest: 'bolt', scale: 1.08 },
      { name: 'Neon Ninja', suit: '#141420', armor: '#26263a', trim: '#ff2fd6', eyes: '#41f0ff', cape: '#ff2fd6', glove: '#0a0a12', crest: 'scarf', scale: 1.04 },
      { name: 'Sun Monk', suit: '#b8361c', armor: '#ffd36a', trim: '#ffb000', eyes: '#fff2b0', cape: '#ffcf4a', glove: '#7a2210', crest: 'halo', scale: 1.1 },
      { name: 'Star Voyager', suit: '#e9edf5', armor: '#b8c4da', trim: '#4ab0ff', eyes: '#9fd8ff', cape: '#2a3a78', glove: '#8a95ad', crest: 'dome', scale: 1.12 },
      { name: 'The Void King', suit: '#120a1f', armor: '#2b1640', trim: '#b04dff', eyes: '#ff4df2', cape: '#0a0410', glove: '#0d0716', crest: 'crown', scale: 1.42, boss: true },
    ],
  };

  // ---------------------------------------------------------------- the fighter
  const _v = new THREE.Vector3(), _v2 = new THREE.Vector3(), _q = new THREE.Quaternion(), _m = new THREE.Matrix4();
  const tmpPose = new Float32Array(PL), tmpA = new Float32Array(PL);

  let starTex = null;
  function dizzyTex() {
    if (starTex) return starTex;
    starTex = U.canvasTex(64, 64, (g) => { g.fillStyle = '#fff36a'; g.shadowColor = '#fff'; g.shadowBlur = 8; g.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 ? 11 : 26; g.lineTo(32 + Math.cos(a) * r, 32 + Math.sin(a) * r); } g.fill(); });
    return starTex;
  }

  function Fighter(scene, fx, side) {
    G.init();
    this.scene = scene; this.fx = fx; this.side = side; this.s = side === 0 ? 1 : -1; // mirror sign
    this.group = new THREE.Group(); scene.add(this.group);
    this.base = new THREE.Vector3(side === 0 ? -4.75 : 4.75, 1.0, 0);
    this.off = new THREE.Vector3();         // world offset (dash, knockback, pull, lift)
    this.pose = new Float32Array(PL); this.pose.set(STANCE);
    this.target = new Float32Array(PL);
    this.action = null; this.k = 12;
    this.flinch = 0; this.flinchV = 0; this.kb = 0; this.kbV = 0; this.shake = 0;
    this.scale = 1; this.scaleTarget = 1; this.baseScale = 1;
    this.status = {}; this.statusT = 0;
    this.mover = null; this.visible = true; this.frozen = false; this.lift = 0; this.liftT = 0; this.pull = 0; this.pullX = 0;
    this.yaw = 0; this.facing = side === 0 ? 1 : -1; this.extraYaw = 0;
    this.koed = false; this.falling = null; this.time = Math.random() * 10;
    this.flash = 0; this.glow = 0; this.aura = null; this.crest = null; this.crestGlow = null; this.transformT = 0;
    this.bag = new U.Bag();
    this.setLook(side === 0 ? LOOKS.you : LOOKS.rival);
  }
  Fighter.LOOKS = LOOKS; Fighter.P = P;

  Fighter.prototype.setLook = function (look) {
    this.look = look;
    this.disposeBody();
    const mats = this.mats = {
      suit: this.bag.add(new THREE.MeshStandardMaterial({ color: look.suit, roughness: 0.55, metalness: 0.15 })),
      armor: this.bag.add(new THREE.MeshStandardMaterial({ color: look.armor, roughness: 0.28, metalness: 0.75 })),
      glove: this.bag.add(new THREE.MeshStandardMaterial({ color: look.glove, roughness: 0.6, metalness: 0.1 })),
      trim: this.bag.add(new THREE.MeshStandardMaterial({ color: look.trim, emissive: look.trim, emissiveIntensity: 1.3, roughness: 0.4, toneMapped: false })),
      eyes: this.bag.add(new THREE.MeshBasicMaterial({ color: new THREE.Color(look.eyes).multiplyScalar(2.2), toneMapped: false })),
      visor: this.bag.add(new THREE.MeshStandardMaterial({ color: '#0b0d14', roughness: 0.12, metalness: 0.9 })),
      cape: this.bag.add(new THREE.MeshStandardMaterial({ color: look.cape, roughness: 0.78, metalness: 0.05, side: THREE.DoubleSide })),
      emblem: this.bag.add(new THREE.MeshBasicMaterial({ color: new THREE.Color(look.emblem || look.trim).multiplyScalar(1.8), toneMapped: false })),
    };
    this.baseColors = { suit: mats.suit.color.clone(), armor: mats.armor.color.clone(), cape: mats.cape.color.clone(), trim: mats.trim.color.clone(), eyes: mats.eyes.color.clone() };
    this.body = this.buildBody(mats, look);
    this.group.add(this.body.root);
    this.baseScale = look.scale || 1;
    this.scale = this.baseScale; this.scaleTarget = this.baseScale;
    this.buildCape(look);
    this.buildStatusRigs();
  };

  function part(geo, mat, x, y, z, sx, sy, sz, parent) {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); if (sx != null) m.scale.set(sx, sy, sz);
    m.castShadow = true; m.receiveShadow = false; parent.add(m); return m;
  }

  Fighter.prototype.buildBody = function (mats, look) {
    const s = this.s;
    const root = new THREE.Group();          // root offsets + rotation; pivot at the hips
    root.position.y = HIP_H;
    const j = {};
    const hips = new THREE.Group(); root.add(hips); j.hips = hips;
    part(G.sphere, mats.suit, 0, 0, 0, 0.3, 0.2, 0.22, hips);
    const belt = part(G.torusFat, mats.armor, 0, 0.04, 0, 0.29, 0.29, 0.35, hips); belt.rotation.x = Math.PI / 2; belt.scale.set(0.27, 0.22, 0.35);
    part(G.sphere, mats.trim, 0, 0.04, 0.2, 0.06, 0.06, 0.03, hips);
    // spine & abdomen
    const spine = new THREE.Group(); spine.position.y = 0.08; hips.add(spine); j.spine = spine;
    part(G.capsule(0.22, 0.18), mats.suit, 0, 0.16, 0, 1, 1, 0.8, spine);
    const chest = new THREE.Group(); chest.position.y = 0.3; spine.add(chest); j.chest = chest;
    part(G.sphere, mats.suit, 0, 0.13, 0, 0.4, 0.31, 0.27, chest);
    const plate = part(G.sphere, mats.armor, 0, 0.15, 0.06, 0.36, 0.27, 0.24, chest);
    plate.scale.set(0.37, 0.26, 0.25);
    part(G.disc, mats.emblem, 0, 0.17, 0.305, 0.07, 0.07, 1, chest);
    const emRing = part(G.torus, mats.trim, 0, 0.17, 0.3, 0.085, 0.085, 0.085, chest); emRing.castShadow = false;
    // trim lines on the chest plate
    const tl = part(G.box, mats.trim, 0, 0.02, 0.2, 0.5, 0.025, 0.04, chest); tl.castShadow = false;
    // neck & head
    const neck = new THREE.Group(); neck.position.y = 0.36; chest.add(neck); j.neck = neck;
    part(G.capsule(0.08, 0.06), mats.suit, 0, 0.04, 0, 1, 1, 1, neck);
    const head = new THREE.Group(); head.position.y = 0.1; neck.add(head); j.head = head;
    part(G.sphere, mats.suit, 0, 0.17, 0, 0.22, 0.235, 0.23, head);
    const helm = part(G.hemi, mats.armor, 0, 0.17, -0.01, 0.245, 0.27, 0.255, head);
    helm.rotation.x = -0.25;
    const visor = part(G.sphere, mats.visor, 0, 0.15, 0.06, 0.2, 0.105, 0.19, head);
    visor.castShadow = false;
    const eyeL = part(G.sphere, mats.eyes, 0.075, 0.16, 0.235, 0.05, 0.028, 0.02, head);
    const eyeR = part(G.sphere, mats.eyes, -0.075, 0.16, 0.235, 0.05, 0.028, 0.02, head);
    eyeL.rotation.z = 0.25; eyeR.rotation.z = -0.25; eyeL.castShadow = eyeR.castShadow = false;
    j.eyeL = eyeL; j.eyeR = eyeR;
    // crest / accessories
    this.addCrest(head, chest, mats, look);
    // arms: L at +x, R at -x for the left fighter; mirrored for the right one
    const arm = (sideX, nm) => {
      const sh = new THREE.Group(); sh.position.set(sideX * 0.38, 0.22, 0); chest.add(sh); j['s' + nm] = sh;
      const pad = part(G.hemi, mats.armor, sideX * 0.02, 0.03, 0, 0.17, 0.15, 0.17, sh); pad.rotation.z = -sideX * 0.5;
      part(G.torus, mats.trim, sideX * 0.03, -0.0, 0, 0.165, 0.165, 0.165, sh).rotation.set(Math.PI / 2, 0, -sideX * 0.5);
      part(G.capsule(0.09, 0.2), mats.suit, 0, -0.17, 0, 1, 1, 1, sh);
      const el = new THREE.Group(); el.position.y = -0.34; sh.add(el); j['e' + nm] = el;
      part(G.capsule(0.082, 0.18), mats.suit, 0, -0.15, 0, 1, 1, 1, el);
      part(G.cylOpen, mats.armor, 0, -0.17, 0, 0.1, 0.17, 0.1, el);
      part(G.torus, mats.trim, 0, -0.25, 0, 0.1, 0.1, 0.1, el).rotation.x = Math.PI / 2;
      const hd = new THREE.Group(); hd.position.y = -0.3; el.add(hd); j['h' + nm] = hd;
      part(G.sphere, mats.glove, 0, -0.07, 0.01, 0.105, 0.115, 0.115, hd);
      part(G.sphere, mats.glove, 0, -0.03, 0.06, 0.08, 0.06, 0.07, hd);
    };
    arm(s, 'L'); arm(-s, 'R');
    const leg = (sideX, nm) => {
      const lg = new THREE.Group(); lg.position.set(sideX * 0.15, -0.06, 0); hips.add(lg); j['l' + nm] = lg;
      part(G.capsule(0.12, 0.26), mats.suit, 0, -0.24, 0, 1, 1, 1, lg);
      const kn = new THREE.Group(); kn.position.y = -0.48; lg.add(kn); j['k' + nm] = kn;
      part(G.capsule(0.1, 0.27), mats.suit, 0, -0.22, 0, 1, 1, 1, kn);
      part(G.sphere, mats.armor, 0, 0.0, 0.07, 0.11, 0.11, 0.09, kn);
      part(G.cylOpen, mats.armor, 0, -0.3, 0, 0.112, 0.2, 0.112, kn);
      part(G.torus, mats.trim, 0, -0.2, 0, 0.113, 0.113, 0.113, kn).rotation.x = Math.PI / 2;
      const ft = new THREE.Group(); ft.position.y = -0.46; kn.add(ft); j['f' + nm] = ft;
      part(G.sphere, mats.armor, 0, -0.06, 0.07, 0.115, 0.085, 0.2, ft);
    };
    leg(s, 'L'); leg(-s, 'R');
    // per-joint list matching J
    const list = J.map((n) => j[n]);
    root.traverse((o) => { if (o.isMesh) o.frustumCulled = false; });
    return { root, j, list };
  };

  Fighter.prototype.addCrest = function (head, chest, mats, look) {
    const c = look.crest;
    if (c === 'fin') { const f = part(G.cone6, mats.trim, 0, 0.42, -0.02, 0.03, 0.22, 0.14, head); f.rotation.x = -0.5; }
    if (c === 'horns' || c === 'crown') {
      for (const sx of [-1, 1]) { const h = part(G.cone, mats.armor, sx * 0.17, 0.36, 0.0, 0.05, 0.3, 0.05, head); h.rotation.z = -sx * 0.55; h.rotation.x = -0.2; }
    }
    if (c === 'crown') {
      for (let k = 0; k < 7; k++) { const a = (k / 7) * Math.PI * 2; const sp = part(G.cone6, mats.trim, Math.cos(a) * 0.2, 0.42, Math.sin(a) * 0.2, 0.035, 0.22, 0.035, head); sp.rotation.z = -Math.cos(a) * 0.25; sp.rotation.x = Math.sin(a) * 0.25; }
      for (const sx of [-1, 1]) part(G.cone6, mats.armor, sx * 0.5, 0.35, -0.05, 0.08, 0.45, 0.08, chest).rotation.z = -sx * 0.4;
    }
    if (c === 'leaf') { for (const sx of [-1, 0, 1]) { const l = part(G.sphere, mats.trim, sx * 0.08, 0.44, -0.04, 0.05, 0.16, 0.02, head); l.rotation.z = -sx * 0.5; } }
    if (c === 'crystals') { for (const sx of [-1, 1]) { const cr = part(G.octa, mats.trim, sx * 0.48, 0.42, 0, 0.07, 0.2, 0.07, chest); cr.rotation.z = -sx * 0.4; } part(G.octa, mats.trim, 0, 0.47, 0, 0.06, 0.16, 0.06, head); }
    if (c === 'icecrown') { for (let k = -2; k <= 2; k++) { const sp = part(G.cone6, mats.trim, k * 0.08, 0.4 + (2 - Math.abs(k)) * 0.04, 0.12, 0.03, 0.18 + (2 - Math.abs(k)) * 0.06, 0.03, head); sp.rotation.x = -0.3; } }
    if (c === 'bolt') { const b = part(G.box, mats.trim, 0, 0.45, -0.02, 0.04, 0.26, 0.1, head); b.rotation.z = 0.4; const b2 = part(G.box, mats.trim, 0.06, 0.6, -0.02, 0.04, 0.2, 0.1, head); b2.rotation.z = -0.4; }
    if (c === 'scarf') { part(G.torusFat, mats.trim, 0, 0.32, 0, 0.17, 0.17, 0.2, chest).rotation.x = Math.PI / 2; }
    if (c === 'halo') { const h = part(G.torus, mats.trim, 0, 0.5, -0.12, 0.25, 0.25, 0.25, head); h.rotation.x = Math.PI / 2 - 0.3; h.castShadow = false; }
    if (c === 'dome') { const d = part(G.sphere, this.bag.add(new THREE.MeshStandardMaterial({ color: '#9fd8ff', transparent: true, opacity: 0.25, roughness: 0.05, metalness: 0.5 })), 0, 0.17, 0.02, 0.33, 0.33, 0.33, head); d.castShadow = false; part(G.box, mats.armor, 0, 0.0, -0.32, 0.4, 0.4, 0.18, chest); }
  };

  // ---------------------------------------------------------------- cape (verlet cloth)
  const CW = 6, CH = 9;
  Fighter.prototype.buildCape = function (look) {
    const big = look.boss ? 1.35 : 1;
    this.capeW = 0.6 * big; this.capeL = (look.crest === 'scarf' ? 0.9 : 1.35) * big;
    const n = CW * CH;
    this.cp = new Float32Array(n * 3); this.cpp = new Float32Array(n * 3);
    const g = new THREE.BufferGeometry();
    this.capePos = new Float32Array(n * 3); this.capeNorm = new Float32Array(n * 3);
    const uv = new Float32Array(n * 2), idx = [];
    for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) { const i = y * CW + x; uv[i * 2] = x / (CW - 1); uv[i * 2 + 1] = 1 - y / (CH - 1); }
    for (let y = 0; y < CH - 1; y++) for (let x = 0; x < CW - 1; x++) { const a = y * CW + x, b = a + 1, c = a + CW, d = c + 1; idx.push(a, c, b, b, c, d); }
    g.setAttribute('position', new THREE.BufferAttribute(this.capePos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('normal', new THREE.BufferAttribute(this.capeNorm, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx);
    this.bag.add(g);
    this.cape = new THREE.Mesh(g, this.mats.cape); this.cape.castShadow = true; this.cape.frustumCulled = false;
    this.scene.add(this.cape);
    this.capeInit = false;
  };
  const _ca = new THREE.Vector3(), _cb = new THREE.Vector3(), _hipW = new THREE.Vector3(), _chW = new THREE.Vector3();
  Fighter.prototype.updateCape = function (dt) {
    const chest = this.body.j.chest, P = this.cp, PP = this.cpp, n = CW * CH;
    const sc = this.scale;
    const restX = (this.capeW / (CW - 1)) * sc, restY = (this.capeL / (CH - 1)) * sc;
    // pin the top row to the shoulders (chest local space)
    for (let x = 0; x < CW; x++) {
      _ca.set((x / (CW - 1) - 0.5) * this.capeW * 0.9, 0.3, -0.24 - Math.abs(x / (CW - 1) - 0.5) * -0.02);
      chest.localToWorld(_ca);
      const i3 = x * 3; P[i3] = _ca.x; P[i3 + 1] = _ca.y; P[i3 + 2] = _ca.z; PP[i3] = _ca.x; PP[i3 + 1] = _ca.y; PP[i3 + 2] = _ca.z;
    }
    if (!this.capeInit) {
      this.lastPos = this.lastPos || new THREE.Vector3(); this.lastPos.copy(this.group.position);
      _cb.set(0, 0, -1).applyQuaternion(this.group.quaternion);
      for (let y = 1; y < CH; y++) for (let x = 0; x < CW; x++) { const i3 = (y * CW + x) * 3, t3 = x * 3; P[i3] = P[t3] + _cb.x * 0.05 * y; P[i3 + 1] = P[t3 + 1] - y * restY; P[i3 + 2] = P[t3 + 2] + _cb.z * 0.05 * y; PP[i3] = P[i3]; PP[i3 + 1] = P[i3 + 1]; PP[i3 + 2] = P[i3 + 2]; }
      this.capeInit = true;
    }
    // carry the cloth along with big body moves (dash, leap, knockback) so it trails instead of stretching
    if (this.lastPos) {
      const dx = this.group.position.x - this.lastPos.x, dy = this.group.position.y - this.lastPos.y, dz = this.group.position.z - this.lastPos.z;
      if (dx * dx + dy * dy + dz * dz > 4) this.capeInit = false;
      else if (dx * dx + dy * dy + dz * dz > 1e-6) for (let i = CW * 3; i < n * 3; i += 3) { P[i] += dx * 0.95; P[i + 1] += dy * 0.95; P[i + 2] += dz * 0.95; PP[i] += dx * 0.95; PP[i + 1] += dy * 0.95; PP[i + 2] += dz * 0.95; }
    } else this.lastPos = new THREE.Vector3();
    this.lastPos.copy(this.group.position);
    const h = Math.min(dt, 1 / 30);
    const wind = Math.sin(this.time * 1.3) * 0.6 + Math.sin(this.time * 3.1) * 0.25;
    _cb.set(0, 0, -1).applyQuaternion(this.group.quaternion); // backward of the fighter (world)
    const bx = _cb.x, bz = _cb.z;
    for (let i = CW; i < n; i++) {
      const i3 = i * 3;
      const x = P[i3], y = P[i3 + 1], z = P[i3 + 2];
      const vx = (x - PP[i3]) * 0.96, vy = (y - PP[i3 + 1]) * 0.96, vz = (z - PP[i3 + 2]) * 0.96;
      PP[i3] = x; PP[i3 + 1] = y; PP[i3 + 2] = z;
      P[i3] = x + vx + (bx * 1.2 + wind * 0.5) * h * h; P[i3 + 1] = y + vy - 9.8 * h * h * 0.9; P[i3 + 2] = z + vz + (bz * 1.2 + wind * 0.3) * h * h;
    }
    // body collision: a capsule from hips to chest, pushes cloth behind the fighter
    this.body.j.hips.getWorldPosition(_hipW); chest.getWorldPosition(_chW); _chW.y += 0.15 * sc;
    const rad = 0.33 * sc;
    for (let it = 0; it < 3; it++) {
      for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) {
        const i = y * CW + x;
        if (x < CW - 1) this.constrain(i, i + 1, restX, y === 0);
        if (y < CH - 1) this.constrain(i, i + CW, restY, y === 0);
      }
      for (let i = CW; i < n; i++) {
        const i3 = i * 3;
        // closest point on the segment
        const sx = _chW.x - _hipW.x, sy = _chW.y - _hipW.y, sz = _chW.z - _hipW.z;
        const px = P[i3] - _hipW.x, py = P[i3 + 1] - _hipW.y, pz = P[i3 + 2] - _hipW.z;
        let t = (px * sx + py * sy + pz * sz) / (sx * sx + sy * sy + sz * sz + 1e-6); t = t < 0 ? 0 : t > 1 ? 1 : t;
        const dx = px - sx * t, dy = py - sy * t, dz = pz - sz * t;
        const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (d < rad) {
          let nx = dx, ny = dy, nz = dz;
          if (d < 1e-4) { nx = bx; ny = 0; nz = bz; } else { nx /= d; ny /= d; nz /= d; }
          // keep it on the back side
          const back = nx * bx + nz * bz; if (back < 0.2) { nx = nx * 0.3 + bx * 0.7; nz = nz * 0.3 + bz * 0.7; }
          P[i3] = _hipW.x + sx * t + nx * rad; P[i3 + 1] = _hipW.y + sy * t + ny * rad; P[i3 + 2] = _hipW.z + sz * t + nz * rad;
        }
        const floor = this.group.position.y + 0.02 + (this.koed ? -5 : 0);
        if (P[i3 + 1] < floor - 0.0 && !this.falling) P[i3 + 1] = floor;
      }
    }
    this.capePos.set(P);
    // normals
    const N = this.capeNorm;
    for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) {
      const i = y * CW + x, l = y * CW + Math.max(0, x - 1), r = y * CW + Math.min(CW - 1, x + 1), u = Math.max(0, y - 1) * CW + x, d = Math.min(CH - 1, y + 1) * CW + x;
      const ax = P[r * 3] - P[l * 3], ay = P[r * 3 + 1] - P[l * 3 + 1], az = P[r * 3 + 2] - P[l * 3 + 2];
      const cx = P[d * 3] - P[u * 3], cy = P[d * 3 + 1] - P[u * 3 + 1], cz = P[d * 3 + 2] - P[u * 3 + 2];
      let nx = ay * cz - az * cy, ny = az * cx - ax * cz, nz = ax * cy - ay * cx; const l2 = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
      N[i * 3] = nx / l2; N[i * 3 + 1] = ny / l2; N[i * 3 + 2] = nz / l2;
    }
    const ga = this.cape.geometry.attributes; ga.position.needsUpdate = true; ga.normal.needsUpdate = true;
  };
  Fighter.prototype.constrain = function (a, b, rest, pinA) {
    const P = this.cp, a3 = a * 3, b3 = b * 3;
    const dx = P[b3] - P[a3], dy = P[b3 + 1] - P[a3 + 1], dz = P[b3 + 2] - P[a3 + 2];
    const d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6;
    const diff = (d - rest) / d;
    if (pinA && a < CW) {
      if (b < CW) return;
      P[b3] -= dx * diff; P[b3 + 1] -= dy * diff; P[b3 + 2] -= dz * diff;
    } else {
      const h = diff * 0.5;
      P[a3] += dx * h; P[a3 + 1] += dy * h; P[a3 + 2] += dz * h;
      P[b3] -= dx * h; P[b3 + 1] -= dy * h; P[b3 + 2] -= dz * h;
    }
  };

  // ---------------------------------------------------------------- status rigs
  Fighter.prototype.buildStatusRigs = function () {
    const ice = this.bag.add(new THREE.MeshStandardMaterial({ color: '#bff2ff', emissive: '#4fc3ff', emissiveIntensity: 0.35, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.55, flatShading: true }));
    const crust = new THREE.Group();
    const core = new THREE.Mesh(G.ico1, ice); core.scale.set(0.62, 1.3, 0.55); core.position.y = 1.15; crust.add(core);
    for (let k = 0; k < 9; k++) {
      const sp = new THREE.Mesh(G.octa, ice); const a = (k / 9) * Math.PI * 2;
      sp.position.set(Math.cos(a) * 0.45, 0.3 + (k % 3) * 0.6, Math.sin(a) * 0.4); sp.scale.set(0.12, 0.38, 0.12); sp.rotation.set(Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6); crust.add(sp);
    }
    crust.visible = false; this.group.add(crust); this.iceCrust = crust; this.iceMat = ice;
    // dizzy stars
    this.stars = [];
    for (let k = 0; k < 4; k++) { const sp = new THREE.Sprite(this.bag.add(new THREE.SpriteMaterial({ map: dizzyTex(), transparent: true, depthWrite: false }))); sp.scale.set(0.22, 0.22, 1); sp.visible = false; this.scene.add(sp); this.stars.push(sp); }
    // dark cloud for blind: a few normal-blend sprites
    this.blindMat = this.bag.add(new THREE.SpriteMaterial({ map: U.glowTex(), color: '#120018', transparent: true, opacity: 0, depthWrite: false }));
    this.blind = new THREE.Sprite(this.blindMat); this.blind.scale.set(1.2, 0.9, 1); this.scene.add(this.blind);
  };

  Fighter.prototype.disposeBody = function () {
    if (this.body) { this.group.remove(this.body.root); }
    if (this.cape) { this.scene.remove(this.cape); this.cape = null; }
    if (this.iceCrust) { this.group.remove(this.iceCrust); this.iceCrust = null; }
    if (this.stars) { for (const s of this.stars) this.scene.remove(s); this.stars = null; }
    if (this.blind) { this.scene.remove(this.blind); this.blind = null; }
    if (this.ghosts) { for (const gh of this.ghosts) this.scene.remove(gh.root); this.ghosts = null; }
    this.clearCrest();
    this.bag.dispose();
  };
  Fighter.prototype.dispose = function () { this.disposeBody(); this.scene.remove(this.group); };

  // ---------------------------------------------------------------- actions
  // keys: [[time, pose, ease?], ...]; hold: seconds to keep the last pose; k: blend speed
  Fighter.prototype.play = function (keys, opts) {
    opts = opts || {};
    this.action = { keys, t: 0, hold: opts.hold != null ? opts.hold : 0.25, k: opts.k || 16, loop: !!opts.loop, name: opts.name || '', onDone: opts.onDone || null };
    return this.action;
  };
  Fighter.prototype.hold = function (pose, k, name) { this.action = { keys: [[0, pose]], t: 0, hold: Infinity, k: k || 12, loop: false, name: name || 'hold' }; };
  Fighter.prototype.idle = function () { this.action = null; };
  Fighter.prototype.evalAction = function (out) {
    const a = this.action, keys = a.keys;
    let t = a.t;
    const last = keys[keys.length - 1][0];
    if (a.loop && last > 0) t = t % last;
    if (t <= keys[0][0]) { out.set(keys[0][1]); return; }
    for (let i = 0; i < keys.length - 1; i++) {
      const k0 = keys[i], k1 = keys[i + 1];
      if (t >= k0[0] && t < k1[0]) {
        const u = (t - k0[0]) / Math.max(1e-4, k1[0] - k0[0]);
        const e = (k1[2] || U.easeInOut)(u);
        const A = k0[1], B = k1[1];
        for (let j = 0; j < PL; j++) out[j] = A[j] + (B[j] - A[j]) * e;
        return;
      }
    }
    out.set(keys[keys.length - 1][1]);
  };

  // tween the world offset (dash / return / leap)
  Fighter.prototype.moveTo = function (x, y, z, dur, arc, ease, onDone) {
    this.mover = { fx: this.off.x, fy: this.off.y, fz: this.off.z, tx: x, ty: y, tz: z, t: 0, dur: Math.max(0.01, dur), arc: arc || 0, ease: ease || U.easeInOut, onDone: onDone || null };
  };
  Fighter.prototype.home = function (dur) { this.moveTo(0, 0, 0, dur || 0.35, 0.5, U.easeInOut); };
  // world X offset that puts this fighter `gap` units in front of the other fighter
  Fighter.prototype.reachOffset = function (other, gap) { const tx = other.base.x + other.off.x - this.facing * gap; return tx - this.base.x; };

  Fighter.prototype.hit = function (dmg, opts) {
    opts = opts || {};
    const big = dmg >= 18 || opts.big;
    const amt = U.clamp(0.35 + dmg / 22, 0.3, 2.0);
    this.flinchV += amt * 9;
    this.kbV -= (0.8 + dmg / 8) * (opts.push ? 1.8 : 1);
    this.flash = 1; this.shake = Math.min(1, 0.3 + dmg / 30);
    if (this.koed || this.frozen) return;
    if (big) this.play([[0, P.hitBig], [0.5, P.hitBig], [0.95, STANCE]], { k: 22, hold: 0.05, name: 'hit' });
    else this.play([[0, P.hitSmall], [0.28, STANCE]], { k: 26, hold: 0.02, name: 'hit' });
  };
  Fighter.prototype.block = function (dur) { this.play([[0, P.block], [dur || 0.6, P.block]], { k: 20, hold: 0.1, name: 'block' }); };
  Fighter.prototype.ko = function () {
    this.koed = true; this.mover = null;
    this.play([[0, P.hitBig], [0.25, P.koFall, U.easeInQuad], [0.6, P.koLie, U.easeOutQuad]], { k: 14, hold: Infinity, name: 'ko' });
  };
  Fighter.prototype.victory = function () {
    this.koed = false;
    this.play([[0, P.victory], [0.45, P.victory2, U.easeOutQuad], [0.9, P.victory, U.easeInQuad], [1.6, P.victory]], { k: 10, loop: true, name: 'victory' });
  };
  Fighter.prototype.reset = function () {
    this.koed = false; this.falling = null; this.mover = null; this.off.set(0, 0, 0); this.action = null; this.pose.set(STANCE);
    this.flinch = this.flinchV = this.kb = this.kbV = 0; this.lift = 0; this.pull = 0; this.extraYaw = 0; this.visible = true; this.group.visible = true;
    this.setStatus(null); this.endTransform(true); this.scaleTarget = this.baseScale; this.scale = this.baseScale; this.capeInit = false; this.glow = 0;
    if (this.cape) this.cape.visible = true;
  };
  Fighter.prototype.fallOff = function (dirX) {
    this.falling = { vx: dirX * 3.5, vy: 6, vz: 3, spin: 0, spinV: -dirX * 4, t: 0 };
    this.mover = null;
    this.play([[0, P.hitBig], [0.3, P.fallOff]], { k: 10, hold: Infinity, name: 'fall' });
  };

  Fighter.prototype.setStatus = function (list) {
    const st = this.status;
    for (const k in st) st[k] = false;
    if (list) for (const s of list) st[s] = true;
    this.frozen = !!st.freeze;
    if (this.iceCrust) this.iceCrust.visible = this.frozen;
    const sm = st.shrink ? 0.62 : 1;
    this.statusScale = sm;
  };

  // ---------------------------------------------------------------- transform / power
  Fighter.prototype.transform = function (recipe, dur) {
    this.clearCrest();
    const c0 = new THREE.Color(recipe.colors[0]), c1 = new THREE.Color(recipe.colors[1]), c2 = new THREE.Color(recipe.colors[2]);
    this.tf = { suit: c0.clone().lerp(new THREE.Color('#202030'), 0.25), armor: c1, trim: c2, eyes: c1.clone().multiplyScalar(2.2), t: 0 };
    this.transformT = 1;
    this.scaleBuff = recipe.form === 'grow' ? 1.55 : 1.28;
    if (recipe.subject && recipe.subject.emoji) {
      this.crestEmoji = recipe.subject.emoji; this.spiritEmoji = recipe.subject.emoji;
      const sp = this.fx.sprite(U.emojiTex(recipe.subject.emoji), 1.5, 1);
      const gl = this.fx.glowSprite(c0, 3.2, 0.7);
      const sp2 = this.fx.sprite(U.emojiTex(recipe.subject.emoji), 4, 0.3);
      this.crest = sp; this.crestGlow = gl; this.spirit = sp2;
    }
  };
  Fighter.prototype.endTransform = function (instant) {
    this.tf = null; this.transformT = 0; this.scaleBuff = 1; this.clearCrest();
    if (instant && this.baseColors) { const m = this.mats; m.suit.color.copy(this.baseColors.suit); m.armor.color.copy(this.baseColors.armor); m.trim.color.copy(this.baseColors.trim); m.trim.emissive.copy(this.baseColors.trim); m.eyes.color.copy(this.baseColors.eyes); }
  };
  Fighter.prototype.clearCrest = function () {
    if (this.crest) { this.fx.free(this.crest); this.crest = null; if (this.crestEmoji) U.emojiRelease(this.crestEmoji); this.crestEmoji = null; }
    if (this.crestGlow) { this.fx.free(this.crestGlow); this.crestGlow = null; }
    if (this.spirit) { this.fx.free(this.spirit); this.spirit = null; if (this.spiritEmoji) U.emojiRelease(this.spiritEmoji); }
  };

  // ---------------------------------------------------------------- ghosts (decoys / afterimages)
  Fighter.prototype.getGhosts = function () {
    if (this.ghosts) return this.ghosts;
    const gm = this.bag.add(new THREE.MeshBasicMaterial({ color: this.look.trim, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }));
    const mats = { suit: gm, armor: gm, glove: gm, trim: gm, eyes: gm, visor: gm, cape: gm, emblem: gm };
    this.ghosts = [];
    for (let k = 0; k < 2; k++) {
      const b = this.buildBody(mats, { crest: null });
      b.root.traverse((o) => { if (o.isMesh) o.castShadow = false; });
      const g = new THREE.Group(); g.add(b.root); g.visible = false; this.scene.add(g);
      this.ghosts.push({ root: g, body: b, mat: gm, on: false, dx: 0, dz: 0, t: 0 });
    }
    this.ghostMat = gm;
    return this.ghosts;
  };

  // ---------------------------------------------------------------- anchors (world positions)
  Fighter.prototype.handPos = function (out, left) { const h = left ? this.body.j.hL : this.body.j.hR; out.set(0, -0.08, 0.02); return h.localToWorld(out); };
  Fighter.prototype.headPos = function (out) { out.set(0, 0.18, 0.05); return this.body.j.head.localToWorld(out); };
  Fighter.prototype.eyePos = function (out, left) { out.set(left ? 0.075 : -0.075, 0.16, 0.25); return this.body.j.head.localToWorld(out); };
  Fighter.prototype.chestPos = function (out) { out.set(0, 0.12, 0.1); return this.body.j.chest.localToWorld(out); };
  Fighter.prototype.feetPos = function (out) { return out.set(this.group.position.x, this.base.y + this.off.y * 0, this.group.position.z); };
  Fighter.prototype.worldX = function () { return this.group.position.x; };

  // ---------------------------------------------------------------- per-frame
  Fighter.prototype.update = function (dt, fxTime) {
    this.time += dt;
    const t = this.time;
    const target = this.target;
    const frozen = this.frozen && !this.koed;
    // pose target
    if (this.action) {
      this.action.t += dt;
      const a = this.action, last = a.keys[a.keys.length - 1][0];
      if (!a.loop && a.t > last + a.hold) { const cb = a.onDone; this.action = null; if (cb) cb(); }
    }
    if (this.action) this.evalAction(target); else target.set(this.status.stun || this.status.confuse ? P.dizzy : STANCE);
    const idleW = this.action ? (this.action.name === 'hold' || this.action.name === 'charge' ? 0.6 : 0.2) : 1;
    // breathing and weight shift
    const br = Math.sin(t * 2.3), ws = Math.sin(t * 0.75);
    target[JI.chest * 3] += br * 0.035 * idleW;
    target[RO + 1] += br * 0.022 * idleW;
    target[RO + 2] += ws * 0.05 * idleW;
    target[JI.spine * 3 + 2] += ws * 0.03 * idleW;
    target[JI.head * 3] += Math.sin(t * 1.1) * 0.03 * idleW;
    target[JI.sL * 3] += br * 0.04 * idleW; target[JI.sR * 3] -= br * 0.04 * idleW;
    if (this.status.stun || this.status.confuse) { target[JI.spine * 3 + 2] += Math.sin(t * 5) * 0.12; target[JI.head * 3 + 2] += Math.sin(t * 5 + 1) * 0.18; target[RO + 4] += Math.sin(t * 2.5) * 0.25; }
    if (this.lift > 0.01) { const L = this.lift; for (let j = 0; j < PL; j++) target[j] = target[j] + (P.lifted[j] - target[j]) * L; target[RO + 3] += Math.sin(t * 2) * 0.25 * L; target[RO + 5] += Math.sin(t * 1.3) * 0.3 * L; }
    if (this.pull > 0.01) { const L = Math.min(1, this.pull); for (let j = 0; j < PL; j++) target[j] = target[j] + (P.pulled[j] - target[j]) * L; }
    // springs: flinch and knockback
    this.flinchV += (-60 * this.flinch - 9 * this.flinchV) * dt; this.flinch += this.flinchV * dt;
    this.kbV += (-28 * this.kb - 8 * this.kbV) * dt; this.kb += this.kbV * dt;
    target[JI.spine * 3] -= this.flinch * 0.35; target[JI.head * 3] -= this.flinch * 0.45; target[JI.chest * 3] -= this.flinch * 0.15;
    // blend current pose toward the target (eased, never snaps)
    if (!frozen) {
      const k = this.action ? this.action.k : 9;
      const f = 1 - Math.exp(-k * dt);
      const pose = this.pose;
      for (let j = 0; j < PL; j++) pose[j] += (target[j] - pose[j]) * f;
    }
    // mover
    if (this.mover) {
      const m = this.mover; m.t += dt; const u = Math.min(1, m.t / m.dur), e = m.ease(u);
      this.off.set(m.fx + (m.tx - m.fx) * e, m.fy + (m.ty - m.fy) * e + Math.sin(u * Math.PI) * m.arc, m.fz + (m.tz - m.fz) * e);
      if (u >= 1) { const cb = m.onDone; this.mover = null; if (cb) cb(); }
    }
    if (this.falling) {
      const F = this.falling; F.t += dt; F.vy -= 14 * dt; this.off.x += F.vx * dt; this.off.y += F.vy * dt; this.off.z += F.vz * dt; F.spin += F.spinV * dt;
    }
    this.applyPose(dt);
    // statuses
    this.updateStatusFx(dt, t);
    if (this.cape && this.cape.visible) this.updateCape(dt);
    this.updateGhosts(dt);
  };

  Fighter.prototype.applyPose = function (dt) {
    const s = this.s, pose = this.pose, list = this.body.list, sh = this.shake;
    for (let i = 0; i < 16; i++) { const o = list[i]; o.rotation.set(pose[i * 3], pose[i * 3 + 1] * s, pose[i * 3 + 2] * s); }
    // group transform: base + offsets, facing yaw (3/4 to camera)
    const face = this.facing;
    this.yaw = U.damp(this.yaw, face * (Math.PI / 2 - 0.32) + this.extraYaw, 10, dt);
    this.shake = Math.max(0, sh - dt * 4);
    const jx = sh > 0 ? (Math.random() - 0.5) * sh * 0.12 : 0;
    this.group.position.set(this.base.x + this.off.x + face * this.kb * 0.5 + jx, this.base.y + this.off.y, this.base.z + this.off.z);
    this.group.rotation.set(0, this.yaw, 0);
    if (this.falling) { this.group.rotation.z = this.falling.spin; this.group.rotation.x = this.falling.spin * 0.4; }
    this.scaleTarget = this.baseScale * (this.statusScale || 1) * (this.scaleBuff || 1);
    this.scale = U.damp(this.scale, this.scaleTarget, 6, dt);
    this.group.scale.setScalar(this.scale);
    const r = this.body.root;
    r.position.set(pose[RO + 2] * s, HIP_H + pose[RO + 1], pose[RO]);
    r.rotation.set(pose[RO + 3] + (this.extraPitch || 0), pose[RO + 4] * s, pose[RO + 5] * s);
    this.group.visible = this.visible;
    this.group.updateMatrixWorld(true);
    // hit flash and transform colors
    const m = this.mats;
    this.flash = Math.max(0, this.flash - dt * 9);
    const fl = this.flash * 0.55;
    m.suit.emissive.setRGB(fl, fl, fl); m.armor.emissive.setRGB(fl * 0.8, fl * 0.8, fl * 0.8);
    if (this.tf) {
      this.tf.t = Math.min(1, this.tf.t + dt * 2.5);
      const k = this.tf.t;
      m.suit.color.copy(this.baseColors.suit).lerp(this.tf.suit, k); m.armor.color.copy(this.baseColors.armor).lerp(this.tf.armor, k);
      m.trim.color.copy(this.baseColors.trim).lerp(this.tf.trim, k); m.trim.emissive.copy(m.trim.color); m.eyes.color.copy(this.baseColors.eyes).lerp(this.tf.eyes, k);
      m.cape.color.copy(this.baseColors.cape).lerp(this.tf.suit, k * 0.7);
    } else if (this.transformT === 0 && m.suit.color.equals && !m.suit.color.equals(this.baseColors.suit)) {
      m.suit.color.lerp(this.baseColors.suit, 0.15); m.armor.color.lerp(this.baseColors.armor, 0.15); m.trim.color.lerp(this.baseColors.trim, 0.15); m.trim.emissive.copy(m.trim.color);
      m.eyes.color.lerp(this.baseColors.eyes, 0.15); m.cape.color.lerp(this.baseColors.cape, 0.15);
    }
    m.trim.emissiveIntensity = 1.3 + this.glow * 1.5 + Math.sin(this.time * 3) * 0.15;
    if (this.crest) {
      this.headPos(_v); this.crest.position.set(_v.x, _v.y + 0.95 * this.scale, _v.z + 0.2);
      this.crest.material.rotation = Math.sin(this.time * 2) * 0.12;
      const pulse = 1.7 + Math.sin(this.time * 4) * 0.1; this.crest.scale.set(pulse, pulse, 1);
      if (this.spirit) { this.chestPos(_v2); this.spirit.position.set(_v2.x - this.facing * 0.2, _v2.y + 0.4, _v2.z - 1.4); const k = 4.2 * this.scale + Math.sin(this.time * 2) * 0.2; this.spirit.scale.set(k, k, 1); this.spirit.material.opacity = 0.28 + Math.sin(this.time * 3) * 0.06; this.spirit.material.rotation = Math.sin(this.time * 1.3) * 0.08; }
      if (this.crestGlow) { this.crestGlow.position.copy(this.crest.position); this.crestGlow.position.z -= 0.1; }
    }
    if (this.cape) this.cape.visible = this.visible;
  };

  const _sp = new THREE.Vector3();
  Fighter.prototype.updateStatusFx = function (dt, t) {
    const st = this.status, fx = this.fx;
    this.statusT += dt;
    const emit = this.statusT > 0.05; if (emit) this.statusT = 0;
    if (!this.visible) return;
    const pos = this.group.position, sc = this.scale;
    // dizzy stars for stun/confuse
    const dz = st.stun || st.confuse;
    if (this.stars) {
      this.headPos(_sp);
      for (let k = 0; k < this.stars.length; k++) {
        const s = this.stars[k]; s.visible = !!dz;
        if (!dz) continue;
        const a = t * 4 + (k / this.stars.length) * Math.PI * 2;
        s.position.set(_sp.x + Math.cos(a) * 0.38 * sc, _sp.y + 0.38 * sc + Math.sin(a * 2) * 0.04, _sp.z + Math.sin(a) * 0.38 * sc);
      }
    }
    if (this.blind) {
      this.blindMat.opacity = U.damp(this.blindMat.opacity, st.blind ? 0.92 : 0, 6, dt);
      this.headPos(_sp); this.blind.position.set(_sp.x, _sp.y + 0.05, _sp.z + 0.15); this.blind.visible = this.blindMat.opacity > 0.01;
    }
    if (this.iceCrust && this.frozen) { this.iceMat.emissiveIntensity = 0.35 + Math.sin(t * 3) * 0.1; }
    if (!emit) return;
    const P = fx.P.bind(fx), T = TOA.PT;
    if (st.burn) for (let k = 0; k < 3; k++) { const p = P(); p.at(pos.x + U.rr(-0.35, 0.35) * sc, pos.y + U.rr(0.2, 2.0) * sc, pos.z + U.rr(-0.3, 0.3)); p.vel(U.rr(-0.2, 0.2), U.rr(1.2, 2.4), 0); p.life = U.rr(0.35, 0.7); p.s0 = 0.45; p.s1 = 0.1; p.rgb(1, 0.75, 0.2); p.r1 = 1; p.g1 = 0.15; p.b1 = 0.02; p.type = T.flame; p.rot = 0; fx.spawn(p); }
    if (st.poison) { const p = P(); p.at(pos.x + U.rr(-0.4, 0.4) * sc, pos.y + U.rr(0.3, 1.9) * sc, pos.z + U.rr(-0.3, 0.3)); p.vel(0, U.rr(0.4, 0.9), 0); p.life = U.rr(0.6, 1.1); p.s0 = 0.12; p.s1 = 0.26; p.rgb(0.5, 1, 0.25); p.type = T.bubble; p.a = 0.9; fx.spawn(p); }
    if (st.slow) { const p = P(); p.at(pos.x + U.rr(-0.5, 0.5), pos.y + U.rr(0.2, 2), pos.z + U.rr(-0.4, 0.4)); p.vel(0, -0.2, 0); p.life = 0.9; p.s0 = 0.14; p.rgb(0.5, 0.85, 1); p.type = T.snow; p.rotv = 1; fx.spawn(p); }
    if (st.weaken) { const p = P(); p.at(pos.x + U.rr(-0.35, 0.35), pos.y + U.rr(0.8, 2), pos.z + U.rr(-0.3, 0.3)); p.vel(0, -0.8, 0); p.life = 0.8; p.s0 = 0.16; p.s1 = 0.05; p.rgb(0.6, 0.2, 0.9); p.type = T.goo; p.blend = 0; fx.spawn(p); }
    if (st.confuse && Math.random() < 0.3) { this.headPos(_sp); const p = P(); p.at(_sp.x + U.rr(-0.3, 0.3), _sp.y + 0.5, _sp.z); p.vel(U.rr(-0.3, 0.3), 0.6, 0); p.life = 0.8; p.s0 = 0.3; p.rot = 0; p.rgb(1, 0.6, 1); p.type = T.qmark; fx.spawn(p); }
    if (this.frozen && Math.random() < 0.5) { const p = P(); p.at(pos.x + U.rr(-0.5, 0.5), pos.y + U.rr(0.2, 2.2), pos.z + U.rr(-0.4, 0.4)); p.vel(0, 0.1, 0); p.life = 0.6; p.s0 = 0.2; p.s1 = 0; p.rgb(0.8, 0.95, 1); p.type = T.spark; fx.spawn(p); }
    if (st.blind && Math.random() < 0.6) { this.headPos(_sp); const p = P(); p.at(_sp.x + U.rr(-0.25, 0.25), _sp.y + U.rr(-0.1, 0.2), _sp.z + 0.2); p.vel(U.rr(-0.2, 0.2), 0.3, 0); p.life = 0.8; p.s0 = 0.35; p.s1 = 0.6; p.rgb(0.05, 0.0, 0.08); p.type = T.smoke; p.blend = 1; fx.spawn(p); }
    // power-up aura
    if (this.aura) {
      const a = this.aura;
      for (let k = 0; k < 3; k++) { const ang = Math.random() * 6.283, r = 0.45 * sc; const p = P(); p.at(pos.x + Math.cos(ang) * r, pos.y + U.rr(0, 0.6) * sc, pos.z + Math.sin(ang) * r); p.vel(0, U.rr(1.5, 3), 0); p.life = U.rr(0.4, 0.8); p.s0 = 0.38 * sc; p.s1 = 0.05; p.col(a.c0); p.col1(a.c1); p.type = T.flame; p.rot = 0; p.a = 0.8; fx.spawn(p); }
      if (Math.random() < 0.4) { const p = P(); p.at(pos.x + U.rr(-0.5, 0.5), pos.y + U.rr(0.3, 2.2) * sc, pos.z + U.rr(-0.4, 0.4)); p.vel(0, 1.2, 0); p.life = 0.6; p.s0 = 0.18; p.s1 = 0; p.col(a.c2); p.type = T.spark; fx.spawn(p); }
    }
    if (this.tf) { // transformed: element particles drifting off
      for (let k = 0; k < 2; k++) { const ang = Math.random() * 6.283, r = 0.5 * sc; const q = P(); q.at(pos.x + Math.cos(ang) * r, pos.y + U.rr(0, 0.5) * sc, pos.z + Math.sin(ang) * r); q.vel(0, U.rr(1.5, 2.8), 0); q.life = U.rr(0.4, 0.7); q.s0 = 0.42 * sc; q.s1 = 0.05; q.col(this.tf.trim); q.col1(this.tf.armor); q.type = T.flame; q.rot = 0; q.a = 0.7; fx.spawn(q); }
      const p = P(); p.at(pos.x + U.rr(-0.5, 0.5) * sc, pos.y + U.rr(0.2, 2.4) * sc, pos.z + U.rr(-0.4, 0.4)); p.vel(0, U.rr(0.6, 1.4), 0); p.life = 0.7; p.s0 = 0.28; p.s1 = 0.02; p.col(this.tf.armor); p.col1(this.tf.trim); p.type = T.ember; fx.spawn(p);
    }
  };

  Fighter.prototype.updateGhosts = function (dt) {
    if (!this.ghosts) return;
    for (const gh of this.ghosts) {
      gh.root.visible = gh.on;
      if (!gh.on) continue;
      gh.t += dt;
      const list = gh.body.list, s = this.s, pose = this.pose;
      for (let i = 0; i < 16; i++) list[i].rotation.set(pose[i * 3], pose[i * 3 + 1] * s, pose[i * 3 + 2] * s);
      gh.body.root.position.copy(this.body.root.position); gh.body.root.rotation.copy(this.body.root.rotation);
      gh.root.position.set(this.group.position.x + gh.dx, this.group.position.y, this.group.position.z + gh.dz);
      gh.root.rotation.copy(this.group.rotation); gh.root.scale.copy(this.group.scale);
    }
    if (this.ghostMat) this.ghostMat.opacity = 0.28 + Math.sin(this.time * 12) * 0.08;
  };

  TOA.Fighter = Fighter;
  TOA.POSES = P;
})();
