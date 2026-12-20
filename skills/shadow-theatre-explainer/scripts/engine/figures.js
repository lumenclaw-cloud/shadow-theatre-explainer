// =====================================================================  shadow-theatre engine · figures
// fig(g, o) draws one jointed silhouette standing at (o.x, o.y = floor) and returns key points (handF, handB, eye, mouth,
// head, top, chest, hip …) so props, gaze lines, strings and labels can attach to it. Use {noDraw:true} to get the points only.
//  kind:  man (coat tail) · suit · clerk · guard · coat (pale lab coat) · student · toga · woman (long dress) · arendt/bob (bob hair,
//         knee skirt) · girl · boy
//  pose:  s (scale; adult ≈ 338·s px tall) · dir (±1 facing) · flip (0..1 squash while turning) · walk (phase) + wa (amplitude 0..1)
//         sit (on the floor) · seat (on a chair: hip at knee height) · lean · bow · look (+ up / − down)
//         armF/elbF, armB/elbB (radians, 0 = hanging, π/2 = forward) — or reachF/reachB: [x, y] world targets (two-bone IK),
//         upF/upB flips the elbow upward (pointing up, shrugging)
//  extras: glasses · headset · cap · fedora · hat · bald · stamp · pen · phone · folder · clip · brief · baby · cig · box · bowl · book · cane
//  col:   fill colour — INK for people, PROP/PROP2 (paler) for an "inner self", a ghost, a projected shadow
const HEAD = [[-9, 4], [-14, -8], [-21, -24], [-23, -40], [-18, -54], [-6, -62], [8, -62], [18, -54], [22, -44], [23, -36], [22, -32], [25, -29], [31, -21], [26, -18], [26, -15], [28, -12], [25, -10], [27, -7], [23, -4], [22, 0], [14, 5], [8, 10], [7, 20], [-8, 20]];
const HEAD_C = [[-10, 4], [-17, -8], [-25, -26], [-26, -44], [-19, -58], [-5, -66], [9, -65], [19, -56], [24, -44], [25, -34], [24, -30], [28, -25], [25, -21], [25, -17], [23, -13], [24, -9], [20, -4], [12, 3], [8, 10], [7, 20], [-8, 20]];
const HAIR_A = [[-14, -6], [-24, -22], [-28, -40], [-24, -58], [-10, -68], [8, -68], [20, -60], [24, -50], [16, -54], [4, -56], [-8, -52], [-14, -40], [-12, -24], [-6, -14]];
function fig(g, o) {
  const k = (o.kind === 'bob' ? 'arendt' : o.kind) || 'man', ch = (k === 'boy' || k === 'girl'), S = (o.s ?? 1) * (ch ? 0.62 : 1);
  let dir = o.dir ?? 1; const flip = o.flip ?? 1;
  const P = ch ? { hip: -150, Lt: 77, Ls: 73, tor: 96, hs: 1.42, aw: 11, lw: 16, Lu: 52, Lf: 48 } : { hip: -160, Lt: 82, Ls: 78, tor: 104, hs: 1, aw: 12.5, lw: 17, Lu: 60, Lf: 56 };
  if (k === 'arendt' || k === 'woman') { P.aw = 11; P.lw = 13; }
  const wa = o.wa ?? 0, ph = (o.walk ?? 0) * Math.PI * 2, sit = o.sit ?? 0, seat = o.seat ?? 0, bow = o.bow ?? 0, lean = (o.lean ?? 0) + bow * 0.85;
  const bob = -Math.abs(Math.cos(ph)) * 3.5 * wa;
  const hip = [0, lerp(lerp(P.hip + bob, -14, sit), -P.Ls - 10, seat)];
  const R = (p, a, o0) => { const c = Math.cos(a), s = Math.sin(a); return [o0[0] + p[0] * c - p[1] * s, o0[1] + p[0] * s + p[1] * c]; };
  const legs = [];
  for (const q of [Math.PI, 0]) {
    let th = 0.44 * wa * Math.sin(ph + q), kn = 0.8 * wa * Math.max(0, Math.sin(ph + q + 1.3));
    th = lerp(th, 1.5 + (q ? 0.06 : 0), sit); kn = lerp(kn, -0.08, sit);
    th = lerp(th, 1.5 + (q ? 0.05 : -0.05), seat); kn = lerp(kn, 1.5 + (q ? 0.12 : -0.05), seat);
    const knee = [hip[0] + P.Lt * Math.sin(th), hip[1] + P.Lt * Math.cos(th)], sa = th - kn;
    legs.push([knee, [knee[0] + P.Ls * Math.sin(sa), knee[1] + P.Ls * Math.cos(sa)]]);
  }
  const TS = ch ? 0.92 : 1, tor = P.tor;
  const T_ = (p) => R([p[0] * TS, p[1]], lean, hip);
  const sh = T_([4, -tor + 8]), neck = T_([6, -tor - 12]);
  const arm = (a0, b0) => { const e = [sh[0] + P.Lu * Math.sin(a0 + lean), sh[1] + P.Lu * Math.cos(a0 + lean)]; return [e, [e[0] + P.Lf * Math.sin(a0 + b0 + lean), e[1] + P.Lf * Math.cos(a0 + b0 + lean)]]; };
  const swing = 0.38 * wa * Math.sin(ph);
  const ikA = (tw, up) => {                       // two-bone IK: hand to a world point
    const lx = (tw[0] - o.x) / (dir * flip * S), ly = (tw[1] - o.y) / S;
    let vx = lx - sh[0], vy = ly - sh[1], d = Math.hypot(vx, vy) || 1; const L = (P.Lu + P.Lf) * 0.995; if (d > L) d = L;
    const phi = Math.atan2(vx, vy), al = Math.acos(clamp((P.Lu * P.Lu + d * d - P.Lf * P.Lf) / (2 * P.Lu * d), -1, 1));
    const a = phi - al * (up ? -1 : 1), E = [sh[0] + P.Lu * Math.sin(a), sh[1] + P.Lu * Math.cos(a)], c = Math.atan2(lx - E[0], ly - E[1]);
    return [a - lean, c - a];
  };
  const rF = o.reachF ? ikA(o.reachF, o.upF) : null, rB = o.reachB ? ikA(o.reachB, o.upB) : null;
  const aF = arm(rF ? rF[0] : (o.armF ?? (0.1 - swing)), rF ? rF[1] : (o.elbF ?? 0.18)), aB = arm(rB ? rB[0] : (o.armB ?? (0.05 + swing)), rB ? rB[1] : (o.elbB ?? 0.22));
  const hrot = lean * 0.4 - (o.look ?? 0), hs = P.hs * (o.hs ?? 1);
  const toW = (p) => [o.x + dir * flip * S * p[0], o.y + S * p[1]];
  const headPt = (p) => toW(R([p[0] * hs, p[1] * hs], hrot, neck));
  const out = { handF: toW(aF[1]), handB: toW(aB[1]), eye: headPt([18, -36]), mouth: headPt([26, -8]), head: headPt([2, -32]), chest: toW(T_([4, -tor * 0.6])), top: headPt([0, -64]), hip: toW(hip), knee: toW(legs[1][0]), S, dir: dir * flip };
  if (o.noDraw) return out;
  g.save(); g.translate(o.x, o.y); g.scale(dir * flip * S, S); const col = o.col || INK; g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round';
  const limb = (a, b, c, w0, w1) => { g.lineWidth = w0; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); g.lineWidth = w1; g.beginPath(); g.moveTo(b[0], b[1]); g.lineTo(c[0], c[1]); g.stroke(); };
  const dress = k === 'woman', skirt = k === 'girl', ar = k === 'arendt';
  for (const [knee, foot] of legs) {
    if (!dress) limb(hip, knee, foot, k === 'toga' ? P.lw - 4 : P.lw + 2, k === 'toga' ? P.lw - 6 : P.lw - 2);
    g.beginPath(); g.ellipse(foot[0] + 8, foot[1] - 3, ar ? 11 : 13, ar ? 5.5 : 6.5, 0, 0, 7); g.fill();
  }
  if (o.cane) { g.lineWidth = 5; g.beginPath(); g.moveTo(aF[1][0], aF[1][1]); g.lineTo(aF[1][0] + 14, 0); g.stroke(); }
  limb(sh, aB[0], aB[1], P.aw, P.aw - 2); g.beginPath(); g.arc(aB[1][0], aB[1][1], P.aw * 0.6, 0, 7); g.fill();
  const tw = 1;
  g.beginPath(); smoothShape(g, [[-20, 8], [18, 8], [22, -30], [24, -70], [20, -tor], [2, -tor - 6], [-18, -tor - 2], [-24, -70], [-22, -30]].map(p => T_([p[0] * tw, p[1]]))); g.fill();
  g.lineWidth = 14 * (ch ? 0.9 : 1); g.beginPath(); g.moveTo(...T_([4, -tor])); g.lineTo(...neck); g.stroke();
  if (k === 'man') { g.beginPath(); smoothShape(g, [[-20, -24], [-28, 50], [-22, 66], [-6, 62], [8, 4]].map(T_)); g.fill(); }
  if (k === 'coat') { g.save(); g.fillStyle = '#D9D0BF'; g.strokeStyle = col; g.lineWidth = 2.5; g.beginPath(); smoothShape(g, [[-24, -96], [22, -100], [26, -40], [30, 40], [34, 84], [-30, 84], [-28, 30], [-26, -40]].map(T_)); g.fill(); g.stroke(); g.restore(); }
  if (k === 'suit' || k === 'clerk' || k === 'guard') { g.beginPath(); smoothShape(g, [[-23, -14], [22, -14], [23, 16], [-25, 18]].map(T_)); g.fill(); }
  if (k === 'boy') { g.beginPath(); smoothShape(g, [[-22, -6], [22, -6], [26, 36], [-26, 36]].map(T_)); g.fill(); }
  if (dress) { const sw = 9 * wa * Math.sin(ph); const w0 = T_([-22, -46]), w1 = T_([20, -46]); g.beginPath(); smoothShape(g, [w0, w1, [w1[0] + 22, -60], [58 + sw, -4], [62 + sw, 0], [-58 + sw, 0], [-54 + sw, -4], [w0[0] - 20, -60]]); g.fill(); }
  if (ar) {
    const sw = 5 * wa * Math.sin(ph); const w0 = T_([-23, -40]), w1 = T_([21, -40]);
    if (seat > 0.5) { const kn = legs[1][0]; g.beginPath(); smoothShape(g, [w0, w1, [kn[0] + 10, kn[1] - 12], [kn[0] + 12, kn[1] + 10], [hip[0] - 24, hip[1] + 16]]); g.fill(); }
    else { g.beginPath(); smoothShape(g, [w0, w1, [w1[0] + 12, hip[1] + 20], [30 + sw, hip[1] + 92], [-30 + sw, hip[1] + 92], [w0[0] - 10, hip[1] + 20]]); g.fill(); }
  }
  if (k === 'toga') { const sw = 6 * wa * Math.sin(ph); g.beginPath(); smoothShape(g, [T_([-25, -104]), T_([24, -108]), T_([28, -40]), [32 + sw, -12], [-32 + sw, -12], T_([-30, -40])]); g.fill();
    g.save(); g.globalCompositeOperation = 'destination-out'; g.lineWidth = 3; g.beginPath(); g.moveTo(...T_([18, -100])); g.quadraticCurveTo(...T_([0, -50]), ...T_([-22, -10])); g.stroke(); g.restore(); }
  if (skirt) { const sw = 6 * wa * Math.sin(ph); g.beginPath(); smoothShape(g, [T_([-20, -40]), T_([18, -40]), T_([42 + sw, 80]), T_([-42 + sw, 80])]); g.fill(); }
  // front arm
  limb(sh, aF[0], aF[1], P.aw, P.aw - 2); g.beginPath(); g.arc(aF[1][0], aF[1][1], P.aw * 0.6, 0, 7); g.fill();
  // head
  g.save(); g.translate(neck[0], neck[1]); g.rotate(hrot); g.scale(hs, hs);
  g.beginPath(); smoothShape(g, ch ? HEAD_C : HEAD); g.fill();
  if (k === 'woman') { g.beginPath(); g.arc(-21, -48, 12, 0, 7); g.fill(); }
  if (ar) { g.beginPath(); smoothShape(g, HAIR_A); g.fill(); g.beginPath(); g.ellipse(-20, -30, 9, 13, 0.3, 0, 7); g.fill(); }
  if (k === 'girl') { g.beginPath(); g.ellipse(-27, -38, 9, 16, 0.4, 0, 7); g.fill(); }
  if (k === 'boy') { g.beginPath(); g.moveTo(-6, -64); g.quadraticCurveTo(6, -76, 14, -64); g.fill(); }
  if (o.hat) { g.fillRect(-16, -110, 32, 50); g.beginPath(); g.ellipse(1, -60, 30, 5, 0, 0, 7); g.fill(); }
  if (o.fedora) { g.beginPath(); g.ellipse(2, -60, 34, 5, -0.05, 0, 7); g.fill(); g.beginPath(); smoothShape(g, [[-18, -60], [-16, -80], [-4, -86], [12, -84], [20, -76], [20, -60]]); g.fill(); }
  if (o.cap) { g.beginPath(); smoothShape(g, [[-22, -54], [-20, -72], [0, -78], [20, -72], [22, -56]]); g.fill(); g.beginPath(); g.moveTo(14, -56); g.quadraticCurveTo(34, -56, 40, -48); g.lineTo(14, -50); g.closePath(); g.fill(); }
  if (o.glasses) { g.lineWidth = 2.6; g.beginPath(); g.ellipse(27, -36, 6.5, 5.5, 0, 0, 7); g.stroke(); g.beginPath(); g.moveTo(21, -37); g.lineTo(-6, -38); g.stroke(); }
  if (o.headset) { g.lineWidth = 4; g.beginPath(); g.arc(-2, -36, 30, Math.PI * 1.08, Math.PI * 1.92); g.stroke(); g.beginPath(); g.ellipse(-4, -34, 8, 11, 0, 0, 7); g.fill(); }
  if (o.bald) { /* receding: nothing */ } else if (k === 'clerk' || k === 'suit' || k === 'man') { g.beginPath(); smoothShape(g, [[-20, -30], [-24, -48], [-16, -60], [0, -66], [14, -62], [20, -54], [6, -58], [-8, -52], [-14, -40]]); g.fill(); }
  g.restore();
  // accessories
  if (o.stamp) { const hx = aF[1][0], hy = aF[1][1]; g.save(); g.translate(hx, hy); g.fillRect(-6, -22, 12, 22); g.beginPath(); g.arc(0, -26, 10, 0, 7); g.fill(); g.fillRect(-16, 2, 32, 12); g.fillRect(-18, 14, 36, 8); g.restore(); }
  if (o.book) { g.save(); g.translate(aF[1][0], aF[1][1]); g.rotate(-0.5); g.fillRect(-4, -30, 36, 26); g.restore(); }
  if (o.phone) { g.save(); g.translate(aF[1][0], aF[1][1]); g.rotate(-0.4); g.fillRect(-6, -30, 18, 32); g.restore(); }
  if (o.folder) { g.save(); g.translate(aF[1][0], aF[1][1]); g.rotate(0.15); g.fillRect(-4, -40, 34, 46); g.restore(); }
  if (o.clip) { g.save(); g.translate(aF[1][0], aF[1][1]); g.rotate(-0.25); g.fillRect(-2, -44, 32, 44); g.restore(); }
  if (o.brief) { g.save(); g.translate(aB[1][0], aB[1][1]); g.fillRect(-26, 4, 52, 36); g.lineWidth = 4; g.beginPath(); g.arc(0, 4, 8, Math.PI, 0); g.stroke(); g.restore(); }
  if (o.baby) { g.save(); g.translate(aF[1][0] - 16, aF[1][1] - 10); g.rotate(-0.25); g.beginPath(); g.ellipse(0, 0, 40, 19, 0, 0, 7); g.fill(); g.beginPath(); g.arc(30, -14, 15, 0, 7); g.fill(); g.beginPath(); g.ellipse(-30, 8, 14, 10, 0.3, 0, 7); g.fill(); g.restore(); }
  if (o.box) { g.save(); g.translate(aF[1][0] - 10, aF[1][1] - 10); g.fillRect(-34, -40, 68, 50); g.restore(); }
  if (o.bowl) { g.save(); g.translate(aF[1][0] + 4, aF[1][1] - 6); g.beginPath(); g.ellipse(0, 0, 22, 8, 0, 0, Math.PI); g.fill(); g.fillRect(-22, -2, 44, 3); g.restore(); }
  if (o.cig) { g.lineWidth = 3; g.beginPath(); g.moveTo(aF[1][0], aF[1][1] - 2); g.lineTo(aF[1][0] + 16, aF[1][1] - 10); g.stroke(); }
  if (o.pen) { g.lineWidth = 3; g.beginPath(); g.moveTo(aF[1][0], aF[1][1]); g.lineTo(aF[1][0] + 10, aF[1][1] + 20); g.stroke(); }
  g.restore();
  return out;
}
function smoke(g, x, y, t, a = 1, s = 1) {               // a curl of cigarette smoke
  if (a <= 0.003) return; g.save(); g.globalAlpha *= a * 0.55; g.strokeStyle = PROP; g.lineWidth = 2.2 * s; g.lineCap = 'round'; g.beginPath();
  for (let i = 0; i <= 30; i++) { const u = i / 30, yy = y - u * 120 * s, xx = x + Math.sin(u * 7 - t * 1.6) * 10 * u * s + u * 18 * s; i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); }
  g.stroke(); g.restore();
}

function bust(g, x, y, s, dir, col = INK) { g.save(); g.translate(x, y); g.scale(dir * s, s); g.fillStyle = col; g.beginPath(); smoothShape(g, [[-44, 0], [-38, -40], [-18, -56], [20, -56], [40, -40], [46, 0]]); g.fill(); g.save(); g.translate(2, -58); g.beginPath(); smoothShape(g, HEAD); g.fill(); g.restore(); g.restore(); }

function bustProfile(g, x, y, s, col = INK, o = {}) {           // a portrait bust in profile (o.hair: "bob" adds a woman's bob; o.cig adds a raised cigarette)
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col;
  g.beginPath(); smoothShape(g, [[-150, 170], [-128, 70], [-70, 36], [-14, 22], [36, 28], [92, 60], [124, 170]]); g.fill();
  g.save(); g.translate(0, 26); g.scale(3.3, 3.3); g.beginPath(); smoothShape(g, HEAD); g.fill(); if (o.hair === 'bob') { g.beginPath(); smoothShape(g, HAIR_A); g.fill(); g.beginPath(); g.ellipse(-20, -30, 9, 13, 0.3, 0, 7); g.fill(); } else { g.beginPath(); smoothShape(g, [[-23, -44], [-20, -58], [-6, -66], [10, -64], [18, -56], [8, -60], [-6, -58], [-16, -50]]); g.fill(); } g.restore();
  g.save(); g.globalCompositeOperation = 'destination-out'; g.strokeStyle = '#000'; g.lineWidth = 3; g.lineCap = 'round';
  g.beginPath(); g.moveTo(36, 50); g.quadraticCurveTo(4, 76, -8, 124); g.stroke(); g.beginPath(); g.moveTo(-50, 46); g.quadraticCurveTo(-26, 80, -8, 124); g.stroke();
  g.beginPath(); g.arc(-30, 96, 7, 0, 7); g.stroke(); g.restore();
  if (o.hair === 'bob') { g.save(); g.translate(0, 26); g.scale(3.3, 3.3); g.beginPath(); for (let i = 0; i < 6; i++) { g.moveTo(-24 + i * 1.5, -58 + i * 6); g.arc(-25 + i * 0.6, -54 + i * 6, 5, -2.2, 1.2); } g.fill(); g.restore(); }
  if (o.cig) { g.beginPath(); smoothShape(g, [[60, 170], [74, 120], [96, 92], [124, 84], [140, 92], [134, 104], [112, 110], [100, 130], [96, 170]]); g.fill();
    g.lineWidth = 5; g.strokeStyle = col; g.lineCap = 'round'; g.beginPath(); g.moveTo(136, 90); g.lineTo(172, 70); g.stroke(); }
  g.restore();
}
function medallion(g, x, y, s, a = 1, t = 0, o = {}) {     // the portrait in a gilt oval: the "who is this" card
  grp(g, a, (c) => {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.beginPath(); c.ellipse(0, 0, 190, 240, 0, 0, 7); c.fillStyle = '#F8F2E5'; c.fill();
    c.save(); c.beginPath(); c.ellipse(0, 0, 182, 232, 0, 0, 7); c.clip(); bustProfile(c, -14, 56, 1, INK, o); if (o.cig) smoke(c, 160, 122, t, 1, 1.1); c.restore();
    c.lineWidth = 12; c.strokeStyle = GOLD; c.beginPath(); c.ellipse(0, 0, 190, 240, 0, 0, 7); c.stroke();
    c.lineWidth = 2; c.strokeStyle = GOLD_DK; c.beginPath(); c.ellipse(0, 0, 198, 248, 0, 0, 7); c.stroke(); c.beginPath(); c.ellipse(0, 0, 183, 233, 0, 0, 7); c.stroke();
    c.fillStyle = GOLD; for (const k of [-1, 1]) { c.fillRect(-30, k * 252 - 7, 60, 14); c.fillRect(-18, k * 266 - 7, 36, 14); c.fillRect(-6, k * 280 - 7, 12, 14); }
    c.restore();
  });
}
