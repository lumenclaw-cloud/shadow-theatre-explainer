// =====================================================================  shadow-theatre engine · runtime
// The film (film.js) defines: CAPS, CHAPTERS, LABELS, KEEP, SCN, END, and optionally TITLE(g,t), ENDCARD(g,t), BOBF(t).
//   CAPS     = [[t0, t1, '字幕'], …]                 captions, ≤ 6.6 characters per second
//   CHAPTERS = [[t0, t1, '第一章', 'Kapitel I', '标题'], …]
//   SCN      = [[t0, t1, sceneFn], …]                 sceneFn(gFX, gLB, t) draws drawings on gFX and labels on gLB
//   END      = seconds; the picture fades in over 0–0.5 s and out over the last second
// Consecutive scenes cross-dissolve for DISSOLVE seconds (the previous scene keeps animating while it fades).
let DISSOLVE = 0.7, TITLE = null, ENDCARD = null, VIGNETTE = 0.3;
const SH = (fn, d) => (g, L, t) => fn(g, L, t - d);    // re-time a scene by d seconds (keep d a whole number of bars to keep its music)
function drawScene(i, gF, gL, t) {
  reset(gF); gF.clearRect(0, 0, W, H); reset(gL); gL.clearRect(0, 0, W, H);
  gF.save(); mirrorPath(gF, 0); gF.clip(); gL.save(); mirrorPath(gL, 0); gL.clip();
  SCN[i][2](gF, gL, t);
  gF.restore(); gL.restore(); reset(gF); reset(gL);
}
let LAST = { fx: FXc, lb: LBc };
function renderFrame(t) {
  let k = 0; for (let i = 0; i < SCN.length; i++) if (t >= SCN[i][0]) k = i;
  drawScene(k, FXg, LBg, t);
  let fx = FXc, lb = LBc; const st = SCN[k][0];
  if (k > 0 && t - st < DISSOLVE) {
    drawScene(k - 1, FX2g, LB2g, t);
    const a = sm((t - st) / DISSOLVE);
    for (const [dst, A_, B_] of [[MIXg, FX2c, FXc], [MIX2g, LB2c, LBc]]) { reset(dst); dst.clearRect(0, 0, W, H); dst.globalAlpha = 1 - a; dst.drawImage(A_, 0, 0); dst.globalAlpha = a; dst.drawImage(B_, 0, 0); dst.globalAlpha = 1; }
    fx = MIXc; lb = MIX2c;
  }
  LAST = { fx, lb };
  reset(CPg); CPg.clearRect(0, 0, W, H);
  if (THEME.pit) drawPit(CPg, t);
  drawChapter(CPg, t); drawCaption(CPg, t); if (TITLE) TITLE(CPg, t); if (ENDCARD) ENDCARD(CPg, t);
  const g = X; reset(g);
  g.drawImage(BGc, 0, 0); g.drawImage(fx, 0, 0); g.drawImage(lb, 0, 0); g.drawImage(CPc, 0, 0);
  post(g, t, { grain: 0.035, vig: VIGNETTE });
  const fb = sm(seg(t, END - 1.0, END)); if (fb > 0) { g.save(); g.globalAlpha = fb; g.fillStyle = '#0b0806'; g.fillRect(0, 0, W, H); g.restore(); }
  const fi = 1 - sm(seg(t, 0, 0.5)); if (fi > 0) { g.save(); g.globalAlpha = fi; g.fillStyle = '#0b0806'; g.fillRect(0, 0, W, H); g.restore(); }
}
// pixels (inside the screen) where a label sits on a drawing — the "text never overlaps animation" check
function overlapAt(t) {
  renderFrame(t);
  const a = LAST.fx.getContext('2d').getImageData(0, 300, W, 860).data, b = LAST.lb.getContext('2d').getImageData(0, 300, W, 860).data;
  let n = 0, x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let i = 3; i < a.length; i += 4) if (a[i] > 60 && b[i] > 60) { n++; const p = (i - 3) / 4, x = p % W, y = 300 + Math.floor(p / W); if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  return { t, n, box: n ? [x0, y0, x1, y1] : null };
}
window.FILM = {
  async init() {
    buildTextures(); BGc = FRAME_BUILD();
    const all = CAPS.map(c => c[2]).join('') + CHAPTERS.map(c => c[2] + c[4]).join('') + (typeof LABELS !== 'undefined' ? LABELS.join('') : '') + '0123456789%#,+→·×—「」？';
    for (const f of [SANS, SERIF]) for (const w of [400, 500, 700, 900]) await document.fonts.load(`${w} 46px ${f}`, all);
    const lat = (typeof LABELS !== 'undefined' ? LABELS.join(' ') : '') + ' ' + CHAPTERS.map(c => c[3]).join(' ') + ' 0123456789 V%.';
    await document.fonts.load(`400 40px "EB Garamond"`, lat); await document.fonts.load(`italic 400 40px "EB Garamond"`, lat);
    await document.fonts.ready; return true;
  },
  render: (t) => renderFrame(t), overlap: (t) => overlapAt(t), get end() { return END; },
  caps: () => CAPS,
  wraps: () => { const g = CPg; g.font = `700 44px ${SERIF}`; return CAPS.map(c => wrapCap(g, c[2], 800).join(' / ')); },
};
