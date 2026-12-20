// =====================================================================  《英雄之旅》 The Hero's Journey — Joseph Campbell, 1949
// Arc: question (a cinema) → phenomena in passing (web novel · talent show · game) → story × idea: I Campbell's five years of reading
// → the monomyth named; II/III the map walked by film heroes (Lucas as the hinge) → IV other voices → callback in the same cinema.
// Timing grid: 120 BPM 4/4 → 1 bar = 2.0 s. Accent: GOLD = the journey and what the hero brings back (path, boon, the light at home).
useFrame('theatre');
// ------------------------------------------------------------------ script
const CAPS = [
  [0.8, 4.6, '「开头五分钟，我就猜到结局了。」'],
  [4.8, 8.6, '「又是天选之子，又是白胡子导师。」'],
  [8.8, 12.4, '「最后，他一定会回来。」'],
  [12.6, 16.2, '可到了那一刻，他还是哭了。'],
  [16.4, 20.6, '明知是套路，为什么我们还是会被打动？'],
  [26.4, 29.8, '网文里，废柴少年总会逆袭。'],
  [30.4, 33.8, '选秀里，总有导师为你转身。'],
  [34.4, 39.6, '游戏里，你从新手村出发，打完BOSS，回城。'],
  [40.5, 44.3, '这个套路，有人快一百年前就发现了。'],
  [44.5, 48.9, '1929年，股市崩盘，25岁的坎贝尔找不到工作。'],
  [49.2, 52.8, '他在伍德斯托克租了间小屋。'],
  [53.0, 56.6, '每天读九个小时，一读就是五年。'],
  [56.9, 61.7, '王子离开王宫，水手漂泊十年，先知被鲸鱼吞下——'],
  [61.9, 65.5, '他以为会读到一千个不同的故事。'],
  [65.7, 69.5, '结果，是同一个故事，换了一千张脸。'],
  [70.3, 74.1, '1949年，他把它写成了《千面英雄》。'],
  [74.3, 79.1, '英雄离开日常，闯入奇境，赢得胜利——再带着恩赐回来。'],
  [79.3, 83.3, '他叫它「单一神话」。后来，人们叫它英雄之旅。'],
  [84.6, 89.8, '七十年代，卢卡斯被《星球大战》的剧本卡住，读到了这本书。'],
  [90.4, 94.8, '第一站，召唤：一封信、一只白兔、一段求救的影像。'],
  [95.0, 98.6, '英雄的第一反应，往往是：「我不行。」'],
  [98.8, 102.2, '这时，导师出现了——通常是个白胡子老头。'],
  [102.4, 105.8, '或者，一只老乌龟。'],
  [106.4, 111.4, '吞下药丸，冲进9¾站台——跨过门槛，就回不去了。'],
  [112.4, 117.8, '最深处，英雄要「死」一次：甘道夫坠入深渊，尼奥倒在走廊。'],
  [118.0, 121.6, '死去的，是旧的那个自己。'],
  [122.4, 127.4, '阿宝打开神龙秘籍：一片空白，只照出他自己。'],
  [128.4, 132.0, '最容易被忘掉的一步，是回来。'],
  [132.2, 136.0, '辛巴回到荣耀石，佛陀回到人间讲法。'],
  [136.4, 141.4, '英雄之旅不是打怪升级，是变成另一个人，再回来。'],
  [142.4, 147.0, '1985年，迪士尼的沃格勒把它写成7页备忘录，传遍好莱坞。'],
  [147.2, 150.6, '地图，从此变成了公式。'],
  [150.8, 155.8, '民俗学家批评：他只挑合身的故事，不合身的，就剪掉。'],
  [156.4, 161.6, '他的学生默多克回忆，坎贝尔对她说：女人不必踏上旅程——'],
  [161.8, 165.6, '「她就是人们要抵达的地方。」'],
  [165.8, 169.4, '可如果，她也想出发呢？'],
  [170.6, 174.0, '「最后，他一定会回——」'],
  [174.4, 177.8, '爸：这周回家吗？'],
  [180.4, 184.0, '明知是套路，为什么还会被打动？'],
  [184.2, 189.2, '因为那条路，我们都在走：离开，跌倒，变成另一个人。'],
  [189.4, 193.8, '它不是唯一的故事；英雄，也不必人人屠龙。'],
  [194.0, 197.4, '他回了一个字：「回。」'],
  [197.6, 201.6, '这一次，你要带回去的，是什么？'],
];
const CHAPTERS = [
  [40.3, 83.5, '第一章', 'Chapter I', '一千张脸'],
  [84.3, 111.5, '第二章', 'Chapter II', '启程'],
  [112.3, 141.5, '第三章', 'Chapter III', '死一次，再回来'],
  [142.3, 169.5, '第四章', 'Chapter IV', '另一种声音'],
];
CAPS.forEach(c => { if (c[0] >= 26) { c[0] += 2; c[1] += 2; } }); CHAPTERS.forEach(c => { c[0] += 2; c[1] += 2; });
const LABELS = ['英雄之旅', "The Hero's Journey", '约瑟夫·坎贝尔 ·《千面英雄》· 1949', '日常世界', '未知之地', 'Known World', 'The Unknown',
  '废柴少年，一路逆袭', '第1章 被退婚', '第2章 捡到神秘戒指', '第3章 白胡子老爷爷', '第99章 打脸', '第1287章 我，回来了', '连载中', '新手村', 'BOSS', '回城',
  '1929', 'New York', 'SOUP', 'Woodstock, New York', '1930', '1931', '1932', '1933', '1934', '佛陀 · 印度', '奥德修斯 · 希腊', '约拿 · 希伯来',
  'THE HERO', 'WITH A', 'THOUSAND', 'FACES', 'JOSEPH CAMPBELL', '启程', '启蒙', '归来', 'Departure', 'Initiation', 'Return', '单一神话', 'Monomyth',
  'a word borrowed from James Joyce', 'George Lucas', '1970s', '召唤', 'The Call', '拒绝', 'Refusal', '导师', 'The Mentor', '门槛', 'The Threshold',
  '磨难', 'The Ordeal', '恩赐', 'The Boon', 'The Return', '9¾', '1985', 'A Practical Guide to “The Hero with a Thousand Faces”', 'THE END', 'EXIT',
  '爸', '这周回家吗？', '回。', '「我们以为会孤身一人，', '却将与整个世界同在。」', '—— 约瑟夫·坎贝尔《千面英雄》'];
const KEEP = ['坎贝尔', '伍德斯托克', '《千面英雄》', '「单一神话」', '《星球大战》', '9¾站台', '白胡子老头', '白胡子导师', '神龙秘籍', '荣耀石', '默多克',
  '沃格勒', '7页备忘录', '「我不行。」', '「回。」', '甘道夫', '英雄之旅', '一千张脸', '新手村', '25岁', '1929年', '1985年', '1949年', '「死」', '天选之子', '另一个人'];
// ------------------------------------------------------------------ the frame: a movie palace (marquee bulbs, the audience in the pit)
const BULBS = []; for (let x = 152; x <= 930; x += 38.9) BULBS.push(x);
FRAME_BUILD = function () {
  const c = buildTheatre(), g = c.getContext('2d');
  for (const x of BULBS) { g.fillStyle = '#2C2114'; g.beginPath(); g.arc(x, 308, 8.5, 0, 7); g.fill(); g.strokeStyle = GOLD_DK; g.lineWidth = 1.5; g.stroke(); }
  return c;
};
drawPit = function (g, t) {
  const amt = BOBF(t), beat = Math.floor(t * 2 + 1e-6);
  BULBS.forEach((x, i) => {
    const on = amt * ((i + beat) % 3 === 0 ? 1 : 0.2) + (1 - amt) * 0.12;
    const gl = g.createRadialGradient(x, 308, 2, x, 308, 30); gl.addColorStop(0, `rgba(255,214,140,${0.6 * on})`); gl.addColorStop(1, 'rgba(255,214,140,0)');
    g.fillStyle = gl; g.fillRect(x - 30, 278, 60, 60); g.fillStyle = mixC('#4A3820', '#FFF0C8', on); g.beginPath(); g.arc(x, 308, 6, 0, 7); g.fill();
  });
  for (let r = 0; r < 3; r++) {
    const y = 1566 + r * 122, off = r % 2 ? 62 : 0;
    for (let x = -10 + off; x < W + 70; x += 124) {
      g.fillStyle = '#050303'; g.beginPath(); g.ellipse(x, y, 30, 36, 0, 0, 7); g.fill();
      g.beginPath(); smoothShape(g, [[x - 64, y + 124], [x - 54, y + 46], [x - 20, y + 28], [x + 20, y + 28], [x + 54, y + 46], [x + 64, y + 124]]); g.fill();
      g.strokeStyle = 'rgba(233,182,90,0.15)'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 30, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
    }
  }
};
BOBF = (t) => { t = t < 28 ? t : t - 2; return BOBF0(t); };
const BOBF0 = (t) => ((t > 116.3 && t < 118.0) || (t > 173.7 && t < 175.9) || t > 210.5) ? 0 : 1;
// ------------------------------------------------------------------ helpers
const cpt = (cx, cy, r, a) => [cx + r * Math.sin(a), cy - r * Math.cos(a)];            // a: radians clockwise from 12 o'clock
const TAU = Math.PI * 2;
function goldArc(g, cx, cy, r, a0, a1, w = 8, a = 1) {
  if (a <= 0.003 || a1 <= a0) return;
  g.save(); g.globalAlpha *= a; g.strokeStyle = GOLD; g.lineWidth = w; g.lineCap = 'round'; g.shadowColor = 'rgba(230,203,131,0.95)'; g.shadowBlur = 16;
  g.beginPath(); g.arc(cx, cy, r, -Math.PI / 2 + a0, -Math.PI / 2 + a1); g.stroke(); g.restore();
}
function glow(g, x, y, r, a = 1, col = '230,203,131') {
  if (a <= 0.003) return; const gr = g.createRadialGradient(x, y, 2, x, y, r); gr.addColorStop(0, `rgba(${col},${0.85 * a})`); gr.addColorStop(1, `rgba(${col},0)`);
  g.save(); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore();
}
function wash(g, a, col = '40,29,20') { if (a <= 0.003) return; g.fillStyle = `rgba(${col},${a})`; g.fillRect(MX0, MY0, MX1 - MX0, MY1 - MY0); }
function pops(t, t0, d = 0.35) { return easeOut(seg(t, t0, t0 + d)); }
function popGrp(g, t, t0, x, y, fn) { const u = pops(t, t0); if (u <= 0) return; grp(g, sm(seg(t, t0, t0 + 0.2)), (c) => { c.save(); c.translate(x, y); c.scale(0.82 + 0.18 * u + 0.06 * pulse(t, t0 + 0.2, 0.3), 0.82 + 0.18 * u + 0.06 * pulse(t, t0 + 0.2, 0.3)); c.translate(-x, -y); fn(c); c.restore(); }); }
// a robed elder: beard (length), hat 'point' | 'hood', staff, belt hilt
function elder(g, o) {
  const S = o.s, d = o.dir ?? 1, col = o.col || INK, sx = o.x;
  const rf = o.reachF || (o.staff ? [sx + 46 * d * S, o.y - 168 * S] : undefined);
  const out = fig(g, { kind: 'toga', ...o, hat: undefined, reachF: rf });
  g.save(); g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round';
  if (o.hat === 'hood') { const h = out.head; g.beginPath(); g.ellipse(h[0] - 6 * d * S, h[1] - 8 * S, 33 * S, 40 * S, 0, 0, 7); g.fill(); g.beginPath(); smoothShape(g, [[h[0] - 30 * d * S, h[1] - 12 * S], [h[0] - 44 * d * S, h[1] + 54 * S], [h[0] - 8 * d * S, h[1] + 72 * S], [h[0] + 12 * d * S, h[1] + 30 * S]]); g.fill(); }
  if (o.beard) { const m = out.mouth, L = o.beard; g.beginPath(); smoothShape(g, [[m[0] + 2 * d * S, m[1] - 8 * S], [m[0] + 16 * d * S, m[1] + 10 * S * L], [m[0] + 15 * d * S, m[1] + 50 * S * L], [m[0] + 4 * d * S, m[1] + 80 * S * L], [m[0] - 12 * d * S, m[1] + 50 * S * L], [m[0] - 26 * d * S, m[1] + 14 * S], [m[0] - 30 * d * S, m[1] - 8 * S]]); g.fill(); }
  if (o.hat === 'point') { const tp = out.top; g.beginPath(); g.ellipse(tp[0] - 2 * d * S, tp[1] + 12 * S, 50 * S, 9 * S, 0, 0, 7); g.fill();
    g.beginPath(); g.moveTo(tp[0] - 30 * d * S, tp[1] + 12 * S); g.quadraticCurveTo(tp[0] - 12 * d * S, tp[1] - 60 * S, tp[0] - 44 * d * S, tp[1] - 118 * S); g.quadraticCurveTo(tp[0] + 4 * d * S, tp[1] - 50 * S, tp[0] + 28 * d * S, tp[1] + 12 * S); g.closePath(); g.fill(); }
  if (o.longhair) { const h = out.head; g.beginPath(); smoothShape(g, [[h[0] - 4 * d * S, h[1] - 32 * S], [h[0] - 30 * d * S, h[1] - 20 * S], [h[0] - 34 * d * S, h[1] + 40 * S], [h[0] - 16 * d * S, h[1] + 52 * S], [h[0] - 10 * d * S, h[1] + 10 * S]]); g.fill(); }
  if (o.staff) { const hF = out.handF; g.lineWidth = 8 * S; g.beginPath(); g.moveTo(hF[0] + 2 * d * S, hF[1] - 120 * S); g.lineTo(hF[0] + 8 * d * S, o.y); g.stroke();
    g.beginPath(); g.ellipse(hF[0] + 1 * d * S, hF[1] - 128 * S, 11 * S, 15 * S, 0, 0, 7); g.fill(); }
  if (o.hilt) { const hp = out.hip; g.save(); g.translate(hp[0] + 18 * d * S, hp[1] - 10 * S); g.rotate(0.5 * d); g.fillRect(-4 * S, -26 * S, 8 * S, 52 * S); g.restore(); }
  g.restore(); return out;
}
function turtle(g, x, y, s, dir = 1, col = INK) {
  g.save(); g.translate(x, y); g.scale(dir * s, s); g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round';
  g.beginPath(); g.ellipse(-14, -16, 22, 14, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(26, -16, 22, 14, 0, 0, 7); g.fill();
  g.lineWidth = 22; g.beginPath(); g.moveTo(-10, -20); g.lineTo(-12, -70); g.moveTo(24, -20); g.lineTo(22, -70); g.stroke();
  g.beginPath(); g.ellipse(-30, -150, 64, 92, -0.12, 0, 7); g.fill();                                  // the shell on its back
  g.beginPath(); g.ellipse(14, -140, 40, 82, 0.05, 0, 7); g.fill();
  g.lineWidth = 24; g.beginPath(); g.moveTo(18, -214); g.quadraticCurveTo(30, -262, 58, -268); g.stroke();   // long neck
  g.beginPath(); g.ellipse(70, -268, 30, 22, 0.1, 0, 7); g.fill();
  g.lineWidth = 15; g.beginPath(); g.moveTo(34, -190); g.quadraticCurveTo(64, -170, 84, -176); g.stroke();
  g.lineWidth = 8; g.beginPath(); g.moveTo(90, -236); g.lineTo(96, 0); g.stroke();
  g.beginPath(); g.moveTo(90, -236); g.quadraticCurveTo(76, -256, 70, -286); g.moveTo(90, -236); g.quadraticCurveTo(102, -260, 110, -284); g.stroke();
  g.restore();
}
function panda(g, x, y, s, hand, col = INK) {          // seated, facing right; arms reach to a world point
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round';
  g.beginPath(); g.ellipse(-56, -26, 54, 28, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(70, -28, 60, 30, -0.05, 0, 7); g.fill();
  g.beginPath(); g.ellipse(0, -130, 104, 124, 0, 0, 7); g.fill();
  g.beginPath(); g.arc(22, -292, 78, 0, 7); g.fill();
  g.beginPath(); g.arc(-32, -356, 28, 0, 7); g.fill(); g.beginPath(); g.arc(62, -362, 28, 0, 7); g.fill();
  g.beginPath(); g.ellipse(92, -272, 28, 22, 0.2, 0, 7); g.fill();
  const hx = (hand[0] - x) / s, hy = (hand[1] - y) / s;
  g.lineWidth = 44; g.beginPath(); g.moveTo(40, -200); g.quadraticCurveTo(hx - 40, -210, hx, hy); g.stroke();
  g.restore();
}
function lion(g, x, y, s, dir, roar = 0, col = INK) {
  g.save(); g.translate(x, y); g.scale(dir * s, s); g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round';
  g.lineWidth = 19; for (const lx of [-72, -48, 46, 70]) { g.beginPath(); g.moveTo(lx, -76); g.lineTo(lx + 4, -4); g.stroke(); }
  g.beginPath(); g.ellipse(0, -94, 100, 40, 0, 0, 7); g.fill();
  g.lineWidth = 7; g.beginPath(); g.moveTo(-96, -100); g.quadraticCurveTo(-152, -112, -150, -60); g.stroke(); g.beginPath(); g.ellipse(-150, -52, 9, 14, 0, 0, 7); g.fill();
  g.save(); g.translate(84, -116); g.rotate(-0.5 * roar);
  g.beginPath(); for (let i = 0; i <= 20; i++) { const a = i / 20 * TAU, rr = 58 + (i % 2) * 13; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } g.closePath(); g.fill();
  g.beginPath(); g.ellipse(52, 6, 34, 24, 0.1, 0, 7); g.fill();
  g.beginPath(); g.moveTo(18, -38); g.lineTo(30, -66); g.lineTo(40, -36); g.fill();
  if (roar > 0.2) { g.save(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.moveTo(40, 14); g.lineTo(92, 2 - 18 * roar); g.lineTo(92, 22 + 18 * roar); g.closePath(); g.fill(); g.restore(); }
  g.restore(); g.restore();
}
function horseRider(g, x, y, s, dir, ph, col = INK) {     // a prince leaving on horseback
  g.save(); g.translate(x, y); g.scale(dir * s, s); g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round';
  const leg = (hx, q) => { const a = 0.35 * Math.sin(ph + q), k = 0.5 * Math.max(0, Math.sin(ph + q + 1.2)); const kn = [hx + 44 * Math.sin(a), -120 + 44 * Math.cos(a)];
    g.lineWidth = 12; g.beginPath(); g.moveTo(hx, -128); g.lineTo(kn[0], kn[1]); g.lineTo(kn[0] + 52 * Math.sin(a - k), kn[1] + 52 * Math.cos(a - k)); g.stroke(); };
  leg(-62, 0); leg(-44, Math.PI); leg(52, Math.PI * 0.5); leg(70, Math.PI * 1.5);
  g.beginPath(); g.ellipse(0, -140, 92, 36, 0, 0, 7); g.fill();
  g.lineWidth = 36; g.beginPath(); g.moveTo(66, -156); g.quadraticCurveTo(92, -196, 104, -232); g.stroke();
  g.beginPath(); g.ellipse(122, -226, 36, 16, 0.55, 0, 7); g.fill(); g.beginPath(); g.moveTo(98, -250); g.lineTo(104, -276); g.lineTo(112, -248); g.fill();
  g.lineWidth = 9; g.beginPath(); g.moveTo(-88, -150); g.quadraticCurveTo(-118, -120, -112, -70); g.stroke();
  g.lineWidth = 26; g.beginPath(); g.moveTo(-4, -170); g.lineTo(6, -246); g.stroke();
  g.lineWidth = 12; g.beginPath(); g.moveTo(-2, -166); g.lineTo(22, -120); g.lineTo(14, -88); g.stroke();
  g.lineWidth = 10; g.beginPath(); g.moveTo(8, -230); g.lineTo(52, -200); g.lineTo(84, -196); g.stroke();
  g.beginPath(); g.arc(10, -268, 19, 0, 7); g.fill();
  g.beginPath(); g.moveTo(-8, -282); g.lineTo(-4, -306); g.lineTo(4, -292); g.lineTo(10, -312); g.lineTo(16, -292); g.lineTo(24, -306); g.lineTo(28, -282); g.closePath(); g.fill();
  g.restore();
}
function ship(g, x, y, s, t, col = INK) {
  g.save(); g.translate(x, y + Math.sin(t * 2.2) * 5 * s); g.rotate(Math.sin(t * 1.6) * 0.04); g.scale(s, s); g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round';
  g.beginPath(); g.moveTo(-150, -40); g.quadraticCurveTo(-120, 10, 0, 12); g.quadraticCurveTo(120, 10, 156, -44); g.lineTo(170, -70); g.lineTo(150, -46); g.lineTo(-150, -40); g.fill();
  g.beginPath(); g.moveTo(-150, -40); g.quadraticCurveTo(-176, -60, -166, -86); g.lineTo(-156, -84); g.quadraticCurveTo(-162, -60, -140, -44); g.fill();
  g.lineWidth = 7; g.beginPath(); g.moveTo(0, -40); g.lineTo(0, -250); g.stroke(); g.beginPath(); g.moveTo(-86, -232); g.lineTo(86, -232); g.stroke();
  g.beginPath(); g.moveTo(-82, -228); g.quadraticCurveTo(-40, -150 + Math.sin(t * 2) * 6, -76, -76); g.lineTo(76, -76); g.quadraticCurveTo(40, -150 + Math.sin(t * 2) * 6, 82, -228); g.closePath(); g.fill();
  g.lineWidth = 4; for (let i = 0; i < 6; i++) { const ox = -100 + i * 40, sw = Math.sin(t * 3 + i * 0.4) * 10; g.beginPath(); g.moveTo(ox, -30); g.lineTo(ox - 22 + sw, 30); g.stroke(); }
  g.restore();
}
function waves(g, y, t, x0 = MX0, x1 = MX1, amp = 10, col = INK, bot = null) {
  bot = bot ?? y + 200; g.save(); g.fillStyle = col; g.beginPath(); g.moveTo(x0, bot);
  for (let x = x0; x <= x1; x += 8) g.lineTo(x, y + Math.sin(x / 38 + t * 2.4) * amp + Math.sin(x / 17 - t * 1.7) * amp * 0.35);
  g.lineTo(x1, bot); g.closePath(); g.fill(); g.restore();
}
function whale(g, x, y, s, dir, open, col = INK) {
  g.save(); g.translate(x, y); g.scale(dir * s, s); g.fillStyle = col;
  g.beginPath(); g.moveTo(-170, -10); g.quadraticCurveTo(-120, -110, 40, -104); g.quadraticCurveTo(140, -98, 170, -40); g.lineTo(60, -40); g.lineTo(60, 10); g.quadraticCurveTo(-60, 60, -170, -10); g.fill();
  g.save(); g.translate(60, -40); g.rotate(-0.22 * open); g.beginPath(); g.moveTo(0, 0); g.lineTo(110, 0); g.quadraticCurveTo(120, -10, 110, -26); g.quadraticCurveTo(60, -40, 0, -50); g.closePath(); g.fill(); g.restore();
  g.save(); g.translate(60, -20); g.rotate(0.5 * open); g.beginPath(); g.moveTo(0, -20); g.lineTo(104, -20); g.quadraticCurveTo(90, 20, 0, 30); g.closePath(); g.fill(); g.restore();
  g.beginPath(); g.moveTo(-160, -16); g.quadraticCurveTo(-210, -40, -236, -96); g.quadraticCurveTo(-214, -74, -196, -70); g.quadraticCurveTo(-210, -100, -200, -130); g.quadraticCurveTo(-180, -70, -150, -30); g.fill();
  g.restore();
}
const GEAR = ['crown', 'plume', 'turban', 'point', 'fedora', 'feather', 'horns', 'bun', 'cap', 'topknot', 'long', 'laurel'];
function face(g, x, y, s, i, col = INK) {             // one of the thousand faces: a bust with headgear
  bust(g, x, y, s, i % 2 ? -1 : 1, col); const d = i % 2 ? -1 : 1, kind = GEAR[i % GEAR.length];
  g.save(); g.translate(x + 2 * s * d, y - 58 * s); g.scale(d * s, s); g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round';
  if (kind === 'crown') { g.beginPath(); g.moveTo(-24, -54); g.lineTo(-22, -84); g.lineTo(-10, -66); g.lineTo(0, -90); g.lineTo(10, -66); g.lineTo(22, -84); g.lineTo(24, -54); g.closePath(); g.fill(); }
  if (kind === 'plume') { g.beginPath(); g.ellipse(0, -58, 30, 18, 0, Math.PI, 0); g.fill(); g.beginPath(); smoothShape(g, [[-34, -74], [-10, -100], [24, -96], [36, -70], [10, -80]]); g.fill(); g.fillRect(14, -60, 14, 30); }
  if (kind === 'turban') { g.beginPath(); g.ellipse(-2, -60, 34, 24, -0.1, 0, 7); g.fill(); }
  if (kind === 'point') { g.beginPath(); g.ellipse(0, -56, 46, 8, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(-24, -56); g.quadraticCurveTo(-10, -110, -40, -150); g.quadraticCurveTo(10, -100, 26, -56); g.fill(); }
  if (kind === 'fedora') { g.beginPath(); g.ellipse(2, -58, 40, 6, -0.05, 0, 7); g.fill(); g.beginPath(); smoothShape(g, [[-22, -58], [-20, -84], [-4, -92], [14, -88], [24, -78], [24, -58]]); g.fill(); }
  if (kind === 'feather') { g.fillRect(-26, -66, 52, 8); g.beginPath(); g.ellipse(-26, -96, 7, 34, -0.3, 0, 7); g.fill(); }
  if (kind === 'horns') { g.beginPath(); g.ellipse(0, -60, 30, 20, 0, Math.PI, 0); g.fill(); g.lineWidth = 8; g.beginPath(); g.moveTo(-26, -64); g.quadraticCurveTo(-50, -74, -48, -104); g.moveTo(24, -64); g.quadraticCurveTo(48, -74, 46, -104); g.stroke(); }
  if (kind === 'bun') { g.beginPath(); g.arc(-20, -66, 15, 0, 7); g.fill(); }
  if (kind === 'cap') { g.beginPath(); smoothShape(g, [[-22, -54], [-20, -72], [0, -78], [20, -72], [22, -56]]); g.fill(); g.beginPath(); g.moveTo(14, -56); g.quadraticCurveTo(38, -56, 44, -48); g.lineTo(14, -50); g.closePath(); g.fill(); }
  if (kind === 'topknot') { g.beginPath(); g.ellipse(-6, -70, 7, 16, -0.5, 0, 7); g.fill(); }
  if (kind === 'long') { g.beginPath(); smoothShape(g, [[-18, -62], [-30, -40], [-34, 10], [-20, 18], [-10, -20]]); g.fill(); }
  if (kind === 'laurel') { g.lineWidth = 6; for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(-22 + k * 10, -64 - Math.sin(k / 4 * Math.PI) * 6, 6, 10, -0.6 + k * 0.3, 0, 7); g.fill(); } }
  g.restore();
}
function palm(g, x, y, s, dir, col = INK) {            // a hand held palm-up, forearm running off the bottom
  g.save(); g.translate(x, y); g.scale(dir * s, s); g.fillStyle = col;
  g.beginPath(); smoothShape(g, [[-150, 420], [-120, 60], [-60, 4], [20, -6], [96, -10], [138, -22], [150, -38], [138, -44], [100, -30], [40, -26], [-6, -44], [-24, -64], [-44, -60], [-40, -36], [-80, 10], [-36, 420]]); g.fill();
  g.restore();
}
function pill(g, x, y, s, rot, col, a = 1) { if (a <= 0.003) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = col; g.beginPath(); g.roundRect(-26, -11, 52, 22, 11); g.fill(); g.strokeStyle = INK; g.lineWidth = 2.5; g.stroke(); g.restore(); }
function owl(g, x, y, s, t, col = INK) {
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.strokeStyle = col; const f = Math.sin(t * 14);
  g.beginPath(); g.ellipse(0, 0, 26, 34, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(4, -38, 22, 19, 0, 0, 7); g.fill();
  g.beginPath(); g.moveTo(-10, -52); g.lineTo(-14, -66); g.lineTo(-2, -56); g.moveTo(12, -54); g.lineTo(18, -68); g.lineTo(22, -52); g.fill();
  for (const k of [-1, 1]) { g.beginPath(); g.moveTo(k * 10, -12); g.quadraticCurveTo(k * 60, -40 - f * 34, k * 96, -20 - f * 46); g.quadraticCurveTo(k * 60, 4 - f * 10, k * 12, 12); g.closePath(); g.fill(); }
  g.lineWidth = 2; g.beginPath(); g.moveTo(-6, 30); g.lineTo(-8, 50); g.moveTo(8, 30); g.lineTo(10, 50); g.stroke();
  g.fillStyle = PAPER; g.save(); g.translate(0, 62); g.rotate(Math.sin(t * 3) * 0.12); g.fillRect(-34, -12, 68, 44); g.strokeStyle = INK; g.lineWidth = 2; g.strokeRect(-34, -12, 68, 44);
  g.beginPath(); g.moveTo(-34, -12); g.lineTo(0, 12); g.lineTo(34, -12); g.stroke(); g.fillStyle = GOLD; g.beginPath(); g.arc(0, 12, 8, 0, 7); g.fill(); g.restore();
  g.restore();
}
function rabbit(g, x, y, s, dir, hop) {
  g.save(); g.translate(x, y - Math.abs(Math.sin(hop * Math.PI)) * 40 * s); g.scale(dir * s, s); g.fillStyle = '#F7F1E4'; g.strokeStyle = INK; g.lineWidth = 3;
  g.beginPath(); g.ellipse(0, -40, 50, 36, -0.15, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.ellipse(44, -78, 24, 20, 0.2, 0, 7); g.fill(); g.stroke();
  for (const a of [-0.35, -0.12]) { g.save(); g.translate(40, -92); g.rotate(a); g.beginPath(); g.ellipse(0, -36, 9, 34, 0, 0, 7); g.fill(); g.stroke(); g.restore(); }
  g.beginPath(); g.ellipse(-52, -46, 12, 12, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.ellipse(26, -8, 20, 9, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(52, -82, 3.5, 0, 7); g.fill(); g.restore();
}
function droid(g, x, y, s, t, beam = 0, col = INK) {
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col;
  g.fillRect(-46, -150, 92, 120); g.beginPath(); g.arc(0, -150, 46, Math.PI, 0); g.fill();
  g.fillRect(-60, -130, 14, 120); g.fillRect(46, -130, 14, 120); g.fillRect(-68, -12, 28, 12); g.fillRect(40, -12, 28, 12); g.fillRect(-16, -30, 32, 24);
  g.save(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(-14, -168, 9, 0, 7); g.fill(); g.restore();
  if (beam > 0) { g.globalAlpha = 0.45 * beam; const gr = g.createLinearGradient(-14, -168, -150, -200); gr.addColorStop(0, 'rgba(255,250,232,0.9)'); gr.addColorStop(1, 'rgba(255,250,232,0.15)'); g.fillStyle = gr;
    g.beginPath(); g.moveTo(-14, -168); g.lineTo(-170, -270); g.lineTo(-170, -110); g.closePath(); g.fill(); g.globalAlpha = 0.6 * beam * (0.8 + 0.2 * Math.sin(t * 30));
    fig(g, { kind: 'woman', x: -150, y: -128, s: 0.38, dir: 1, col: PROP }); }
  g.restore();
}
function hut(g, x, y, s, col = INK) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.beginPath(); g.ellipse(0, 0, 130, 110, 0, Math.PI, 0); g.fill(); g.fillRect(-40, -150, 16, 50); g.beginPath(); g.ellipse(-32, -150, 18, 8, 0, 0, 7); g.fill(); g.save(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.ellipse(40, 0, 26, 50, 0, Math.PI, 0); g.fill(); g.restore(); g.restore(); }
function pine(g, x, y, h, col = INK) { g.save(); g.fillStyle = col; g.fillRect(x - 6, y - h * 0.2, 12, h * 0.2); for (let k = 0; k < 4; k++) { const w = h * (0.42 - k * 0.08), yb = y - h * 0.16 - k * h * 0.2; g.beginPath(); g.moveTo(x - w, yb); g.lineTo(x, yb - h * 0.34); g.lineTo(x + w, yb); g.closePath(); g.fill(); } g.restore(); }
function demon(g, x, y, s, t, col = PROP) {
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; const fl = (k) => Math.sin(t * 7 + k) * 10;
  g.beginPath(); smoothShape(g, [[-120, 0], [-150, -200], [-110, -330], [-60, -380], [-40, -440], [-80, -520 + fl(1)], [-20, -470], [30, -470], [90, -520 + fl(2)], [60, -440], [80, -380], [130, -330], [170, -200], [130, 0]]); g.fill();
  for (const k of [-1, 1]) { g.beginPath(); smoothShape(g, [[k * 60, -360], [k * 200, -520 + fl(3 * k)], [k * 330, -560 + fl(4)], [k * 300, -420], [k * 340, -380 + fl(5)], [k * 250, -330], [k * 290, -260 + fl(6)], [k * 150, -270]]); g.fill(); }
  g.save(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.ellipse(-16, -420, 9, 5, 0.2, 0, 7); g.ellipse(34, -420, 9, 5, -0.2, 0, 7); g.fill(); g.restore();
  g.restore();
}
function buddha(g, x, y, s, dir, col = INK) {
  g.save(); g.translate(x, y); g.scale(dir * s, s); g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round';
  g.beginPath(); g.ellipse(0, -28, 96, 30, 0, 0, 7); g.fill();
  g.beginPath(); smoothShape(g, [[-56, -40], [56, -40], [46, -120], [40, -176], [0, -190], [-40, -176], [-46, -120]]); g.fill();
  g.lineWidth = 16; g.beginPath(); g.moveTo(12, -190); g.lineTo(12, -206); g.stroke();
  g.beginPath(); g.arc(14, -236, 33, 0, 7); g.fill(); g.beginPath(); g.arc(10, -272, 15, 0, 7); g.fill();
  g.beginPath(); g.ellipse(-6, -220, 7, 22, 0, 0, 7); g.fill();
  g.lineWidth = 15; g.beginPath(); g.moveTo(36, -168); g.lineTo(76, -114); g.lineTo(82, -168); g.stroke(); g.beginPath(); g.ellipse(84, -184, 9, 16, 0.1, 0, 7); g.fill();
  g.beginPath(); g.moveTo(-36, -166); g.quadraticCurveTo(-56, -100, -6, -70); g.stroke();
  g.restore();
}
function bodhi(g, x, y, s, col = INK) {
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col;
  g.beginPath(); g.moveTo(-34, 0); g.quadraticCurveTo(-20, -160, -60, -300); g.lineTo(-20, -300); g.quadraticCurveTo(0, -200, 10, -300); g.lineTo(40, -300); g.quadraticCurveTo(14, -160, 40, 0); g.closePath(); g.fill();
  const r = mulberry32(8); for (let i = 0; i < 26; i++) { const a = r() * Math.PI, rr = 120 + r() * 130; g.beginPath(); g.arc(Math.cos(a) * rr * 1.5 - 20, -330 - Math.sin(a) * rr * 0.75, 60 + r() * 40, 0, 7); g.fill(); }
  g.restore();
}
function phoneGlow(g, h, a) { glow(g, h[0], h[1] - 14, 70, a); }
// the mini-map of the journey: a small circle at top-left, a dot at fraction f of the way round (0 = home, 0.25 = threshold …)
function miniMap(g, L, t, f0, f1, t0, t1, names, tEnd, tIn) {
  const cx = 230, cy = 452, r = 52, f = lerp(f0, f1, ease(seg(t, t0, t1))), a = appear(t, tIn ?? (t0 - 0.2), tEnd, 0.4);
  if (a <= 0.003) return;
  grp(g, a, (c) => {
    c.strokeStyle = PROP; c.lineWidth = 3; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke();
    c.strokeStyle = INK2; c.lineWidth = 2; c.setLineDash([6, 6]); c.beginPath(); c.moveTo(cx - r - 18, cy); c.lineTo(cx + r + 18, cy); c.stroke(); c.setLineDash([]);
    goldArc(c, cx, cy, r, 0, f * TAU, 5); const p = cpt(cx, cy, r, f * TAU); c.fillStyle = INK; c.beginPath(); c.arc(p[0], p[1], 8, 0, 7); c.fill();
  });
  for (const [n, en, ta, tb] of names) { const la = a * appear(t, ta, tb, 0.35); lab(L, n, 314, 438, { align: 'left', size: 36, a: la }); frl(L, en, 314, 478, { align: 'left', size: 26, a: la }); }
}
// ------------------------------------------------------------------ the cinema (hook + callback)
const MS = { x0: 168, y0: 396, x1: 548, y1: 700 };
function duneY(x) { const u = (x - MS.x0) / (MS.x1 - MS.x0); return (1 - u) * (1 - u) * 652 + 2 * u * (1 - u) * 598 + u * u * 642; }
function cinemaSet(g, t, o) {
  wash(g, o.wash ?? 0.42);
  const { x0, y0, x1, y1 } = MS;
  g.save(); const gr = g.createLinearGradient(952, 450, x1, 548); gr.addColorStop(0, 'rgba(255,250,232,0.62)'); gr.addColorStop(1, 'rgba(255,250,232,0.14)');
  g.globalAlpha = o.beam ?? 1; g.fillStyle = gr; shape(g, [[960, 436], [960, 466], [x1, y1 - 6], [x1, y0 + 6]]); g.fill();
  const r = mulberry32(31); for (let i = 0; i < 46; i++) { const sp = 0.5 + r(), u = (r() + t * 0.018 * sp) % 1, v = r(); g.fillStyle = 'rgba(255,255,244,0.55)'; g.fillRect(lerp(952, x1, u), lerp(lerp(440, y0, u), lerp(462, y1, u), v) + Math.sin(t * 0.8 + i) * 3, 2.2, 2.2); }
  g.restore();
  g.fillStyle = INK; g.fillRect(x0 - 14, y0 - 14, x1 - x0 + 28, y1 - y0 + 28);
  g.fillStyle = '#FBF6E8'; g.fillRect(x0, y0, x1 - x0, y1 - y0);
  g.save(); g.beginPath(); g.rect(x0, y0, x1 - x0, y1 - y0); g.clip(); if (o.movie) o.movie(g, t); g.restore();
  g.fillStyle = INK; g.fillRect(x0 - 30, y1 + 14, x1 - x0 + 60, 12);
  floorBand(g); g.fillStyle = INK; g.fillRect(690, 992, 280, 80); g.fillRect(820, 922, 150, 80);
  const C = o.C || {}, B = o.B || {}, A = o.A || {};
  chairP(g, 909, 922, 0.8 * 0.92, -1, INK2); fig(g, { kind: 'man', x: 905, y: 922, s: 0.8, dir: -1, seat: 1, cap: true, look: -0.05, ...C });
  chairP(g, 784, 992, 0.8 * 0.92, -1, INK2); fig(g, { kind: 'arendt', x: 780, y: 992, s: 0.8, dir: -1, seat: 1, look: 0.02, ...B });
  chairP(g, 644, FLOOR, 0.8 * 0.92, -1, INK2); return fig(g, { kind: 'man', x: 640, y: FLOOR, s: 0.8, dir: -1, seat: 1, ...A });
}
function hookMovie(g, t) {
  const { x0, y0, x1, y1 } = MS;
  if (t < 10.6) {
    for (const [sx, sy, sr] of [[452, 548, 22], [500, 578, 14]]) { const yy = sy + 26 * seg(t, 0, 10.6); glow(g, sx, yy, sr * 3.2, 0.5, '214,196,160'); g.fillStyle = PROP2; g.beginPath(); g.arc(sx, yy, sr, 0, 7); g.fill(); }
    g.fillStyle = INK; g.beginPath(); g.moveTo(x0, 652); g.quadraticCurveTo(330, 598, x1, 642); g.lineTo(x1, y1); g.lineTo(x0, y1); g.closePath(); g.fill();
    const u3 = seg(t, 8.8, 10.6), bx = lerp(300, 610, ease(u3));
    const wz = ease(seg(t, 4.8, 6.6)), wx = lerp(150, 252, wz);
    if (t > 4.6) elder(g, { x: wx, y: duneY(wx) + 2, s: 0.3, dir: 1, walk: (wx - 150) / 95 * 3.3, wa: wav(seg(t, 4.8, 6.6)), hat: 'hood', beard: 0.6, staff: true });
    const give = sm(seg(t, 6.8, 7.6)) * (1 - sm(seg(t, 8.6, 9.0)));
    const out = fig(g, { kind: 'student', x: bx, y: duneY(Math.min(bx, 540)) + 2, s: 0.3, dir: t > 6.4 && t < 8.8 ? -1 : 1, walk: (bx - 300) / 95 * 3.3, wa: wav(u3), reachF: give > 0.01 ? [lerp(bx - 20, 276, give), duneY(bx) - 52] : undefined });
    if (t > 7.4) glow(g, out.handF[0], out.handF[1] - 6, 26, sm(seg(t, 7.4, 7.9)));
  } else {
    g.fillStyle = INK; g.fillRect(x0, 652, x1 - x0, y1 - 652);
    g.fillRect(330, 520, 20, 132); g.fillRect(420, 520, 20, 132); g.beginPath(); g.arc(385, 524, 55, Math.PI, 0); g.lineTo(440, 524); g.lineTo(420, 524); g.arc(385, 524, 35, 0, Math.PI, true); g.closePath(); g.fill();
    const u = seg(t, 10.8, 13.0), bx = lerp(560, 400, ease(u));
    const o = fig(g, { kind: 'student', x: bx, y: 654, s: 0.3, dir: -1, walk: (560 - bx) / 95 * 3.3, wa: wav(u), reachF: [bx - 20, 600] });
    glow(g, o.handF[0], o.handF[1] - 4, 30 + 4 * Math.sin(t * 5), 1);
    const ch = sm(seg(t, 13.0, 13.6));
    [190, 224, 258, 292].forEach((x, i) => { const up = ch * (0.6 + 0.4 * Math.abs(Math.sin(t * 4 + i))); fig(g, { kind: i % 2 ? 'woman' : 'man', x, y: 654, s: 0.27, dir: 1, reachF: [x + 14, 654 - 100 - 40 * up], upF: true }); });
    g.fillStyle = '#FBF6E8'; g.globalAlpha = 1 - sm(seg(t, 10.6, 11.0)); g.fillRect(x0, y0, x1 - x0, y1 - y0); g.globalAlpha = 1;
    const fe = sm(seg(t, 16.4, 17.2)); if (fe > 0) { g.fillStyle = `rgba(251,246,232,${fe * 0.92})`; g.fillRect(x0, y0, x1 - x0, y1 - y0); lab(g, 'THE END', 358, 548, { a: sm(seg(t, 17.0, 17.8)), f: EB, w: 400, it: true, size: 46 }); }
  }
}
function sCinema(g, L, t) {
  const A = { look: 0.04 + 0.06 * sm(seg(t, 1.0, 1.6)) * (1 - sm(seg(t, 4.0, 4.6))) };
  const wipe = sm(seg(t, 13.4, 14.2)) * (1 - sm(seg(t, 15.4, 16.2)));
  if (wipe > 0.01) { const e = fig(DUMMY, { kind: 'man', x: 640, y: FLOOR, s: 0.8, dir: -1, seat: 1, noDraw: true }).eye; A.reachF = [lerp(600, e[0] + 6, wipe), lerp(980, e[1] + 6, wipe)]; A.upF = false; A.look = 0.02 - 0.12 * wipe; }
  cinemaSet(g, t, { movie: hookMovie, A, B: { lean: 0.14 * sm(seg(t, 5.0, 5.6)) * (1 - sm(seg(t, 8.2, 8.8))) } });
}
// ------------------------------------------------------------------ title: the circle of the journey closes on the beat (22.0)
function bigCircle(g, L, t, o) {
  const { cx, cy, r } = o;
  g.save(); g.strokeStyle = INK2; g.lineWidth = 2.5; g.setLineDash([10, 10]); g.globalAlpha = o.lineA ?? 1; g.beginPath(); g.moveTo(cx - r - 80, cy); g.lineTo(cx + r + 80, cy); g.stroke(); g.restore();
  g.save(); g.strokeStyle = PROP2; g.lineWidth = 3; g.globalAlpha = o.ghostA ?? 1; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.stroke(); g.restore();
}
function sTitle(g, L, t) {
  const cx = 540, cy = 720, r = 270, f = easeIn(seg(t, 20.3, 22.0)) * 0.55 + ease(seg(t, 20.3, 22.0)) * 0.45;
  bigCircle(g, L, t, { cx, cy, r, ghostA: sm(seg(t, 20.0, 20.6)), lineA: sm(seg(t, 20.0, 20.6)) });
  goldArc(g, cx, cy, r, 0, f * TAU, 10);
  const fl = pulse(t, 22.0, 0.9); if (fl > 0) { g.save(); g.globalAlpha = fl * 0.6; g.strokeStyle = GOLD_HI; g.lineWidth = 6 + 30 * (t - 22.0); g.beginPath(); g.arc(cx, cy, r + 40 * (t - 22.0), 0, 7); g.stroke(); g.restore(); }
  const a = f * TAU, p = cpt(cx, cy, r, a), stand = t > 22.0;
  if (t > 20.3) { g.save(); g.translate(p[0], p[1]); if (!stand) g.rotate(a); fig(g, { kind: 'student', x: 0, y: 0, s: 0.2, dir: 1, walk: f * 14, wa: stand ? 0 : 1 }); g.restore(); }
  lab(L, '日常世界', cx, cy - 128, { a: appear(t, 22.5, 27.9, 0.4), size: 40 }); frl(L, 'Known World', cx, cy - 82, { a: appear(t, 22.7, 27.9, 0.4), size: 26 });
  lab(L, '未知之地', cx, cy + 112, { a: appear(t, 22.9, 27.9, 0.4), size: 40 }); frl(L, 'The Unknown', cx, cy + 158, { a: appear(t, 23.1, 27.9, 0.4), size: 26 });
}
TITLE = (g, t) => {
  const a = appear(t, 22.2, 27.9, 0.6); if (a <= 0) return;
  lab(g, '英雄之旅', 540, 1258, { a, size: 92, w: 900, c: THEME.cap });
  frl(g, "The Hero's Journey", 540, 1336, { a: a * sm(seg(t, 22.6, 23.3)), size: 42, c: THEME.chapTop });
  lab(g, '约瑟夫·坎贝尔 ·《千面英雄》· 1949', 540, 1394, { a: a * sm(seg(t, 22.9, 23.6)), size: 28, w: 500, f: SANS, c: IVORY2 });
};
// ------------------------------------------------------------------ phenomena in passing
function sNovel(g, L, t) {
  const sc = 60 * ease(seg(t, 26.6, 29.6));
  g.fillStyle = INK; g.beginPath(); g.roundRect(360, 380, 360, 690, 44); g.fill();
  g.fillStyle = '#F8F1E2'; g.beginPath(); g.roundRect(380, 430, 320, 590, 10); g.fill();
  g.save(); g.beginPath(); g.rect(380, 430, 320, 590); g.clip();
  g.fillStyle = INK; g.fillRect(380, 430, 320, 118); lab(g, '废柴少年，一路逆袭', 540, 474, { size: 30, c: '#F8F1E2' }); lab(g, '连载中', 540, 516, { size: 20, w: 400, f: SANS, c: PROP2 });
  ['第1章 被退婚', '第2章 捡到神秘戒指', '第3章 白胡子老爷爷', '第99章 打脸', '第1287章 我，回来了'].forEach((s, i) => { const y = 600 + i * 92 - sc; g.fillStyle = PROP2; g.fillRect(400, y + 36, 280, 2); lab(g, s, 404, y, { size: 26, w: 500, align: 'left', f: SANS }); });
  g.restore();
  const ty = 1010 - 40 * ease(seg(t, 26.8, 28.4)) + 30 * ease(seg(t, 28.6, 29.6));
  g.fillStyle = INK; g.beginPath(); smoothShape(g, [[760, 1160], [720, ty + 40], [700, ty], [726, ty - 34], [770, ty - 10], [820, ty + 60], [860, 1160]]); g.fill();
}
function sShow(g, L, t) {
  wash(g, 0.3);
  g.save(); const gr = g.createLinearGradient(0, MY0, 0, FLOOR); gr.addColorStop(0, 'rgba(255,250,232,0.0)'); gr.addColorStop(1, 'rgba(255,250,232,0.7)'); g.fillStyle = gr; shape(g, [[280, MY0], [320, MY0], [400, FLOOR], [200, FLOOR]]); g.fill(); g.restore();
  floorBand(g);
  g.fillStyle = INK; g.fillRect(352, 880, 5, 182); g.fillRect(330, 1056, 50, 6); g.beginPath(); g.ellipse(352, 872, 9, 13, -0.4, 0, 7); g.fill();
  fig(g, { kind: 'woman', x: 290, y: FLOOR, s: 0.74, dir: 1, reachF: [346, 880], look: 0.1 + 0.05 * Math.sin(t * 3) });
  [500, 625, 750, 875].forEach((x, i) => {
    const turn = i === 1 ? ease(seg(t, 31.4, 32.0)) : 0, w = Math.abs(Math.cos(Math.PI * turn)), d = turn < 0.5 ? 1 : -1;
    g.save(); g.translate(x, FLOOR); g.scale(d * Math.max(0.08, w), 1);
    g.fillStyle = INK; g.fillRect(-8, -60, 16, 60); g.fillRect(-46, -8, 92, 8);
    fig(g, { kind: i % 2 ? 'suit' : 'woman', x: 12, y: 0, s: 0.72, dir: 1, seat: 1, reachF: i === 1 && turn > 0.5 ? [80, -250 - 20 * pulse(t, 32.0, 0.5)] : undefined, upF: true });
    g.beginPath(); g.roundRect(-58, -330, 46, 290, 22); g.fill(); g.fillRect(-58, -70, 120, 22);
    g.restore();
    if (i === 1) glow(g, x, 760, 160, 0.6 * pulse(t, 32.0, 1.2), '255,250,232');
  });
}
function px(g, x, y, w, h, col = INK) { g.fillStyle = col; g.fillRect(Math.round(x / 6) * 6, Math.round(y / 6) * 6, w, h); }
function sGame(g, L, t) {
  g.save(); g.globalAlpha = 0.12; g.strokeStyle = INK2; g.lineWidth = 1; for (let x = MX0; x < MX1; x += 36) { g.beginPath(); g.moveTo(x, MY0); g.lineTo(x, MY1); g.stroke(); } for (let y = MY0; y < MY1; y += 36) { g.beginPath(); g.moveTo(MX0, y); g.lineTo(MX1, y); g.stroke(); } g.restore();
  const P = [[270, 920], [740, 920], [740, 560], [300, 560], [270, 920]];
  g.fillStyle = PROP2; for (let i = 0; i < 4; i++) { const [a, b] = [P[i], P[i + 1]], n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 36); for (let k = 0; k <= n; k++) g.fillRect(lerp(a[0], b[0], k / n) - 15, lerp(a[1], b[1], k / n) - 15, 30, 30); }
  for (const [hx, hy] of [[180, 900], [240, 960], [330, 990]]) { px(g, hx - 24, hy - 30, 48, 36); g.beginPath(); g.moveTo(hx - 32, hy - 30); g.lineTo(hx, hy - 60); g.lineTo(hx + 32, hy - 30); g.fill(); }
  sign(g, 240, 1040, 130, 44, '新手村', { fs: 26 });
  const boss = 1 - sm(seg(t, 37.1, 37.5));
  g.fillStyle = INK; g.fillRect(760, 440, 150, 110); for (let k = 0; k < 4; k++) g.fillRect(760 + k * 40, 416, 24, 24); g.fillRect(800, 380, 26, 60);
  if (boss > 0.01) { g.save(); g.globalAlpha = boss; const bx = 690, by = 470 + Math.sin(t * 4) * 6; g.fillStyle = INK; g.fillRect(bx - 30, by - 18, 60, 36); g.fillRect(bx + 24, by - 36, 30, 24); g.fillRect(bx - 54, by - 6, 26, 12);
    g.fillRect(bx - 18, by - 54 - 10 * Math.sin(t * 8), 18, 36); g.fillRect(bx + 2, by - 50 - 10 * Math.sin(t * 8 + 1), 18, 32); g.restore(); }
  sign(g, 835, 362, 104, 40, 'BOSS', { fs: 24 });
  const hit = pulse(t, 37.0, 0.6); if (hit > 0) { const r = mulberry32(9); for (let i = 0; i < 14; i++) { const a = r() * TAU, d = 20 + 90 * (t - 37.0) * (0.5 + r()); px(g, 690 + Math.cos(a) * d, 470 + Math.sin(a) * d, 12, 12, i % 3 ? INK : GOLD); } }
  let u, pos; if (t < 37.0) { u = ease(seg(t, 34.4, 36.8)); const L1 = 470, L2 = 360, d = u * (L1 + L2); pos = d < L1 ? [270 + d, 920] : [740, 920 - (d - L1)]; }
  else { u = ease(seg(t, 37.3, 39.4)); const L1 = 440, L2 = 360, d = u * (L1 + L2); pos = d < L1 ? [740 - d, 560] : [lerp(300, 270, (d - L1) / L2), 560 + (d - L1)]; }
  const [hx, hy] = pos, st = Math.floor(t * 8) % 2;
  px(g, hx - 9, hy - 42, 18, 18); px(g, hx - 12, hy - 24, 24, 18); px(g, hx - 12 + st * 6, hy - 6, 6, 12); px(g, hx + 6 - st * 6, hy - 6, 6, 12); px(g, hx + 12, hy - 36, 6, 30, GOLD);
  if (t > 38.9) sign(g, 330, 840, 96, 40, '回城', { fs: 24 });
}
// ------------------------------------------------------------------ Chapter I · a thousand faces
function sCrash(g, L, t) {
  const r = mulberry32(44);
  for (let i = 0; i < 16; i++) { const x = MX0 + i * 54 + r() * 20, h = 200 + r() * 260; g.fillStyle = PROP2; g.fillRect(x, FLOOR - h, 44 + r() * 20, h); if (r() > 0.6) g.fillRect(x + 18, FLOOR - h - 40, 8, 40); }
  for (let i = 0; i < 9; i++) { const x = MX0 + i * 100 + r() * 30, h = 120 + r() * 170; g.fillStyle = PROP; g.fillRect(x, FLOOR - h, 70, h); }
  for (let i = 0; i < 26; i++) { const x0 = 560 + r() * 380, sp = 40 + r() * 50, y = (MY0 - 40 + ((t - 40) * sp + r() * 700) % 760); g.save(); g.translate(x0 + Math.sin(t * 2 + i) * 16, y); g.rotate(t * 2 + i); g.fillStyle = PAPER; g.fillRect(-10, -3, 20, 6); g.strokeStyle = PROP; g.lineWidth = 1; g.strokeRect(-10, -3, 20, 6); g.restore(); }
  floorBand(g);
  g.fillStyle = INK; g.fillRect(848, 820, 104, 242); sign(g, 880, 790, 120, 44, 'SOUP', { fs: 24, col: INK2 });
  for (let i = 0; i < 6; i++) fig(g, { kind: 'man', fedora: true, x: 480 + i * 64, y: FLOOR, s: 0.6, dir: 1, look: -0.1 + 0.04 * Math.sin(t + i), lean: 0.04 });
  const u = seg(t, 40.4, 45.0), cx = lerp(110, 330, ease(u)), lookL = sm(seg(t, 45.4, 46.2));
  fig(g, { kind: 'suit', x: cx, y: FLOOR, s: 0.64, dir: 1, walk: (cx - 110) / 95, wa: wav(u), brief: true, look: -0.05 + 0.08 * lookL });
  lab(L, '1929', 300, 430, { a: appear(t, 40.8, 47.7, 0.4), size: 96, f: EB, w: 400 }); frl(L, 'New York', 300, 500, { a: appear(t, 41.0, 47.7, 0.4), size: 30 });
}
function sCabin(g, L, t) {
  const zin = ease(seg(t, 50.6, 52.4)), inside = sm(seg(t, 52.0, 52.6));
  if (inside < 1) grp(g, 1 - inside, (c) => {
    c.save(); cam(c, lerp(540, 505, zin), lerp(735, 930, zin), logZoom(1, 3.4, zin));
    for (const [x, h] of [[170, 380], [250, 300], [320, 420], [790, 430], [870, 320], [940, 360]]) pine(c, x, FLOOR, h);
    c.fillStyle = INK; c.fillRect(360, 842, 360, 220); c.beginPath(); c.moveTo(330, 852); c.lineTo(540, 716); c.lineTo(750, 852); c.closePath(); c.fill(); c.fillRect(640, 730, 30, 90);
    c.fillStyle = '#FBF2D8'; c.fillRect(470, 900, 72, 62); c.fillStyle = INK; c.fillRect(503, 900, 6, 62); c.fillRect(470, 928, 72, 5);
    smoke(c, 655, 726, t, 1, 1.2); floorBand(c); c.restore();
    frl(L, 'Woodstock, New York', 540, 440, { a: appear(t, 48.8, 50.6, 0.4) * (1 - inside), size: 34 });
  });
  if (inside > 0) grp(g, inside, (c) => {
    const ph = (t - 52.0) * 1.4;
    c.fillStyle = INK; c.fillRect(176, 400, 136, 124); c.fillStyle = '#FBF2D8'; c.fillRect(186, 410, 116, 104);
    c.save(); c.beginPath(); c.rect(186, 410, 116, 104); c.clip(); const u = ph % 1, day = Math.floor(ph) % 2 === 0;
    const sx = lerp(170, 320, u), sy = 500 - Math.sin(u * Math.PI) * 70; c.fillStyle = day ? GOLD_HI : PROP; c.beginPath(); c.arc(sx, sy, day ? 16 : 11, 0, 7); c.fill();
    if (!day) { c.fillStyle = 'rgba(40,29,20,0.35)'; c.fillRect(186, 410, 116, 104); } c.restore();
    c.fillStyle = INK; c.fillRect(242, 400, 6, 124); c.fillRect(176, 460, 136, 6);
    desk(c, 420, FLOOR, 300, INK, 150); chairP(c, 356, FLOOR, 0.85 * 0.92, 1, INK2);
    fig(c, { kind: 'man', x: 360, y: FLOOR, s: 0.85, seat: 1, book: true, reachF: [460, 900], reachB: [450, 916], look: -0.3 });
    c.fillStyle = INK; c.fillRect(620, 880, 40, 32); c.fillRect(636, 840, 8, 42); c.beginPath(); c.moveTo(612, 846); c.lineTo(668, 846); c.lineTo(652, 818); c.lineTo(628, 818); c.closePath(); c.fill();
    c.save(); c.globalAlpha = 0.3; c.fillStyle = '#FFF5D8'; shape(c, [[616, 848], [664, 848], [720, 912], [520, 912]]); c.fill(); c.restore();
    const grow = seg(t, 52.4, 56.2), rr = mulberry32(12);
    for (let s = 0; s < 3; s++) { const n = Math.floor(3 + grow * (9 + s * 3)); for (let k = 0; k < n; k++) { const w = 70 + rr() * 30, x = 770 + s * 62 - w / 2 + (rr() - 0.5) * 10; c.fillStyle = k % 2 ? INK : PROP; c.fillRect(x, FLOOR - 16 - k * 16, w, 15); } }
    const yr = Math.min(1934, 1929 + Math.floor(seg(t, 52.8, 55.9) * 6));
    lab(L, String(yr), 620, 450, { a: appear(t, 52.8, 56.0, 0.3), size: 64, f: EB, w: 400 });
  });
}
function sMyths(g, L, t) {
  const bandA = 1 - sm(seg(t, 64.2, 64.9));
  if (bandA > 0) grp(g, bandA, (c) => {
    c.fillStyle = PROP2; c.fillRect(MX0, 598, MX1 - MX0, 3); c.fillRect(MX0, 838, MX1 - MX0, 3);
    c.fillStyle = INK; c.fillRect(150, 500, 200, 80); for (const [x, w, h] of [[170, 40, 36], [230, 60, 60], [310, 40, 40]]) { c.beginPath(); c.ellipse(x + w / 2, 500, w / 2, h, 0, Math.PI, 0); c.fill(); c.fillRect(x + w / 2 - 2, 500 - h - 18, 4, 18); }
    c.fillStyle = '#FBF2D8'; c.beginPath(); c.ellipse(300, 580, 22, 48, 0, Math.PI, 0); c.fill(); c.fillStyle = INK; c.fillRect(MX0, 580, MX1 - MX0, 18);
    const hu = seg(t, 56.6, 64.0), hx = lerp(330, 720, hu); horseRider(c, hx, 582, 0.5, 1, hu * 16);
    waves(c, 790, t, MX0, MX1, 9, INK, 838); ship(c, lerp(520, 600, seg(t, 57.6, 64.2)), 800, 0.62, t);
    const op = sm(seg(t, 59.4, 60.4)) * (1 - sm(seg(t, 62.0, 62.6))), rise = easeOut(seg(t, 59.0, 60.0)); whale(c, 640, lerp(1080, 1000, rise), 0.92, -1, op);
    waves(c, 1012, t + 1, MX0, MX1, 7, INK, 1140);
    const fu = seg(t, 59.8, 61.8); if (fu < 1 && t > 59.0) { c.save(); c.translate(lerp(420, 548, fu), lerp(880, 950, fu * fu)); c.rotate(fu * 2.2); fig(c, { kind: 'toga', x: 0, y: 30, s: 0.17, dir: 1, reachF: [-20, -20], upF: true }); c.restore(); }
  });
  for (const [s, y, ta] of [['佛陀 · 印度', 362, 56.8], ['奥德修斯 · 希腊', 632, 58.0], ['约拿 · 希伯来', 872, 59.2]]) lab(L, s, 150, y, { a: appear(t, ta, 64.2, 0.35), size: 30, align: 'left' });
  const gridA = sm(seg(t, 64.6, 65.2)); if (gridA <= 0) return;
  const ring = ease(seg(t, 67.9, 69.3)), n = 24;
  for (let i = 0; i < n; i++) {
    const gx = 230 + (i % 6) * 124, gy = 470 + Math.floor(i / 6) * 160, a = i / n * TAU, rp = cpt(540, 730, 330, a);
    const on = sm(seg(t, 64.7 + i * 0.1, 64.95 + i * 0.1)); if (on <= 0) continue;
    const x = lerp(gx, rp[0], ring), y = lerp(gy, rp[1] + 30, ring), s = lerp(0.62, 0.5, ring);
    grp(g, on * gridA, (c) => face(c, x, y, s, i));
  }
  goldArc(g, 540, 730, 220, 0, ease(seg(t, 68.4, 69.6)) * TAU, 9);
}
function sBook(g, L, t) {
  const up = easeOut(seg(t, 70.2, 71.2)), open = ease(seg(t, 74.2, 75.0));
  if (open < 1) grp(g, 1 - open, (c) => {
    const y = lerp(1180, 520, up); c.fillStyle = INK; c.fillRect(330, y, 420, 500); c.fillStyle = INK2; c.fillRect(330, y, 26, 500);
    c.strokeStyle = GOLD; c.lineWidth = 3; c.strokeRect(372, y + 26, 352, 448);
    for (const [s, yy, sz] of [['THE HERO', 120, 52], ['WITH A', 188, 34], ['THOUSAND', 256, 52], ['FACES', 322, 52], ['JOSEPH CAMPBELL', 420, 24]]) lab(c, s, 548, y + yy, { size: sz, f: EB, w: 400, c: '#F2E6C8' });
  });
  if (open > 0) grp(g, open, (c) => {
    c.fillStyle = INK; c.beginPath(); c.moveTo(300, 1062); c.quadraticCurveTo(420, 990, 540, 1012); c.quadraticCurveTo(660, 990, 780, 1062); c.closePath(); c.fill();
    c.fillStyle = '#F7EEDA'; c.beginPath(); c.moveTo(316, 1056); c.quadraticCurveTo(424, 998, 536, 1018); c.lineTo(536, 1056); c.closePath(); c.fill(); c.beginPath(); c.moveTo(764, 1056); c.quadraticCurveTo(656, 998, 544, 1018); c.lineTo(544, 1056); c.closePath(); c.fill();
    glow(c, 540, 1010, 160, 0.28 * open);
    const cx = 540, cy = 640, r = 190, f = ease(seg(t, 74.8, 78.0));
    bigCircle(c, L, t, { cx, cy, r }); goldArc(c, cx, cy, r, 0, f * TAU, 8);
    const p = cpt(cx, cy, r, f * TAU); fig(c, { kind: 'student', x: p[0], y: p[1], s: 0.17, dir: 1 });
  });
  for (const [s, en, x, y, ta] of [['启程', 'Departure', 846, 560, 75.4], ['启蒙', 'Initiation', 540, 872, 76.3], ['归来', 'Return', 234, 560, 77.3]]) {
    const a = appear(t, ta, 83.8, 0.4); lab(L, s, x, y, { a, size: 40 }); frl(L, en, x, y + 40, { a, size: 26 }); }
  lab(L, '单一神话', 540, 560, { a: appear(t, 79.4, 83.8, 0.4), size: 46 }); frl(L, 'Monomyth', 540, 604, { a: appear(t, 79.6, 83.8, 0.4), size: 28 });
  frl(L, 'a word borrowed from James Joyce', 540, 690, { a: appear(t, 80.2, 83.8, 0.4), size: 22 });
}
// ------------------------------------------------------------------ Chapter II · departure
function sLucas(g, L, t) {
  const r = mulberry32(5), nb = Math.floor(4 + seg(t, 84.2, 86.4) * 6);
  for (let i = 0; i < nb; i++) { const x = 560 + r() * 360, y = FLOOR - 10 - r() * 6; g.fillStyle = PROP; g.beginPath(); g.arc(x, y, 12 + r() * 6, 0, 7); g.fill(); g.strokeStyle = INK2; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x - 8, y - 4); g.lineTo(x + 6, y + 2); g.stroke(); }
  desk(g, 400, FLOOR, 380, INK, 120);
  g.fillStyle = INK; g.fillRect(470, 912, 130, 30); g.fillRect(482, 896, 106, 18); g.fillStyle = PAPER; g.fillRect(502, 856, 66, 44); g.strokeStyle = PROP; g.lineWidth = 1; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(508, 866 + k * 9); g.lineTo(560, 866 + k * 9); g.stroke(); }
  g.fillStyle = INK; g.fillRect(700, 920, 50, 22); g.fillRect(716, 830, 8, 92); g.beginPath(); g.moveTo(690, 840); g.lineTo(760, 840); g.lineTo(740, 806); g.lineTo(712, 806); g.closePath(); g.fill();
  g.save(); g.globalAlpha = 0.28; g.fillStyle = '#FFF5D8'; shape(g, [[694, 842], [756, 842], [800, 942], [620, 942]]); g.fill(); g.restore();
  const pick = ease(seg(t, 86.0, 86.8)), opn = sm(seg(t, 86.9, 87.5));
  chairP(g, 336, FLOOR, 0.85 * 0.92, 1, INK2);
  const o = fig(g, { kind: 'man', x: 340, y: FLOOR, s: 0.85, seat: 1, glasses: true, reachF: [lerp(640, 450, pick), lerp(940, 890, pick)], reachB: [lerp(520, 440, pick), lerp(940, 900, pick)], look: lerp(-0.2, -0.25, pick) });
  g.fillStyle = INK; const m = o.mouth, S = o.S; g.beginPath(); smoothShape(g, [[m[0] + 4 * S, m[1] - 4 * S], [m[0] + 6 * S, m[1] + 16 * S], [m[0] - 10 * S, m[1] + 26 * S], [m[0] - 30 * S, m[1] + 6 * S], [m[0] - 30 * S, m[1] - 10 * S]]); g.fill();
  if (pick < 1) { g.fillStyle = INK; g.fillRect(lerp(620, 432, pick), lerp(930, 880, pick), 46, 14); }
  else { g.fillStyle = INK; g.save(); g.translate(452, 884); g.rotate(-0.3); g.fillRect(-30, -4, 60, 8); g.fillStyle = GOLD_HI; g.globalAlpha = opn; g.fillRect(-28, -10, 56, 6); g.restore(); glow(g, 456, 870, 150, 0.8 * opn); }
  lab(L, 'George Lucas', 540, 430, { a: appear(t, 84.8, 89.8, 0.4), size: 50, f: EB, w: 400, it: true }); frl(L, '1970s', 540, 486, { a: appear(t, 85.0, 89.8, 0.4), size: 28 });
}
function sCall(g, L, t) {
  miniMap(g, L, t, 0, 0.07, 90.6, 92.0, [['召唤', 'The Call', 90.7, 94.9], ['拒绝', 'Refusal', 95.1, 97.8]], 97.9);
  hut(g, 190, FLOOR, 1.0); floorBand(g);
  const dim = 1 - 0.55 * sm(seg(t, 95.2, 96.0));
  const ow = easeOut(seg(t, 90.8, 91.6)); if (ow > 0) grp(g, dim, (c) => owl(c, lerp(980, 730, ow), lerp(560, 650, ow), 0.9, t));
  const rb = easeOut(seg(t, 91.8, 92.6)); if (rb > 0) grp(g, dim, (c) => rabbit(c, lerp(980, 640, rb), FLOOR, 0.8, -1, rb < 1 ? (t - 91.8) * 2.5 : 0));
  const dr = easeOut(seg(t, 92.8, 93.6)); if (dr > 0) grp(g, dim, (c) => droid(c, lerp(1020, 850, dr), FLOOR, 0.72, t, sm(seg(t, 93.6, 94.0))));
  const turn = seg(t, 95.2, 95.7), back = seg(t, 95.8, 97.8), x = lerp(380, 300, ease(back));
  fig(g, { kind: 'student', x, y: FLOOR, s: 0.82, dir: turn < 0.5 ? 1 : -1, flip: Math.max(0.15, Math.abs(Math.cos(Math.PI * turn))), walk: (380 - x) / 95, wa: wav(back), look: t < 95 ? 0.08 * sm(seg(t, 90.8, 91.6)) : -0.15 });
}
function sMentor(g, L, t) {
  miniMap(g, L, t, 0.07, 0.17, 98.6, 99.6, [['导师', 'The Mentor', 98.8, 105.4]], 105.6);
  floorBand(g);
  popGrp(g, t, 99.0, 250, FLOOR, (c) => elder(c, { x: 250, y: FLOOR, s: 0.8, dir: -1, hat: 'point', beard: 1.1, staff: true }));
  popGrp(g, t, 100.0, 430, FLOOR, (c) => elder(c, { x: 430, y: FLOOR, s: 0.8, dir: -1, beard: 1.6, glasses: true, longhair: true }));
  popGrp(g, t, 101.0, 610, FLOOR, (c) => elder(c, { x: 610, y: FLOOR, s: 0.8, dir: -1, hat: 'hood', beard: 0.5, hilt: true }));
  popGrp(g, t, 102.5, 800, FLOOR, (c) => turtle(c, 800, FLOOR, 0.82, -1));
}
function sThreshold(g, L, t) {
  miniMap(g, L, t, 0.17, 0.26, 109.4, 110.2, [['门槛', 'The Threshold', 106.6, 111.6]], 111.7);
  const ph2 = sm(seg(t, 108.6, 109.0));
  if (ph2 < 1) grp(g, 1 - ph2, (c) => {
    floorBand(c);
    const off = easeOut(seg(t, 106.2, 106.9)), take = ease(seg(t, 107.6, 108.1)), eat = ease(seg(t, 108.1, 108.5));
    const mo = fig(c, { kind: 'man', bald: true, glasses: true, x: 680, y: FLOOR, s: 0.86, dir: -1, reachF: [lerp(650, 548, off), lerp(960, 872, off)], reachB: [lerp(660, 570, off), lerp(960, 906, off)], look: -0.08 });
    pill(c, mo.handB[0] + 4, mo.handB[1] - 12, 0.7, 0.15, PROP2, off);
    const gp0 = [mo.handF[0] - 2, mo.handF[1] - 12], ho = fig(c, { kind: 'student', x: 400, y: FLOOR, s: 0.84, dir: 1, noDraw: true });
    const reach = t < 107.6 ? undefined : t < 108.1 ? [lerp(450, gp0[0], take), lerp(930, gp0[1] + 8, take)] : [lerp(gp0[0], ho.mouth[0] + 8, eat), lerp(gp0[1] + 8, ho.mouth[1] + 8, eat)];
    const hh = fig(c, { kind: 'student', x: 400, y: FLOOR, s: 0.84, dir: 1, reachF: reach, look: 0.06 });
    const gp = t < 108.0 ? gp0 : [hh.handF[0], hh.handF[1] - 8];
    if (t < 108.45) { glow(c, gp[0], gp[1], 54, off * 0.9); pill(c, gp[0], gp[1], 0.7, -0.2, GOLD, off); }
  });
  if (ph2 > 0) grp(g, ph2, (c) => {
    floorBand(c);
    c.fillStyle = PROP2; c.fillRect(600, 560, 140, 502); c.strokeStyle = INK2; c.lineWidth = 2;
    for (let y = 560, row = 0; y < FLOOR; y += 34, row++) { c.beginPath(); c.moveTo(600, y); c.lineTo(740, y); c.stroke(); for (let x = 600 + (row % 2) * 35; x < 740; x += 70) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + 34); c.stroke(); } }
    sign(c, 670, 640, 84, 52, '9¾', { fs: 32 });
    const ru = seg(t, 108.8, 110.1), rx = lerp(150, 690, easeIn(ru) * 0.55 + ru * 0.45);
    c.save(); c.beginPath(); c.rect(MX0, MY0, 600 - MX0, MY1 - MY0); c.clip();
    const o = fig(c, { kind: 'student', x: rx, y: FLOOR, s: 0.78, dir: 1, walk: rx / 70, wa: 1, lean: 0.25, reachF: [rx + 90, 920], reachB: [rx + 84, 930] });
    c.fillStyle = INK; c.lineWidth = 6; c.strokeStyle = INK; c.beginPath(); c.moveTo(rx + 88, 918); c.lineTo(rx + 110, 1030); c.lineTo(rx + 250, 1030); c.stroke();
    c.fillRect(rx + 120, 960, 120, 60); c.fillRect(rx + 140, 900, 80, 56); c.beginPath(); c.arc(rx + 180, 900, 40, Math.PI, 0); c.fill();
    for (const wx of [rx + 130, rx + 230]) { c.beginPath(); c.arc(wx, 1044, 16, 0, 7); c.fill(); }
    c.restore();
    for (let k = 0; k < 3; k++) { const rt = t - 109.6 - k * 0.25; if (rt > 0 && rt < 1.2) { c.save(); c.globalAlpha = 0.7 * (1 - rt / 1.2); c.strokeStyle = INK2; c.lineWidth = 3; c.beginPath(); c.ellipse(602, 930, 10 + rt * 40, 30 + rt * 120, 0, 0, 7); c.stroke(); c.restore(); } }
    glow(c, 602, 930, 160, 0.5 * pulse(t, 110.1, 1.2));
  });
}
// ------------------------------------------------------------------ Chapter III · die once, come back
function sOrdeal(g, L, t) {
  const fall = seg(t, 115.0, 116.6), dark = sm(seg(t, 115.8, 116.5)) * (1 - 0.65 * sm(seg(t, 120.4, 121.8))), rise = ease(seg(t, 118.0, 120.6));
  demon(g, 800, 1080, 0.95 - 0.05 * sm(seg(t, 115, 117)), t);
  g.fillStyle = INK; g.beginPath(); g.moveTo(MX0, 850); g.lineTo(320, 852); g.lineTo(338, 900); g.lineTo(300, 1140); g.lineTo(MX0, 1140); g.fill();
  g.beginPath(); g.moveTo(MX1, 850); g.lineTo(760, 852); g.lineTo(742, 900); g.lineTo(780, 1140); g.lineTo(MX1, 1140); g.fill();
  const gap = 60 * easeOut(seg(t, 115.0, 115.6));
  g.save(); g.beginPath(); g.rect(MX0, MY0, 540 - gap / 2 - MX0, MY1 - MY0); g.clip(); g.fillStyle = INK; g.beginPath(); g.moveTo(320, 852); g.quadraticCurveTo(540, 820, 760, 852); g.lineTo(760, 872); g.quadraticCurveTo(540, 842, 320, 872); g.fill(); g.restore();
  g.save(); g.beginPath(); g.rect(540 + gap / 2, MY0, MX1, MY1 - MY0); g.clip(); g.translate(0, 300 * easeIn(seg(t, 115.2, 116.2))); g.fillStyle = INK; g.beginPath(); g.moveTo(320, 852); g.quadraticCurveTo(540, 820, 760, 852); g.lineTo(760, 872); g.quadraticCurveTo(540, 842, 320, 872); g.fill(); g.restore();
  if (fall < 1) { g.save(); const fy = 300 * fall * fall; g.translate(540, 836 + fy); g.rotate(fall * 1.6); g.globalAlpha = 1 - sm(seg(t, 116.0, 116.6)); elder(g, { x: 0, y: 0, s: 0.62, dir: 1, hat: 'point', beard: 1.0, staff: true, reachF: [30, -260], upF: true }); g.restore(); }
  const ab = g.createLinearGradient(0, 880, 0, MY1); ab.addColorStop(0, 'rgba(23,18,14,0)'); ab.addColorStop(1, 'rgba(23,18,14,0.85)'); g.fillStyle = ab; g.fillRect(320, 880, 440, MY1 - 880);
  if (dark > 0.003) { g.fillStyle = `rgba(16,12,9,${0.92 * dark})`; g.fillRect(MX0, MY0, MX1 - MX0, MY1 - MY0); }
  if (t > 118.0) { const y = lerp(1180, 880, rise); glow(g, 540, y - 150, 240, sm(seg(t, 118.0, 119.2))); grp(g, sm(seg(t, 118.0, 118.8)), (c) => elder(c, { x: 540, y, s: 0.62, dir: 1, hat: null, beard: 1.0, staff: true, col: '#F4EAD2', reachF: [560, y - 250], upF: true })); }
  miniMap(g, L, t, 0.26, 0.5, 112.6, 115.6, [['磨难', 'The Ordeal', 112.7, 115.6]], 115.7, 112.6);
}
function sBoon(g, L, t) {
  const z = ease(seg(t, 124.2, 125.6)), rev = sm(seg(t, 125.0, 126.2));
  g.save(); cam(g, lerp(540, 650, z), lerp(735, 800, z), lerp(1, 1.55, z));
  floorBand(g, FLOOR);
  const un = ease(seg(t, 122.4, 123.4)), top = 660, bot = lerp(690, 940, un);
  panda(g, 330, FLOOR, 0.85, [560, 840]);
  g.fillStyle = GOLD; g.fillRect(560, top, 180, bot - top); const sh = g.createLinearGradient(560, top, 740, bot); sh.addColorStop(0, 'rgba(255,244,210,0.55)'); sh.addColorStop(0.5, 'rgba(255,244,210,0)'); sh.addColorStop(1, 'rgba(255,244,210,0.35)'); g.fillStyle = sh; g.fillRect(560, top, 180, bot - top);
  if (rev > 0) { g.save(); g.beginPath(); g.rect(560, top, 180, bot - top); g.clip(); g.globalAlpha = 0.55 * rev; g.fillStyle = GOLD_DK; g.translate(650, 860); g.scale(-0.5, 0.5); g.beginPath(); g.arc(22, -292 + 220, 78, 0, 7); g.fill(); g.beginPath(); g.arc(-32, -356 + 220, 28, 0, 7); g.fill(); g.beginPath(); g.arc(62, -362 + 220, 28, 0, 7); g.fill(); g.beginPath(); g.ellipse(92, -272 + 220, 28, 22, 0.2, 0, 7); g.fill(); g.restore(); }
  g.fillStyle = INK; g.beginPath(); g.roundRect(548, top - 16, 204, 18, 9); g.fill(); g.beginPath(); g.roundRect(548, bot - 2, 204, 18, 9); g.fill();
  g.restore();
  glow(g, 540, 735, 260 * z, 0.35 * rev);
  miniMap(g, L, t, 0.5, 0.62, 122.6, 123.8, [['恩赐', 'The Boon', 122.8, 127.6]], 127.7);
}
function sReturn(g, L, t) {
  const ph2 = sm(seg(t, 132.0, 132.6));
  if (ph2 < 1) grp(g, 1 - ph2, (c) => {
    const sh = sm(seg(t, 128.8, 129.6)); if (sh > 0) { c.save(); c.globalAlpha = 0.3 * sh; const gr = c.createLinearGradient(0, MY0, 0, 700); gr.addColorStop(0, 'rgba(230,203,131,0.2)'); gr.addColorStop(1, 'rgba(230,203,131,0.95)'); c.fillStyle = gr; shape(c, [[610, MY0], [760, MY0], [700, 700], [560, 700]]); c.fill(); c.restore(); }
    floorBand(c);
    c.fillStyle = INK; c.beginPath(); smoothShape(c, [[MX1 + 10, FLOOR], [MX1 + 10, 740], [800, 712], [640, 694], [548, 700], [536, 716], [600, 744], [700, 790], [740, 900], [760, FLOOR]], true); c.fill();
    lion(c, 630, 702, 0.66, -1, sm(seg(t, 129.7, 130.1)) * (1 - sm(seg(t, 131.2, 131.8))));
    c.fillStyle = INK; c.fillRect(220, 900, 14, 162); c.beginPath(); c.ellipse(226, 900, 120, 22, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(190, 884, 70, 16, 0, 0, 7); c.fill();
  });
  if (ph2 > 0) grp(g, ph2, (c) => {
    floorBand(c); bodhi(c, 760, FLOOR, 1.0);
    glow(c, 650, 790, 120, 0.8); buddha(c, 650, FLOOR, 0.82, -1);
    [220, 300, 380, 460].forEach((x, i) => fig(c, { kind: 'toga', x, y: FLOOR, s: 0.6, dir: 1, sit: 1, look: 0.15, bow: 0.05 * Math.sin(t * 2 + i) }));
  });
  miniMap(g, L, t, 0.62, 0.8, 128.6, 133.4, [['归来', 'The Return', 128.8, 135.6]], 135.7);
}
const ICONS = [
  [0.07, (c, x, y) => { c.fillStyle = PAPER; c.fillRect(x - 26, y - 17, 52, 34); c.strokeStyle = INK; c.lineWidth = 2.5; c.strokeRect(x - 26, y - 17, 52, 34); c.beginPath(); c.moveTo(x - 26, y - 17); c.lineTo(x, y + 3); c.lineTo(x + 26, y - 17); c.stroke(); c.fillStyle = GOLD; c.beginPath(); c.arc(x, y + 3, 6, 0, 7); c.fill(); }],
  [0.17, (c, x, y) => { c.fillStyle = INK; c.beginPath(); c.ellipse(x, y + 18, 34, 7, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(x - 20, y + 18); c.quadraticCurveTo(x - 6, y - 20, x - 26, y - 44); c.quadraticCurveTo(x + 8, y - 20, x + 20, y + 18); c.fill(); }],
  [0.33, (c, x, y) => pill(c, x, y, 0.9, -0.4, GOLD)],
  [0.5, (c, x, y) => { c.strokeStyle = INK; c.lineWidth = 5; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 30, y - 6); c.lineTo(x - 8, y - 6); c.lineTo(x, y + 14); c.lineTo(x + 8, y - 4); c.lineTo(x + 30, y - 4); c.stroke(); }],
  [0.62, (c, x, y) => { c.fillStyle = GOLD; c.fillRect(x - 18, y - 22, 36, 44); c.fillStyle = INK; c.fillRect(x - 24, y - 28, 48, 8); c.fillRect(x - 24, y + 20, 48, 8); }],
  [0.83, (c, x, y) => lion(c, x + 14, y + 22, 0.3, -1, 0)],
];
function sDiag(g, L, t) {
  const cx = 540, cy = 720, r = 260, f = ease(seg(t, 136.6, 140.4)), done = sm(seg(t, 140.3, 140.9));
  bigCircle(g, L, t, { cx, cy, r }); goldArc(g, cx, cy, r, 0, f * TAU, 9);
  ICONS.forEach(([fr, fn]) => { const p = cpt(cx, cy, r + 70, fr * TAU); grp(g, sm(seg(t, 136.4 + fr * 3.8, 136.8 + fr * 3.8)), (c) => fn(c, p[0], p[1])); });
  const p = cpt(cx, cy, r, f * TAU);
  if (f < 1) fig(g, { kind: 'student', x: p[0], y: p[1], s: 0.22, dir: 1 });
  grp(g, 1 - done * 0.7, (c) => fig(c, { kind: 'student', x: cx - 26, y: cy - r, s: 0.22, dir: 1, col: done > 0 ? PROP : INK }));
  if (done > 0) { glow(g, cx + 26, cy - r - 36, 70, done); grp(g, done, (c) => fig(c, { kind: 'student', x: cx + 26, y: cy - r, s: 0.22, dir: -1, reachF: [cx - 4, cy - r - 46] })); }
  lab(L, '日常世界', cx, cy - 120, { a: appear(t, 136.8, 141.8, 0.4), size: 40 }); lab(L, '未知之地', cx, cy + 112, { a: appear(t, 137.0, 141.8, 0.4), size: 40 });
}
// ------------------------------------------------------------------ Chapter IV · other voices
function sMemo(g, L, t) {
  const ph2 = sm(seg(t, 146.9, 147.4));
  if (ph2 < 1) grp(g, 1 - ph2, (c) => {
    floorBand(c); desk(c, 200, FLOOR, 300, INK, 130);
    c.fillStyle = INK; c.fillRect(250, 870, 170, 62); c.beginPath(); c.moveTo(262, 870); c.lineTo(408, 870); c.lineTo(390, 840); c.lineTo(280, 840); c.closePath(); c.fill(); c.fillStyle = INK2; c.fillRect(280, 856, 110, 6);
    for (let k = 0; k < 14; k++) { const t0 = 143.0 + k * 0.27, u = seg(t, t0, t0 + 1.7); if (u <= 0) continue;
      const x = lerp(400, 1080, u) + Math.sin(k * 3) * 20 * u, y = lerp(850, 600 + (k % 5) * 50, Math.sqrt(u)) - Math.sin(u * Math.PI) * 60;
      c.save(); c.translate(x, y); c.rotate(u * (k % 2 ? 4 : -3)); c.fillStyle = PAPER; c.fillRect(-26, -34, 52, 68); c.strokeStyle = PROP; c.lineWidth = 1.5; c.strokeRect(-26, -34, 52, 68); for (let l = 0; l < 5; l++) { c.beginPath(); c.moveTo(-18, -22 + l * 11); c.lineTo(18, -22 + l * 11); c.stroke(); } c.restore(); }
    lab(L, '1985', 300, 430, { a: appear(t, 142.6, 146.8, 0.4), size: 80, f: EB, w: 400 });
    frl(L, 'A Practical Guide to “The Hero with a Thousand Faces”', 540, 500, { a: appear(t, 143.0, 146.8, 0.4), size: 24 });
  });
  if (ph2 > 0) grp(g, ph2, (c) => {
    floorBand(c); const sp = 180, off = ((t - 147) * sp) % 90;
    c.fillStyle = INK; c.fillRect(MX0, 1000, MX1 - MX0, 18); for (let x = MX0 + 20 - off; x < MX1; x += 45) { c.beginPath(); c.arc(x, 1030, 12, 0, 7); c.fill(); }
    const ph = (((t - 146.8) % 0.5) + 0.5) % 0.5 / 0.5, hp = ph < 0.4 ? easeIn(ph / 0.4) : 1 - ease((ph - 0.4) / 0.6);
    for (let x = 260 - off; x < 470; x += 90) { c.fillStyle = PROP; c.beginPath(); c.ellipse(x, 980, 30, 20, 0, 0, 7); c.fill(); }
    c.fillStyle = INK; c.fillRect(526, MY0, 28, 380 + 200 * hp); c.fillRect(470, 700 + 200 * hp, 140, 90); c.fillRect(440, MY0, 200, 40);
    for (let x = 640 - off; x < MX1 + 60; x += 90) { const o = fig(c, { kind: 'student', x, y: 1000, s: 0.42, dir: 1, reachF: [x + 24, 1000 - 170], upF: true }); c.fillStyle = INK; c.fillRect(o.handF[0] - 2.5, o.handF[1] - 84, 5, 88); c.fillRect(o.handF[0] - 12, o.handF[1] - 4, 24, 5); }
  });
}
const STORIES = [
  (c, x) => { c.fillRect(x - 6, 840, 12, 60); c.beginPath(); c.arc(x, 820, 46, 0, 7); c.fill(); },
  (c, x) => { c.fillRect(x - 40, 840, 80, 60); c.beginPath(); c.moveTo(x - 50, 840); c.lineTo(x, 790); c.lineTo(x + 50, 840); c.fill(); },
  (c, x) => { fig(c, { kind: 'woman', x: x - 20, y: 900, s: 0.42, dir: 1, reachF: [x + 6, 790], upF: true }); fig(c, { kind: 'man', x: x + 26, y: 900, s: 0.44, dir: -1, reachF: [x, 790], upF: true }); },
  (c, x) => { fig(c, { kind: 'woman', x, y: 900, s: 0.46, dir: 1, baby: true, reachF: [x + 30, 820] }); },
  (c, x) => { c.beginPath(); smoothShape(c, [[x - 70, 900], [x - 40, 850], [x, 846], [x + 40, 820], [x + 70, 790], [x + 60, 830], [x + 70, 900]]); c.fill(); c.beginPath(); c.moveTo(x - 10, 846); c.lineTo(x - 40, 780); c.lineTo(x + 10, 830); c.fill(); },
  (c, x) => { fig(c, { kind: 'man', x: x - 20, y: 900, s: 0.42, dir: 1, sit: 1 }); fig(c, { kind: 'girl', x: x + 30, y: 900, s: 0.5, dir: -1, sit: 1 }); },
  (c, x) => { c.fillRect(x - 4, 800, 8, 100); c.beginPath(); c.moveTo(x + 4, 806); c.lineTo(x + 60, 820); c.lineTo(x + 4, 836); c.fill(); c.beginPath(); c.ellipse(x, 900, 40, 8, 0, 0, 7); c.fill(); },
  (c, x) => { fig(c, { kind: 'toga', x, y: 900, s: 0.46, dir: -1, bow: 0.5, cane: true }); },
];
function sCutter(g, L, t) {
  floorBand(g); g.fillStyle = INK; g.fillRect(150, 900, 780, 18); g.fillRect(170, 918, 16, 144); g.fillRect(894, 918, 16, 144);
  const down = easeIn(seg(t, 151.3, 152.0)), lift = ease(seg(t, 152.5, 153.5)), sweep = seg(t, 153.7, 155.4);
  const cy = lerp(200, 830, down) - 420 * lift, inC = (x) => Math.abs(x - 540) < 150;
  STORIES.forEach((fn, i) => {
    const x = 210 + i * 95, inside = inC(x);
    if (inside && t > 152.0) { g.save(); g.translate(0, -420 * lift); g.beginPath(); g.arc(540, 830, 140, 0, 7); g.clip(); g.fillStyle = INK; fn(g, x); g.restore(); return; }
    const side = x < 540 ? -1 : 1, fu = easeIn(sweep);
    g.save(); g.translate(side * 260 * fu, 400 * fu * fu); g.translate(x, 900); g.rotate(side * fu * 1.2); g.translate(-x, -900); g.globalAlpha = 1 - sm(seg(t, 154.6, 155.4)); g.fillStyle = INK; fn(g, x); g.restore();
  });
  g.save(); g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.arc(540, cy, 140, 0, 7); g.stroke(); g.fillStyle = INK; g.fillRect(526, MY0 - 20, 28, cy - 140 - MY0 + 20); g.restore();
}
function sHeroine(g, L, t) {
  const cx = 540, cy = 770, r = 250;
  g.save(); g.strokeStyle = GOLD; g.lineWidth = 6; g.globalAlpha = 0.85; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.stroke(); g.restore();
  g.fillStyle = INK; g.fillRect(484, 372, 112, 152); g.fillStyle = '#FBF2D8'; g.fillRect(498, 386, 84, 134); glow(g, 540, 460, 110, 0.6);
  const st = ease(seg(t, 165.9, 167.4)), walk = seg(t, 167.2, 169.6);
  const wx = lerp(540, 820, ease(walk)), wy = lerp(520, 600, ease(walk));
  if (st > 0) { g.save(); g.strokeStyle = GOLD; g.lineWidth = 6; g.lineCap = 'round'; g.shadowColor = 'rgba(230,203,131,0.9)'; g.shadowBlur = 14; g.beginPath(); g.moveTo(560, 520); g.quadraticCurveTo(700, 500, lerp(560, 900, st), lerp(520, 640, st)); g.stroke(); g.restore(); }
  fig(g, { kind: 'woman', x: st < 0.5 ? 540 : wx, y: st < 0.5 ? 520 : wy, s: 0.4, dir: 1, box: t > 165.9, walk: (wx - 540) / 40, wa: wav(walk) });
  for (let i = 0; i < 5; i++) {
    const a0 = [1.2, 2.2, 3.1, 4.0, 5.0][i], u = ease(seg(t, 156.4 + i * 0.3, 163.4)), a = lerp(a0, i < 2 ? TAU * 0.06 + i * 0.12 : TAU - 0.1 - (i - 2) * 0.12, u) % TAU;
    const p = cpt(cx, cy, r, a), dir = a < Math.PI ? -1 : 1;
    g.save(); g.translate(p[0], p[1]); g.rotate(a + (a > Math.PI ? 0 : 0)); g.translate(-p[0], -p[1]); fig(g, { kind: 'student', x: p[0], y: p[1], s: 0.28, dir: a < Math.PI ? -1 : 1, walk: u * 8, wa: u < 1 ? 1 : 0, look: 0.2 }); g.restore();
  }
}
// ------------------------------------------------------------------ coda: the same cinema, then the street home
function codaMovie(g, t) {
  const { x0, y0, x1, y1 } = MS; g.fillStyle = INK; g.fillRect(x0, y0, x1 - x0, y1 - y0);
  const sc = (t - 170) * 26; for (let i = 0; i < 18; i++) { const y = y1 - 20 + i * 34 - sc; if (y < y0 - 10 || y > y1 + 10) continue; g.fillStyle = PROP; g.fillRect(358 - 60 - (i % 3) * 10, y, 80 + (i % 3) * 20, 6); g.fillRect(372, y, 70 - (i % 4) * 8, 6); }
}
function sCinema2(g, L, t) {
  const z = ease(seg(t, 174.1, 175.3)), ph = sm(seg(t, 173.9, 174.3));
  const A = { reachF: ph > 0 ? [lerp(600, 560, ph), lerp(990, 900, ph)] : undefined, phone: ph > 0.5, look: -0.18 * ph };
  g.save(); cam(g, lerp(540, 568, z), lerp(735, 890, z), lerp(1, 2.7, z));
  const o = cinemaSet(g, t, { movie: codaMovie, wash: lerp(0.42, 0.12, sm(seg(t, 170.2, 171.4))), beam: 1 - sm(seg(t, 170.2, 171.4)), A });
  if (ph > 0) { phoneGlow(g, o.handF, ph); }
  if (z > 0.3) { g.save(); g.globalAlpha = sm(seg(t, 174.6, 175.2)); g.translate(o.handF[0] + 4, o.handF[1] - 58); g.fillStyle = '#FBF2D8'; g.beginPath(); g.roundRect(-64, -20, 128, 34, 8); g.fill(); g.fillStyle = INK; g.font = `700 13px ${SERIF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('爸：这周回家吗？', 0, -3); g.restore(); }
  g.restore();
}
function sStreet(g, L, t) {
  wash(g, 0.5, '28,22,18');
  const r = mulberry32(61); for (let i = 0; i < 12; i++) { const x = MX0 + i * 72 + r() * 20, h = 160 + r() * 240; g.fillStyle = PROP; g.globalAlpha = 0.7; g.fillRect(x, FLOOR - h, 62, h); g.globalAlpha = 1; for (let k = 0; k < 4; k++) if (r() > 0.6) { g.fillStyle = 'rgba(251,242,216,0.35)'; g.fillRect(x + 12 + (k % 2) * 22, FLOOR - h + 24 + Math.floor(k / 2) * 40, 12, 18); } }
  floorBand(g);
  g.fillStyle = INK; g.fillRect(150, 800, 132, 262); g.fillStyle = '#FBF2D8'; g.fillRect(166, 816, 100, 246); sign(g, 216, 772, 96, 40, 'EXIT', { fs: 24 });
  g.fillStyle = INK; g.fillRect(516, 640, 10, 422); g.fillRect(516, 640, 70, 8); g.beginPath(); g.moveTo(566, 648); g.lineTo(606, 648); g.lineTo(596, 672); g.lineTo(576, 672); g.closePath(); g.fill();
  g.save(); g.globalAlpha = 0.25; g.fillStyle = '#FFF5D8'; shape(g, [[576, 672], [596, 672], [700, FLOOR], [470, FLOOR]]); g.fill(); g.restore();
  g.fillStyle = INK; g.fillRect(800, 900, 140, 162); g.beginPath(); g.moveTo(786, 904); g.lineTo(870, 838); g.lineTo(954, 904); g.closePath(); g.fill();
  const home = 0.55 + 0.45 * sm(seg(t, 196.6, 197.4)); g.fillStyle = GOLD_HI; g.fillRect(828, 940, 40, 40); glow(g, 848, 960, 120 * home, home);
  const w1 = seg(t, 180.4, 193.6), w2 = seg(t, 197.6, 202.0), x = t < 197.6 ? lerp(220, 560, ease(w1)) : lerp(560, 740, w2);
  const typing = t > 194.0 && t < 197.4, hold = sm(seg(t, 194.0, 194.5)) * (1 - sm(seg(t, 196.9, 197.4)));
  const o = fig(g, { kind: 'man', x, y: FLOOR, s: 0.62, dir: 1, walk: t < 197.6 ? (x - 220) / 95 : (x - 220) / 95, wa: t < 197.6 ? wav(w1) : wav(w2) * 0.9 + 0.1 * (t < 201.8), reachF: hold > 0.01 ? [lerp(x + 20, x + 44, hold), lerp(FLOOR - 150, FLOOR - 196, hold)] : undefined, phone: hold > 0.3, look: -0.25 * hold + 0.05 });
  if (hold > 0.01) phoneGlow(g, o.handF, hold * (0.7 + 0.3 * (typing ? Math.abs(Math.sin(t * 9)) : 1)));
}
function sEnd(g, L, t) {
  const cx = 540, cy = 720, r = 250, gap = 0.07;
  bigCircle(g, L, t, { cx, cy, r, ghostA: 0.6 });
  goldArc(g, cx, cy, r, gap * TAU, (gap + (1 - 2 * gap) * ease(seg(t, 202.3, 205.0))) * TAU, 9);
  fig(g, { kind: 'man', x: cx - 40, y: cy - r + 4, s: 0.26, dir: 1, look: 0.1 });
}
ENDCARD = (g, t) => {
  const a = appear(t, 203.0, 211.0, 0.8); if (a <= 0) return;
  lab(g, '「我们以为会孤身一人，', 540, 1252, { a, size: 44, c: THEME.cap });
  lab(g, '却将与整个世界同在。」', 540, 1318, { a: a * sm(seg(t, 203.6, 204.3)), size: 44, c: THEME.cap });
  lab(g, '—— 约瑟夫·坎贝尔《千面英雄》', 540, 1392, { a: a * sm(seg(t, 204.4, 205.1)), size: 28, w: 500, f: SANS, c: IVORY2 });
};
const SCN0 = [
  [0, 20, sCinema], [20, 26, sTitle], [26, 30, sNovel], [30, 34, sShow], [34, 40, sGame],
  [40, 48, sCrash], [48, 56, sCabin], [56, 70, sMyths], [70, 84, sBook],
  [84, 90, sLucas], [90, 98, sCall], [98, 106, sMentor], [106, 112, sThreshold],
  [112, 122, sOrdeal], [122, 128, sBoon], [128, 136, sReturn], [136, 142, sDiag],
  [142, 150, sMemo], [150, 156, sCutter], [156, 170, sHeroine],
  [170, 180, sCinema2], [180, 202, sStreet], [202, 212, sEnd],
];
const SCN = SCN0.map(([a, b, f]) => a >= 26 ? [a + 2, b + 2, SH(f, 2)] : f === sTitle ? [a, b + 2, f] : [a, b, f]);
const EC0 = ENDCARD; ENDCARD = (g, t) => EC0(g, t - 2);
const END = 214.0;
