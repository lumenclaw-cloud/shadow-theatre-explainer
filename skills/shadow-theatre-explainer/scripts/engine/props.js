// =====================================================================  shadow-theatre engine · props
// Props are drawn in PROP/PROP2 (lighter = further from the screen), people in INK. Red is reserved for the thing the film
// is about (the borrowed desire, the stamp of compliance); gold for conscience / one's own choice.
function shapeR(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function floorBand(g, y = FLOOR) { g.save(); g.fillStyle = INK; g.fillRect(0, y, W, H - y); g.fillStyle = INK2; g.fillRect(0, y - 4, W, 4); g.restore(); }
function arrowLine(g, x0, y0, x1, y1, p, col = INK, w = 3, dash = null, head = 16) {
  if (p <= 0.003) return; const e = clamp(p), x = lerp(x0, x1, e), y = lerp(y0, y1, e);
  g.save(); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = w; g.lineCap = 'round'; if (dash) g.setLineDash(dash);
  g.beginPath(); g.moveTo(x0, y0); g.lineTo(x, y); g.stroke(); g.setLineDash([]);
  if (head > 0 && e > 0.6) { const an = Math.atan2(y1 - y0, x1 - x0); g.globalAlpha *= sm(seg(e, 0.6, 1)); g.beginPath(); g.moveTo(x, y); g.lineTo(x - Math.cos(an - 0.42) * head, y - Math.sin(an - 0.42) * head); g.lineTo(x - Math.cos(an + 0.42) * head, y - Math.sin(an + 0.42) * head); g.closePath(); g.fill(); }
  g.restore();
}
function seal(g, x, y, s, text, a = 1, rot = -0.03) {      // a red seal, white characters cut out (白文)
  if (a <= 0.003) return;
  g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.scale(s, s);
  const c = SEALc, p = c.getContext('2d'); reset(p); p.clearRect(0, 0, 400, 400);
  p.fillStyle = RED; p.beginPath(); p.roundRect(20, 20, 360, 360, 14); p.fill();
  p.globalCompositeOperation = 'destination-out'; p.fillStyle = '#000'; p.font = `900 150px ${SERIF}`; p.textAlign = 'center'; p.textBaseline = 'middle';
  const chs = [...text]; if (chs.length === 2) { p.fillText(chs[0], 200, 122); p.fillText(chs[1], 200, 282); } else { p.font = `900 140px ${SERIF}`; p.fillText(chs[0], 125, 124); p.fillText(chs[1], 125, 280); p.fillText(chs[2], 280, 124); p.fillText(chs[3], 280, 280); }
  p.lineWidth = 8; p.strokeStyle = '#000'; p.beginPath(); p.roundRect(40, 40, 320, 320, 8); p.stroke();
  const r = mulberry32(text.length * 31 + 7); for (let i = 0; i < 260; i++) { p.globalAlpha = 0.25 + r() * 0.5; p.beginPath(); p.arc(20 + r() * 360, 20 + r() * 360, 0.8 + r() * 3.2, 0, 7); p.fill(); }
  p.globalAlpha = 1; p.globalCompositeOperation = 'source-over';
  g.drawImage(c, 0, 0, 400, 400, -200, -200, 400, 400); g.restore();
}
function rubberStamp(g, x, y, s, col = INK) {                // the stamp itself: knob, neck, block, rubber
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col;
  g.beginPath(); g.ellipse(0, -250, 62, 50, 0, 0, 7); g.fill();
  g.beginPath(); g.moveTo(-26, -214); g.bezierCurveTo(-30, -160, -18, -130, -26, -96); g.lineTo(26, -96); g.bezierCurveTo(18, -130, 30, -160, 26, -214); g.closePath(); g.fill();
  g.fillRect(-120, -100, 240, 70); g.fillRect(-130, -34, 260, 30);
  g.restore();
}
function sign(g, x, y, w, h, text, o = {}) {               // a small board with characters
  g.save(); g.fillStyle = o.col || INK; g.fillRect(x - w / 2, y - h / 2, w, h);
  g.fillStyle = o.tc || LINEN; g.font = `900 ${o.fs || h * 0.42}px ${SERIF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, x, y - (o.lines ? h * 0.18 : 0));
  if (o.lines) { g.fillRect(x - w * 0.36, y + h * 0.14, w * 0.72, 3); g.fillRect(x - w * 0.36, y + h * 0.28, w * 0.56, 3); }
  g.restore();
}
function desk(g, x, y, w, col = INK, h = 92) { g.save(); g.fillStyle = col; g.fillRect(x, y - h, w, 12); g.fillRect(x + 6, y - h, 10, h); g.fillRect(x + w - 16, y - h, 10, h); g.restore(); }
function chairP(g, x, y, s = 1, dir = 1, col = INK) { g.save(); g.translate(x, y); g.scale(dir * s, s); g.fillStyle = col; g.fillRect(-34, -96, 62, 10); g.fillRect(-36, -190, 9, 190); g.fillRect(20, -90, 8, 90); g.fillRect(-36, -190, 18, 60); g.restore(); }
function monitor(g, x, y, s = 1, col = INK, scr = null) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.fillRect(-6, -40, 12, 40); g.fillRect(-26, -4, 52, 6); g.fillRect(-44, -110, 88, 72); if (scr) { g.fillStyle = scr; g.fillRect(-38, -104, 76, 60); } g.restore(); }
function gear(g, x, y, r, teeth, ang, col = INK, hole = true) {
  g.save(); g.translate(x, y); g.rotate(ang); g.fillStyle = col; g.beginPath();
  for (let i = 0; i < teeth * 2; i++) { const a0 = i / (teeth * 2) * Math.PI * 2, a1 = (i + 1) / (teeth * 2) * Math.PI * 2, rr = i % 2 ? r : r + r * 0.18; g.arc(0, 0, rr, a0, a1); }
  g.closePath(); g.fill();
  if (hole) { g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(0, 0, r * 0.22, 0, 7); g.fill(); for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; g.beginPath(); g.arc(Math.cos(a) * r * 0.58, Math.sin(a) * r * 0.58, r * 0.16, 0, 7); g.fill(); } }
  g.restore();
}
function balloon(g, x, y, r, o = {}) {
  const red = o.red ?? 0, gold = o.gold ?? 0, a = o.a ?? 1; if (a <= 0.003) return;
  g.save(); g.globalAlpha *= a;
  if (o.sx !== undefined) { g.strokeStyle = o.scol || INK2; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y + r * 1.2); g.quadraticCurveTo((x + o.sx) / 2 + (o.sway || 0) * 18, (y + r * 1.2 + o.sy) / 2, o.sx, o.sy); g.stroke(); }
  let col = INK; if (gold > 0) col = mixC(INK, '#B8913F', gold); if (red > 0) col = mixC(gold > 0 ? '#B8913F' : INK, RED, red);
  g.fillStyle = col; g.beginPath(); g.moveTo(x, y + r * 1.15); g.bezierCurveTo(x + r * 1.28, y + r * 0.62, x + r * 1.06, y - r * 1.04, x, y - r); g.bezierCurveTo(x - r * 1.06, y - r * 1.04, x - r * 1.28, y + r * 0.62, x, y + r * 1.15); g.fill();
  g.beginPath(); g.moveTo(x - 6, y + r * 1.24); g.lineTo(x + 6, y + r * 1.24); g.lineTo(x, y + r * 1.1); g.closePath(); g.fill();
  const hl = Math.max(red, gold); if (hl > 0) { g.globalAlpha *= hl * 0.5; g.fillStyle = '#FFE9DA'; g.beginPath(); g.ellipse(x - r * 0.38, y - r * 0.42, r * 0.17, r * 0.3, 0.5, 0, 7); g.fill(); }
  g.restore();
}
function shorten(a, b, d0, d1) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L; return [a[0] + ux * d0, a[1] + uy * d0, b[0] - ux * d1, b[1] - uy * d1]; }
function heart(g, x, y, s, col = RED) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.beginPath(); g.moveTo(0, 10); g.bezierCurveTo(-26, -8, -14, -30, 0, -16); g.bezierCurveTo(14, -30, 26, -8, 0, 10); g.fill(); g.restore(); }
function hangLamp(g, x, yTop, len = 86, col = INK, glow = 0) {
  g.save(); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 2; g.beginPath(); g.moveTo(x, yTop); g.lineTo(x, yTop + len); g.stroke();
  g.beginPath(); g.moveTo(x - 20, yTop + len + 18); g.lineTo(x + 20, yTop + len + 18); g.lineTo(x + 9, yTop + len - 2); g.lineTo(x - 9, yTop + len - 2); g.closePath(); g.fill();
  if (glow > 0.003) { g.globalAlpha = glow; const gr = g.createRadialGradient(x, yTop + len + 30, 4, x, yTop + len + 90, 170); gr.addColorStop(0, 'rgba(233,182,90,0.65)'); gr.addColorStop(1, 'rgba(233,182,90,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(x - 20, yTop + len + 18); g.lineTo(x + 20, yTop + len + 18); g.lineTo(x + 150, yTop + len + 210); g.lineTo(x - 150, yTop + len + 210); g.closePath(); g.fill(); }
  g.restore();
}
function banner(g, x, y, w, h, text, a = 1) {
  g.save(); g.globalAlpha *= a; const gr = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0); gr.addColorStop(0, GOLD_DK); gr.addColorStop(0.5, '#C9A04A'); gr.addColorStop(1, GOLD_DK);
  g.fillStyle = gr; g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x + w / 2, y); g.lineTo(x + w / 2, y + h); g.lineTo(x, y + h - 30); g.lineTo(x - w / 2, y + h); g.closePath(); g.fill();
  g.fillStyle = INK; g.fillRect(x - w / 2 - 12, y - 8, w + 24, 10);
  g.font = `900 52px ${SERIF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; [...text].forEach((c, i) => g.fillText(c, x, y + 62 + i * 70));
  g.restore();
}

// an infographic of people: n busts in a grid, the first k (in a shuffled order) turning `col` — for statistics like 65% / 92.5%
const GRID_ORDER = (() => { const r = mulberry32(404); const idx = [...Array(40).keys()]; for (let i = 39; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; } return idx; })();
function bustGrid(g, t, t0, k, o = {}) {
  const cols = o.cols ?? 8, rows = o.rows ?? 5, x0 = o.x0 ?? 239, y0 = o.y0 ?? 590, dx = o.dx ?? 86, dy = o.dy ?? 108, col = o.col ?? RED, step = o.step ?? 0.065;
  for (let i = 0; i < cols * rows; i++) {
    const c = i % cols, r = Math.floor(i / cols), x = x0 + c * dx, y = y0 + r * dy, rank = GRID_ORDER.indexOf(i % 40);
    const on = rank < k ? sm(seg(t, t0 + rank * step, t0 + 0.15 + rank * step)) : 0;
    let fill = mixC(INK, col, on);
    if (o.rest && rank >= k) fill = mixC(INK, o.rest[0], sm(seg(t, o.rest[1] + Math.hypot(c - (cols - 1) / 2, r - (rows - 1) / 2) / 4.3, o.rest[1] + 0.35 + Math.hypot(c - (cols - 1) / 2, r - (rows - 1) / 2) / 4.3)));
    const pop = 1 + 0.12 * pulse(t, t0 + rank * step, 0.3) * (rank < k ? 1 : 0);
    g.save(); g.translate(x, y); g.scale(pop, pop); bust(g, 0, 0, o.s ?? 0.62, 1, fill); g.restore();
  }
}
