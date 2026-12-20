// =====================================================================  chapters two–four · coda · dispatcher
// ------------------------------------------------------------------ chapter two
function facade(g, col = PROP2) {
  g.save(); g.fillStyle = col; g.fillRect(0, 600, W, 470); for (let x = 60; x < W; x += 240) { g.fillRect(x, 560, 180, 50); g.beginPath(); g.moveTo(x - 10, 562); g.lineTo(x + 90, 520); g.lineTo(x + 190, 562); g.fill(); }
  g.globalCompositeOperation = 'destination-out'; for (let r = 0; r < 2; r++) for (let c = 0; c < 9; c++) g.fillRect(150 + c * 92, 640 + r * 120, 40, 74);
  g.restore();
}
function S2a(g, L, t) {
  facade(g, PROP2);
  g.save(); g.fillStyle = PROP; for (const x of [250, 650]) { g.fillRect(x, 720, 8, 342); g.beginPath(); g.ellipse(x + 4, 716, 20, 10, 0, 0, 7); g.fill(); } g.restore();
  floorBand(g);
  const wk = t * 1.25;
  for (let i = 0; i < 5; i++) {
    const x = 120 + i * 176 + (t - 60.2) * 22;
    const F = fig(g, { kind: 'suit', x, y: FLOOR, s: 0.78, dir: 1, walk: wk, wa: 1, fedora: true, brief: i !== 2 });
    if (i === 2) { g.save(); g.translate(F.handB[0], F.handB[1]); g.fillStyle = RED; g.fillRect(-4, -14, 8, 14); g.beginPath(); g.arc(0, -17, 6, 0, 7); g.fill(); g.fillRect(-11, 0, 22, 9); g.restore(); }
  }
}
function S2b(g, L, t) {
  floorBand(g);
  chairP(g, 244, FLOOR, 0.8 * 0.92, 1, PROP);
  const C = fig(g, { kind: 'clerk', x: 248, y: FLOOR, s: 0.8, seat: 1, glasses: true, pen: true, reachF: [356, 950 + Math.sin(t * 9) * 2], reachB: [372, 958], look: -0.36 });
  desk(g, 300, FLOOR, 200, PROP, 108); g.fillStyle = PAPER; g.fillRect(340, 948, 90, 6); g.strokeStyle = INK; g.lineWidth = 1.5; g.strokeRect(340, 948, 90, 6);
  g.save(); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.moveTo(470, 954); g.lineTo(470, 860); g.lineTo(436, 840); g.stroke(); g.fillStyle = INK; g.beginPath(); g.moveTo(414, 850); g.lineTo(440, 828); g.lineTo(452, 852); g.closePath(); g.fill(); g.restore();
  g.fillStyle = INK; g.fillRect(556, 600, 30, FLOOR - 600); g.fillRect(548, 596, 46, 10);
  fig(g, { kind: 'man', x: 700, y: FLOOR, s: 0.8, dir: -1, brief: true, look: 0.02, fedora: true });
  fig(g, { kind: 'woman', x: 800, y: FLOOR, s: 0.78, dir: -1, armF: 0.4, look: 0.04 });
  fig(g, { kind: 'girl', x: 880, y: FLOOR, s: 1.0, dir: -1, armF: 0.5 });
  g.save(); g.fillStyle = PROP; g.fillRect(722, 1010, 58, 46); g.restore();
  const ga = appear(t, 65.2, 69.0, 0.4);
  if (ga > 0) { g.save(); g.globalAlpha = ga * 0.8; g.strokeStyle = INK2; g.lineWidth = 2; g.setLineDash([2, 8]); g.beginPath(); g.moveTo(C.eye[0] + 8, C.eye[1] + 6); g.lineTo(392, 946); g.stroke(); g.restore(); }
  const tp = ease(seg(t, 66.4, 67.8)), ta = sm(seg(t, 66.3, 66.6)) * (1 - sm(seg(t, 68.0, 68.6)));
  if (ta > 0) {
    g.save(); g.globalAlpha = ta * 0.7; g.strokeStyle = RED; g.lineWidth = 2.5; g.setLineDash([3, 9]); g.beginPath();
    for (let i = 0; i <= 40 * tp; i++) { const u = i / 40, x = lerp(C.top[0] + 20, 556, u), y = lerp(C.top[1] - 10, 612, u) - Math.sin(u * Math.PI) * 120; i ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.stroke(); g.setLineDash([]);
    if (tp > 0.97) { g.lineWidth = 3; g.beginPath(); g.moveTo(538, 590); g.lineTo(566, 618); g.moveTo(566, 590); g.lineTo(538, 618); g.stroke(); }
    g.restore();
  }
  frl(L, 'Gedankenlosigkeit', 540, 440, { a: appear(t, 65.4, 69.2, 0.5), size: 40, c: GOLD_DK });
  lab(L, '不思考', 540, 490, { a: appear(t, 65.6, 69.2, 0.5), size: 32 });
}
// the laboratory
const SW_T = Array.from({ length: 30 }, (_, i) => i < 10 ? 70.6 + i * 0.28 : 77.8 + (i - 10) * 0.18);
const SW_T2 = Array.from({ length: 30 }, (_, i) => 86.4 + i * 0.105);
function strip(g, L, t, times, a) {               // the 30 switches, 15 V – 450 V
  if (a <= 0.003) return;
  let n = 0; for (const s of times) if (t >= s) n++;
  grp(g, a, (c) => {
    c.fillStyle = INK; c.fillRect(176, 412, 728, 86); c.fillStyle = LINEN;
    for (let i = 0; i < 30; i++) { const x = 190 + i * 23.4, on = i < n; c.fillStyle = on ? RED : LINEN; c.fillRect(x + 2, on ? 452 : 430, 12, 22); c.fillStyle = LINEN; c.fillRect(x, 478, 16, 3); }
  });
  frl(L, '15 V', 198, 528, { a, size: 26, c: INK2 }); frl(L, '450 V', 878, 528, { a, size: 26, c: INK2 });
  if (n > 0) lab(L, `${n * 15} V`, 198 + (n - 1) * 23.4, 386 - 0, { a: a * (n > 0 ? 1 : 0), size: 30, f: EB, w: 700, c: RED });
  return n;
}
function labRoom(g, L, t, st) {
  floorBand(g);
  g.fillStyle = INK; g.fillRect(640, 600, 18, FLOOR - 600);
  // the experimenter in his coat
  fig(g, { kind: 'coat', x: st.expX ?? 560, y: FLOOR, s: 0.8, dir: -1, clip: true, armF: 0.7, elbF: 0.9, look: st.expLook ?? 0.02 });
  // table and the generator
  g.fillStyle = PROP; g.fillRect(200, 936, 400, 14); g.fillRect(214, 950, 12, FLOOR - 950); g.fillRect(574, 950, 12, FLOOR - 950);
  g.fillStyle = INK; g.fillRect(st.genX ?? 262, 880, 170, 56); g.fillStyle = LINEN; for (let i = 0; i < 10; i++) g.fillRect((st.genX ?? 262) + 12 + i * 15, 898, 7, 12);
  for (const T of st.teachers) {
    chairP(g, T.x - 4, FLOOR, 0.72 * 0.92, T.dir || 1, PROP);
    fig(g, { kind: T.kind || 'suit', x: T.x, y: FLOOR, s: 0.72, seat: T.seat ?? 1, dir: T.dir || 1, reachF: T.hf, reachB: T.hb, armF: T.armF, elbF: T.elbF, armB: T.armB, elbB: T.elbB, folder: T.folder, look: T.look ?? -0.05, walk: T.walk, wa: T.wa, upF: T.upF, upB: T.upB });
  }
  // the learner behind the wall, strapped in
  const sh = st.shake || 0, jx = Math.sin(t * 60) * 4 * sh;
  chairP(g, 806, FLOOR, 0.74 * 0.92, -1, PROP);
  const Lr = fig(g, { kind: 'man', x: 800 + jx, y: FLOOR, s: 0.74, seat: 1, dir: -1, armF: 1.2, elbF: -0.2, look: 0.1 * sh, lean: -0.05 * sh });
  g.save(); g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(658, 760); g.quadraticCurveTo(700, 840, Lr.handF[0], Lr.handF[1]); g.stroke(); g.restore();
  if (st.zig > 0) { g.save(); g.globalAlpha = st.zig; g.strokeStyle = INK; g.lineWidth = 3; const hx = Lr.head[0], hy = Lr.head[1], R = 70;
    for (let k = 0; k < 5; k++) { const a = -2.4 + k * 0.5 + 0.1 * Math.sin(t * 20 + k), r0 = R, r1 = R + 26 + 18 * st.zig; g.beginPath(); for (let j = 0; j <= 4; j++) { const r = lerp(r0, r1, j / 4), aa = a + (j % 2 ? 0.08 : -0.08); j ? g.lineTo(hx + Math.cos(aa) * r, hy + Math.sin(aa) * r) : g.moveTo(hx + Math.cos(aa) * r, hy + Math.sin(aa) * r); } g.stroke(); }
    g.restore(); }
}
function S2c(g, L, t) {
  let n = 0; for (const s of SW_T) if (t >= s) n++;
  const lastHit = SW_T.filter(s => s <= t).pop() || 0, hit = n ? Math.exp(-(t - lastHit) * 6) : 0;
  const press = hit, glance = appear(t, 73.9, 74.7, 0.2) + appear(t, 75.9, 76.7, 0.2);
  labRoom(g, L, t, {
    teachers: [{ x: 196, hf: [276 + n * 1.6, 902 - 10 * (1 - press)], hb: [270, 940], look: -0.06 + 0.16 * glance }],
    shake: hit * (n > 6 ? 1 : 0.3), zig: n > 6 ? clamp(hit * 1.4) * (0.4 + 0.6 * n / 30) : 0, expLook: 0.02 - 0.08 * glance,
  });
  strip(g, L, t, SW_T, sm(seg(t, 69.4, 70.0)) * (1 - sm(seg(t, 81.45, 81.72))));
  lab(L, 'Yale · 1961', 540, 610, { a: appear(t, 69.6, 73.4, 0.5), f: EB, w: 400, it: true, size: 40 });
  lab(L, '请继续。', 560, 690, { a: appear(t, 74.0, 75.0, 0.25) + appear(t, 76.0, 77.2, 0.25), size: 34 });
  lab(L, '喊叫的是演员', 800, 640, { a: appear(t, 78.2, 81.8, 0.4), size: 26, w: 500, c: INK2 });
  lab(L, '电击是假的', 800, 680, { a: appear(t, 78.4, 81.8, 0.4), size: 26, w: 500, c: INK2 });
}
function S2e(g, L, t) {
  let n = 0; for (const s of SW_T2) if (t >= s) n++;
  const lastHit = SW_T2.filter(s => s <= t).pop() || 0, hit = n ? Math.exp(-(t - lastHit) * 6) : 0;
  labRoom(g, L, t, {
    genX: 330, teachers: [{ x: 160, folder: true, armF: 1.1, elbF: 0.9, look: -0.12 }, { x: 300, hf: [352 + n * 1.2, 902 - 10 * (1 - hit)], hb: [350, 940], look: -0.05 }],
    shake: hit * 0.8, zig: n > 4 ? clamp(hit * 1.4) * (0.4 + 0.6 * n / 30) : 0,
  });
  strip(g, L, t, SW_T2, sm(seg(t, 85.8, 86.3)) * (1 - sm(seg(t, 89.62, 89.92))));
  lab(L, '念题', 166, 740, { a: appear(t, 86.2, 89.9, 0.4), size: 30, c: GOLD_DK });
  lab(L, '按按钮', 312, 740, { a: appear(t, 86.5, 89.9, 0.4), size: 30, c: RED });
}
// forty people
const GRIDP = (() => { const r = mulberry32(404); const idx = [...Array(40).keys()]; for (let i = 39; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; } return idx; })();
function grid40(g, L, t, t0, nRed, label, gold = null, tEnd = 999) {
  const out = 1 - sm(seg(t, tEnd - 0.32, tEnd));
  for (let i = 0; i < 40; i++) {
    const c = i % 8, r = Math.floor(i / 8), x = 239 + c * 86, y = 590 + r * 108;
    const k = GRIDP.indexOf(i), red = k < nRed ? sm(seg(t, t0 + 0.3 + k * 0.065, t0 + 0.45 + k * 0.065)) : 0;
    let col = mixC(INK, RED, red);
    if (gold && k >= nRed) { const d = Math.hypot(c - 3.5, r - 2) / 4.3; col = mixC(INK, '#C79A3A', sm(seg(t, gold + d * 1.0, gold + d * 1.0 + 0.35))); }
    const pop = 1 + 0.12 * pulse(t, t0 + 0.3 + k * 0.065, 0.3) * (k < nRed ? 1 : 0);
    g.save(); g.translate(x, y); g.scale(pop, pop); bust(g, 0, 0, 0.62, 1, col); g.restore();
  }
  lab(L, label, 540, 436, { a: out * sm(seg(t, t0 + 0.2, t0 + 0.8)), size: 92, w: 900, c: RED, f: EB });
  lab(L, `按到最后：${nRed} / 40`, 540, 1100, { a: out * sm(seg(t, t0 + 1.2, t0 + 1.8)), size: 28, w: 500, c: INK2 });
}
function S2d(g, L, t) { grid40(g, L, t, 81.8, 26, '65%', null, 85.7); }
function S2f(g, L, t) { grid40(g, L, t, 90.0, 37, '92.5%', null, 93.9); }
function S2g(g, L, t) {
  // A: the deed, sliced thin
  const aA = 1 - sm(seg(t, 97.9, 98.5));
  if (aA > 0) grp(g, aA, (c) => {
    for (let j = 0; j < 8; j++) {
      const cut = j === 0 ? 1 : sm(seg(t, 94.5 + (j - 1) * 0.25, 94.6 + (j - 1) * 0.25)), sep = ease(seg(t, 96.3, 97.6));
      const x0 = 390 + j * 37.5, tx = 176 + j * 100, x = lerp(x0 + (cut ? 0 : 0), tx, sep), y = lerp(520, 700, sep) + Math.sin(j * 1.3) * 20 * sep;
      const sc = lerp(1, 0.55, sep);
      c.save(); c.translate(x + 18, y + 150); c.rotate(sep * (j % 2 ? 0.12 : -0.12)); c.scale(sc, sc); c.fillStyle = INK; c.fillRect(-18 + (cut > 0.5 && sep === 0 ? 0 : 0), -150, 36 - (j < 7 && sep < 0.02 ? 0 : 3), 300); c.restore();
    }
    for (let j = 1; j < 8; j++) { const ct = 94.5 + (j - 1) * 0.25, fl = pulse(t, ct, 0.25); if (fl > 0) { c.save(); c.globalAlpha = fl; c.fillStyle = LINEN; c.fillRect(388 + j * 37.5, 500, 4, 340); c.restore(); } }
  });
  // B: the line of work
  const aB = sm(seg(t, 97.9, 98.5)); if (aB <= 0) return;
  grp(g, aB, (c) => {
    floorBand(c);
    const shrug = ease(seg(t, 102.3, 102.9)) * (1 - ease(seg(t, 103.6, 104.2)));
    const sg = (x, s, y0) => [[x + 30 * s, y0 - 140 * s], [x - 26 * s, y0 - 136 * s]];
    c.fillStyle = PROP; c.fillRect(150, 990, 560, 12); for (let x = 166; x < 710; x += 36) { c.beginPath(); c.arc(x, 1008, 6, 0, 7); c.fill(); }
    const card = (x, y, red) => { c.save(); c.fillStyle = INK; c.fillRect(x - 14, y - 40, 28, 40); if (red) { c.fillStyle = RED; c.fillRect(x - 8, y - 30, 16, 12); } c.restore(); };
    // signer
    chairP(c, 196, FLOOR, 0.62 * 0.92, 1, PROP);
    const pS = appear(t, 98.4, 99.2, 0.15); let s1 = sg(200, 0.62, FLOOR);
    fig(c, { kind: 'suit', x: 200, y: FLOOR, s: 0.62, seat: 1, pen: true, reachF: shrug > 0 ? s1[0] : [258 + Math.sin(t * 20) * 4 * pS, 978], reachB: shrug > 0 ? s1[1] : [250, 986], upF: shrug > 0.5, upB: shrug > 0.5, look: -0.15 + 0.2 * shrug });
    // stamper
    chairP(c, 386, FLOOR, 0.62 * 0.92, 1, PROP);
    const st2 = 99.5, h2 = t < st2 ? ease(seg(t, st2 - 0.5, st2 - 0.15)) * (1 - easeIn(seg(t, st2 - 0.15, st2))) : 0.3 * ease(seg(t, st2 + 0.05, st2 + 0.4));
    let s2 = sg(390, 0.62, FLOOR);
    fig(c, { kind: 'clerk', x: 390, y: FLOOR, s: 0.62, seat: 1, stamp: shrug < 0.3, reachF: shrug > 0 ? s2[0] : [452, lerp(964, 900, h2)], reachB: shrug > 0 ? s2[1] : [446, 986], upF: shrug > 0.5, upB: shrug > 0.5, look: -0.15 + 0.2 * shrug });
    // scheduler
    const s3 = sg(590, 0.72, FLOOR - 90);
    fig(c, { kind: 'guard', x: 590, y: FLOOR, s: 0.72, dir: 1, clip: shrug < 0.3, reachF: shrug > 0 ? [s3[0][0], s3[0][1] - 20] : [640, 880 + 6 * pulse(t, 100.5, 0.3)], reachB: shrug > 0 ? [s3[1][0], s3[1][1] - 20] : [600, 900], upF: shrug > 0.5, upB: shrug > 0.5, look: 0.1 * shrug });
    // the lorry and its driver
    const tx = easeIn(seg(t, 102.9, 104.3)) * 420;
    c.save(); c.translate(tx, 0); c.fillStyle = INK; c.fillRect(690, 880, 170, 150); c.fillRect(860, 930, 80, 100); c.beginPath(); c.moveTo(860, 930); c.lineTo(900, 900); c.lineTo(930, 900); c.lineTo(940, 930); c.fill();
    for (const x of [730, 830, 912]) { c.beginPath(); c.arc(x, 1036, 22, 0, 7); c.fill(); }
    c.globalCompositeOperation = 'destination-out'; c.fillRect(884, 908, 44, 30); c.globalCompositeOperation = 'source-over';
    bust(c, 900, 940, 0.3, 1, INK); c.restore();
    // the card travelling down the line
    const ct = seg(t, 98.2, 101.6), cx = ct < 0.3 ? lerp(160, 262, ct / 0.3) : ct < 0.6 ? lerp(262, 452, (ct - 0.3) / 0.3) : ct < 0.85 ? lerp(452, 640, (ct - 0.6) / 0.25) : lerp(640, 760, (ct - 0.85) / 0.15);
    if (t > 98.1 && t < 101.7) card(cx, 990, t > st2);
  });
  lab(L, '签字', 200, 700, { a: aB * appear(t, 98.5, 104.2, 0.3), size: 32 });
  lab(L, '盖章', 390, 700, { a: aB * appear(t, 99.5, 104.2, 0.3), size: 32, c: RED });
  lab(L, '排班', 590, 640, { a: aB * appear(t, 100.5, 104.2, 0.3), size: 32 });
  lab(L, '开车', 820, 800, { a: aB * appear(t, 101.5, 102.9, 0.3), size: 32 });
}
// ------------------------------------------------------------------ chapter three
function bldStd(t, mode = {}) {                    // the building in its everyday state
  return (gg, c, f, x0, yF) => {
    if (f === 0) {
      if (c === 0) rCounter(gg, x0, yF, t, mode.counter || { paperX: 236, handF: [188, 1108], handB: [178, 1114], oldF: [252, 1072], mark: 0, sealA: 0, sealU: 0, oldLook: -0.2 });
      else if (c === 1) rGate(gg, x0, yF, t, { guardF: [736, 1130], momLook: -0.1 });
      else rOffice(gg, x0, yF, t, { click: 0, env: 0, flash: 0, shrug: 0 });
      return;
    }
    const i = (f - 1) * 3 + c;
    if (mode.wake && mode.wake[i] !== undefined && t > mode.wake[i]) { const w = sm(seg(t, mode.wake[i], mode.wake[i] + 0.6)); rStamper(gg, x0, yF, t, 0, { hold: lerp(stampHt(mode.wake[i]), 0.2, w), glow: w }); return; }
    rStamper(gg, x0, yF, t, mode.sync ? t : t + PHASE[i]);
  };
}
function S3a(g, L, t) {
  const z = ease(seg(t, 104.2, 108.7)), sc = lerp(0.6, 0.7, z);
  g.save(); cam(g, 630, lerp(650, 700, z), sc);
  building(g, t, { room: bldStd(t), dark: (c, f) => 1 - sm(seg(t, 104.4 + ((c * 5 + f * 3) % 9) * 0.22, 104.8 + ((c * 5 + f * 3) % 9) * 0.22)) });
  g.restore();
}
function bubble(g, x, y, s, a = 1) { if (a <= 0.003) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.scale(s, s); g.fillStyle = RED; g.beginPath(); g.roundRect(-20, -15, 40, 28, 8); g.fill(); g.beginPath(); g.moveTo(-8, 12); g.lineTo(-14, 24); g.lineTo(2, 12); g.fill(); g.fillStyle = LINEN; for (const dx of [-9, 0, 9]) { g.beginPath(); g.arc(dx, -1, 2.6, 0, 7); g.fill(); } g.restore(); }
function S3b(g, L, t) {
  floorBand(g);
  const P = [[190, 'suit'], [340, 'woman'], [490, 'man'], [640, 'arendt']], phones = [];
  for (const [x, k] of P) { const F = fig(g, { kind: k, x, y: FLOOR, s: 0.8, dir: 1, phone: true, reachF: [x + 52, 800], reachB: [x + 20, 900], look: -0.18, fedora: k === 'man' }); phones.push([F.handF[0] + 4, F.handF[1] - 30]); }
  const bury = ease(seg(t, 110.8, 112.4));
  const V = fig(g, { kind: 'girl', x: 860, y: FLOOR, s: 1.25, dir: -1, look: -0.4 * bury, lean: 0.12 * bury, reachF: [lerp(880, 846, bury), lerp(900, 820, bury)], reachB: [lerp(870, 830, bury), lerp(910, 830, bury)], upF: bury > 0.5 });
  // hops: one bubble, forwarded down the line, multiplying
  const hops = [109.0, 109.5, 110.0, 110.5];
  for (let k = 0; k < hops.length - 1; k++) { const u = seg(t, hops[k], hops[k + 1]); if (u > 0 && u < 1) { const a = phones[k], b = phones[k + 1]; for (let m = 0; m <= k; m++) bubble(g, lerp(a[0], b[0], u) - m * 14, lerp(a[1], b[1], u) - Math.sin(u * Math.PI) * 70 - m * 10, 1.1); } }
  for (let k = 0; k < 4; k++) if (t > hops[k]) bubble(g, phones[k][0], phones[k][1] - 26, 0.9, 1 - sm(seg(t, 112.0, 112.8)) * 0.5);
  const rr = mulberry32(31);
  for (let i = 0; i < 26; i++) {
    const src = phones[i % 4], t0 = 110.6 + rr() * 1.4, u = ease(seg(t, t0, t0 + 0.7)); if (t < t0) continue;
    const tx = V.head[0] - 30 + (rr() - 0.5) * 110, ty = V.head[1] + 10 + (rr() - 0.3) * 150;
    bubble(g, lerp(src[0], tx, u), lerp(src[1], ty, u) - Math.sin(u * Math.PI) * 90, 1.0 + rr() * 0.3);
  }
}
function S3c(g, L, t) {
  floorBand(g);
  g.save(); g.strokeStyle = PROP; g.lineWidth = 6; g.strokeRect(380, 520, 240, 170); g.strokeStyle = RED; g.lineWidth = 6; g.beginPath(); g.moveTo(400, 670); g.lineTo(450, 640); g.lineTo(500, 650); g.lineTo(560, 580); g.lineTo(600, 548); g.stroke(); g.restore();
  const nod = (k) => { const n = ((t - 113.0) * 2 + 10) % 1; return t > 113.0 ? -0.24 * Math.pow(Math.sin(Math.PI * n), 2) : 0; };
  [180, 320, 460, 600].forEach((x, i) => { chairP(g, x - 4, FLOOR, 0.7 * 0.92, 1, PROP); fig(g, { kind: i === 1 ? 'arendt' : 'suit', x, y: FLOOR, s: 0.7, seat: 1, reachF: [x + 70, 944], reachB: [x + 60, 950], look: 0.05 + nod(i) }); });
  g.fillStyle = PROP; g.fillRect(200, 950, 560, 14); g.fillRect(220, 964, 12, FLOOR - 964); g.fillRect(730, 964, 12, FLOOR - 964);
  const raise = ease(seg(t, 113.0, 113.5));
  fig(g, { kind: 'suit', x: 850, y: FLOOR, s: 0.86, dir: -1, reachF: [lerp(836, 790, raise), lerp(880, 740, raise)], upF: true, armB: 0.3, elbB: -1.5, look: 0.06 });
}
function S3d(g, L, t) {
  floorBand(g);
  const shake = 0.13 * Math.sin((t - 118.0) * 10) * appear(t, 118.0, 120.6, 0.2);
  chairP(g, 256, FLOOR, 0.8 * 0.92, 1, PROP);
  const pt = ease(seg(t, 117.6, 118.1));
  fig(g, { kind: 'clerk', x: 260, y: FLOOR, s: 0.8, seat: 1, glasses: true, reachF: [lerp(330, 404, pt), lerp(950, 880, pt)], reachB: [340, 954], look: shake });
  desk(g, 316, FLOOR, 200, PROP, 108);
  monitor(g, 430, 954, 1.0, INK, LINEN);
  g.save(); g.strokeStyle = RED; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(410, 868); g.lineTo(450, 908); g.moveTo(450, 868); g.lineTo(410, 908); g.stroke(); g.restore();
  g.fillStyle = INK; g.fillRect(582, 640, 8, 290); g.fillRect(566, 634, 40, 10); g.fillStyle = 'rgba(160,170,170,0.22)'; g.fillRect(576, 640, 20, 290);
  g.fillStyle = PROP; g.fillRect(520, 954, 140, 108);
  fig(g, { kind: 'student', x: 760, y: FLOOR, s: 0.82, dir: -1, folder: true, reachF: [700, 930], look: 0.05 });
}
// the climb: everyone points up
function S3e(g, L, t) {
  const cl = ease(seg(t, 121.4, 125.8)), cy = lerp(1040, -120, cl), sc = 1.25;
  const sw = 0.9 * Math.sin((t - 125.0) * 1.4) * Math.exp(-Math.max(0, t - 125.0) * 0.45) + (t < 125 ? 0.9 * Math.sin((t - 125) * 1.4) : 0);
  g.save(); cam(g, 300, cy, sc);
  const ups = [121.6, 122.6, 123.6, 124.6];
  building(g, t, {
    room: (gg, c, f, x0, yF) => {
      if (c > 0) { if (f === 0) { bldStd(t)(gg, c, f, x0, yF); return; } rStamper(gg, x0, yF, t, t + PHASE[(f - 1) * 3 + c]); return; }
      const r = ease(seg(t, ups[f], ups[f] + 0.4));
      if (f === 0) { const cs = { noStamp: true, paperX: 236, handF: [lerp(176, 200, r), lerp(1108, 960, r)], handB: [178, 1114], oldF: [252, 1072], mark: 0, sealA: 0, sealU: 0, oldLook: 0.1 * r, clerkLook: 0.2 * r }; rCounter(gg, x0, yF, t, cs); return; }
      const kinds = ['suit', 'suit', 'man'], x = x0 + 200;
      hangLamp(gg, x0 + 330, yF - RH, 70, INK);
      gg.fillStyle = PROP; gg.fillRect(x0 + 40, yF - 160, 90, 160); for (let i = 0; i < 4; i++) gg.fillRect(x0 + 44, yF - 150 + i * 38, 82, 4);
      fig(gg, { kind: kinds[f - 1], x, y: yF, s: 0.6, dir: 1, reachF: [lerp(x + 14, x + 40, r), lerp(yF - 70, yF - 262, r)], upF: r > 0.5, look: 0.25 * r, fedora: f === 3 });
    },
    dark: (c, f) => c === 0 ? 0 : 0.55,
    top: (gg) => rTop(gg, t, { swivel: sw }),
  });
  g.restore();
}
function S3e2(g, L, t) {                         // the ring of blame, with nobody in the middle
  const N = 6, R = 255, cx = 540, cy = 760, rot = (t - 129.7) * 0.25;
  const pos = (i) => { const a = -Math.PI / 2 + i * Math.PI * 2 / N; return [cx + Math.cos(a) * R, cy + Math.sin(a) * R * 0.98]; };
  const ap = (i) => sm(seg(t, 129.9 + i * 0.12, 130.3 + i * 0.12));
  for (let i = 0; i < N; i++) {
    const a0 = -Math.PI / 2 + i * Math.PI * 2 / N + 0.32, a1 = a0 + Math.PI * 2 / N - 0.64, p = ease(seg(t, 130.6 + i * 0.18, 131.1 + i * 0.18));
    if (p > 0) { g.save(); g.strokeStyle = RED; g.lineWidth = 4; g.setLineDash([12, 10]); g.lineDashOffset = -t * 40; g.beginPath(); g.arc(cx, cy, R - 6, a0, lerp(a0, a1, p)); g.stroke(); g.setLineDash([]);
      if (p > 0.95) { const e = a1, hx = cx + Math.cos(e) * (R - 6), hy = cy + Math.sin(e) * (R - 6), tg = e + Math.PI / 2; g.fillStyle = RED; g.beginPath(); g.moveTo(hx + Math.cos(tg) * 14, hy + Math.sin(tg) * 14); g.lineTo(hx + Math.cos(tg + 2.5) * 14, hy + Math.sin(tg + 2.5) * 14); g.lineTo(hx + Math.cos(tg - 2.5) * 14, hy + Math.sin(tg - 2.5) * 14); g.closePath(); g.fill(); }
      g.restore(); }
  }
  for (let i = 0; i < N; i++) {
    const [x, y] = pos(i), [nx] = pos((i + 1) % N), d = Math.abs(nx - x) < 4 ? (i === 0 ? 1 : -1) : Math.sign(nx - x);
    grp(g, ap(i), (c) => { bust(c, x, y + 54, 0.7, d, INK); c.save(); c.strokeStyle = INK; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(x + d * 10, y + 30); c.lineTo(x + d * 58, y + 4); c.stroke(); c.restore(); });
  }
  const la = sm(seg(t, 131.4, 132.2)) * (1 - sm(seg(t, 133.98, 134.3)));
  lab(L, '无人之治', cx, cy - 22, { a: la, size: 56, w: 900 });
  frl(L, 'rule by Nobody', cx, cy + 42, { a: sm(seg(t, 131.8, 132.6)) * (1 - sm(seg(t, 133.98, 134.3))), size: 36 });
}
function S3e3(g, L, t) {                         // a question with nowhere to go
  g.save(); cam(g, 630, 430, 0.5);
  building(g, t, { room: bldStd(t), dark: () => 0, top: (gg) => rTop(gg, t, { swivel: 0 }) });
  fig(g, { kind: 'man', x: 1400, y: GY, s: 0.62, dir: -1, lean: 0.2, folder: true, armF: 0.6, elbF: 1.0, look: 0.3 });
  const u = seg(t, 134.6, 137.0), drop = ease(seg(t, 137.2, 138.6));
  const path = (u) => u < 0.7 ? [lerp(1390, 1360, u / 0.7) + Math.sin(u * 20) * 14, lerp(1040, -140, ease(u / 0.7))] : [lerp(1360, 900, ease((u - 0.7) / 0.3)), -140 + Math.sin(u * 14) * 10];
  const [qx, qy] = path(u);
  if (t > 134.5) { g.save(); g.globalAlpha = sm(seg(t, 134.5, 134.8)) * (1 - sm(seg(t, 138.0, 138.7))); g.translate(qx, qy + drop * 120); g.rotate(drop * 0.9); g.fillStyle = RED; g.font = `900 150px ${SERIF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('？', 0, 0); g.restore(); }
  g.restore();
}
function dock(g, x0, x1, top) { g.save(); g.fillStyle = INK; g.fillRect(x0 - 8, top, x1 - x0 + 16, 14); g.fillRect(x0, top + 66, x1 - x0, FLOOR - top - 66); for (let x = x0 + 10; x <= x1 - 10; x += 34) g.fillRect(x - 4, top, 8, 70); g.fillStyle = PROP; g.fillRect(x0 + 16, top + 86, x1 - x0 - 32, 4); g.restore(); }
function S3f(g, L, t) {
  floorBand(g);
  const w = t * 0.6, A = [540, 560, 112], B = [726, 640, 72], Cg = [352, 646, 82], E = [540, 742, 46];
  gear(g, A[0], A[1], A[2], 16, w, INK); gear(g, B[0], B[1], B[2], 10, -w * A[2] / B[2] + 0.2, INK); gear(g, Cg[0], Cg[1], Cg[2], 12, -w * A[2] / Cg[2] + 0.1, INK);
  const lift = ease(seg(t, 139.4, 140.4)), down = ease(seg(t, 140.4, 141.3)), morph = sm(seg(t, 141.2, 142.0));
  const ex = lerp(E[0], 760, lift) + (540 - 760) * down * 0, ey = lerp(lerp(E[1], 470, lift), 940, down);
  const exx = lerp(lerp(E[0], 780, lift), 540, down);
  if (morph < 1) { g.save(); g.globalAlpha = 1 - morph; gear(g, exx, ey, E[2] * (1 - 0.4 * morph), 8, t < 139.4 ? -w * A[2] / E[2] : -139.4 * 0.6 * A[2] / E[2], RED); g.restore(); }
  if (lift > 0 && down < 1) { g.save(); g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(exx + 60, 330); g.lineTo(exx + 10, ey - 46); g.moveTo(exx + 80, 330); g.lineTo(exx + 34, ey - 40); g.stroke(); g.restore(); }
  const fa = morph;
  if (fa > 0) grp(g, fa, (c) => fig(c, { kind: 'clerk', bald: true, glasses: true, x: 540, y: FLOOR, s: 0.72, dir: 1, armF: 0.1, elbF: 0.1, look: -0.05 + 0.1 * sm(seg(t, 142.8, 143.4)) }));
  dock(g, 420, 660, 930);
  const sa = sm(seg(t, 142.0, 142.3)) * (1 - sm(seg(t, 143.2, 143.8))), cut = ease(seg(t, 142.8, 143.6));
  if (sa > 0) { const C = fig(g, { kind: 'clerk', x: 540, y: FLOOR, s: 0.72, armF: 0.1, elbF: 0.1, noDraw: true }); g.save(); g.globalAlpha = sa; g.strokeStyle = INK; g.lineWidth = 1.6;
    for (const p of [C.handF, C.handB, C.top]) { g.beginPath(); g.moveTo(p[0] + (p[0] - 540) * 0.2, 340); g.lineTo(p[0], lerp(p[1] - 30, 360, cut) - 10); g.stroke(); }
    g.fillStyle = INK; g.save(); g.translate(540, 340 - cut * 30); g.rotate(cut * 0.4); g.fillRect(-70, -6, 140, 12); g.fillRect(-6, -40, 12, 60); g.restore(); g.restore(); }
}
// ------------------------------------------------------------------ chapter four
function S4a(g, L, t) {
  g.save(); g.fillStyle = PROP2; g.fillRect(700, 560, 200, 502); g.fillStyle = PROP; for (let r = 0; r < 4; r++) { g.fillRect(700, 640 + r * 110, 200, 8); for (let k = 0; k < 9; k++) g.fillRect(712 + k * 20 + (r * 7) % 9, 560 + r * 110 + 20 + (k % 3) * 6, 12, 60 - (k % 3) * 6); } g.restore();
  const glow = sm(seg(t, 145.0, 145.6));
  if (glow > 0) { g.save(); g.globalAlpha = glow * 0.75; const gr = g.createRadialGradient(612, 690, 10, 560, 820, 360); gr.addColorStop(0, 'rgba(240,190,100,0.7)'); gr.addColorStop(1, 'rgba(240,190,100,0)'); g.fillStyle = gr; g.fillRect(150, 500, 800, 600); g.restore(); }
  floorBand(g);
  g.save(); g.fillStyle = PROP; g.beginPath(); g.roundRect(306, 860, 70, 200, 20); g.fill(); g.fillRect(320, 960, 210, 40); g.fillRect(500, 930, 34, 70); g.fillRect(330, 1000, 12, 62); g.fillRect(510, 1000, 12, 62); g.restore();
  const lk = -0.04 + 0.02 * Math.sin(t * 0.8), H0 = fig(g, { kind: 'arendt', x: 400, y: FLOOR, s: 0.86, seat: 1, dir: 1, look: lk, noDraw: true });
  const F = fig(g, { kind: 'arendt', x: 400, y: FLOOR, s: 0.86, seat: 1, dir: 1, reachF: [H0.mouth[0] - 2, H0.mouth[1] + 16], reachB: [514, 926], cig: true, look: lk });
  smoke(g, F.handB[0] + 10, F.handB[1] - 12, t, 1, 0.9);
  g.save(); g.fillStyle = INK; g.fillRect(608, 700, 7, 362); g.fillRect(580, 1052, 64, 10); g.beginPath(); g.moveTo(580, 700); g.lineTo(646, 700); g.lineTo(632, 650); g.lineTo(594, 650); g.closePath(); g.fill(); g.restore();
  frl(L, 'Denken', 540, 436, { a: appear(t, 145.2, 148.9, 0.5), size: 48, c: GOLD_DK });
  lab(L, '思考', 540, 492, { a: appear(t, 145.4, 148.9, 0.5), size: 32 });
}
function lyre(g, x, y, s, t, wob) {
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = INK; g.strokeStyle = INK; g.lineCap = 'round';
  g.beginPath(); g.ellipse(0, 60, 70, 34, 0, 0, 7); g.fill();
  g.lineWidth = 14; for (const k of [-1, 1]) { g.beginPath(); g.moveTo(k * 50, 40); g.bezierCurveTo(k * 110, -20, k * 40, -80, k * 80, -150); g.stroke(); }
  g.lineWidth = 10; g.beginPath(); g.moveTo(-90, -130); g.lineTo(90, -130); g.stroke();
  for (let i = 0; i < 5; i++) {
    const xx = -36 + i * 18, bad = i === 2; g.lineWidth = 2.2; g.strokeStyle = bad && wob > 0 ? mixC(GOLD_DK, RED, wob) : GOLD_DK;
    g.beginPath(); for (let j = 0; j <= 20; j++) { const u = j / 20, yy = lerp(-128, 50, u), dx = bad ? Math.sin(u * Math.PI) * wob * 14 * Math.sin(t * 30) : Math.sin(u * Math.PI) * 1.2 * Math.sin(t * 40 + i); j ? g.lineTo(xx + dx, yy) : g.moveTo(xx + dx, yy); } g.stroke();
  }
  g.restore();
}
function S4b(g, L, t) {
  floorBand(g);
  const sl = ease(seg(t, 149.0, 150.4)), turn = sm(seg(t, 150.2, 150.6)), lean = 0.1 * ease(seg(t, 155.8, 156.8));
  const talkA = Math.max(0, Math.sin((t - 151) * Math.PI)) * (t > 151 && t < 153 ? 1 : 0), talkB = Math.max(0, Math.sin((t - 151.5) * Math.PI)) * (t > 151.5 && t < 153 ? 1 : 0);
  chairP(g, 326, FLOOR, 0.8 * 0.92, 1, PROP);
  grp(g, sm(seg(t, 149.6, 150.4)), (c) => chairP(c, 756, FLOOR, 0.8 * 0.92, -1, PROP2));
  const dx = lerp(330, 752, sl);
  if (t > 148.9) fig(g, { kind: 'suit', x: dx, y: FLOOR, s: 0.8, seat: sl < 0.15 || sl > 0.85 ? 1 : 1 - 0.6 * Math.sin(sl * Math.PI), dir: turn > 0.5 ? -1 : 1, flip: turn > 0 && turn < 1 ? Math.abs(Math.cos(turn * Math.PI)) : 1, col: PROP, walk: sl * 4, wa: wav(sl) * 0.6, reachF: [dx + (turn > 0.5 ? -1 : 1) * 70, 930 - 40 * talkB], lean, look: 0.04 * talkB });
  fig(g, { kind: 'suit', x: 330, y: FLOOR, s: 0.8, seat: 1, dir: 1, reachF: [404, 930 - 40 * talkA], reachB: [380, 960], lean, look: 0.04 * talkA });
  const ly = sm(seg(t, 153.0, 153.6)), wob = sm(seg(t, 154.2, 154.5)) * (1 - sm(seg(t, 155.4, 155.9)));
  if (ly > 0) grp(g, ly, (c) => lyre(c, 540, 860, 0.9, t, wob));
  frl(L, 'zwei-in-einem', 540, 440, { a: appear(t, 149.6, 153.0, 0.4), size: 42, c: GOLD_DK });
  lab(L, '我和我自己', 540, 492, { a: appear(t, 149.8, 153.0, 0.4), size: 32 });
  lab(L, '苏格拉底', 540, 440, { a: appear(t, 153.2, 157.7, 0.4), size: 36 });
  frl(L, 'Gorgias 482c', 540, 488, { a: appear(t, 153.4, 157.7, 0.4), size: 30 });
}
function S4c(g, L, t) {
  const s1 = ease(seg(t, 158.2, 158.9)), s2 = ease(seg(t, 159.0, 159.7)), wd = ease(seg(t, 160.8, 161.4));
  labRoom(g, L, t, {
    genX: 300, expX: 612, teachers: [
      { x: lerp(206, 196, s1), seat: 1 - s1, hf: s1 > 0 ? [lerp(270, 278, s1), lerp(930, 866, s1)] : [270, 930], hb: s1 > 0 ? [lerp(260, 200, s1), lerp(940, 960, s1)] : [260, 940], look: 0.06 * s1 },
      { x: 330, hf: [lerp(372, 356, wd), lerp(902, 930, wd)], hb: [362, 940], look: -0.05 + 0.12 * Math.sin((t - 158.5) * 2.2) * appear(t, 158.5, 161.0, 0.3) },
      { x: lerp(470, 486, s2), seat: 1 - s2, hf: s2 > 0 ? [lerp(530, 566, s2), lerp(930, 866, s2)] : [530, 930], hb: s2 > 0 ? [lerp(520, 490, s2), lerp(940, 960, s2)] : [520, 940], look: 0.06 * s2 },
    ], expLook: 0.02,
  });
  strip(g, L, t, Array(10).fill(0), 1 - sm(seg(t, 161.42, 161.72)));
  lab(L, '拒绝', 200, 690, { a: sm(seg(t, 158.8, 159.2)) * (1 - sm(seg(t, 161.4, 161.8))), size: 32, c: GOLD_DK });
  lab(L, '拒绝', 486, 690, { a: sm(seg(t, 159.6, 160.0)) * (1 - sm(seg(t, 161.4, 161.8))), size: 32, c: GOLD_DK });
}
function S4d(g, L, t) { grid40(g, L, t, 161.8, 4, '10%', 166.0, 168.2); }
// ------------------------------------------------------------------ coda
function S5(g, L, t) {
  const z = ease(seg(t, 176.0, 178.6)), push = ease(seg(t, 178.6, 187.4)), endA = 1 - sm(seg(t, 187.2, 188.2));
  const sc = Math.exp(lerp(Math.log(1.9), Math.log(0.6), z)) * (1 + 0.04 * push), cx = lerp(210, 630, z), cy = lerp(1028, 650, z);
  const cs = counterState(t, 168.2, true);
  const wake = { 0: 184.8, 1: 185.3, 3: 185.8, 5: 186.3, 7: 186.8 };
  if (endA > 0) grp(g, endA, (c) => {
    c.save(); cam(c, cx, cy, sc);
    building(c, t, { room: (gg, col, f, x0, yF) => { if (f === 0 && col === 0) { rCounter(gg, x0, yF, t, cs); return; } bldStd(t, { sync: true, wake })(gg, col, f, x0, yF); }, dark: (col, f) => f === 0 ? 0 : 1 - sm(seg(t, 176.6 + ((col * 5 + f * 3) % 9) * 0.12, 177.2 + ((col * 5 + f * 3) % 9) * 0.12)) });
    // the clerk's other self steps round to the visitor's side
    const da = sm(seg(t, 173.0, 173.6)), wk = ease(seg(t, 173.5, 174.7)), turn = sm(seg(t, 174.7, 175.0));
    if (da > 0) { const x = lerp(128, 344, wk); grp(c, da * 0.9, (d) => fig(d, { kind: 'clerk', glasses: true, x, y: GY, s: 0.6, seat: 1 - wk * (wk < 0.2 ? 5 : 1) * 0 - sm(seg(t, 173.0, 173.5)), dir: turn > 0.5 ? -1 : 1, flip: turn > 0 && turn < 1 ? Math.abs(Math.cos(turn * Math.PI)) : 1, col: PROP, walk: wk * 3.2, wa: wav(wk), look: -0.1 })); }
    c.restore();
  });
  const ec = sm(seg(t, 187.8, 188.8));
  if (ec > 0) grp(g, ec, (c) => {
    const bob = Math.sin(t * 1.6) * 8;
    rubberStamp(c, 540, 690 + bob, 1.0, INK);
    c.save(); c.strokeStyle = RED; c.lineWidth = 4; c.setLineDash([14, 12]); c.strokeRect(410, 790, 260, 260); c.restore();
  });
}
function endCard(g, t) {
  const a = sm(seg(t, 188.0, 189.0)); if (a <= 0) return;
  lab(g, '「没有人有服从的权利。」', 540, 1262, { a, size: 50, w: 900, c: IVORY });
  lab(g, '—— 汉娜·阿伦特，1964', 540, 1338, { a: a * sm(seg(t, 188.3, 189.2)), size: 28, w: 500, f: SANS, c: IVORY2 });
  frl(g, '平庸之恶 · The Banality of Evil', 540, 1392, { a: a * sm(seg(t, 188.6, 189.4)), size: 30, c: GOLD_HI });
}
// ------------------------------------------------------------------ dispatcher
const SCN = [[0, 17.8, S0], [17.8, 22.2, S0b], [22.2, 26.8, S1a], [26.8, 31.0, S1b], [31.0, 35.2, S1c], [35.2, 39.3, S1d], [39.3, 55.3, S1e], [55.3, 60.2, S1f],
  [60.2, 64.9, S2a], [64.9, 69.1, S2b], [69.1, 81.7, S2c], [81.7, 85.7, S2d], [85.7, 89.9, S2e], [89.9, 93.9, S2f], [93.9, 104.2, S2g],
  [104.2, 108.7, S3a], [108.7, 112.9, S3b], [112.9, 117.1, S3c], [117.1, 121.3, S3d], [121.3, 129.7, S3e], [129.7, 134.3, S3e2], [134.3, 138.7, S3e3], [138.7, 144.2, S3f],
  [144.2, 148.7, S4a], [148.7, 157.5, S4b], [157.5, 161.7, S4c], [161.7, 168.2, S4d], [168.2, 192, S5]];
BOBF = (t) => (t > 126.0 && t < 129.8) || (t > 172.5 && t < 176.0) ? 0 : t > 188 ? 0.3 : 1;
function drawScene(i, gF, gL, t) {
  reset(gF); gF.clearRect(0, 0, W, H); reset(gL); gL.clearRect(0, 0, W, H);
  gF.save(); mirrorPath(gF, 0); gF.clip(); gL.save(); mirrorPath(gL, 0); gL.clip();
  SCN[i][2](gF, gL, t);
  gF.restore(); gL.restore(); reset(gF); reset(gL);
}
let LAST = { fx: FXc, lb: LBc };
function render5(t) {
  let k = 0; for (let i = 0; i < SCN.length; i++) if (t >= SCN[i][0]) k = i;
  drawScene(k, FXg, LBg, t);
  let fx = FXc, lb = LBc;
  const D = 0.8, st = SCN[k][0];
  if (k > 0 && t - st < D) {
    drawScene(k - 1, FX2g, LB2g, t);
    const a = sm((t - st) / D);
    for (const [dst, A_, B_] of [[MIXg, FX2c, FXc], [MIX2g, LB2c, LBc]]) { reset(dst); dst.clearRect(0, 0, W, H); dst.globalAlpha = 1 - a; dst.drawImage(A_, 0, 0); dst.globalAlpha = a; dst.drawImage(B_, 0, 0); dst.globalAlpha = 1; }
    fx = MIXc; lb = MIX2c;
  }
  LAST = { fx, lb };
  reset(CPg); CPg.clearRect(0, 0, W, H); drawPit(CPg, t); drawChapter(CPg, t); drawCaption(CPg, t); titleCard(CPg, t, 18.6, 22.0); endCard(CPg, t);
  const g = X; reset(g);
  g.drawImage(BGc, 0, 0); g.drawImage(fx, 0, 0); g.drawImage(lb, 0, 0); g.drawImage(CPc, 0, 0);
  post(g, t, { grain: 0.035, vig: 0.3 });
  const fb = sm(seg(t, 189.9, 190.9)); if (fb > 0) { g.save(); g.globalAlpha = fb; g.fillStyle = '#0b0806'; g.fillRect(0, 0, W, H); g.restore(); }
  const fi = 1 - sm(seg(t, 0, 0.5)); if (fi > 0) { g.save(); g.globalAlpha = fi; g.fillStyle = '#0b0806'; g.fillRect(0, 0, W, H); g.restore(); }
}
function overlap(t) {
  render5(t);
  const a = LAST.fx.getContext('2d').getImageData(0, 300, W, 860).data, b = LAST.lb.getContext('2d').getImageData(0, 300, W, 860).data;
  let n = 0, x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let i = 3; i < a.length; i += 4) if (a[i] > 60 && b[i] > 60) { n++; const p = (i - 3) / 4, x = p % W, y = 300 + Math.floor(p / W); if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  return { t, n, box: n ? [x0, y0, x1, y1] : null };
}
window.FILM = {
  async init() {
    buildTextures(); BGc = buildBG();
    const all = CAPS.map(c => c[2]).join('') + CHAPTERS.map(c => c[2] + c[4]).join('') + LABELS.join('') + '0123456789#,+→·×—「」？';
    for (const f of [SANS, SERIF]) for (const w of [400, 500, 700, 900]) await document.fonts.load(`${w} 46px ${f}`, all);
    const lat = LABELS.join(' ') + ' Kapitel I II III IV 0123456789 V%.';
    await document.fonts.load(`400 40px "EB Garamond"`, lat); await document.fonts.load(`italic 400 40px "EB Garamond"`, lat); await document.fonts.load(`700 40px "EB Garamond"`, lat);
    await document.fonts.ready;
    return true;
  },
  render: render5, end: 191.0, overlap,
};
