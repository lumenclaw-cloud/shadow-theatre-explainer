// =====================================================================  《平庸之恶》 v3 — question · phenomena · the idea · its origin · objections · callback
// every scene is an earlier, tested scene re-timed by a whole number of bars (so its music moves with it)
const SH = (fn, d) => (g, L, t) => fn(g, L, t - d);
function S2f7(g, L, t) { grid40(g, L, t, 90.0, 37, '92.5%', null, 93.7); }
function S5_7(g, L, t) {
  const z = ease(seg(t, 175.6, 178.2)), push = ease(seg(t, 178.2, 192.2)), endA = 1 - sm(seg(t, 192.2, 193.0));
  const sc = Math.exp(lerp(Math.log(1.9), Math.log(0.6), z)) * (1 + 0.05 * push), cx = lerp(210, 630, z), cy = lerp(1028, 650, z);
  const cs = counterCoda(t + 6);
  const wake = { 0: 189.0, 1: 189.5, 3: 190.0, 5: 190.5, 7: 191.0 };
  if (endA > 0) grp(g, endA, (c) => {
    c.save(); cam(c, cx, cy, sc);
    building(c, t, { room: (gg, col, f, x0, yF) => { if (f === 0 && col === 0) { rCounter2(gg, x0, yF, t + 6, cs); return; } bldStd(t, { sync: true, wake })(gg, col, f, x0, yF); },
      dark: (col, f) => f === 0 ? 0 : 1 - sm(seg(t, 176.2 + ((col * 5 + f * 3) % 9) * 0.12, 176.8 + ((col * 5 + f * 3) % 9) * 0.12)) });
    const da = sm(seg(t, 165.0, 165.6)) * (1 - sm(seg(t, 175.4, 176.2))), wk = ease(seg(t, 165.5, 166.7)), turn = sm(seg(t, 166.7, 167.0));
    if (da > 0) grp(c, da * 0.9, (d) => fig(d, { kind: 'clerk', glasses: true, x: lerp(128, 344, wk), y: GY, s: 0.6, seat: 1 - sm(seg(t, 165.0, 165.5)), dir: turn > 0.5 ? -1 : 1, flip: turn > 0 && turn < 1 ? Math.abs(Math.cos(turn * Math.PI)) : 1, col: PROP, walk: wk * 3.2, wa: wav(wk), look: -0.1 }));
    c.restore();
  });
  const ec = sm(seg(t, 192.6, 193.6));
  if (ec > 0) grp(g, ec, (c) => { const bob = Math.sin(t * 1.6) * 8; rubberStamp(c, 540, 690 + bob, 1.0, INK); c.save(); c.strokeStyle = RED; c.lineWidth = 4; c.setLineDash([14, 12]); c.strokeRect(410, 790, 260, 260); c.restore(); });
}
function endCard7(g, t) {
  const a = sm(seg(t, 196.6, 197.6)); if (a <= 0) return;
  lab(g, '「没有人有服从的权利。」', 540, 1262, { a, size: 50, w: 900, c: IVORY });
  lab(g, '—— 汉娜·阿伦特', 540, 1338, { a: a * sm(seg(t, 196.9, 197.8)), size: 28, w: 500, f: SANS, c: IVORY2 });
  frl(g, '平庸之恶 · The Banality of Evil', 540, 1392, { a: a * sm(seg(t, 197.2, 198.0)), size: 30, c: GOLD_HI });
}
const END7 = 202.0;
const SCN7 = [[0, 17.8, S0], [17.8, 22.2, S0b],
  // I · nobody did anything wrong (v5 · 104.2–134.8, −82 s)
  [22.2, 26.7, SH(S3a, -82)], [26.7, 30.9, SH(S3b, -82)], [30.9, 35.1, SH(S3c, -82)], [35.1, 39.3, SH(S3d, -82)], [39.3, 52.8, SH(S3e, -82)],
  // II · what the banality of evil is
  [52.8, 58.2, SH(S1b, 26)], [58.2, 62.9, SH(S2a, -2)], [62.9, 67.9, SH(S2b, -2)], [67.9, 78.2, SH(S2g, -26)], [78.2, 85.7, SH(S2c6, 30)], [85.7, 89.9, S2e], [89.9, 93.7, S2f7], [93.7, 98.2, SH(S3e2, -36)],
  // III · the man in the glass booth (v6 · 22.2–48.4, +76 s)
  [98.2, 102.4, SH(S1a6, 76)], [102.4, 106.4, SH(S1d6, 76)], [106.4, 118.4, SH(S1e6, 76)], [118.4, 124.4, SH(S1f6, 76)],
  // IV · the other voices
  [124.4, 132.4, SH(S2i6, 60)], [132.4, 136.4, SH(S2p6, 60)], [136.4, 140.4, SH(S2q6a, 56)], [140.4, 148.4, SH(S2q6b, 56)], [148.4, 156.6, SH(S3a6, 46)], [156.6, 160.2, SH(S3b6, 46)],
  // coda
  [160.2, 203, S5_7]];
BOBF = (t) => (t > 44.0 && t < 52.6) || (t > 164.4 && t < 165.6) ? 0 : t > 196.6 ? 0.3 : 1;
function drawScene7(i, gF, gL, t) {
  reset(gF); gF.clearRect(0, 0, W, H); reset(gL); gL.clearRect(0, 0, W, H);
  gF.save(); mirrorPath(gF, 0); gF.clip(); gL.save(); mirrorPath(gL, 0); gL.clip();
  SCN7[i][2](gF, gL, t);
  gF.restore(); gL.restore(); reset(gF); reset(gL);
}
function render7(t) {
  let k = 0; for (let i = 0; i < SCN7.length; i++) if (t >= SCN7[i][0]) k = i;
  drawScene7(k, FXg, LBg, t);
  let fx = FXc, lb = LBc;
  const D = 0.7, st = SCN7[k][0];
  if (k > 0 && t - st < D) {
    drawScene7(k - 1, FX2g, LB2g, t);
    const a = sm((t - st) / D);
    for (const [dst, A_, B_] of [[MIXg, FX2c, FXc], [MIX2g, LB2c, LBc]]) { reset(dst); dst.clearRect(0, 0, W, H); dst.globalAlpha = 1 - a; dst.drawImage(A_, 0, 0); dst.globalAlpha = a; dst.drawImage(B_, 0, 0); dst.globalAlpha = 1; }
    fx = MIXc; lb = MIX2c;
  }
  LAST = { fx, lb };
  reset(CPg); CPg.clearRect(0, 0, W, H); drawPit(CPg, t); drawChapter(CPg, t); drawCaption(CPg, t); titleCard(CPg, t, 18.6, 22.0); endCard7(CPg, t);
  const g = X; reset(g);
  g.drawImage(BGc, 0, 0); g.drawImage(fx, 0, 0); g.drawImage(lb, 0, 0); g.drawImage(CPc, 0, 0);
  post(g, t, { grain: 0.035, vig: 0.3 });
  const fb = sm(seg(t, 201.0, 202.0)); if (fb > 0) { g.save(); g.globalAlpha = fb; g.fillStyle = '#0b0806'; g.fillRect(0, 0, W, H); g.restore(); }
  const fi = 1 - sm(seg(t, 0, 0.5)); if (fi > 0) { g.save(); g.globalAlpha = fi; g.fillStyle = '#0b0806'; g.fillRect(0, 0, W, H); g.restore(); }
}
function overlap7(t) {
  render7(t);
  const a = LAST.fx.getContext('2d').getImageData(0, 300, W, 860).data, b = LAST.lb.getContext('2d').getImageData(0, 300, W, 860).data;
  let n = 0, x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let i = 3; i < a.length; i += 4) if (a[i] > 60 && b[i] > 60) { n++; const p = (i - 3) / 4, x = p % W, y = 300 + Math.floor(p / W); if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  return { t, n, box: n ? [x0, y0, x1, y1] : null };
}
window.FILM.render = render7; window.FILM.end = END7; window.FILM.overlap = overlap7;
