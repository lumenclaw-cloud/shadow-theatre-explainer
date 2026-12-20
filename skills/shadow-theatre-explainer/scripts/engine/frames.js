// =====================================================================  shadow-theatre engine · frames
// The frame is the film's costume: pick one whose period and culture match the subject.
//   'theatre' — a Weimar/Art Deco shadow theatre: velvet drapes, gilt proscenium, backlit linen screen, footlights, a pit band.
//   'mirror'  — an 18th-century French salon: damask wallpaper, a gilt arched mirror with rococo shells, wainscot.
// Add new frames the same way: a path() for the screen, a build() that returns the static background canvas, a THEME.
const WALL = '#E8DDC6', PAPER2 = '#EAE0CB', ARCH_Y = 470;
let SCREEN_PATH = null, FRAME_BUILD = null;
function mirrorPath(g, inset = 0) { SCREEN_PATH(g, inset); }      // the clip used for every scene
function theatrePath(g, inset = 0) { g.beginPath(); g.rect(MX0 - inset, MY0 - inset, MX1 - MX0 + 2 * inset, MY1 - MY0 + 2 * inset); }
function drape(g, x0, x1, top, bot, tieY, tieX, side) {          // a velvet drape gathered by a tie-back
  const n = 9, pts = [];
  g.save();
  const outline = new Path2D(); const edge = side < 0 ? x0 : x1, inner = side < 0 ? x1 : x0;
  outline.moveTo(edge, top); outline.lineTo(inner, top);
  outline.bezierCurveTo(inner, top + 300, tieX, tieY - 260, tieX, tieY);
  outline.bezierCurveTo(tieX, tieY + 120, inner + side * -10, bot - 200, inner - side * 30, bot);
  outline.lineTo(edge, bot); outline.closePath();
  g.clip(outline);
  const xa = x0 - 60, xb = x1 + 60;
  for (let i = 0; i <= 80; i++) {
    const u = i / 80, x = lerp(xa, xb, u), sh = 0.5 + 0.5 * Math.sin(u * n * Math.PI * 2 * (xb - xa) / (x1 - x0) + (side < 0 ? 0 : 1.3));
    g.fillStyle = mixC(VEL_DK, VEL, 0.2 + 0.8 * sh * sh); g.fillRect(x - 1, top, (xb - xa) / 80 + 2, bot - top);
  }
  const gr = g.createLinearGradient(0, top, 0, bot); gr.addColorStop(0, 'rgba(0,0,0,0.35)'); gr.addColorStop(0.5, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.55)'); g.fillStyle = gr; g.fillRect(xa, top, xb - xa, bot - top);
  g.restore();
  // tie-back: a gold cord and tassel
  g.save(); g.strokeStyle = GOLD; g.lineWidth = 5; g.beginPath(); g.moveTo(edge, tieY - 16); g.quadraticCurveTo((edge + tieX) / 2, tieY + 10, tieX + side * -6, tieY - 4); g.stroke();
  g.fillStyle = GOLD; g.beginPath(); g.arc(tieX + side * -4, tieY, 9, 0, 7); g.fill();
  g.beginPath(); g.moveTo(tieX + side * -4 - 10, tieY + 8); g.lineTo(tieX + side * -4 + 10, tieY + 8); g.lineTo(tieX + side * -4 + 14, tieY + 52); g.lineTo(tieX + side * -4 - 14, tieY + 52); g.closePath(); g.fill();
  g.strokeStyle = GOLD_DK; g.lineWidth = 1.2; for (let k = -10; k <= 10; k += 4) { g.beginPath(); g.moveTo(tieX + side * -4 + k * 0.8, tieY + 12); g.lineTo(tieX + side * -4 + k * 1.3, tieY + 52); g.stroke(); }
  g.restore();
}
function buildTheatre() {
  const c = mk(W, H), g = c.getContext('2d');
  g.fillStyle = NIGHT; g.fillRect(0, 0, W, H);
  const wall = g.createLinearGradient(0, 0, 0, H); wall.addColorStop(0, '#0E0A08'); wall.addColorStop(0.35, '#1B1410'); wall.addColorStop(0.75, '#140F0C'); wall.addColorStop(1, '#0A0706'); g.fillStyle = wall; g.fillRect(0, 0, W, H);
  // proscenium: lacquer with gilt deco lines, stepped pediment
  const P0 = MX0 - 48, P1 = MX1 + 48, PT = MY0 - 44, PB = MY1 + 44;
  g.save(); g.shadowColor = 'rgba(0,0,0,0.7)'; g.shadowBlur = 40; g.fillStyle = '#1F1813'; g.fillRect(P0, PT, P1 - P0, PB - PT); g.restore();
  const ped = [[200, 296], [200, 196], [232, 196], [232, 178], [272, 178], [272, 162], [808, 162], [808, 178], [848, 178], [848, 196], [880, 196], [880, 296]];
  g.fillStyle = '#1F1813'; shape(g, ped); g.fill();
  g.strokeStyle = GOLD; g.lineWidth = 2; shape(g, ped.map(([x, y]) => [x + (x < 540 ? 8 : -8), y + 8]), false); g.stroke();
  // sunburst behind the plaque
  g.save(); g.globalAlpha = 0.16; g.strokeStyle = GOLD_HI; g.lineWidth = 2; for (let i = 0; i <= 18; i++) { const a = Math.PI + i / 18 * Math.PI; g.beginPath(); g.moveTo(540 + Math.cos(a) * 30, 296 + Math.sin(a) * 30); g.lineTo(540 + Math.cos(a) * 128, 296 + Math.sin(a) * 128); g.stroke(); } g.restore();
  for (const [ins, col, lw] of [[10, GOLD, 2.5], [18, GOLD_DK, 1.5], [24, 'rgba(230,203,131,0.5)', 1]]) { g.strokeStyle = col; g.lineWidth = lw; g.strokeRect(P0 + ins, PT + ins, P1 - P0 - 2 * ins, PB - PT - 2 * ins); }
  // deco fluting on the pillars
  g.strokeStyle = 'rgba(176,138,60,0.35)'; g.lineWidth = 1.5; for (const x of [P0 + 30, P0 + 36, P1 - 36, P1 - 30]) { g.beginPath(); g.moveTo(x, PT + 60); g.lineTo(x, PB - 60); g.stroke(); }
  for (const x of [P0 + 33, P1 - 33]) for (const y of [PT + 44, PB - 44]) { g.save(); g.translate(x, y); g.rotate(Math.PI / 4); g.fillStyle = GOLD; g.fillRect(-5, -5, 10, 10); g.restore(); }
  // the linen screen, lit from behind
  theatrePath(g, 0); g.fillStyle = LINEN; g.fill();
  g.save(); theatrePath(g, 0); g.clip();
  const hot = g.createRadialGradient(540, 700, 60, 540, 735, 620); hot.addColorStop(0, 'rgba(255,248,230,0.75)'); hot.addColorStop(0.55, 'rgba(255,244,220,0.15)'); hot.addColorStop(1, 'rgba(120,96,60,0.32)'); g.fillStyle = hot; g.fillRect(0, 0, W, H);
  // weave
  g.globalAlpha = 0.05; g.fillStyle = '#6b5a40'; for (let y = MY0; y < MY1; y += 3) g.fillRect(MX0, y, MX1 - MX0, 1); for (let x = MX0; x < MX1; x += 3) g.fillRect(x, MY0, 1, MY1 - MY0);
  g.globalAlpha = 1;
  const nw = 270, nh = 480, nc = mk(nw, nh), ng = nc.getContext('2d'), id = ng.createImageData(nw, nh);
  for (let y = 0; y < nh; y++) for (let x = 0; x < nw; x++) { const v = fbm(x / 30 + 3, y / 30, 4), i = (y * nw + x) * 4; id.data[i] = 120; id.data[i + 1] = 100; id.data[i + 2] = 70; id.data[i + 3] = clamp((v - 0.55) * 3) * 30; }
  ng.putImageData(id, 0, 0); g.drawImage(nc, 0, 0, W, H);
  g.restore();
  g.strokeStyle = GOLD_DK; g.lineWidth = 3; theatrePath(g, 4); g.stroke(); g.strokeStyle = 'rgba(230,203,131,0.6)'; g.lineWidth = 1; theatrePath(g, 8); g.stroke();
  // footlights
  for (let i = 0; i < 9; i++) {
    const x = 180 + i * 90, y = MY1 + 30;
    const gl = g.createRadialGradient(x, y - 4, 2, x, y - 10, 70); gl.addColorStop(0, 'rgba(255,214,140,0.55)'); gl.addColorStop(1, 'rgba(255,214,140,0)'); g.fillStyle = gl; g.fillRect(x - 80, y - 90, 160, 100);
    const sh = g.createLinearGradient(x - 26, 0, x + 26, 0); sh.addColorStop(0, GOLD_DK); sh.addColorStop(0.5, GOLD_HI); sh.addColorStop(1, GOLD_DK); g.fillStyle = sh;
    g.beginPath(); g.ellipse(x, y + 6, 26, 14, 0, Math.PI, 2 * Math.PI); g.closePath(); g.fill();
  }
  // apron
  const ap = g.createLinearGradient(0, PB, 0, 1440); ap.addColorStop(0, '#221912'); ap.addColorStop(1, '#130E0B'); g.fillStyle = ap; g.fillRect(0, PB, W, 1440 - PB);
  g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 1; for (let k = -12; k <= 12; k++) { g.beginPath(); g.moveTo(540 + k * 46, PB); g.lineTo(540 + k * 120, 1440); g.stroke(); }
  const rail = g.createLinearGradient(0, 1436, 0, 1456); rail.addColorStop(0, GOLD_DK); rail.addColorStop(0.5, GOLD_HI); rail.addColorStop(1, GOLD_DK); g.fillStyle = rail; g.fillRect(0, 1438, W, 12);
  // pit
  const pit = g.createLinearGradient(0, 1450, 0, H); pit.addColorStop(0, '#0E0A08'); pit.addColorStop(1, '#050403'); g.fillStyle = pit; g.fillRect(0, 1450, W, H - 1450);
  // valance across the top: swags with a gold fringe
  const swag = new Path2D(); swag.moveTo(0, 0); swag.lineTo(W, 0); swag.lineTo(W, 118);
  for (let k = 5; k >= 0; k--) { const xa = k * 180, xb = xa + 180; swag.quadraticCurveTo((xa + xb) / 2, 168, xa, 118); }
  swag.closePath();
  g.save(); g.clip(swag); for (let i = 0; i <= 54; i++) { const u = i / 54, sh = 0.5 + 0.5 * Math.sin(u * 30 * Math.PI); g.fillStyle = mixC(VEL_DK, VEL, 0.2 + 0.8 * sh * sh); g.fillRect(u * W - 1, 0, W / 54 + 2, 170); }
  const vg2 = g.createLinearGradient(0, 0, 0, 170); vg2.addColorStop(0, 'rgba(0,0,0,0.5)'); vg2.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = vg2; g.fillRect(0, 0, W, 170); g.restore();
  g.strokeStyle = GOLD; g.lineWidth = 4; g.beginPath(); for (let k = 0; k < 6; k++) { const xa = k * 180, xb = xa + 180; g.moveTo(xa, 118); g.quadraticCurveTo((xa + xb) / 2, 168, xb, 118); } g.stroke();
  g.strokeStyle = 'rgba(176,138,60,0.6)'; g.lineWidth = 1.5; for (let k = 0; k < 6; k++) for (let j = 0; j <= 18; j++) { const u = j / 18, xa = k * 180, x = xa + u * 180, y = 118 + 50 * u * (1 - u) * 2 * 0.5 * 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 9); g.stroke(); }
  drape(g, 0, 132, 0, 1440, 1000, 64, -1); drape(g, 948, W, 0, 1440, 1000, 1016, 1);
  g.save(); g.globalAlpha = 0.08; g.globalCompositeOperation = 'multiply'; for (let y = 0; y < H; y += 512) for (let x = 0; x < W; x += 512) g.drawImage(TEX.paper, x, y); g.restore();
  return c;
}
// the pit band, nodding along (only when the music plays)
// the pit band, nodding on the beat (BOBF(t) = 0 silences them when the music stops)
const PIT = [[110, 'tuba'], [250, 'banjo'], [395, 'clar'], [540, 'tpt'], [690, 'sax'], [840, 'bass'], [975, 'drum']];
let BOBF = (t) => 1;
function drawPit(g, t) {
  const amt = BOBF(t), beat = t / 0.5;
  g.save();
  for (const [x, kind] of PIT) {
    const ph = Math.pow(Math.max(0, Math.cos(beat * Math.PI)), 6) * amt, y = 1640 + ph * 4;
    const gl = g.createRadialGradient(x + 40, 1590, 4, x + 40, 1600, 90); gl.addColorStop(0, 'rgba(233,182,90,0.20)'); gl.addColorStop(1, 'rgba(233,182,90,0)'); g.fillStyle = gl; g.fillRect(x - 60, 1500, 200, 200);
    g.fillStyle = '#030202'; g.strokeStyle = '#030202';
    g.beginPath(); g.ellipse(x, y - 52, 26, 30, 0, 0, 7); g.fill(); g.beginPath(); smoothShape(g, [[x - 60, y + 60], [x - 50, y - 8], [x - 20, y - 22], [x + 20, y - 22], [x + 50, y - 8], [x + 60, y + 60]]); g.fill();
    g.lineWidth = 4; g.beginPath(); g.moveTo(x + 40, 1600); g.lineTo(x + 40, 1690); g.stroke(); g.fillRect(x + 18, 1590, 48, 6);
    if (kind === 'tpt') { g.lineWidth = 6; g.beginPath(); g.moveTo(x + 18, y - 48); g.lineTo(x + 70, y - 70 - ph * 3); g.stroke(); g.beginPath(); g.moveTo(x + 66, y - 66); g.lineTo(x + 84, y - 92); g.lineTo(x + 92, y - 74); g.closePath(); g.fill(); }
    if (kind === 'banjo') { g.beginPath(); g.arc(x + 10, y + 8, 30, 0, 7); g.fill(); g.lineWidth = 6; g.beginPath(); g.moveTo(x + 10, y + 8); g.lineTo(x - 50, y - 70); g.stroke(); }
    if (kind === 'tuba') { g.beginPath(); g.ellipse(x + 30, y - 70, 34, 26, -0.4, 0, 7); g.fill(); }
    if (kind === 'bass') { g.lineWidth = 7; g.beginPath(); g.moveTo(x + 24, y + 30); g.lineTo(x + 30, y - 150); g.stroke(); g.beginPath(); g.arc(x + 30, y - 156, 9, 0, 7); g.fill(); }
    if (kind === 'sax') { g.lineWidth = 6; g.beginPath(); g.moveTo(x + 14, y - 40); g.quadraticCurveTo(x + 30, y + 20, x + 46, y - 6); g.stroke(); }
    if (kind === 'clar') { g.lineWidth = 6; g.beginPath(); g.moveTo(x + 16, y - 44); g.lineTo(x + 46, y + 10); g.stroke(); }
    if (kind === 'drum') { g.beginPath(); g.ellipse(x - 30, y - 10, 34, 10, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(x + 30, y - 66 + ph * 3, 30, 5, 0.1, 0, 7); g.fill(); }
  }
  g.restore();
}


function archPath(g, inset = 0) { g.beginPath(); g.moveTo(MX0 - inset, MY1 + inset); g.lineTo(MX0 - inset, ARCH_Y); g.ellipse(MCX, ARCH_Y, 412 + inset, 140 + inset, 0, Math.PI, 2 * Math.PI); g.lineTo(MX1 + inset, MY1 + inset); g.closePath(); }
function damask(g, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  for (const k of [1, -1]) { g.save(); g.scale(k, 1); g.beginPath(); g.moveTo(0, -60); g.bezierCurveTo(30, -50, 40, -20, 18, 0); g.bezierCurveTo(40, 20, 30, 50, 0, 62); g.bezierCurveTo(12, 40, 14, 20, 6, 0); g.bezierCurveTo(14, -20, 12, -40, 0, -60); g.fill(); g.beginPath(); g.arc(30, -32, 6, 0, 7); g.fill(); g.beginPath(); g.arc(30, 32, 6, 0, 7); g.fill(); g.restore(); }
  g.restore();
}
function shell(g, x, y, s) {                     // a rococo shell crest
  g.save(); g.translate(x, y); g.scale(s, s);
  const gr = g.createLinearGradient(-60, -40, 60, 20); gr.addColorStop(0, GOLD_DK); gr.addColorStop(0.45, GOLD_HI); gr.addColorStop(1, GOLD);
  g.fillStyle = gr; g.beginPath(); g.moveTo(-58, 18); g.bezierCurveTo(-64, -30, -30, -54, 0, -54); g.bezierCurveTo(30, -54, 64, -30, 58, 18); g.quadraticCurveTo(0, 6, -58, 18); g.fill();
  g.strokeStyle = GOLD_DK; g.lineWidth = 2; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(0, 12); g.quadraticCurveTo(i * 9, -20, i * 15, -46 + Math.abs(i) * 4); g.stroke(); }
  for (const k of [-1, 1]) { g.beginPath(); g.arc(k * 66, 16, 10, 0, 7); g.fillStyle = GOLD; g.fill(); g.stroke(); }
  g.restore();
}
function buildMirror() {
  const c = mk(W, H), g = c.getContext('2d');
  g.fillStyle = WALL; g.fillRect(0, 0, W, H);
  for (let x = 0; x < W; x += 90) { g.fillStyle = 'rgba(255,250,238,0.20)'; g.fillRect(x, 0, 44, 1440); g.fillStyle = 'rgba(120,95,60,0.04)'; g.fillRect(x + 44, 0, 2, 1440); }
  g.save(); g.globalAlpha = 0.055; g.fillStyle = '#8a6a3a'; for (let yy = 70, r = 0; yy < 1440; yy += 180, r++) for (let xx = (r % 2) * 90 + 45; xx < W + 90; xx += 180) damask(g, xx, yy, 0.9); g.restore();
  // dado rail and wainscot
  g.fillStyle = '#E0D3B8'; g.fillRect(0, 1440, W, H - 1440);
  const rail = g.createLinearGradient(0, 1428, 0, 1462); rail.addColorStop(0, '#CDBB97'); rail.addColorStop(0.4, '#F2E7CF'); rail.addColorStop(1, '#B9A57F'); g.fillStyle = rail; g.fillRect(0, 1428, W, 34);
  g.strokeStyle = 'rgba(120,95,60,0.35)'; g.lineWidth = 2; for (const [x0, x1] of [[60, 510], [570, 1020]]) { g.strokeRect(x0, 1510, x1 - x0, 330); g.strokeStyle = 'rgba(255,250,238,0.5)'; g.strokeRect(x0 + 3, 1513, x1 - x0, 330); g.strokeStyle = 'rgba(120,95,60,0.35)'; }
  g.save(); g.globalAlpha = 0.10; g.globalCompositeOperation = 'multiply'; for (let y = 0; y < H; y += 512) for (let x = 0; x < W; x += 512) g.drawImage(TEX.paper, x, y); g.restore();
  // frame: shadow, gilt body, beads
  g.save(); g.shadowColor = 'rgba(60,40,20,0.38)'; g.shadowBlur = 34; g.shadowOffsetY = 14; archPath(g, 30); g.fillStyle = GOLD_DK; g.fill(); g.restore();
  const gg = g.createLinearGradient(100, 300, 980, 1170); gg.addColorStop(0, GOLD_HI); gg.addColorStop(0.25, GOLD); gg.addColorStop(0.5, GOLD_HI); gg.addColorStop(0.75, GOLD_DK); gg.addColorStop(1, GOLD);
  archPath(g, 28); g.fillStyle = gg; g.fill();
  g.lineWidth = 2; g.strokeStyle = GOLD_DK; archPath(g, 28); g.stroke(); archPath(g, 17); g.stroke(); g.strokeStyle = 'rgba(255,240,200,0.7)'; archPath(g, 22); g.stroke();
  g.strokeStyle = GOLD_DK; g.lineWidth = 3; archPath(g, 7); g.stroke();
  shell(g, 540, 316, 0.62); shell(g, 540, 1176, 0.42);
  // glass
  archPath(g, 0); g.fillStyle = PAPER; g.fill();
  g.save(); archPath(g, 0); g.clip();
  const sv = g.createRadialGradient(540, 760, 260, 540, 760, 720); sv.addColorStop(0, 'rgba(150,135,110,0)'); sv.addColorStop(1, 'rgba(150,135,110,0.30)'); g.fillStyle = sv; g.fillRect(0, 0, W, H);
  const nw = 270, nh = 480, nc = mk(nw, nh), ng = nc.getContext('2d'), id = ng.createImageData(nw, nh);
  for (let y = 0; y < nh; y++) for (let x = 0; x < nw; x++) { const v = fbm(x / 26 + 3, y / 26, 4), i = (y * nw + x) * 4; id.data[i] = 125; id.data[i + 1] = 112; id.data[i + 2] = 92; id.data[i + 3] = clamp((v - 0.58) * 3.2) * 34; }
  ng.putImageData(id, 0, 0); g.drawImage(nc, 0, 0, W, H);
  g.restore();
  g.strokeStyle = 'rgba(255,245,215,0.7)'; g.lineWidth = 1.5; archPath(g, 1.5); g.stroke();
  return c;
}


function useFrame(name) {
  if (name === 'mirror') { SCREEN_PATH = archPath; FRAME_BUILD = buildMirror; THEME = { cap: INK, capShadow: null, capGlow: 'rgba(247,241,228,0.95)', chapTop: GOLD_DK, chapMain: INK, chapLine: GOLD, pit: false }; }
  else { SCREEN_PATH = theatrePath; FRAME_BUILD = buildTheatre; THEME = { cap: IVORY, capShadow: 'rgba(0,0,0,0.6)', capGlow: null, chapTop: GOLD_HI, chapMain: IVORY, chapLine: GOLD, pit: true }; }
}
useFrame('theatre');
