// =====================================================================  shadow-theatre engine · building (optional set)
// A cross-section office block: 4 floors × 3 rooms (420×300 world units each) plus a single executive floor on top.
// It is the "machine" set: zoom into one room for a scene, pull back to see everyone doing the same thing, climb it floor by floor.
//   building(g, t, { room(g, col, floor, x0, yFloor) {...}, dark(col, floor) → 0..1, top(g) {...}, topDark })
// World: ground floor y = GY (1200); floor f has its floor at flY(f). Use cam(g, cx, cy, scale) to frame it,
// e.g. one room: cam(g, 210, 1028, 1.9); the whole block: cam(g, 630, 650, 0.6).
const RW = 420, RH = 300, GY = 1200;
const flY = (f) => GY - f * RH;
const R01 = mulberry32(77); const PHASE = Array.from({ length: 12 }, () => R01());
function stampHt(u) { u = ((u % 1) + 1) % 1; return u < 0.08 ? 0 : u < 0.55 ? ease((u - 0.08) / 0.47) : u < 0.86 ? 1 : 1 - easeIn((u - 0.86) / 0.14); }

// one office on an upper floor: a clerk at a desk, stamping
function rStamper(g, x0, yF, t, ph, o = {}) {
  const S = 0.55, h = o.hold !== undefined ? o.hold : stampHt(ph);
  hangLamp(g, x0 + 262, yF - RH, 86, INK, o.glow || 0);
  chairP(g, x0 + 146, yF, S * 0.92, 1, PROP);
  fig(g, { kind: 'clerk', x: x0 + 150, y: yF, s: S, seat: 1, stamp: true, reachF: [x0 + 214, lerp(yF - 82, yF - 150, h)], reachB: [x0 + 232, yF - 74], look: -0.14 + 0.1 * h });
  desk(g, x0 + 188, yF, 140, PROP, 70);
  g.fillStyle = PROP; g.fillRect(x0 + 270, yF - 96, 40, 26); g.fillRect(x0 + 274, yF - 104, 32, 8);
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
