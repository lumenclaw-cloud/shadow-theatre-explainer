// =====================================================================  shadow-theatre engine · core
// Deterministic canvas engine for 1080×1920 silhouette explainers. Everything is a pure function of time t (seconds),
// so any frame can be rendered in any order by any number of workers.
// Load order in index.html: core.js → frames.js → figures.js → props.js → (building.js) → runtime.js → film.js
const W = 1080, H = 1920;
const CV = document.getElementById('c');
const X = CV.getContext('2d');

// ------------------------------------------------------------------ math & easing
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const seg = (t, a, b) => clamp((t - a) / (b - a));                 // 0→1 across [a, b]
const sm = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
const easeIn = (x) => Math.pow(clamp(x), 3);
const appear = (t, t0, t1, f = 0.45) => sm(seg(t, t0, t0 + f)) * (1 - sm(seg(t, t1 - f, t1)));   // fade in at t0, out at t1
const pulse = (t, t0, d = 0.25) => { const u = (t - t0) / d; return u < 0 || u > 1 ? 0 : Math.sin(Math.PI * u); };
const wav = (u) => clamp(Math.sin(Math.PI * clamp(u)) * 3);         // walk amplitude: 0 at both ends of a move, 1 in the middle
const lblOut = (t, t1, f = 0.3) => 1 - sm(seg(t, t1 - f, t1));        // fade a label out before its scene ends
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const PERM = (() => { const r = mulberry32(99); const p = [...Array(256).keys()]; for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; } return p.concat(p); })();
const GRAD = (() => { const r = mulberry32(5); return Array.from({ length: 256 }, () => r()); })();
function vnoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, h = (i, j) => GRAD[PERM[(PERM[(i & 255)] + (j & 255)) & 511]];
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  return lerp(lerp(h(xi, yi), h(xi + 1, yi), u), lerp(h(xi, yi + 1), h(xi + 1, yi + 1), u), v);
}
function fbm(x, y, o = 4) { let s = 0, a = 0.5, f = 1, n = 0; for (let i = 0; i < o; i++) { s += a * vnoise(x * f, y * f); n += a; a *= 0.5; f *= 2.03; } return s / n; }
function mk(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function mixC(c1, c2, u) { const p = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; const a = p(c1), b = p(c2); u = clamp(u); return `rgb(${Math.round(lerp(a[0], b[0], u))},${Math.round(lerp(a[1], b[1], u))},${Math.round(lerp(a[2], b[2], u))})`; }
function shape(g, pts, close = true) { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); if (close) g.closePath(); }
function smoothShape(g, pts, close = true) {                         // Catmull-Rom through the points
  const n = pts.length; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
  const P = (i) => pts[close ? (i + n) % n : clamp(i, 0, n - 1)], last = close ? n : n - 1;
  for (let i = 0; i < last; i++) { const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2); g.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]); }
  if (close) g.closePath();
}

// ------------------------------------------------------------------ textures
const TEX = {};
function buildTextures() {
  { const s = 512, c = mk(s, s), g = c.getContext('2d'), id = g.createImageData(s, s);
    for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) { const v = fbm(x / 6, y / 40, 3) * 0.6 + fbm(x / 60, y / 60, 3) * 0.4, i = (y * s + x) * 4, k = 200 + (v - 0.5) * 90; id.data[i] = k; id.data[i + 1] = k; id.data[i + 2] = k; id.data[i + 3] = 255; }
    g.putImageData(id, 0, 0); TEX.paper = c; }
  TEX.grain = [];
  for (let f = 0; f < 6; f++) { const w = 360, h = 640, c = mk(w, h), g = c.getContext('2d'), id = g.createImageData(w, h), r = mulberry32(100 + f);
    for (let i = 0; i < w * h; i++) { const v = 128 + (r() + r() + r() - 1.5) * 90; id.data[i * 4] = v; id.data[i * 4 + 1] = v; id.data[i * 4 + 2] = v; id.data[i * 4 + 3] = 255; }
    g.putImageData(id, 0, 0); TEX.grain.push(c); }
}

// ------------------------------------------------------------------ palette, fonts, layout
const SANS = '"Noto Sans SC"', SERIF = '"Noto Serif SC"', EB = '"EB Garamond", "Noto Serif SC"';
const INK = '#17120E', INK2 = '#4A3E35', PROP = '#8E8170', PROP2 = '#B9AD97', LINEN = '#EEE2C6', PAPER = '#F6EFDF';
const GOLD = '#B08A3C', GOLD_HI = '#E6CB83', GOLD_DK = '#6B4F22', RED = '#B3261E', IVORY = '#F2E8D2', IVORY2 = '#C9BB9E';
const NIGHT = '#120D0A', VEL = '#6A1B14', VEL_DK = '#2A0907', AMBER = '#E9B65A';
// The screen (the lit area where the shadows play) and the caption line. Everything that matters stays above y≈1440:
// TikTok / Douyin / Reels cover the bottom ~25% (account, description, music) and a right-hand column of buttons.
const MX0 = 128, MX1 = 952, MY0 = 330, MY1 = 1140, MCX = 540, MCY = 735, FLOOR = 1062, CAPY = 1290;
let THEME = { cap: IVORY, capShadow: 'rgba(0,0,0,0.6)', capGlow: null, chapTop: GOLD_HI, chapMain: IVORY, chapLine: GOLD, pit: true };

// ------------------------------------------------------------------ layers
// FX = drawings inside the screen, LB = labels inside the screen, CP = captions/chapters/title cards outside it.
// Keeping labels on their own layer is what lets overlap() prove that no text sits on a drawing.
const FXc = mk(W, H), FXg = FXc.getContext('2d'), LBc = mk(W, H), LBg = LBc.getContext('2d'), CPc = mk(W, H), CPg = CPc.getContext('2d');
const FX2c = mk(W, H), FX2g = FX2c.getContext('2d'), LB2c = mk(W, H), LB2g = LB2c.getContext('2d');
const MIXc = mk(W, H), MIXg = MIXc.getContext('2d'), MIX2c = mk(W, H), MIX2g = MIX2c.getContext('2d');
const POOL = [mk(W, H), mk(W, H), mk(W, H), mk(W, H), mk(W, H)]; let poolDepth = 0;
const SEALc = mk(400, 400), DUMMYc = mk(W, H), DUMMY = DUMMYc.getContext('2d');
let BGc = null;
function reset(g) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.filter = 'none'; g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; g.setLineDash([]); }
function grp(g, a, fn) {      // draw a group opaque, then composite it at alpha a — overlapping shapes don't double-darken (max nesting: 5)
  if (a <= 0.003) return; if (a >= 0.997) { fn(g); return; }
  const c = POOL[poolDepth++], p = c.getContext('2d'); reset(p); p.clearRect(0, 0, W, H); p.setTransform(g.getTransform());
  fn(p); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha *= a; g.drawImage(c, 0, 0); g.restore(); poolDepth--;
}
function cam(g, cx, cy, sc, ox = MCX, oy = MCY) { g.translate(ox, oy); g.scale(sc, sc); g.translate(-cx, -cy); }   // world (cx,cy) → screen centre
const w2s = (C, p) => [MCX + (p[0] - C[0]) * C[2], MCY + (p[1] - C[1]) * C[2]];
const logZoom = (s0, s1, u) => Math.exp(lerp(Math.log(s0), Math.log(s1), u));

// ------------------------------------------------------------------ text
function lab(g, s, x, y, o = {}) {
  const a = o.a ?? 1; if (a <= 0.003) return;
  g.save(); g.globalAlpha *= a; g.font = `${o.it ? 'italic ' : ''}${o.w || 700} ${o.size || 34}px ${o.f || SERIF}`; g.textAlign = o.align || 'center'; g.textBaseline = 'middle';
  g.fillStyle = o.c || INK; g.fillText(s, x, y); g.restore();
}
const frl = (g, s, x, y, o = {}) => lab(g, s, x, y, { f: EB, w: 400, it: true, size: 30, c: GOLD_DK, ...o });   // italic foreign-language label
function wrapRaw(g, text, maxW) {
  const lines = []; let cur = ''; const noStart = '，。、：；！？”」）》』—…%';
  for (const ch of text) { const test = cur + ch; if (g.measureText(test).width > maxW && cur.length) { if (noStart.includes(ch)) { cur += ch; continue; } lines.push(cur); cur = ch; } else cur = test; }
  if (cur) lines.push(cur); return lines;
}
function wrapCN(g, text, maxW) {
  const naive = wrapRaw(g, text, maxW); if (naive.length < 2) return naive;
  const total = g.measureText(text).width, n = naive.length;
  for (let k = 0; k < 6; k++) { const bal = wrapRaw(g, text, Math.min(maxW, total / n * (1.02 + k * 0.04) + 10)); if (bal.length === n) return bal; }
  return naive;
}
// Two-line caption wrap: never splits a name or a phrase listed in KEEP, prefers breaking after punctuation, then balance.
function wrapCap(g, text, maxW) {
  if (g.measureText(text).width <= maxW) return [text];
  const keep = (typeof KEEP !== 'undefined' ? KEEP : []), chars = [...text], prot = new Array(chars.length + 1).fill(false);
  for (const k of keep) { let i = text.indexOf(k); while (i >= 0) { const a = [...text.slice(0, i)].length, n = [...k].length; for (let j = a + 1; j < a + n; j++) prot[j] = true; i = text.indexOf(k, i + 1); } }
  for (let j = 1; j < chars.length; j++) if (/[A-Za-z0-9$,.%]/.test(chars[j - 1]) && /[A-Za-z0-9$,.%]/.test(chars[j])) prot[j] = true;
  const noStart = '，。、：；！？”」）》—…', noEnd = '「《（“', punct = '，。：；！？—、';
  let best = null;
  for (let j = 1; j < chars.length; j++) {
    if (prot[j] || noStart.includes(chars[j]) || noEnd.includes(chars[j - 1])) continue;
    const a = chars.slice(0, j).join('').trimEnd(), b = chars.slice(j).join('').trimStart();
    const w1 = g.measureText(a).width, w2 = g.measureText(b).width; if (w1 > maxW || w2 > maxW) continue;
    const sc = Math.abs(w1 - w2) + (punct.includes(chars[j - 1]) ? 0 : (chars[j - 1] === ' ' || chars[j] === ' ') ? 260 : 520);
    if (!best || sc < best[0]) best = [sc, a, b];
  }
  return best ? [best[1], best[2]] : wrapCN(g, text, maxW);
}
function drawCaption(g, t) {
  for (const [t0, t1, text] of CAPS) {
    if (t < t0 || t > t1) continue;
    const a = sm(seg(t, t0, t0 + 0.4)) * (1 - sm(seg(t, t1 - 0.4, t1))), rise = (1 - easeOut(seg(t, t0, t0 + 0.7))) * 12;
    g.save(); g.font = `700 44px ${SERIF}`; const lines = wrapCap(g, text, 800), lh = 66, y0 = CAPY - (lines.length - 1) * lh / 2 + rise;
    if (THEME.capGlow) { g.globalAlpha = a * 0.7; const gr = g.createRadialGradient(540, CAPY, 20, 540, CAPY, 470); gr.addColorStop(0, THEME.capGlow); gr.addColorStop(1, 'rgba(247,241,228,0)'); g.fillStyle = gr; g.fillRect(40, CAPY - 140, 1000, 280); }
    g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = THEME.cap;
    if (THEME.capShadow) { g.shadowColor = THEME.capShadow; g.shadowBlur = 6; }
    lines.forEach((ln, i) => g.fillText(ln, 540, y0 + i * lh)); g.restore();
  }
}
function drawChapter(g, t) {
  for (const [t0, t1, num, foreign, title] of CHAPTERS) {
    if (t < t0 || t > t1) continue;
    const a = sm(seg(t, t0, t0 + 0.7)) * (1 - sm(seg(t, t1 - 0.5, t1))), dy = (1 - easeOut(seg(t, t0, t0 + 0.9))) * 10;
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `italic 400 27px ${EB}`; g.fillStyle = THEME.chapTop; g.fillText(foreign, 540, 214 + dy);
    g.font = `700 36px ${SERIF}`; g.fillStyle = THEME.chapMain; const s = `${num} · ${title}`, w = g.measureText(s).width; g.fillText(s, 540, 257 + dy);
    g.strokeStyle = THEME.chapLine; g.lineWidth = 1.4; g.beginPath(); g.moveTo(540 - w / 2 - 22, 257 + dy); g.lineTo(540 - w / 2 - 84, 257 + dy); g.moveTo(540 + w / 2 + 22, 257 + dy); g.lineTo(540 + w / 2 + 84, 257 + dy); g.stroke();
    g.fillStyle = THEME.chapLine; for (const sx of [-1, 1]) { g.save(); g.translate(540 + sx * (w / 2 + 92), 257 + dy); g.rotate(Math.PI / 4); g.fillRect(-4, -4, 8, 8); g.restore(); }
    g.restore();
  }
}
function post(g, t, opt = {}) {                                        // film grain + vignette
  const gi = Math.floor(t * 24) % TEX.grain.length;
  g.save(); g.globalAlpha = opt.grain ?? 0.035; g.globalCompositeOperation = 'overlay'; g.drawImage(TEX.grain[gi], 0, 0, W, H); g.restore();
  g.save(); const vg = g.createRadialGradient(W / 2, H * 0.46, H * 0.25, W / 2, H * 0.5, H * 0.72); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, `rgba(0,0,0,${opt.vig ?? 0.3})`); g.fillStyle = vg; g.fillRect(0, 0, W, H); g.restore();
}
