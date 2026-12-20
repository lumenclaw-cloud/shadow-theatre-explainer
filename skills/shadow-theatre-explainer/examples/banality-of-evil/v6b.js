// =====================================================================  《平庸之恶》 v2 — the deeper cut (scenes from 22 s on; the hook and title come from v5b)
const DUMMYc = mk(W, H), DUMMY = DUMMYc.getContext('2d');
const lblOut = (t, t1, f = 0.3) => 1 - sm(seg(t, t1 - f, t1));
function practice(L, t, text, t0, t1) { lab(L, text, 540, 428, { a: appear(t, t0, t1, 0.4), size: 40, w: 900, c: INK }); }
// ------------------------------------------------------------------ chapter one, tightened
function S1a6(g, L, t) {
  g.save(); g.globalAlpha = 0.5; const sun = g.createRadialGradient(640, 830, 10, 640, 830, 220); sun.addColorStop(0, 'rgba(230,190,110,0.55)'); sun.addColorStop(1, 'rgba(230,190,110,0)'); g.fillStyle = sun; g.fillRect(300, 560, 700, 500); g.restore();
  skyline(g, PROP2); floorBand(g);
  const wk = seg(t, 22.2, 26.3), x = lerp(180, 470, ease(wk));
  fig(g, { kind: 'arendt', x, y: FLOOR, s: 0.95, dir: 1, walk: (x - 180) / 95, wa: wav(wk) * 0.9, folder: true, armF: 0.5, elbF: 0.9 });
  frl(L, 'Jerusalem · 1961', 540, 428, { a: appear(t, 22.6, 26.4, 0.5), size: 40, c: GOLD_DK });
  frl(L, 'Hannah Arendt · 1906 — 1975', 540, 476, { a: appear(t, 23.0, 26.4, 0.5), size: 28, c: INK2 });
}
function S1d6(g, L, t) {
  const t0 = 26.4;
  g.save(); g.fillStyle = PAPER; g.strokeStyle = INK; g.lineWidth = 3; g.fillRect(200, 400, 680, 380); g.strokeRect(200, 400, 680, 380);
  g.fillStyle = INK; g.font = `700 30px ${EB}`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('FAHRPLAN', 230, 440);
  g.lineWidth = 1.5; for (let r = 0; r < 7; r++) { const y = 480 + r * 42; g.beginPath(); g.moveTo(220, y); g.lineTo(860, y); g.stroke(); }
  for (const x of [330, 470, 610, 750]) { g.beginPath(); g.moveTo(x, 470); g.lineTo(x, 770); g.stroke(); }
  const rr = mulberry32(9); for (let r = 0; r < 6; r++) for (let k = 0; k < 5; k++) g.fillRect(232 + k * 140, 498 + r * 42, 30 + rr() * 50, 5);
  const hits = [27.0, 28.0, 29.0, 29.5];
  hits.forEach((h, i) => { if (t > h) seal(g, 790 - (i % 2) * 140, 520 + i * 62, 0.12, '照办', sm(seg(t, h, h + 0.06)), -0.06 + i * 0.04); });
  g.restore();
  let nx = 760, ny = 560, hh = 1; for (const [i, h] of hits.entries()) if (t > h - 0.6 && t < h + 0.3) { nx = 790 - (i % 2) * 140; ny = 520 + i * 62; hh = t < h ? 1 - easeIn(seg(t, h - 0.22, h)) : ease(seg(t, h + 0.05, h + 0.3)); }
  const sx = nx, sy = ny - 30 - hh * 100;
  g.save(); g.fillStyle = INK; g.fillRect(sx - 22, 300, 44, sy - 340); g.fillStyle = PROP; g.fillRect(sx - 24, sy - 70, 48, 10); g.fillStyle = INK; g.beginPath(); g.ellipse(sx, sy - 44, 24, 20, 0, 0, 7); g.fill(); g.restore();
  rubberStamp(g, sx, sy + 22, 0.3, INK);
  g.save(); g.fillStyle = INK; g.fillRect(0, 1046, W, 6); for (let x = 0; x < W; x += 28) g.fillRect(x - ((t * 160) % 28), 1052, 14, 10); g.restore();
  floorBand(g, 1062);
  for (let k = 0; k < 9; k++) { const x = 700 + (t - t0) * 170 - k * 186; if (x > -200 && x < W) boxcar(g, x, 1046); }
  lab(L, 'Adolf Eichmann', 540, 846, { a: appear(t, 26.8, 30.4, 0.5), f: EB, w: 400, it: true, size: 38 });
}
function S1e6(g, L, t) {
  const grow = ease(seg(t, 30.6, 32.4)), shrink = ease(seg(t, 34.0, 35.3));
  const mon = lerp(0.2, 1.0, grow) * lerp(1, 0.22, shrink), monA = sm(seg(t, 30.5, 31.1)) * (1 - sm(seg(t, 34.6, 35.4)));
  const stand = ease(seg(t, 38.6, 39.3));
  const pj = t > 39.0 ? Math.pow(Math.abs(Math.sin((t - 39.0) * Math.PI)), 0.5) : 0, pa = sm(seg(t, 38.8, 39.4)) * (1 - sm(seg(t, 42.0, 42.4)));
  let handF = [372, 926 + Math.sin(t * 2) * 2], handB = [380, 932];
  const gl = appear(t, 35.4, 36.4, 0.3); handF = [lerp(handF[0], 330, gl), lerp(handF[1], 846, gl)];
  if (stand > 0) { handF = [lerp(handF[0], 350 + pj * 6 * pa, stand), lerp(handF[1], lerp(930, 820, pj * pa), stand)]; handB = [lerp(handB[0], 270, stand), lerp(handB[1], lerp(930, 860, (1 - pj) * pa), stand)]; }
  court(g, L, t, { mon, monA, stand, manA: 1, handF, handB, look: -0.08 + 0.1 * shrink * (1 - stand) - 0.06 * pj * pa, arLook: 0.05 + 0.1 * grow * (1 - shrink) });
  for (let i = 0; i < 10; i++) {
    const t0 = 35.8 + i * 0.22, u = seg(t, t0, t0 + 2.0); if (u <= 0 || u >= 1) continue;
    const a = sm(seg(u, 0, 0.08)) * (1 - sm(seg(u, 0.75, 1)));
    const x = lerp(330, 560 + (i % 4) * 70, easeOut(u)), y = lerp(790, 480 + (i % 3) * 60, easeOut(u)) + Math.sin(u * 6 + i) * 10;
    g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(Math.sin(u * 5 + i) * 0.5); g.fillStyle = INK; g.fillRect(-26, -16, 52, 32); g.fillStyle = LINEN; for (let r = 0; r < 3; r++) g.fillRect(-18, -9 + r * 8, 28 + (r % 2) * 8, 2.5); g.restore();
  }
  lab(L, '公文用语', 260, 428, { a: appear(t, 35.9, 38.5, 0.4), size: 34 });
  frl(L, 'Amtssprache', 260, 472, { a: appear(t, 36.1, 38.5, 0.4), size: 32 });
  if (pa > 0) {
    const C = fig(g, { kind: 'clerk', x: 300, y: FLOOR, s: 0.75, seat: 1 - stand, reachF: handF, reachB: handB, noDraw: true });
    const bx = 300 + Math.sin(t * Math.PI) * 10 * pj, by = 380 + 10 * pj;
    g.save(); g.globalAlpha = pa; g.strokeStyle = INK; g.lineWidth = 1.6;
    for (const p of [C.handF, C.handB, C.top]) { g.beginPath(); g.moveTo(bx + (p[0] - 300) * 0.4, by); g.lineTo(p[0], p[1]); g.stroke(); }
    g.fillStyle = INK; g.fillRect(bx - 70, by - 6, 140, 12); g.fillRect(bx - 6, by - 50, 12, 70); g.restore();
  }
}
function S1f6(g, L, t) {
  floorBand(g);
  const S = 0.85; chairP(g, 352, FLOOR, S * 0.92, 1, PROP);
  const k = (i) => Math.max(0, Math.sin(t * 15 + i * 1.7)) * 8;
  fig(g, { kind: 'arendt', x: 356, y: FLOOR, s: S, seat: 1, reachF: [470, 932 - k(0)], reachB: [486, 936 - k(1)], look: -0.08 });
  desk(g, 420, FLOOR, 260, PROP, 108);
  g.save(); g.fillStyle = INK; g.fillRect(452, 916, 120, 38); g.beginPath(); g.moveTo(452, 916); g.lineTo(470, 896); g.lineTo(566, 896); g.lineTo(572, 916); g.fill(); g.fillRect(450, 880, 128, 16);
  const pp = seg(t, 42.6, 47.6); g.fillStyle = PAPER; g.strokeStyle = INK; g.lineWidth = 2; g.fillRect(470, 840 - pp * 70, 90, 40 + pp * 70); g.strokeRect(470, 840 - pp * 70, 90, 40 + pp * 70);
  g.fillStyle = INK; for (let i = 0; i < Math.floor(pp * 9); i++) g.fillRect(478, 848 - pp * 70 + i * 9, 50 + ((i * 17) % 24), 2.5); g.restore();
  g.fillStyle = PROP; g.fillRect(630, 944, 30, 8); smoke(g, 650, 940, t, 1, 0.8);
  g.save(); g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(600, 952); g.lineTo(612, 830); g.lineTo(560, 790); g.stroke(); g.fillStyle = INK; g.beginPath(); g.moveTo(540, 800); g.lineTo(580, 770); g.lineTo(592, 800); g.closePath(); g.fill(); g.restore();
  const o = lblOut(t, 48.2);
  lab(L, 'Eichmann in Jerusalem', 540, 470, { a: o * appear(t, 42.9, 49, 0.5), f: EB, w: 400, it: true, size: 44 });
  frl(L, 'A Report on the Banality of Evil · 1963', 540, 522, { a: o * appear(t, 43.3, 49, 0.5), size: 28, c: INK2 });
}
// ------------------------------------------------------------------ chapter two: the myth of obedience
const SWA = [...Array(10).keys()].map(i => 49.4 + i * 0.22).concat([...Array(20).keys()].map(i => 52.8 + i * 0.14));
function S2c6(g, L, t) {
  let n = 0; for (const s of SWA) if (t >= s) n++;
  const last = SWA.filter(s => s <= t).pop() || 0, hit = n ? Math.exp(-(t - last) * 6) : 0;
  labRoom(g, L, t, { teachers: [{ x: 196, hf: [276 + n * 1.6, 902 - 10 * (1 - hit)], hb: [270, 940], look: -0.06 }], shake: hit * (n > 6 ? 1 : 0.3), zig: n > 6 ? clamp(hit * 1.4) * (0.4 + 0.6 * n / 30) : 0 });
  strip(g, L, t, SWA, sm(seg(t, 48.4, 49.0)) * lblOut(t, 56.2));
  lab(L, 'Yale · 1961', 540, 610, { a: appear(t, 48.6, 51.6, 0.5), f: EB, w: 400, it: true, size: 40 });
  lab(L, '请继续。', 560, 690, { a: appear(t, 51.6, 52.7, 0.25), size: 34 });
  lab(L, '喊叫的是演员', 800, 640, { a: appear(t, 52.9, 56.1, 0.4), size: 26, w: 500, c: INK2 });
  lab(L, '电击是假的', 800, 680, { a: appear(t, 53.1, 56.1, 0.4), size: 26, w: 500, c: INK2 });
}
const CRACK = [[602, 330], [578, 470], [615, 560], [566, 650], [604, 740], [552, 830], [596, 920], [546, 1010], [574, 1140]];
function S2d6(g, L, t) {
  const sp = ease(seg(t, 62.0, 64.2)), cr = seg(t, 60.8, 61.7), fade = 1 - sm(seg(t, 63.4, 64.4));
  for (const side of [-1, 1]) {
    g.save(); g.globalAlpha = fade;
    g.translate(540, 760); g.rotate(side * 0.05 * sp); g.translate(-540 + side * 70 * sp, -760 + 30 * sp * sp);
    const poly = side < 0 ? [[0, 0], [CRACK[0][0], 0], ...CRACK, [CRACK[CRACK.length - 1][0], H], [0, H]] : [[W, 0], [CRACK[0][0], 0], ...CRACK, [CRACK[CRACK.length - 1][0], H], [W, H]];
    shape(g, poly); g.clip();
    grid40(g, side < 0 ? L : DUMMY, t, 56.4, 26, '65%', null, 60.8);
    g.restore();
  }
  if (cr > 0 && sp < 0.02) {
    g.save(); g.strokeStyle = INK; g.lineWidth = 3.5; g.lineJoin = 'round'; g.beginPath(); const n = CRACK.length - 1, upto = cr * n;
    for (let i = 0; i <= Math.floor(upto) && i <= n; i++) i ? g.lineTo(...CRACK[i]) : g.moveTo(...CRACK[i]);
    if (upto < n) { const i = Math.floor(upto), f = upto - i; g.lineTo(lerp(CRACK[i][0], CRACK[i + 1][0], f), lerp(CRACK[i][1], CRACK[i + 1][1], f)); }
    g.stroke(); g.restore();
  }
}
function S2i6(g, L, t) {                          // Buenos Aires, 1957: the tapes
  floorBand(g);
  g.save(); g.fillStyle = PROP2; for (let i = 0; i < 9; i++) g.fillRect(650, 520 + i * 18, 220, 8); g.strokeStyle = PROP; g.lineWidth = 6; g.strokeRect(646, 516, 228, 168);
  g.fillStyle = PROP2; g.globalAlpha = 0.6; g.fillRect(820, 560, 6, 124); for (let k = 0; k < 5; k++) { g.save(); g.translate(823, 560); g.rotate(-1.2 + k * 0.55); g.beginPath(); g.ellipse(26, 0, 30, 6, 0, 0, 7); g.fill(); g.restore(); } g.restore();
  g.fillStyle = PROP; g.fillRect(300, 938, 440, 14); g.fillRect(316, 952, 12, FLOOR - 952); g.fillRect(712, 952, 12, FLOOR - 952);
  g.fillStyle = INK; g.fillRect(440, 896, 130, 42);
  for (const x of [472, 538]) { g.save(); g.translate(x, 874); g.rotate(t * 3); g.beginPath(); g.arc(0, 0, 26, 0, 7); g.fill(); g.globalCompositeOperation = 'destination-out'; for (let k = 0; k < 3; k++) { const a = k * 2.094; g.beginPath(); g.arc(Math.cos(a) * 13, Math.sin(a) * 13, 6, 0, 7); g.fill(); } g.restore(); }
  g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(472, 900); g.lineTo(538, 900); g.stroke();
  g.save(); g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.moveTo(400, 938); g.lineTo(392, 880); g.stroke(); g.fillStyle = INK; g.beginPath(); g.ellipse(390, 868, 9, 14, -0.3, 0, 7); g.fill(); g.restore();
  const proud = sm(seg(t, 68.6, 69.4)), talk = Math.max(0, Math.sin(t * 7)) * (1 - proud * 0.6);
  chairP(g, 246, FLOOR, 0.8 * 0.92, 1, PROP);
  fig(g, { kind: 'clerk', glasses: true, x: 250, y: FLOOR, s: 0.8, seat: 1, reachF: proud > 0.5 ? [lerp(330, 300, proud), lerp(900, 850, proud)] : [330 + talk * 10, 920 - talk * 24], reachB: [320, 944], look: -0.02 + 0.16 * proud, lean: -0.06 * proud });
  chairP(g, 812, FLOOR, 0.78 * 0.92, -1, PROP);
  fig(g, { kind: 'man', x: 806, y: FLOOR, s: 0.78, seat: 1, dir: -1, folder: true, reachF: [730, 930], reachB: [740, 942], look: -0.06 });
  frl(L, 'Buenos Aires · 1957', 540, 428, { a: appear(t, 64.8, 68.6, 0.4), size: 40, c: GOLD_DK });
  frl(L, 'Ich bereue nichts.', 540, 440, { a: appear(t, 69.0, 72.4, 0.4) * lblOut(t, 72.4), size: 50, c: RED });
}
function S2p6(g, L, t) {                          // the puppet holds his own strings
  floorBand(g);
  booth(g, 360, 700, 620);
  const grab = ease(seg(t, 73.6, 74.6)), rock = t > 74.8 ? Math.sin((t - 74.8) * Math.PI * 2) : 0;
  const bx = lerp(530, 600, grab) + rock * 16, by = lerp(430, 668, grab) + Math.abs(rock) * 6;
  const hb = [lerp(470, 470, grab), lerp(980, 900 - 40 * Math.max(0, rock), grab)];
  const hf0 = [600, 960], hf = [lerp(hf0[0], bx, grab), lerp(hf0[1], by + 8, grab)];
  const C = fig(g, { kind: 'clerk', glasses: true, x: 530, y: FLOOR, s: 1.0, reachF: hf, upF: grab > 0.3, reachB: hb, look: -0.05 + 0.05 * rock * grab });
  g.save(); g.strokeStyle = INK; g.lineWidth = 1.8;
  for (const p of [C.top, C.handB]) { g.beginPath(); g.moveTo(bx + (p[0] - bx) * 0.3, by); g.lineTo(p[0], p[1]); g.stroke(); }
  if (grab < 0.5) { g.beginPath(); g.moveTo(bx + 10, by); g.lineTo(C.handF[0], C.handF[1]); g.stroke(); }
  g.globalAlpha = 1 - sm(seg(t, 74.2, 74.7)); g.lineWidth = 2; g.beginPath(); g.moveTo(bx, by - 46); g.lineTo(bx, 330); g.stroke();
  g.restore();
  g.save(); g.fillStyle = INK; g.translate(bx, by); g.rotate(rock * 0.18); g.fillRect(-64, -6, 128, 12); g.fillRect(-6, -46, 12, 66); g.restore();
}
function S2a6(g, L, t) {                          // the archive
  floorBand(g);
  g.save(); for (const y of [640, 820, 1000]) { g.fillStyle = PROP; g.fillRect(150, y, 780, 12); }
  const rr = mulberry32(12); for (const y of [640, 820, 1000]) for (let x = 160; x < 910; x += 86) { const h = 52 + rr() * 18; g.fillStyle = INK2; g.fillRect(x, y - h, 78, h); g.fillStyle = PROP2; g.fillRect(x + 16, y - h + 12, 46, 12); }
  g.fillStyle = INK; g.fillRect(246, 568, 78, 72); g.fillStyle = LINEN; g.font = `700 13px ${EB}`; g.textAlign = 'center'; g.fillText('MILGRAM', 285, 590); g.fillText('PAPERS', 285, 606); g.restore();
  const pull = ease(seg(t, 76.8, 77.6));
  fig(g, { kind: 'suit', x: 680, y: FLOOR, s: 0.82, dir: -1, folder: pull > 0.5, reachF: [lerp(640, 600, pull), lerp(880, 840, pull)], reachB: [620, 870], look: -0.15 });
  for (let i = 0; i < 6; i++) { const t0 = 78.0 + i * 0.3, u = seg(t, t0, t0 + 1.6); if (u <= 0 || u >= 1) continue;
    g.save(); g.globalAlpha = sm(seg(u, 0, 0.1)) * (1 - sm(seg(u, 0.7, 1))); g.translate(lerp(600, 400 + i * 40, easeOut(u)), lerp(820, 700 - (i % 3) * 30, easeOut(u))); g.rotate(Math.sin(u * 4 + i) * 0.4);
    g.fillStyle = PAPER; g.strokeStyle = INK; g.lineWidth = 1.5; g.fillRect(-22, -15, 44, 30); g.strokeRect(-22, -15, 44, 30); g.fillStyle = INK; for (let r = 0; r < 3; r++) g.fillRect(-16, -8 + r * 7, 26 + (r % 2) * 6, 2); g.restore(); }
  frl(L, 'Yale · Milgram Papers', 540, 428, { a: appear(t, 76.8, 80.5, 0.4), size: 40, c: GOLD_DK });
  frl(L, 'S. Alexander Haslam', 540, 476, { a: appear(t, 77.2, 80.5, 0.4), size: 28, c: INK2 });
}
function S2q6a(g, L, t) {                         // "you have no other choice" — and they stand up
  const up = ease(seg(t, 81.6, 82.4)), turn = sm(seg(t, 82.4, 82.9)), go = ease(seg(t, 82.9, 83.8));
  labRoom(g, L, t, { teachers: [{ x: lerp(196, 168, go), seat: 1 - up, dir: turn > 0.5 ? -1 : 1, hf: up > 0 ? [lerp(276, 220, up), lerp(902, 960, up)] : [276, 902], hb: [lerp(270, 200, up), lerp(940, 966, up)], look: 0.04 * up, walk: go * 1.4, wa: wav(go) * 0.8 }], expLook: 0.02 });
  strip(g, L, t, Array(10).fill(0), lblOut(t, 84.4));
  lab(L, '「你别无选择，必须继续。」', 470, 566, { a: appear(t, 80.8, 84.0, 0.3), size: 30 });
  lab(L, '拒绝', 190, 700, { a: appear(t, 82.6, 84.3, 0.3), size: 32, c: GOLD_DK });
}
const SWB = [...Array(30).keys()].map(i => i < 10 ? 0 : 86.2 + (i - 10) * 0.11);
function S2q6b(g, L, t) {                         // "the experiment requires that you continue" — and they press, proudly
  let n = 0; for (const s of SWB) if (t >= s) n++;
  const last = SWB.filter(s => s <= t && s > 0).pop() || 0, hit = last ? Math.exp(-(t - last) * 6) : 0;
  const glow = sm(seg(t, 85.0, 85.8)), look = 0.16 * sm(seg(t, 85.2, 86.0)) * (1 - 0.4 * sm(seg(t, 86.2, 86.6))) + 0.12 * sm(seg(t, 88.6, 89.4));
  g.save(); g.fillStyle = mixC('#4A3E35', '#C79A3A', glow); g.fillRect(350, 618, 180, 64); g.fillStyle = LINEN; g.font = `700 30px ${EB}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SCIENCE', 440, 651); g.restore();
  if (glow > 0) { g.save(); g.globalAlpha = glow * 0.55; const gr = g.createRadialGradient(440, 650, 10, 300, 860, 330); gr.addColorStop(0, 'rgba(230,190,110,0.7)'); gr.addColorStop(1, 'rgba(230,190,110,0)'); g.fillStyle = gr; g.fillRect(130, 560, 520, 500); g.restore(); }
  labRoom(g, L, t, { teachers: [{ x: 196, hf: [276 + n * 1.6, 902 - 10 * (1 - hit)], hb: [270, 940], look }], shake: hit * 0.9, zig: n > 12 ? clamp(hit * 1.4) * (0.4 + 0.6 * n / 30) : 0, expLook: 0.02 });
  strip(g, L, t, SWB, lblOut(t, 92.4));
  lab(L, '「实验需要你继续。」', 470, 566, { a: appear(t, 84.8, 88.2, 0.3), size: 30, c: GOLD_DK });
}
function banner(g, x, y, w, h, text, a = 1) {
  g.save(); g.globalAlpha *= a; const gr = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0); gr.addColorStop(0, GOLD_DK); gr.addColorStop(0.5, '#C9A04A'); gr.addColorStop(1, GOLD_DK);
  g.fillStyle = gr; g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x + w / 2, y); g.lineTo(x + w / 2, y + h); g.lineTo(x, y + h - 30); g.lineTo(x - w / 2, y + h); g.closePath(); g.fill();
  g.fillStyle = INK; g.fillRect(x - w / 2 - 12, y - 8, w + 24, 10);
  g.font = `900 52px ${SERIF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; [...text].forEach((c, i) => g.fillText(c, x, y + 62 + i * 70));
  g.restore();
}
function S2k6(g, L, t) {                          // engaged followership: a parade
  floorBand(g);
  ['国家', '信仰', '公司', '科学'].forEach((w, i) => banner(g, 240 + i * 200, 356, 116, 250, w, sm(seg(t, 92.5 + i * 0.25, 93.0 + i * 0.25))));
  const kinds = ['suit', 'clerk', 'arendt', 'guard', 'coat', 'man'];
  for (let i = 0; i < 6; i++) { const x = -120 + i * 172 + (t - 92.4) * 70; fig(g, { kind: kinds[i], x, y: FLOOR, s: 0.74, dir: 1, walk: t * 1.3, wa: 1, look: 0.13, stamp: i % 2 === 0, armF: i % 2 === 0 ? 1.2 : undefined, elbF: i % 2 === 0 ? 0.6 : undefined, brief: i % 2 === 1, cap: kinds[i] === 'guard' }); }
  const o = lblOut(t, 98.2);
  frl(L, 'engaged followership', 540, 676, { a: o * appear(t, 93.2, 99, 0.4), size: 38, c: INK });
  lab(L, '投入型追随', 540, 724, { a: o * appear(t, 93.4, 99, 0.4), size: 30, c: GOLD_DK });
}
// ------------------------------------------------------------------ chapter three: bread and the polis
function stoa(g) {
  g.save(); g.fillStyle = PROP;
  g.beginPath(); g.moveTo(180, 520); g.lineTo(540, 436); g.lineTo(900, 520); g.closePath(); g.fill();
  g.fillRect(170, 520, 740, 40); g.fillStyle = PROP2; g.fillRect(170, 560, 740, 8);
  g.fillStyle = PROP; for (const x of [210, 330, 450, 630, 750, 870]) { g.fillRect(x - 17, 568, 34, 272); g.fillRect(x - 26, 566, 52, 12); g.fillRect(x - 24, 828, 48, 12); }
  g.restore();
}
function S3a6(g, L, t) {
  const pan = ease(seg(t, 106.4, 107.9)), cy = lerp(498, 860, pan);
  g.save(); cam(g, 540, cy, 1);
  stoa(g);
  g.fillStyle = INK; g.fillRect(130, 840, 820, 72); g.fillRect(110, 830, 860, 14);
  const deb = (i) => Math.max(0, Math.sin(t * 2.2 + i * 1.6));
  [[280, 1], [430, -1], [620, 1], [790, -1]].forEach(([x, d], i) => fig(g, { kind: 'toga', x, y: 840, s: 0.72, dir: d, armF: 0.6 + 1.2 * deb(i), elbF: 0.3 - 0.4 * deb(i), look: 0.06 * deb(i) }));
  // below the floor of the free: the ones who carry it
  g.fillStyle = 'rgba(40,32,26,0.18)'; g.fillRect(110, 900, 860, 290);
  for (const x of [230, 540, 850]) fig(g, { kind: 'man', x, y: 1180, s: 0.82, seat: 0.28, dir: 1, lean: 0.12, reachF: [x + 26, 914], reachB: [x - 8, 914], upF: true, upB: true, look: -0.32 });
  for (const [x, d] of [[380, 1], [700, -1]]) { fig(g, { kind: 'woman', x, y: 1180, s: 0.66, sit: 1, dir: d, reachF: [x + d * 80, 1150 + Math.sin(t * 5) * 6], reachB: [x + d * 70, 1156], look: -0.3 }); g.fillStyle = PROP; g.beginPath(); g.ellipse(x + d * 92, 1166, 30, 12, 0, 0, 7); g.fill(); }
  g.fillStyle = PROP; for (const x of [300, 470, 620, 780]) { g.beginPath(); g.ellipse(x, 1150, 14, 26, 0, 0, 7); g.fill(); g.fillRect(x - 5, 1118, 10, 10); }
  g.fillStyle = INK; g.fillRect(0, 1180, W, 200);
  g.restore();
  frl(L, 'agora', 540, 404, { a: appear(t, 98.7, 102.5, 0.4), size: 44, c: GOLD_DK });
  frl(L, 'Jürgen Habermas', 540, 404, { a: appear(t, 102.8, 106.3, 0.4), size: 40, c: INK });
}
function S3b6(g, L, t) {
  floorBand(g);
  g.save(); g.fillStyle = INK; g.fillRect(150, 540, 430, 522); g.beginPath(); g.moveTo(130, 546); g.lineTo(365, 470); g.lineTo(600, 546); g.closePath(); g.fill();
  g.fillStyle = '#F3E2B8'; g.fillRect(200, 620, 270, 230);
  const gr = g.createRadialGradient(335, 735, 10, 335, 735, 200); gr.addColorStop(0, 'rgba(255,220,150,0.6)'); gr.addColorStop(1, 'rgba(255,220,150,0)'); g.fillStyle = gr; g.fillRect(200, 620, 270, 230);
  g.save(); g.beginPath(); g.rect(200, 620, 270, 230); g.clip(); for (const [x, d] of [[250, 1], [330, -1], [410, -1]]) { g.save(); g.translate(x, 850 + Math.sin(t * 3 + x) * 3); bust(g, 0, 0, 0.8, d, INK2); g.restore(); } g.restore();
  g.fillStyle = PROP; g.fillRect(200, 728, 270, 6); g.fillRect(332, 620, 6, 230);
  g.fillStyle = INK2; g.fillRect(500, 860, 64, 202); g.fillStyle = GOLD; g.beginPath(); g.arc(512, 960, 4, 0, 7); g.fill();
  g.restore();
  fig(g, { kind: 'man', x: 740, y: FLOOR, s: 0.78, dir: -1, lean: 0.08, bowl: true, reachF: [700, 900], reachB: [716, 910], look: -0.1 + 0.18 * sm(seg(t, 113.0, 114.0)) });
}
function S3c6(g, L, t) {
  const glow = sm(seg(t, 118.8, 119.8));
  if (glow > 0) { g.save(); g.globalAlpha = glow * 0.7; const gr = g.createRadialGradient(540, 760, 10, 540, 860, 380); gr.addColorStop(0, 'rgba(240,195,110,0.7)'); gr.addColorStop(1, 'rgba(240,195,110,0)'); g.fillStyle = gr; g.fillRect(130, 500, 820, 600); g.restore(); }
  floorBand(g);
  hangLamp(g, 540, 330, 330, INK, 0);
  const sit = ease(seg(t, 119.0, 120.2)), reach = appear(t, 120.6, 122.4, 0.4), reach2 = appear(t, 121.4, 123.4, 0.4);
  chairP(g, 286, FLOOR, 0.78 * 0.92, 1, PROP); chairP(g, 800, FLOOR, 0.78 * 0.92, -1, PROP);
  fig(g, { kind: 'man', x: lerp(200, 290, sit), y: FLOOR, s: 0.78, seat: sit, dir: 1, bowl: sit < 0.5, walk: sit * 1.5, wa: wav(sit) * 0.7, reachF: [lerp(330, 500, reach), lerp(900, 918, reach)], reachB: [350, 944], look: -0.08 });
  fig(g, { kind: 'arendt', x: 796, y: FLOOR, s: 0.78, seat: 1, dir: -1, reachF: [lerp(720, 584, reach2), lerp(940, 920, reach2)], reachB: [730, 948], look: -0.04 });
  g.fillStyle = PROP; g.fillRect(320, 938, 440, 14); g.fillRect(340, 952, 12, FLOOR - 952); g.fillRect(728, 952, 12, FLOOR - 952);
  g.fillStyle = INK2; g.beginPath(); g.ellipse(540, 920, 66, 22, 0, Math.PI, 2 * Math.PI); g.fill(); g.fillRect(474, 918, 132, 18);
  g.strokeStyle = PROP2; g.lineWidth = 3; for (const dx of [-30, 0, 30]) { g.beginPath(); g.moveTo(540 + dx - 10, 906); g.lineTo(540 + dx + 10, 914); g.stroke(); }
}
// ------------------------------------------------------------------ chapter four: the pause
function S4x6(g, L, t) {
  const z = ease(seg(t, 124.2, 128.4)), sc = lerp(0.62, 0.7, z);
  g.save(); cam(g, 630, lerp(650, 690, z), sc);
  building(g, t, { room: bldStd(t), dark: (c, f) => 1 - sm(seg(t, 124.3 + ((c * 5 + f * 3) % 9) * 0.18, 124.7 + ((c * 5 + f * 3) % 9) * 0.18)) });
  g.restore();
}
function S4a6(g, L, t) {
  floorBand(g);
  practice(L, t, '一 · 停一下', 128.6, 136.4);
  ['KPI', '情绪', '人群'].forEach((w, i) => {
    const x = -260 + i * 300 + (t - 128.2) * 150, a = 1 - sm(seg(t, 131.6, 132.4));
    if (a <= 0) return;
    g.save(); g.globalAlpha = a * 0.55; g.fillStyle = INK2; g.beginPath(); g.moveTo(x - 110, 610); g.lineTo(x + 40, 610); g.lineTo(x + 40, 584); g.lineTo(x + 110, 640); g.lineTo(x + 40, 696); g.lineTo(x + 40, 670); g.lineTo(x - 110, 670); g.closePath(); g.fill();
    g.fillStyle = LINEN; g.font = `700 32px ${SERIF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(w, x - 26, 641); g.restore();
  });
  const stopT = 130.6, kinds = ['suit', 'man', 'clerk', 'arendt', 'guard', 'suit'];
  for (let i = 0; i < 6; i++) {
    const tt = i === 2 ? Math.min(t, stopT) : t, x = -120 + i * 170 + (tt - 128.2) * 120;
    if (x < -120 || x > 1220) continue;
    const st = i === 2 ? sm(seg(t, stopT - 0.2, stopT + 0.3)) : 0;
    fig(g, { kind: kinds[i], x, y: FLOOR, s: 0.74, dir: 1, walk: tt * 1.4, wa: 1 - st, look: -0.1 + 0.14 * st, brief: i % 2 === 1, cap: kinds[i] === 'guard' });
  }
  const xs = -120 + 2 * 170 + (stopT - 128.2) * 120, de = ease(seg(t, 132.4, 133.4)), dturn = sm(seg(t, 133.2, 133.6));
  if (t > 132.3) grp(g, 0.9 * sm(seg(t, 132.3, 132.7)), (c) => fig(c, { kind: 'clerk', x: xs + 120 * de, y: FLOOR, s: 0.74, dir: dturn > 0.5 ? -1 : 1, flip: dturn > 0 && dturn < 1 ? Math.abs(Math.cos(dturn * Math.PI)) : 1, col: PROP, walk: de * 2, wa: wav(de) }));
  const th = sm(seg(t, 133.2, 133.9));
  if (th > 0) grp(g, th, (c) => {
    const cx = xs + 60, cy = 620; c.fillStyle = PAPER; c.beginPath(); c.arc(cx, cy, 96, 0, 7); c.fill(); c.strokeStyle = GOLD; c.lineWidth = 5; c.stroke();
    for (const [dx, r] of [[-28, 10], [-46, 6]]) { c.beginPath(); c.arc(cx + dx, cy + 110 + r * 3, r, 0, 7); c.fillStyle = PAPER; c.fill(); c.stroke(); }
    c.save(); c.beginPath(); c.arc(cx, cy, 90, 0, 7); c.clip(); fig(c, { kind: 'arendt', x: cx - 26, y: cy + 92, s: 0.42, dir: 1, armF: 0.9, elbF: 0.5, look: -0.1, lean: 0.1 }); fig(c, { kind: 'girl', x: cx + 30, y: cy + 92, s: 0.58, dir: -1, armF: 1.3, elbF: 0.4, look: 0.25 }); c.restore();
  });
}
function S4b6(g, L, t) {
  floorBand(g);
  practice(L, t, '二 · 说人话', 136.6, 144.6);
  const P = [[210, 'man', '冗余人力', { box: true, armF: 1.0, elbF: 0.9 }], [360, 'arendt', '毕业', {}], [510, 'suit', '优化', { brief: true }], [660, 'man', '数据波动', { lean: 0.18 }], [810, 'girl', '代价', { s: 1.2 }]];
  P.forEach(([x, k, w, o], i) => {
    const t0 = 140.8 + i * 0.5, fall = ease(seg(t, t0, t0 + 0.7)), look = 0.1 * sm(seg(t, t0 + 0.4, t0 + 0.9));
    fig(g, { kind: k, x, y: FLOOR, s: o.s ?? 0.76, dir: 1, look, ...o });
    if (fall < 1) { g.save(); g.globalAlpha = 1 - sm(seg(fall, 0.6, 1)); g.translate(x + 6 + fall * 30, 830 + fall * fall * 260); g.rotate(fall * 1.1);
      g.fillStyle = INK; g.fillRect(-64, -96, 128, 192); g.strokeStyle = GOLD_DK; g.lineWidth = 2; g.strokeRect(-58, -90, 116, 180);
      g.fillStyle = LINEN; g.textAlign = 'center'; g.textBaseline = 'middle'; const ch = [...w]; g.font = `900 ${ch.length > 2 ? 30 : 38}px ${SERIF}`;
      if (ch.length > 2) { g.fillText(ch.slice(0, 2).join(''), 0, -20); g.fillText(ch.slice(2).join(''), 0, 22); } else g.fillText(w, 0, 0); g.restore(); }
  });
}
function rGate2(g, x0, yF, t, st) {               // the lobby again: he cannot change the rule; he brings a chair
  const S = 0.62;
  g.save(); g.fillStyle = 'rgba(40,34,28,0.22)'; g.fillRect(x0 + 26, yF - 250, 112, 168); g.beginPath(); g.rect(x0 + 26, yF - 250, 112, 168); g.clip(); g.strokeStyle = 'rgba(80,70,60,0.55)'; g.lineWidth = 1.4;
  for (let i = 0; i < 26; i++) { const sx = x0 + 10 + ((i * 37) % 140), sy = yF - 260 + ((t * 420 + i * 61) % 200); g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx - 8, sy + 22); g.stroke(); } g.restore();
  g.strokeStyle = PROP; g.lineWidth = 6; g.strokeRect(x0 + 26, yF - 250, 112, 168); g.lineWidth = 3; g.beginPath(); g.moveTo(x0 + 82, yF - 250); g.lineTo(x0 + 82, yF - 82); g.stroke();
  g.save(); g.strokeStyle = INK; g.lineWidth = 2; for (const dx of [-40, 40]) { g.beginPath(); g.moveTo(x0 + 226 + dx, yF - RH); g.lineTo(x0 + 226 + dx, yF - 262); g.stroke(); } g.restore();
  sign(g, x0 + 226, yF - 238, 116, 52, '规定', { fs: 26, lines: true });
  g.fillStyle = PROP; g.fillRect(x0 + 216, yF - 102, 20, 102); g.fillRect(x0 + 206, yF - 116, 40, 18);
  g.strokeStyle = PROP; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0 + 220, yF - 104); g.lineTo(x0 + 166, yF - 98); g.moveTo(x0 + 230, yF - 104); g.lineTo(x0 + 250, yF - 60); g.stroke();
  // the wall phone
  g.fillStyle = INK; g.fillRect(x0 + 392, yF - 186, 18, 34);
  if (st.chair) chairP(g, st.chair[0], st.chair[1], S * 0.92, 1, PROP);
  fig(g, { kind: 'arendt', x: x0 + 118, y: yF, s: S, dir: 1, seat: st.momSeat, baby: true, armF: 0.95, elbF: 1.25, armB: 0.8, elbB: 1.3, look: st.momLook ?? 0.05, lean: 0.04 });
  if (st.chairHeld) chairP(g, st.chairHeld[0], st.chairHeld[1], S * 0.92, 1, PROP);
  fig(g, { kind: 'guard', cap: true, x: st.gx, y: yF, s: S, dir: st.gdir, flip: st.gflip ?? 1, reachF: st.guardF, upF: st.upF, reachB: st.guardB, walk: st.walk, wa: st.wa, look: st.guardLook ?? 0 });
}
function S4c6(g, L, t) {
  practice(L, t, '三 · 抬高一寸', 144.8, 153.0);
  const x0 = 420, yF = GY, sc = 1.7;
  const out = ease(seg(t, 146.4, 147.4)), back = ease(seg(t, 147.6, 148.8)), place = ease(seg(t, 148.8, 149.6)), sitd = ease(seg(t, 149.8, 150.6)), phone = ease(seg(t, 150.8, 151.4));
  const turn1 = sm(seg(t, 146.2, 146.5)), turn2 = sm(seg(t, 147.4, 147.7));
  let gx = x0 + 316; gx = lerp(gx, x0 + 420, out); gx = lerp(gx, x0 + 276, back); gx = lerp(gx, x0 + 300, phone) + (phone > 0 ? 0 : 0); if (phone > 0) gx = lerp(x0 + 276, x0 + 372, phone);
  const facing = t < 146.35 ? -1 : t < 147.55 ? 1 : t < 150.9 ? -1 : 1;
  const flip = (t > 146.2 && t < 146.5) ? Math.abs(Math.cos(turn1 * Math.PI)) : (t > 147.4 && t < 147.7) ? Math.abs(Math.cos(turn2 * Math.PI)) : 1;
  const carrying = t > 147.6 && t < 149.6;
  const st = {
    gx, gdir: facing, gflip: flip, walk: (out + back + phone) * 2.4, wa: Math.max(wav(out), wav(back), wav(phone)), guardLook: t < 146.2 ? 0.22 * appear(t, 145.2, 146.2, 0.3) : 0,
    guardF: carrying ? [gx - 34, yF - 104] : place > 0 && place < 1 ? [lerp(gx - 34, x0 + 186, place), yF - 100] : phone > 0.8 ? [x0 + 400, yF - 170] : [gx + facing * 16, yF - 92],
    guardB: phone > 0.8 ? [x0 + 396, yF - 214] : [gx - facing * 10, yF - 96], upF: false,
    chairHeld: carrying ? [gx - 46, yF - 46] : place > 0 && place < 1 ? [lerp(gx - 46, x0 + 174, place), lerp(yF - 46, yF, place)] : null,
    chair: place >= 1 ? [x0 + 112, yF] : null, momSeat: sitd, momLook: 0.05 + 0.12 * sm(seg(t, 150.4, 151.2)),
  };
  g.save(); cam(g, x0 + 210, 1030, sc);
  g.fillStyle = INK; g.fillRect(x0 - 40, flY(1) - 9, RW + 80, 18); g.fillRect(x0 - 6, flY(1), 12, RH); g.fillRect(x0 + RW - 6, flY(1), 12, RH); g.fillRect(x0 - 200, GY, RW + 400, 300);
  rGate2(g, x0, yF, t, st);
  g.restore();
}
function S4d6(g, L, t) {
  floorBand(g);
  practice(L, t, '四 · 守住清醒', 153.2, 166.2);
  const nod = () => { const n = ((t - 153.0) * 2 + 10) % 1; return -0.24 * Math.pow(Math.sin(Math.PI * n), 2); };
  const cross = sm(seg(t, 157.0, 157.8)), shake = 0.16 * Math.sin((t - 161.0) * 5) * appear(t, 161.0, 165.6, 0.4);
  grp(g, 0.72, (c) => {
    const x = 318, s = 1.32;
    const D = fig(c, { kind: 'suit', x, y: FLOOR, s, noDraw: true });
    fig(c, { kind: 'suit', x, y: FLOOR, s, dir: 1, col: PROP2, reachF: [lerp(x + 40, x + 6, cross), lerp(FLOOR - 150, D.chest[1] + 6, cross)], reachB: [lerp(x - 6, x + 14, cross), lerp(FLOOR - 140, D.chest[1] + 14, cross)], look: 0.02 + shake });
  });
  [180, 330, 480, 630].forEach((x, i) => { chairP(g, x - 4, FLOOR, 0.7 * 0.92, 1, PROP); fig(g, { kind: i === 2 ? 'arendt' : 'suit', x, y: FLOOR, s: 0.7, seat: 1, reachF: [x + 70, 944], reachB: [x + 60, 950], look: 0.05 + nod() }); });
  g.fillStyle = PROP; g.fillRect(200, 950, 560, 14); g.fillRect(220, 964, 12, FLOOR - 964); g.fillRect(730, 964, 12, FLOOR - 964);
  fig(g, { kind: 'suit', x: 860, y: FLOOR, s: 0.86, dir: -1, reachF: [800, 760], upF: true, armB: 0.3, elbB: -1.5, look: 0.06 });
}
// ------------------------------------------------------------------ coda: the same window
function counterCoda(t) {
  const u = t - 166.2, yc = GY - 80;
  const push = ease(seg(u, 0.6, 1.3)), back = ease(seg(u, 13.4, 14.2));
  const paperX = lerp(lerp(236, 168, push), 236, back);
  const up = ease(seg(u, 1.5, 2.25)), lower = ease(seg(u, 8.0, 9.0));
  const trem = Math.sin(t * 40) * 1.6 * sm(seg(u, 2.4, 2.8)) * (1 - sm(seg(u, 7.6, 8.0)));
  let handF = [188, lerp(yc - 12, yc - 98, up) + trem];
  handF = [lerp(handF[0], 172, lower), lerp(handF[1], yc - 12, lower)];
  const stampDown = u > 9.0;
  const wr = seg(u, 11.6, 13.2), wrote = u > 11.6;
  if (u > 9.0) { const toPen = ease(seg(u, 9.4, 10.2)); handF = [lerp(172, 196, toPen), lerp(yc - 12, yc - 18, toPen)]; }
  if (wr > 0 && wr < 1) handF = [184 + wr * 22 + Math.sin(u * 32) * 3, yc - 16 + Math.cos(u * 26) * 3];
  if (u >= 13.2) handF = [lerp(206, paperX + 30, sm(seg(u, 13.3, 13.5))), yc - 14];
  if (u >= 14.4) handF = [lerp(paperX + 30, 160, ease(seg(u, 14.4, 15.0))), yc - 20];
  let oldF = [252, yc - 48]; const ph = sm(seg(u, 0.5, 0.65)) * (1 - sm(seg(u, 1.3, 1.5))); oldF = [lerp(oldF[0], paperX + 52, ph), lerp(oldF[1], yc - 12, ph)];
  const take = sm(seg(u, 14.2, 14.5)), read = ease(seg(u, 14.6, 15.3));
  oldF = [lerp(oldF[0], paperX + 44, take * (1 - read)) + read * (268 - oldF[0]) * 0, lerp(oldF[1], yc - 12, take * (1 - read))];
  if (read > 0) oldF = [lerp(paperX + 44, 262, read), lerp(yc - 12, yc - 74, read)];
  const noteA = sm(seg(u, 11.7, 12.0));
  return { paperX, handF, handB: [178, yc - 6], oldF, mark: 0, sealA: 0, sealU: 0, noStamp: stampDown, pen: wrote && u < 13.3, stampProp: stampDown, note: noteA, noteHeld: read > 0.2,
    oldLook: lerp(lerp(-0.05, -0.22, read), 0.1, sm(seg(u, 15.4, 15.9))), slump: 0, clerkLook: lerp(lerp(-0.12, 0.14, sm(seg(u, 7.6, 8.4))), -0.2, sm(seg(u, 11.2, 11.6)) * (1 - sm(seg(u, 13.4, 13.8)))) };
}
function rCounter2(g, x0, yF, t, st) {
  const S = 0.6, yc = yF - 80;
  g.save(); g.strokeStyle = INK; g.lineWidth = 2; for (const dx of [-24, 24]) { g.beginPath(); g.moveTo(x0 + 214 + dx, yF - RH); g.lineTo(x0 + 214 + dx, yF - 262); g.stroke(); } g.restore();
  sign(g, x0 + 214, yF - 246, 82, 34, '受理', { fs: 20 });
  chairP(g, x0 + 124, yF, S * 0.92, 1, PROP);
  fig(g, { kind: 'clerk', x: x0 + 128, y: yF, s: S, seat: 1, glasses: true, stamp: !st.noStamp, pen: st.pen, reachF: st.handF, reachB: st.handB, look: st.clerkLook ?? -0.12 });
  g.fillStyle = INK; g.fillRect(x0 + 211, yF - 250, 6, 150); g.fillRect(x0 + 196, yF - 254, 36, 8); g.fillStyle = 'rgba(160,170,170,0.22)'; g.fillRect(x0 + 205, yF - 250, 18, 150);
  g.fillStyle = PROP; g.fillRect(x0 + 166, yc, 100, 80); g.fillRect(x0 + 160, yc - 8, 112, 10);
  if (st.stampProp) rubberStamp(g, x0 + 176, yc - 8, 0.1, INK);
  const px = st.paperX; g.fillStyle = PAPER; g.fillRect(px, yc - 14, 50, 6); g.strokeStyle = INK; g.lineWidth = 1.5; g.strokeRect(px, yc - 14, 50, 6);
  if (st.note > 0 && !st.noteHeld) { g.globalAlpha = st.note; g.fillStyle = '#F7E9B5'; g.fillRect(px + 8, yc - 18, 30, 4); g.globalAlpha = 1; }
  const V = fig(g, { kind: 'man', x: x0 + 286, y: yF, s: S, dir: -1, lean: 0.2, reachF: st.oldF, reachB: [x0 + 300, yF - 92], look: st.oldLook ?? 0, fedora: true });
  if (st.noteHeld) { g.save(); g.translate(V.handF[0] - 6, V.handF[1] - 20); g.rotate(-0.15); g.fillStyle = '#F7E9B5'; g.fillRect(-14, -18, 28, 36); g.strokeStyle = INK; g.lineWidth = 1.2; g.strokeRect(-14, -18, 28, 36); g.fillStyle = INK; for (let r = 0; r < 4; r++) g.fillRect(-9, -11 + r * 7, 16 + (r % 2) * 2, 1.6); g.restore(); }
}
function S5_6(g, L, t) {
  const z = ease(seg(t, 181.6, 184.2)), push = ease(seg(t, 184.2, 189.6)), endA = 1 - sm(seg(t, 189.4, 190.4));
  const sc = Math.exp(lerp(Math.log(1.9), Math.log(0.6), z)) * (1 + 0.04 * push), cx = lerp(210, 630, z), cy = lerp(1028, 650, z);
  const cs = counterCoda(t);
  const wake = { 0: 186.2, 1: 186.7, 3: 187.2, 5: 187.7, 7: 188.2 };
  if (endA > 0) grp(g, endA, (c) => {
    c.save(); cam(c, cx, cy, sc);
    building(c, t, { room: (gg, col, f, x0, yF) => { if (f === 0 && col === 0) { rCounter2(gg, x0, yF, t, cs); return; } bldStd(t, { sync: true, wake })(gg, col, f, x0, yF); }, dark: (col, f) => f === 0 ? 0 : 1 - sm(seg(t, 182.2 + ((col * 5 + f * 3) % 9) * 0.12, 182.8 + ((col * 5 + f * 3) % 9) * 0.12)) });
    const da = sm(seg(t, 171.0, 171.6)) * (1 - sm(seg(t, 181.4, 182.2))), wk = ease(seg(t, 171.5, 172.7)), turn = sm(seg(t, 172.7, 173.0));
    if (da > 0) grp(c, da * 0.9, (d) => fig(d, { kind: 'clerk', glasses: true, x: lerp(128, 344, wk), y: GY, s: 0.6, seat: 1 - sm(seg(t, 171.0, 171.5)), dir: turn > 0.5 ? -1 : 1, flip: turn > 0 && turn < 1 ? Math.abs(Math.cos(turn * Math.PI)) : 1, col: PROP, walk: wk * 3.2, wa: wav(wk), look: -0.1 }));
    c.restore();
  });
  const ec = sm(seg(t, 190.0, 191.0));
  if (ec > 0) grp(g, ec, (c) => { const bob = Math.sin(t * 1.6) * 8; rubberStamp(c, 540, 690 + bob, 1.0, INK); c.save(); c.strokeStyle = RED; c.lineWidth = 4; c.setLineDash([14, 12]); c.strokeRect(410, 790, 260, 260); c.restore(); });
}
function endCard6(g, t) {
  const a = sm(seg(t, 190.4, 191.4)); if (a <= 0) return;
  lab(g, '「没有人有服从的权利。」', 540, 1262, { a, size: 50, w: 900, c: IVORY });
  lab(g, '—— 汉娜·阿伦特', 540, 1338, { a: a * sm(seg(t, 190.7, 191.6)), size: 28, w: 500, f: SANS, c: IVORY2 });
  frl(g, '平庸之恶 · The Banality of Evil', 540, 1392, { a: a * sm(seg(t, 191.0, 191.8)), size: 30, c: GOLD_HI });
}
// ------------------------------------------------------------------ dispatcher
const END6 = 196.0;
const SCN6 = [[0, 17.8, S0], [17.8, 22.2, S0b], [22.2, 26.4, S1a6], [26.4, 30.4, S1d6], [30.4, 42.4, S1e6], [42.4, 48.2, S1f6],
  [48.2, 56.2, S2c6], [56.2, 64.4, S2d6], [64.4, 72.4, S2i6], [72.4, 76.4, S2p6], [76.4, 80.4, S2a6], [80.4, 84.4, S2q6a], [84.4, 92.4, S2q6b], [92.4, 98.2, S2k6],
  [98.2, 110.6, S3a6], [110.6, 118.6, S3b6], [118.6, 124.2, S3c6],
  [124.2, 128.2, S4x6], [128.2, 136.4, S4a6], [136.4, 144.6, S4b6], [144.6, 153.0, S4c6], [153.0, 166.2, S4d6], [166.2, 197, S5_6]];
BOBF = (t) => (t > 130.6 && t < 132.4) || (t > 170.4 && t < 171.6) ? 0 : t > 190.4 ? 0.3 : 1;
function drawScene6(i, gF, gL, t) {
  reset(gF); gF.clearRect(0, 0, W, H); reset(gL); gL.clearRect(0, 0, W, H);
  gF.save(); mirrorPath(gF, 0); gF.clip(); gL.save(); mirrorPath(gL, 0); gL.clip();
  SCN6[i][2](gF, gL, t);
  gF.restore(); gL.restore(); reset(gF); reset(gL);
}
function render6(t) {
  let k = 0; for (let i = 0; i < SCN6.length; i++) if (t >= SCN6[i][0]) k = i;
  drawScene6(k, FXg, LBg, t);
  let fx = FXc, lb = LBc;
  const D = 0.7, st = SCN6[k][0];
  if (k > 0 && t - st < D) {
    drawScene6(k - 1, FX2g, LB2g, t);
    const a = sm((t - st) / D);
    for (const [dst, A_, B_] of [[MIXg, FX2c, FXc], [MIX2g, LB2c, LBc]]) { reset(dst); dst.clearRect(0, 0, W, H); dst.globalAlpha = 1 - a; dst.drawImage(A_, 0, 0); dst.globalAlpha = a; dst.drawImage(B_, 0, 0); dst.globalAlpha = 1; }
    fx = MIXc; lb = MIX2c;
  }
  LAST = { fx, lb };
  reset(CPg); CPg.clearRect(0, 0, W, H); drawPit(CPg, t); drawChapter(CPg, t); drawCaption(CPg, t); titleCard(CPg, t, 18.6, 22.0); endCard6(CPg, t);
  const g = X; reset(g);
  g.drawImage(BGc, 0, 0); g.drawImage(fx, 0, 0); g.drawImage(lb, 0, 0); g.drawImage(CPc, 0, 0);
  post(g, t, { grain: 0.035, vig: 0.3 });
  const fb = sm(seg(t, 195.0, 196.0)); if (fb > 0) { g.save(); g.globalAlpha = fb; g.fillStyle = '#0b0806'; g.fillRect(0, 0, W, H); g.restore(); }
  const fi = 1 - sm(seg(t, 0, 0.5)); if (fi > 0) { g.save(); g.globalAlpha = fi; g.fillStyle = '#0b0806'; g.fillRect(0, 0, W, H); g.restore(); }
}
function overlap6(t) {
  render6(t);
  const a = LAST.fx.getContext('2d').getImageData(0, 300, W, 860).data, b = LAST.lb.getContext('2d').getImageData(0, 300, W, 860).data;
  let n = 0, x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let i = 3; i < a.length; i += 4) if (a[i] > 60 && b[i] > 60) { n++; const p = (i - 3) / 4, x = p % W, y = 300 + Math.floor(p / W); if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  return { t, n, box: n ? [x0, y0, x1, y1] : null };
}
window.FILM.render = render6; window.FILM.end = END6; window.FILM.overlap = overlap6;
