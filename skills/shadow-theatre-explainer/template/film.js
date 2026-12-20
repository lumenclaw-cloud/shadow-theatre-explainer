// =====================================================================  template film — 24 s, shows every moving part
// Copy this file, keep the shape (script → chapters → scenes → SCN), replace the content.
// Timing grid: the score is 120 BPM 4/4 → 1 bar = 2.0 s, 1 beat = 0.5 s. Put every visual event that makes a sound on a beat.
useFrame('theatre');                      // or 'mirror'
// ------------------------------------------------------------------ script (≤ 6.6 characters / second; ~4 s per caption)
const CAPS = [
  [0.6, 3.8, '「上面决定的，我只管执行。」'],
  [4.0, 7.6, '说这句话的人，是坏人吗？'],
  [12.4, 17.6, '一位哲学家，给这种现象起了一个名字。'],
  [18.4, 23.0, '65%的普通人，一路按到了最后。'],
];
const CHAPTERS = [[12.2, 23.4, '第一章', 'Kapitel I', '一个名字']];
const LABELS = ['受理', '照办', 'Hannah Arendt', '1906 — 1975', '65%', '示例标题', 'An Example', '副标题'];
const KEEP = ['65%'];                     // phrases a caption line break must never split
// ------------------------------------------------------------------ scenes: fn(gFX, gLB, t) — drawings on gFX, labels on gLB
function sCounter(g, L, t) {              // a clerk stamps a form twice (2.5 s, 6.5 s): on the beat, with a stamp sound in the mix
  floorBand(g);
  const hit = (t0) => t < t0 - 0.6 ? 0 : t < t0 ? ease(seg(t, t0 - 0.6, t0 - 0.15)) * (1 - easeIn(seg(t, t0 - 0.15, t0))) : 0;
  const h = Math.max(hit(2.5), hit(6.5)), yc = 950;
  chairP(g, 300, FLOOR, 0.85 * 0.92, 1, PROP);
  fig(g, { kind: 'clerk', glasses: true, x: 304, y: FLOOR, s: 0.85, seat: 1, stamp: true, reachF: [392, lerp(yc - 22, yc - 140, h)], reachB: [380, yc - 10], look: -0.12 });
  g.fillStyle = PROP; g.fillRect(350, yc, 170, FLOOR - yc); g.fillRect(340, yc - 12, 190, 14);
  g.fillStyle = INK; g.fillRect(520, 640, 8, 290);                                   // the glass, edge-on
  sign(g, 524, 600, 110, 46, '受理', { fs: 26 });
  fig(g, { kind: 'man', fedora: true, x: 640, y: FLOOR, s: 0.85, dir: -1, lean: 0.2, reachF: [560, yc - 40], look: -0.3 * sm(seg(t, 3.0, 3.6)) });
  for (const t0 of [2.5, 6.5]) if (t > t0) seal(g, 440, 520, 0.22, '照办', appear(t, t0, t0 + 1.4, 0.15));
}
function sTitle(g, L, t) {                // the title: an object that carries the theme comes down on the beat (8.5 s)
  const dn = easeIn(seg(t, 7.9, 8.5)), up = ease(seg(t, 8.75, 9.6)), squash = pulse(t, 8.5, 0.22);
  seal(g, 540, 710, 0.95, '照办', sm(seg(t, 8.66, 8.84)) * (1 - sm(seg(t, 11.4, 12.2))));
  if (t < 9.7) { g.save(); g.translate(540, lerp(-80, 884, dn) - 1120 * up); g.scale(1 + 0.04 * squash, 1 - 0.05 * squash); rubberStamp(g, 0, 0, 1.5, INK); g.restore(); }
}
TITLE = (g, t) => {                       // title card on the apron, under the screen
  const a = appear(t, 8.6, 12.0, 0.7); if (a <= 0) return;
  lab(g, '示例标题', 540, 1258, { a, size: 88, w: 900, c: THEME.cap });
  frl(g, 'An Example', 540, 1334, { a: a * sm(seg(t, 8.9, 9.6)), size: 40, c: THEME.chapTop });
  lab(g, '副标题', 540, 1392, { a: a * sm(seg(t, 9.2, 9.9)), size: 28, w: 500, f: SANS, c: IVORY2 });
};
function sPortrait(g, L, t) {             // who: a medallion portrait, labels below it (faded in after the dissolve)
  medallion(g, 540, 640 + (1 - easeOut(seg(t, 11.6, 12.8))) * 30, 1, 1, t, { hair: 'bob', cig: true });
  lab(L, 'Hannah Arendt', 540, 966, { a: appear(t, 12.8, 18.2, 0.5), f: EB, w: 400, it: true, size: 48 });
  frl(L, '1906 — 1975', 540, 1014, { a: appear(t, 13.0, 18.2, 0.5) });
}
function sStat(g, L, t) {                 // a statistic as people: 26 of 40 turn red, one soft note each in the score
  bustGrid(g, t, 18.5, 26, { col: RED });
  lab(L, '65%', 540, 436, { a: sm(seg(t, 18.6, 19.2)) * lblOut(t, 24), size: 92, w: 900, c: RED, f: EB });
}
const SCN = [[0, 8.0, sCounter], [8.0, 12.0, sTitle], [12.0, 18.0, sPortrait], [18.0, 30, sStat]];
const END = 24.0;
BOBF = (t) => 1;                          // the pit band nods on the beat; return 0 where the music stops
