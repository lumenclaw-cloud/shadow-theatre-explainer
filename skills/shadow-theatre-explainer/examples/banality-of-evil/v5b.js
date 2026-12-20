// =====================================================================  the building · the hook · the title · chapter one
const RW = 420, RH = 300, GY = 1200;
const flY = (f) => GY - f * RH;
const R01 = mulberry32(77); const PHASE = Array.from({ length: 12 }, () => R01());
const LITT = [13.2, 12.7, 14.1, 13.6, 12.9, 14.4, 13.0, 13.9, 12.6];          // when the upper rooms light up (hook)
function stampHt(u) { u = ((u % 1) + 1) % 1; return u < 0.08 ? 0 : u < 0.55 ? ease((u - 0.08) / 0.47) : u < 0.86 ? 1 : 1 - easeIn((u - 0.86) / 0.14); }

function hangLamp(g, x, yTop, len = 86, col = INK, glow = 0) {
  g.save(); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 2; g.beginPath(); g.moveTo(x, yTop); g.lineTo(x, yTop + len); g.stroke();
  g.beginPath(); g.moveTo(x - 20, yTop + len + 18); g.lineTo(x + 20, yTop + len + 18); g.lineTo(x + 9, yTop + len - 2); g.lineTo(x - 9, yTop + len - 2); g.closePath(); g.fill();
  if (glow > 0.003) { g.globalAlpha = glow; const gr = g.createRadialGradient(x, yTop + len + 30, 4, x, yTop + len + 90, 170); gr.addColorStop(0, 'rgba(233,182,90,0.65)'); gr.addColorStop(1, 'rgba(233,182,90,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(x - 20, yTop + len + 18); g.lineTo(x + 20, yTop + len + 18); g.lineTo(x + 150, yTop + len + 210); g.lineTo(x - 150, yTop + len + 210); g.closePath(); g.fill(); }
  g.restore();
}
// one office on an upper floor: a clerk at a desk, stamping
function rStamper(g, x0, yF, t, ph, o = {}) {
  const S = 0.55, h = o.hold !== undefined ? o.hold : stampHt(ph);
  hangLamp(g, x0 + 262, yF - RH, 86, INK, o.glow || 0);
  chairP(g, x0 + 146, yF, S * 0.92, 1, PROP);
  fig(g, { kind: 'clerk', x: x0 + 150, y: yF, s: S, seat: 1, stamp: true, reachF: [x0 + 214, lerp(yF - 82, yF - 150, h)], reachB: [x0 + 232, yF - 74], look: -0.14 + 0.1 * h });
  desk(g, x0 + 188, yF, 140, PROP, 70);
  g.fillStyle = PROP; g.fillRect(x0 + 270, yF - 96, 40, 26); g.fillRect(x0 + 274, yF - 104, 32, 8);
}
// the ground-floor counter (hook and coda)
function rCounter(g, x0, yF, t, st) {
  const S = 0.6, yc = yF - 80;
  g.save(); g.strokeStyle = INK; g.lineWidth = 2; for (const dx of [-24, 24]) { g.beginPath(); g.moveTo(x0 + 214 + dx, yF - RH); g.lineTo(x0 + 214 + dx, yF - 262); g.stroke(); } g.restore();
  sign(g, x0 + 214, yF - 246, 82, 34, '受理', { fs: 20 });
  chairP(g, x0 + 124, yF, S * 0.92, 1, PROP);
  const C = fig(g, { kind: 'clerk', x: x0 + 128, y: yF, s: S, seat: 1, glasses: true, stamp: !st.noStamp, reachF: st.handF, reachB: st.handB, look: st.clerkLook ?? -0.12 });
  // glass partition (edge-on) with a slot above the counter
  g.fillStyle = INK; g.fillRect(x0 + 211, yF - 250, 6, 150); g.fillRect(x0 + 196, yF - 254, 36, 8);
  g.fillStyle = 'rgba(160,170,170,0.22)'; g.fillRect(x0 + 205, yF - 250, 18, 150);
  // counter
  g.fillStyle = PROP; g.fillRect(x0 + 166, yc, 100, 80); g.fillRect(x0 + 160, yc - 8, 112, 10);
  // the form
  const px = st.paperX; g.fillStyle = PAPER; g.fillRect(px, yc - 14, 50, 6); g.strokeStyle = INK; g.lineWidth = 1.5; g.strokeRect(px, yc - 14, 50, 6);
  if (st.mark > 0) { g.globalAlpha = st.mark; g.fillStyle = RED; g.fillRect(px + 16, yc - 14, 16, 6); g.globalAlpha = 1; }
  // the visitor
  const V = fig(g, { kind: 'man', x: x0 + 286, y: yF, s: S, dir: -1, lean: 0.2 + (st.slump || 0), reachF: st.oldF, reachB: [x0 + 300, yF - 92], look: st.oldLook ?? 0, fedora: true });
  if (st.sealA > 0) seal(g, x0 + 76, yF - 246 - 16 * easeOut(st.sealU), 0.17 * (0.8 + 0.2 * easeOut(st.sealU * 3)), '退回', st.sealA);
  return { C, V };
}
// the lobby turnstile and the rule
function rGate(g, x0, yF, t, st) {
  const S = 0.62;
  // a tall lobby window, rain outside
  g.save(); g.fillStyle = 'rgba(40,34,28,0.22)'; g.fillRect(x0 + 26, yF - 250, 112, 168);
  g.beginPath(); g.rect(x0 + 26, yF - 250, 112, 168); g.clip(); g.strokeStyle = 'rgba(80,70,60,0.55)'; g.lineWidth = 1.4;
  for (let i = 0; i < 26; i++) { const sx = x0 + 10 + ((i * 37) % 140), sy = yF - 260 + ((t * 420 + i * 61) % 200); g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx - 8, sy + 22); g.stroke(); }
  g.restore();
  g.strokeStyle = PROP; g.lineWidth = 6; g.strokeRect(x0 + 26, yF - 250, 112, 168); g.lineWidth = 3; g.beginPath(); g.moveTo(x0 + 82, yF - 250); g.lineTo(x0 + 82, yF - 82); g.stroke();
  // the rule, hanging
  g.save(); g.strokeStyle = INK; g.lineWidth = 2; for (const dx of [-40, 40]) { g.beginPath(); g.moveTo(x0 + 226 + dx, yF - RH); g.lineTo(x0 + 226 + dx, yF - 262); g.stroke(); } g.restore();
  sign(g, x0 + 226, yF - 238, 116, 52, '规定', { fs: 26, lines: true });
  // turnstile
  g.fillStyle = PROP; g.fillRect(x0 + 216, yF - 102, 20, 102); g.fillRect(x0 + 206, yF - 116, 40, 18);
  g.strokeStyle = PROP; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(x0 + 220, yF - 104); g.lineTo(x0 + 166, yF - 98); g.moveTo(x0 + 230, yF - 104); g.lineTo(x0 + 250, yF - 60); g.stroke();
  // mother and child
  fig(g, { kind: 'arendt', x: x0 + 118, y: yF, s: S, dir: 1, baby: true, armF: 0.95, elbF: 1.25, armB: 0.8, elbB: 1.3, look: st.momLook ?? 0.05, lean: 0.04 });
  // the guard
  fig(g, { kind: 'guard', cap: true, x: x0 + 316, y: yF, s: S, dir: -1, reachF: st.guardF, upF: true, armB: 0.35, elbB: -1.7, look: st.guardLook ?? 0 });
}
// the open-plan office: three of the same
function rOffice(g, x0, yF, t, st) {
  const S = 0.55, xs = [x0 + 34, x0 + 164, x0 + 294];
  xs.forEach((x, i) => {
    chairP(g, x - 2, yF, S * 0.92, 1, PROP);
    const typ = Math.sin(t * 13 + i * 2.1) * 3, mid = i === 1;
    let hf = [x + 56, yF - 76 + typ], hb = [x + 66, yF - 76 - typ];
    if (mid && st.click > 0) hf = [x + 56, yF - 76 - 22 * st.click];
    if (mid && st.shrug > 0) { hf = [lerp(hf[0], x + 32, st.shrug), lerp(hf[1], yF - 128, st.shrug)]; hb = [lerp(hb[0], x - 12, st.shrug), lerp(hb[1], yF - 124, st.shrug)]; }
    fig(g, { kind: i === 2 ? 'arendt' : 'suit', x, y: yF, s: S, seat: 1, reachF: hf, reachB: hb, upF: mid && st.shrug > 0.5, upB: mid && st.shrug > 0.5, look: mid ? -0.1 + 0.18 * st.shrug : -0.1 });
    desk(g, x + 40, yF, 72, PROP, 70);
    monitor(g, x + 92, yF - 70, 0.55, PROP, mid && st.flash > 0 ? mixC('#8E8170', '#B3261E', st.flash) : null);
  });
  if (st.env > 0 && st.env < 1) { const u = st.env, ex = lerp(x0 + 214, x0 + 470, u), ey = lerp(yF - 118, yF - 200, u) - Math.sin(u * Math.PI) * 50;
    g.save(); g.translate(ex, ey); g.rotate(u * 1.2); g.fillStyle = RED; g.fillRect(-18, -12, 36, 24); g.strokeStyle = LINEN; g.lineWidth = 2; g.beginPath(); g.moveTo(-18, -12); g.lineTo(0, 2); g.lineTo(18, -12); g.stroke(); g.restore(); }
}
// the top floor: nobody
function rTop(g, t, st) {
  const yF = flY(4), S = 0.66;
  // blinds
  g.fillStyle = PROP2; for (let i = 0; i < 9; i++) g.fillRect(860, yF - 246 + i * 16, 260, 7); g.strokeStyle = PROP; g.lineWidth = 6; g.strokeRect(856, yF - 250, 268, 150);
  // the clock
  const cx = 640, cy = yF - 214; g.save(); g.strokeStyle = INK; g.fillStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(cx, cy, 34, 0, 7); g.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.fillRect(cx + Math.cos(a) * 26 - 2, cy + Math.sin(a) * 26 - 2, 4, 4); }
  const sa = Math.floor(t) / 60 * Math.PI * 2 - Math.PI / 2; g.lineWidth = 2; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(sa) * 28, cy + Math.sin(sa) * 28); g.stroke();
  g.lineWidth = 4; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + 16, cy - 10); g.stroke(); g.restore();
  // the empty chair, still turning a little
  const sw = st.swivel ?? 0, sx = 1 - 0.35 * Math.abs(Math.sin(sw));
  g.save(); g.translate(230, yF); g.scale(sx, 1); g.fillStyle = INK;
  g.beginPath(); g.roundRect(-46, -232, 70, 150, 16); g.fill(); g.fillRect(-46, -92, 96, 16); g.fillRect(-6, -80, 12, 56); g.fillRect(-46, -26, 96, 8);
  for (const dx of [-44, 44]) { g.beginPath(); g.arc(dx, -10, 8, 0, 7); g.fill(); } g.fillRect(28, -122, 10, 34); g.fillRect(14, -126, 40, 8);
  g.restore();
  // the big desk, the stamp
  g.fillStyle = INK; g.fillRect(300, yF - 96, 260, 16); g.fillRect(310, yF - 96, 22, 96); g.fillRect(528, yF - 96, 22, 96); g.fillRect(360, yF - 80, 140, 40);
  rubberStamp(g, 470, yF - 96, 0.2, INK);
  g.fillStyle = PROP; g.fillRect(330, yF - 106, 60, 10);
}
function shellB(g, opt = {}) {                // slabs, walls, roof, ground
  g.save(); g.fillStyle = INK;
  for (let f = 0; f <= 5; f++) { const y = flY(f); g.fillRect(-30, y - 9, 1320, 18); }
  for (let f = 0; f < 4; f++) { const y0 = flY(f + 1), y1 = flY(f); for (const x of [420, 840]) g.fillRect(x - 6, y0, 12, y1 - y0); }
  g.fillRect(-30, flY(5), 26, GY - flY(5)); g.fillRect(1264, flY(5), 26, GY - flY(5));
  g.fillRect(-60, flY(5) - 30, 1380, 22); g.fillRect(40, flY(5) - 50, 1180, 22); g.fillRect(300, flY(5) - 68, 660, 20);
  g.fillRect(-400, GY, 2060, 500);
  g.restore();
}
function building(g, t, cfg) {
  for (let f = 0; f < 4; f++) for (let c = 0; c < 3; c++) {
    const x0 = c * RW, yF = flY(f), d = cfg.dark ? cfg.dark(c, f) : 0;
    if (d > 0.995) { g.fillStyle = 'rgba(16,12,9,0.8)'; g.fillRect(x0, yF - RH, RW, RH); continue; }
    cfg.room(g, c, f, x0, yF);
    if (d > 0.003) { g.fillStyle = `rgba(16,12,9,${0.8 * d})`; g.fillRect(x0, yF - RH, RW, RH); }
  }
  if (cfg.top) { cfg.top(g); const d = cfg.topDark ?? 0; if (d > 0.003) { g.fillStyle = `rgba(16,12,9,${0.88 * d})`; g.fillRect(0, flY(5), 1260, RH); } }
  else { g.fillStyle = 'rgba(16,12,9,0.88)'; g.fillRect(0, flY(5), 1260, RH); }
  shellB(g);
}
// state of the counter for a given moment (hook from T0 = 0, coda variant)
function counterState(t, T0, coda) {
  const x0 = 0, yF = GY, yc = yF - 80, u = t - T0;
  const push = ease(seg(u, 0.6, 1.3)), back = ease(seg(u, 2.9, 3.4));
  let paperX = lerp(x0 + 236, x0 + 168, push); if (!coda) paperX = lerp(paperX, x0 + 236, back);
  const up = ease(seg(u, 1.5, 2.25)), slam = easeIn(seg(u, 2.25, 2.5)), lift = ease(seg(u, 2.55, 3.0));
  let h = coda ? up : up * (1 - slam) + 0.35 * lift;
  const trem = coda ? Math.sin(t * 40) * 1.6 * sm(seg(u, 2.4, 2.8)) * (1 - sm(seg(u, 6.4, 6.9))) : 0;
  let handF = [x0 + 188, lerp(yc - 12, yc - 98, h) + trem];
  if (coda) { const lower = ease(seg(u, 6.4, 7.4)); handF = [lerp(handF[0], x0 + 150, lower), lerp(handF[1], yc - 30, lower)]; }
  let handB = [x0 + 178, yc - 6]; if (!coda) { const pb = sm(seg(u, 2.85, 2.95)) * (1 - sm(seg(u, 3.4, 3.6))); handB = [lerp(x0 + 178, paperX + 8, pb), yc - 10]; }
  let oldF = [x0 + 252, yc - 48];
  const ph = sm(seg(u, 0.5, 0.65)) * (1 - sm(seg(u, 1.3, 1.5))); oldF = [lerp(oldF[0], paperX + 52, ph), lerp(oldF[1], yc - 12, ph)];
  if (!coda) { const take = sm(seg(u, 3.3, 3.5)); oldF = [lerp(oldF[0], paperX + 46, take), lerp(oldF[1], yc - 12, take)]; }
  const mark = coda ? 0 : sm(seg(u, 2.48, 2.56));
  const sealU = seg(u, 2.5, 3.6), sealA = coda ? 0 : sm(seg(u, 2.48, 2.6)) * (1 - sm(seg(u, 3.3, 3.9)));
  const oldLook = coda ? lerp(-0.05, 0.08, sm(seg(u, 7.0, 7.8))) : -0.34 * sm(seg(u, 3.5, 4.2));
  const slump = coda ? 0 : 0.08 * sm(seg(u, 3.5, 4.2));
  const clerkLook = coda ? lerp(-0.12, 0.14, sm(seg(u, 6.8, 7.6))) : -0.12;
  return { paperX, handF, handB, oldF, mark, sealA, sealU, oldLook, slump, clerkLook };
}
// ------------------------------------------------------------------ S0 the hook
function S0(g, L, t) {
  const p1 = ease(seg(t, 3.9, 4.9)), p2 = ease(seg(t, 7.9, 8.9)), z = ease(seg(t, 12.0, 14.4)), push = ease(seg(t, 14.4, 17.8));
  const sc = Math.exp(lerp(Math.log(1.9), Math.log(0.6), z)) * (1 + 0.05 * push);
  const cx = lerp(lerp(lerp(210, 630, p1), 1050, p2), 630, z), cy = lerp(1028, 650, z);
  const cs = counterState(t, 0, false);
  const off = {
    click: sm(seg(t, 9.8, 9.95)) * (1 - sm(seg(t, 10.0, 10.15))), env: seg(t, 10.0, 11.1), flash: appear(t, 9.95, 10.9, 0.15), shrug: appear(t, 11.2, 13.2, 0.4),
  };
  const gate = { guardF: (() => { const r = ease(seg(t, 5.0, 5.5)) * (1 - ease(seg(t, 6.6, 7.0))); return [lerp(736, 664, r), lerp(1130, 988, r)]; })(), guardLook: 0.13 * Math.sin((t - 6.7) * 9) * appear(t, 6.7, 7.8, 0.15), momLook: 0.05 - 0.2 * sm(seg(t, 7.2, 7.8)) };
  const sync = sm(seg(t, 14.2, 15.0)), endDim = sm(seg(t, 17.0, 17.8));
  g.save(); cam(g, cx, cy, sc);
  building(g, t, {
    room: (gg, c, f, x0, yF) => {
      if (f === 0) { if (c === 0) rCounter(gg, x0, yF, t, cs); else if (c === 1) rGate(gg, x0, yF, t, gate); else rOffice(gg, x0, yF, t, off); return; }
      const i = (f - 1) * 3 + c, ph = Math.min(t, 17.0) + PHASE[i] * (1 - sync);
      rStamper(gg, x0, yF, t, ph);
    },
    dark: (c, f) => f === 0 ? 0.5 * endDim : (1 - sm(seg(t, LITT[(f - 1) * 3 + c], LITT[(f - 1) * 3 + c] + 0.35))) * (1 - 0) + 0.5 * endDim,
  });
  g.restore();
}
// ------------------------------------------------------------------ S0b the title: a stamp comes down
function S0b(g, L, t) {
  const dn = easeIn(seg(t, 17.9, 18.5)), up = ease(seg(t, 18.75, 19.65)), squash = pulse(t, 18.5, 0.22);
  const shake = Math.sin(t * 90) * 5 * (1 - seg(t, 18.5, 18.8)) * (t > 18.5 ? 1 : 0);
  const sealA = sm(seg(t, 18.66, 18.84)) * (1 - sm(seg(t, 21.4, 22.2)));
  g.save(); g.translate(shake, 0);
  seal(g, 540, 710, 0.95, '照办', sealA, -0.04);
  const y = lerp(-80, 884, dn) - 1120 * up;
  if (t < 19.7) { g.save(); g.translate(540, y); g.scale(1 + 0.04 * squash, 1 - 0.05 * squash); rubberStamp(g, 0, 0, 1.5, INK); g.restore(); }
  g.restore();
}
function titleCard(g, t, t0, t1) {
  const a = appear(t, t0, t1, 0.7); if (a <= 0) return;
  lab(g, '平庸之恶', 540, 1258, { a, size: 88, w: 900, c: IVORY });
  frl(g, 'The Banality of Evil', 540, 1334, { a: a * sm(seg(t, t0 + 0.3, t0 + 1.0)), size: 40, c: GOLD_HI });
  lab(g, '汉娜·阿伦特 · Hannah Arendt', 540, 1392, { a: a * sm(seg(t, t0 + 0.6, t0 + 1.3)), size: 28, w: 500, f: SANS, c: IVORY2 });
}
// ------------------------------------------------------------------ chapter one
function skyline(g, col = PROP2) {
  g.save(); g.fillStyle = col;
  g.fillRect(0, 980, W, 90); for (let x = 0; x < W; x += 34) g.fillRect(x, 966, 20, 16);
  g.beginPath(); g.moveTo(640, 980); g.lineTo(640, 900); g.lineTo(660, 880); g.lineTo(760, 880); g.lineTo(780, 900); g.lineTo(780, 980); g.fill();
  g.fillRect(668, 850, 84, 34); g.beginPath(); g.ellipse(710, 852, 50, 56, 0, Math.PI, 2 * Math.PI); g.fill(); g.fillRect(708, 776, 4, 24);
  g.fillRect(380, 820, 46, 160); g.beginPath(); g.moveTo(374, 822); g.lineTo(403, 770); g.lineTo(432, 822); g.fill();
  for (const [x, h] of [[230, 210], [262, 170], [880, 190], [910, 150]]) { g.beginPath(); g.ellipse(x, 980 - h / 2, 14, h / 2, 0, 0, 7); g.fill(); }
  for (const [x, w, h] of [[450, 90, 60], [520, 70, 90], [810, 60, 50], [150, 70, 70], [560, 60, 40]]) g.fillRect(x, 980 - h, w, h);
  g.restore();
}
function S1a(g, L, t) {
  g.save(); g.globalAlpha = 0.5; const sun = g.createRadialGradient(640, 830, 10, 640, 830, 220); sun.addColorStop(0, 'rgba(230,190,110,0.55)'); sun.addColorStop(1, 'rgba(230,190,110,0)'); g.fillStyle = sun; g.fillRect(300, 560, 700, 500); g.restore();
  skyline(g, PROP2);
  floorBand(g);
  const wk = seg(t, 22.3, 26.2), x = lerp(170, 470, ease(wk));
  fig(g, { kind: 'arendt', x, y: FLOOR, s: 0.95, dir: 1, walk: (x - 170) / 95, wa: wav(wk) * 0.9, folder: true, armF: 0.5 + 0.1 * Math.sin(t), elbF: 0.9 });
  frl(L, 'Jerusalem · 1961', 540, 430, { a: appear(t, 22.9, 26.8, 0.6), size: 40, c: GOLD_DK });
}
function bustA(g, x, y, s, col = INK) {                              // Arendt, in profile
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col;
  g.beginPath(); smoothShape(g, [[-150, 170], [-128, 70], [-70, 36], [-14, 22], [36, 28], [92, 60], [124, 170]]); g.fill();
  g.save(); g.translate(0, 26); g.scale(3.3, 3.3); g.beginPath(); smoothShape(g, HEAD); g.fill(); g.beginPath(); smoothShape(g, HAIR_A); g.fill(); g.beginPath(); g.ellipse(-20, -30, 9, 13, 0.3, 0, 7); g.fill(); g.restore();
  g.save(); g.globalCompositeOperation = 'destination-out'; g.strokeStyle = '#000'; g.lineWidth = 3; g.lineCap = 'round';
  g.beginPath(); g.moveTo(36, 50); g.quadraticCurveTo(4, 76, -8, 124); g.stroke(); g.beginPath(); g.moveTo(-50, 46); g.quadraticCurveTo(-26, 80, -8, 124); g.stroke();
  g.beginPath(); g.arc(-30, 96, 7, 0, 7); g.stroke(); g.restore();
  g.save(); g.translate(0, 26); g.scale(3.3, 3.3); g.beginPath(); for (let i = 0; i < 6; i++) { g.moveTo(-24 + i * 1.5, -58 + i * 6); g.arc(-25 + i * 0.6, -54 + i * 6, 5, -2.2, 1.2); } g.fill(); g.restore();
  g.beginPath(); smoothShape(g, [[60, 170], [74, 120], [96, 92], [124, 84], [140, 92], [134, 104], [112, 110], [100, 130], [96, 170]]); g.fill();
  g.lineWidth = 5; g.strokeStyle = col; g.lineCap = 'round'; g.beginPath(); g.moveTo(136, 90); g.lineTo(172, 70); g.stroke();
  g.restore();
}
function medallionA(g, x, y, s, a = 1, t = 0) {
  grp(g, a, (c) => {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.beginPath(); c.ellipse(0, 0, 190, 240, 0, 0, 7); c.fillStyle = '#F8F2E5'; c.fill();
    c.save(); c.beginPath(); c.ellipse(0, 0, 182, 232, 0, 0, 7); c.clip(); bustA(c, -14, 56, 1); smoke(c, 160, 122, t, 1, 1.1); c.restore();
    c.lineWidth = 12; c.strokeStyle = GOLD; c.beginPath(); c.ellipse(0, 0, 190, 240, 0, 0, 7); c.stroke();
    c.lineWidth = 2; c.strokeStyle = GOLD_DK; c.beginPath(); c.ellipse(0, 0, 198, 248, 0, 0, 7); c.stroke(); c.beginPath(); c.ellipse(0, 0, 183, 233, 0, 0, 7); c.stroke();
    c.fillStyle = GOLD; for (const k of [-1, 1]) { c.fillRect(-30, k * 252 - 7, 60, 14); c.fillRect(-18, k * 266 - 7, 36, 14); c.fillRect(-6, k * 280 - 7, 12, 14); }
    c.restore();
  });
}
function S1b(g, L, t) {
  const a = 1, rise = (1 - easeOut(seg(t, 26.4, 27.6))) * 30;
  medallionA(g, 540, 640 + rise, 1, a, t);
  lab(L, 'Hannah Arendt', 540, 966, { a: appear(t, 27.55, 31.2, 0.5), f: EB, w: 400, it: true, size: 48 });
  frl(L, '1906 — 1975', 540, 1014, { a: appear(t, 27.7, 31.2, 0.5) });
  frl(L, 'Berlin 1933 → Paris → New York 1941', 540, 1054, { a: appear(t, 28.4, 31.2, 0.5), size: 27, c: INK2 });
}
// the courtroom: the glass booth (left), the bench (centre), the press (right)
function booth(g, x0, x1, top, a = 1) {
  g.save(); g.globalAlpha *= a; g.fillStyle = 'rgba(150,165,165,0.16)'; g.fillRect(x0, top, x1 - x0, FLOOR - top);
  g.strokeStyle = INK; g.lineWidth = 7; g.strokeRect(x0, top, x1 - x0, FLOOR - top); g.lineWidth = 3; for (const x of [x0 + (x1 - x0) / 3, x0 + 2 * (x1 - x0) / 3]) { g.beginPath(); g.moveTo(x, top); g.lineTo(x, FLOOR); g.stroke(); }
  g.strokeStyle = 'rgba(255,255,255,0.45)'; g.lineWidth = 4; g.beginPath(); g.moveTo(x0 + 20, top + 60); g.lineTo(x0 + 70, top + 10); g.moveTo(x0 + 30, top + 100); g.lineTo(x0 + 100, top + 30); g.stroke();
  g.fillStyle = INK; g.fillRect(x0 - 8, top - 12, x1 - x0 + 16, 14);
  g.restore();
}
function bench(g) {
  g.save(); g.fillStyle = PROP;
  g.fillRect(490, 820, 250, FLOOR - 820); g.fillRect(476, 808, 278, 16);
  for (const x of [540, 615, 690]) bust(g, x, 812, 0.62, -1, PROP);
  g.strokeStyle = PROP; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(615, 600); g.lineTo(615, 516);
  for (const r of [16, 32, 48]) { g.moveTo(615 - r, 516); g.arc(615, 568 - 52 + 0, r, Math.PI, 0, true); } g.stroke(); g.beginPath(); g.moveTo(595, 610); g.lineTo(635, 610); g.stroke();
  g.restore();
}
function monster(g, x, y, s, a) {
  if (a <= 0.003) return;
  grp(g, a, (c) => {
    c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = INK2;
    c.beginPath(); smoothShape(c, [[-170, 0], [-190, -200], [-160, -330], [-90, -400], [-60, -470], [-40, -540], [0, -560], [50, -545], [80, -500], [120, -420], [190, -360], [230, -260], [200, 0]]); c.fill();
    for (const k of [-1, 1]) { c.beginPath(); c.moveTo(k * 30 + 10, -548); c.bezierCurveTo(k * 120, -560, k * 180, -600, k * 170 + 10, -680); c.bezierCurveTo(k * 150, -620, k * 110, -580, k * 50 + 10, -510); c.closePath(); c.fill(); }
    c.beginPath(); c.moveTo(150, -400); c.quadraticCurveTo(300, -470, 380, -560); c.lineTo(400, -540); c.quadraticCurveTo(330, -430, 190, -330); c.closePath(); c.fill();
    for (let i = 0; i < 4; i++) { const bx = 380 + i * 12, by = -560 + i * 10; c.beginPath(); c.moveTo(bx, by); c.lineTo(bx + 46 - i * 6, by - 40 + i * 22); c.lineTo(bx + 14, by + 8); c.closePath(); c.fill(); }
    c.globalCompositeOperation = 'destination-out';
    c.beginPath(); c.ellipse(60, -470, 22, 10, -0.3, 0, 7); c.fill();
    c.beginPath(); c.moveTo(20, -420); for (let i = 0; i <= 8; i++) c.lineTo(20 + i * 14, -420 + (i % 2 ? 22 : 0)); c.lineTo(132, -396); c.lineTo(20, -400); c.closePath(); c.fill();
    c.restore();
  });
}
function court(g, L, t, st) {
  bench(g);
  monster(g, 300, FLOOR, st.mon, st.monA);
  floorBand(g);
  // the press: Arendt with her notebook
  fig(g, { kind: 'arendt', x: 836, y: FLOOR, s: 0.8, seat: 1, dir: -1, folder: true, reachF: [760, 920], reachB: [770, 930], look: st.arLook ?? 0.05 });
  chairP(g, 842, FLOOR, 0.8 * 0.92, -1, PROP);
  // the booth and the man inside
  const E = st.stand > 0 ? null : null;
  const seatV = 1 - st.stand;
  if (st.manA > 0) grp(g, st.manA, (c) => {
    chairP(c, 296, FLOOR, 0.75 * 0.92 * (1 - 0.0), 1, PROP);
    fig(c, { kind: 'clerk', bald: true, x: 300, y: FLOOR, s: 0.75, seat: seatV, glasses: true, headset: true, reachF: st.handF, reachB: st.handB, look: st.look ?? -0.08 });
    c.fillStyle = PROP; c.fillRect(352, 940, 76, 10); c.fillRect(380, 950, 10, FLOOR - 950);
  });
  booth(g, 176, 440, 700);
}
function S1c(g, L, t) {
  court(g, L, t, { mon: 0, monA: 0, stand: 0, manA: 1, handF: [372, 926 + Math.sin(t * 2) * 2], handB: [380, 932], look: -0.12 });
  lab(L, 'Adolf Eichmann', 308, 640, { a: appear(t, 31.4, 35.4, 0.5), f: EB, w: 400, it: true, size: 36 });
  frl(L, 'The New Yorker', 820, 708, { a: appear(t, 32.0, 35.4, 0.5), size: 30, c: INK2 });
}
function boxcar(g, x, y, col = INK) {
  g.save(); g.fillStyle = col; g.fillRect(x, y - 96, 168, 78); g.fillRect(x - 4, y - 100, 176, 8);
  g.fillRect(x + 166, y - 46, 14, 6);
  for (const dx of [30, 138]) { g.beginPath(); g.arc(x + dx, y - 12, 13, 0, 7); g.fill(); }
  g.globalCompositeOperation = 'destination-out'; g.fillRect(x + 66, y - 86, 3, 60); g.fillRect(x + 100, y - 86, 3, 60); g.fillRect(x + 14, y - 82, 24, 8);
  g.restore();
}
function S1d(g, L, t) {
  // the timetable
  const a = sm(seg(t, 35.0, 35.6));
  g.save(); g.fillStyle = PAPER; g.strokeStyle = INK; g.lineWidth = 3; g.fillRect(200, 400, 680, 400); g.strokeRect(200, 400, 680, 400);
  g.fillStyle = INK; g.font = `700 30px ${EB}`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('FAHRPLAN', 230, 440);
  g.lineWidth = 1.5; for (let r = 0; r < 7; r++) { const y = 480 + r * 44; g.beginPath(); g.moveTo(220, y); g.lineTo(860, y); g.stroke(); }
  for (const x of [330, 470, 610, 750]) { g.beginPath(); g.moveTo(x, 470); g.lineTo(x, 790); g.stroke(); }
  const rr = mulberry32(9); for (let r = 0; r < 7; r++) for (let k = 0; k < 5; k++) { const x0 = 232 + k * 140; g.fillRect(x0, 492 + r * 44 + 8, 30 + rr() * 50, 5); }
  const hits = [36.0, 37.0, 38.0, 38.5];
  hits.forEach((h, i) => { if (t > h) seal(g, 790 - (i % 2) * 140, 524 + i * 70, 0.12, '照办', sm(seg(t, h, h + 0.06)), -0.06 + i * 0.04); });
  g.restore();
  // the arm with the stamp
  let nx = 0, ny = 0, hh = 1; for (const [i, h] of hits.entries()) { if (t > h - 0.7 && t < h + 0.3) { nx = 790 - (i % 2) * 140; ny = 524 + i * 70; hh = t < h ? 1 - easeIn(seg(t, h - 0.25, h)) : ease(seg(t, h + 0.05, h + 0.3)); } }
  if (nx === 0) { nx = 760; ny = 560; }
  const sx = nx + 0, sy = ny - 30 - hh * 110;
  g.save(); g.fillStyle = INK; g.fillRect(sx - 22, 300, 44, sy - 300 - 40); g.fillStyle = PROP; g.fillRect(sx - 24, sy - 70, 48, 10); g.fillStyle = INK;
  g.beginPath(); g.ellipse(sx, sy - 44, 24, 20, 0, 0, 7); g.fill(); g.restore(); rubberStamp(g, sx, sy + 22, 0.3, INK);
  // the train
  g.save(); g.fillStyle = INK; g.fillRect(0, 1046, W, 6); for (let x = 0; x < W; x += 28) g.fillRect(x - ((t * 160) % 28), 1052, 14, 10); g.restore();
  floorBand(g, 1062);
  for (let k = 0; k < 9; k++) { const x = 760 + (t - 35.2) * 150 - k * 186; if (x > -200 && x < W) boxcar(g, x, 1046); }
}
function S1e(g, L, t) {
  const grow = ease(seg(t, 39.5, 41.3)), shrink = ease(seg(t, 43.0, 44.3));
  const mon = lerp(0.2, 1.0, grow) * lerp(1, 0.22, shrink), monA = sm(seg(t, 39.4, 40.0)) * (1 - sm(seg(t, 43.6, 44.4)));
  const stand = ease(seg(t, 51.5, 52.3));
  // puppet jerks on the beat (51.4 – 55.3)
  const pj = t > 52.0 ? Math.pow(Math.abs(Math.sin((t - 52.0) * Math.PI)), 0.5) : 0, pa = sm(seg(t, 51.8, 52.4)) * (1 - sm(seg(t, 55.0, 55.4)));
  let handF = [372, 926 + Math.sin(t * 2) * 2], handB = [380, 932];
  const gl = appear(t, 44.6, 45.8, 0.3); handF = [lerp(handF[0], 330, gl), lerp(handF[1], 846, gl)];
  if (stand > 0) { handF = [lerp(handF[0], 350 + pj * 6 * pa, stand), lerp(handF[1], lerp(930, 820, pj * pa), stand)]; handB = [lerp(handB[0], 270, stand), lerp(handB[1], lerp(930, 860, (1 - pj) * pa), stand)]; }
  court(g, L, t, { mon, monA, stand, manA: 1, handF, handB, look: -0.08 + 0.1 * shrink * (1 - stand) - 0.06 * pj * pa, arLook: 0.05 + 0.1 * grow * (1 - shrink) });
  // officialese: paper slips streaming out (47.4 – 51.2)
  for (let i = 0; i < 12; i++) {
    const t0 = 47.6 + i * 0.28, u = seg(t, t0, t0 + 2.4); if (u <= 0 || u >= 1) continue;
    const a = sm(seg(u, 0, 0.08)) * (1 - sm(seg(u, 0.75, 1)));
    const x = lerp(330, 560 + (i % 4) * 70, easeOut(u)), y = lerp(790, 470 + (i % 3) * 60, easeOut(u)) + Math.sin(u * 6 + i) * 10;
    g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(Math.sin(u * 5 + i) * 0.5); g.fillStyle = INK; g.fillRect(-26, -16, 52, 32); g.fillStyle = LINEN; for (let r = 0; r < 3; r++) g.fillRect(-18, -9 + r * 8, 28 + (r % 2) * 8, 2.5); g.restore();
  }
  lab(L, '公文用语', 260, 428, { a: appear(t, 47.8, 51.3, 0.4), size: 34 });
  frl(L, 'Amtssprache', 260, 472, { a: appear(t, 48.0, 51.3, 0.4), size: 32 });
  // the strings
  if (pa > 0) {
    const C = fig(g, { kind: 'clerk', x: 300, y: FLOOR, s: 0.75, seat: 1 - stand, reachF: handF, reachB: handB, look: -0.08 - 0.06 * pj * pa, noDraw: true });
    const bx = 300 + Math.sin(t * Math.PI) * 10 * pj, by = 380 + 10 * pj;
    g.save(); g.globalAlpha = pa; g.strokeStyle = INK; g.lineWidth = 1.6;
    for (const p of [C.handF, C.handB, C.top]) { g.beginPath(); g.moveTo(bx + (p[0] - 300) * 0.4, by); g.lineTo(p[0], p[1]); g.stroke(); }
    g.fillStyle = INK; g.fillRect(bx - 70, by - 6, 140, 12); g.fillRect(bx - 6, by - 50, 12, 70); g.restore();
  }
}
function S1f(g, L, t) {
  floorBand(g);
  // the desk, the typewriter, the lamp, the ashtray
  const S = 0.85;
  chairP(g, 352, FLOOR, S * 0.92, 1, PROP);
  const k = (i) => Math.max(0, Math.sin(t * 15 + i * 1.7)) * 8;
  fig(g, { kind: 'arendt', x: 356, y: FLOOR, s: S, seat: 1, reachF: [470, 932 - k(0)], reachB: [486, 936 - k(1)], look: -0.08 });
  desk(g, 420, FLOOR, 260, PROP, 108);
  g.save(); g.fillStyle = INK; g.fillRect(452, 916, 120, 38); g.beginPath(); g.moveTo(452, 916); g.lineTo(470, 896); g.lineTo(566, 896); g.lineTo(572, 916); g.fill(); g.fillRect(450, 880, 128, 16);
  const pp = seg(t, 55.6, 59.6); g.fillStyle = PAPER; g.strokeStyle = INK; g.lineWidth = 2; g.fillRect(470, 880 - 40 - pp * 70, 90, 40 + pp * 70); g.strokeRect(470, 880 - 40 - pp * 70, 90, 40 + pp * 70);
  g.fillStyle = INK; const lines = Math.floor(pp * 9); for (let i = 0; i < lines; i++) g.fillRect(478, 880 - 40 - pp * 70 + 8 + i * 9, 50 + ((i * 17) % 24), 2.5);
  g.restore();
  g.fillStyle = PROP; g.fillRect(630, 944, 30, 8); smoke(g, 650, 940, t, 1, 0.8);
  g.save(); g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(600, 952); g.lineTo(612, 830); g.lineTo(560, 790); g.stroke(); g.fillStyle = INK; g.beginPath(); g.moveTo(540, 800); g.lineTo(580, 770); g.lineTo(592, 800); g.closePath(); g.fill(); g.restore();
  lab(L, 'Eichmann in Jerusalem', 540, 470, { a: appear(t, 56.2, 60.6, 0.5), f: EB, w: 400, it: true, size: 44 });
  frl(L, 'A Report on the Banality of Evil · 1963', 540, 522, { a: appear(t, 56.6, 60.6, 0.5), size: 28, c: INK2 });
}
