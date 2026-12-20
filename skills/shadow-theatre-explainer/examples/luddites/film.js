// =====================================================================  《卢德主义》 The Luddites — from the Yorkshire croppers of 1812 to the age of AI
// Arc: question (an office, an AI image in ten seconds) → phenomena in passing (self-checkout · toll booths) → story × idea:
// I the croppers and the machines, II General Ludd (what they broke, and why), III the cost → IV other voices → V Neo-Luddism and AI
// → callback in the same office. 1 bar = 2.0 s (6/8 at 180 eighths/min for the folk band, 4/4 at 120 for the machines and the synths).
// Accent: GOLD = the gain a machine produces (coins, output, the time it saves). Pale silhouettes = legend, memory, the shadow of the past.
// Modern scenes get a cool wash; 1812 scenes stay warm; night scenes get a dark wash (no labels in night scenes).
useFrame('theatre');
const CAPS = [
  [0.8, 4.4, '「这张图，AI十秒就画完了。」'],
  [4.6, 8.4, '「你学了十年的手艺，还有用吗？」'],
  [8.6, 12.2, '「公司说，这叫降本增效。」'],
  [12.4, 16.4, '如果机器要取代你，你会砸了它吗？'],
  [24.4, 27.8, '超市里，收银员换成了自助机。'],
  [28.4, 31.8, '高速上，收费亭的灯一盏盏熄了。'],
  [32.5, 37.3, '两百多年前，英格兰约克郡的手艺人，也走到过这个路口。'],
  [37.5, 42.7, '他们是剪绒工：一把大剪刀近20公斤，专把呢绒表面剪平。'],
  [42.9, 47.5, '学徒七年才能出师，工钱高，在行里受人尊敬。'],
  [48.4, 52.8, '后来有了起绒机和剪绒机，一台顶好几个熟练工。'],
  [53.0, 57.4, '厂主雇来没出师的学徒，工钱压得更低。'],
  [58.4, 62.4, '他们先去议会请愿：按老法律，起绒机本该禁用。'],
  [62.6, 66.4, '1809年，议会把这些老法律一并废除了。'],
  [66.4, 71.0, '1811年起，厂主们陆续收到恐吓信，署名「卢德将军」。'],
  [71.2, 75.2, '传说里，卢德是个一怒之下砸了织机的学徒。'],
  [76.4, 80.4, '他们夜里蒙面出动，抡的大锤叫「以诺」。'],
  [80.6, 85.6, '造剪绒机的铁匠也叫以诺。据说他们喊：以诺造的，以诺来砸！'],
  [86.4, 91.4, '他们并非见机器就砸，砸的多是被用来压工资、做次品的机器。'],
  [91.6, 96.0, '史学家霍布斯鲍姆称之为：「用暴动进行的集体谈判」。'],
  [96.4, 100.8, '今天，「卢德分子」成了贬义词：害怕新技术的人。'],
  [101.0, 105.6, '可他们恨的，也许不是机器，而是机器被拿来干什么。'],
  [106.4, 111.4, '1812年4月，他们夜袭一座工厂，被枪火打退，两人死去。'],
  [114.4, 118.6, '厂主霍斯福尔扬言，要骑马踏过卢德分子的血。'],
  [118.8, 122.8, '4月28日，他在回家路上遭伏击身亡。'],
  [124.4, 128.8, '政府调来一万多名士兵；砸机器，成了死罪。'],
  [129.0, 133.4, '1813年1月，约克，十几名卢德分子被处绞刑。'],
  [134.4, 138.0, '双方，都流了血。'],
  [140.4, 145.0, '经济学家会说：机器让布变便宜，长远看，带来了更多工作。'],
  [145.2, 150.6, '史学家艾伦算过：1780—1840年，产出涨46%，工资只涨12%。'],
  [150.8, 154.6, '「长远」来了——可那一代剪绒工，没等到。'],
  [154.8, 158.8, '他们输了。可他们问的问题，没有过时。'],
  [160.4, 165.4, '1995年，作家塞尔在纽约演讲时，用大锤砸了一台电脑。'],
  [168.4, 173.4, '2023年，好莱坞编剧罢工148天，合同里第一次写进AI条款。'],
  [173.6, 177.8, '他们没砸任何机器，要的是谈判桌上的一个座位。'],
  [178.4, 183.0, '乐观的人说：ATM普及后，美国的银行柜员一度不减反增。'],
  [183.2, 187.2, '担心的人说：这一次，机器学会的是「想」。'],
  [188.4, 193.4, '经济学家阿西莫格鲁的看法是：技术往哪儿走，是人选的。'],
  [194.6, 198.2, '「这张图，AI十秒就画完了。」'],
  [198.4, 202.2, '「……那省下来的时间，归谁？」'],
  [202.4, 207.4, '砸机器，拦不住机器；可这个问题，两百年前就有人问过。'],
  [207.6, 211.4, '这一次，你会怎么回答？'],
];
const CHAPTERS = [
  [32.3, 65.5, '第一章', 'Chapter I', '剪绒工'],
  [66.3, 105.5, '第二章', 'Chapter II', '卢德将军'],
  [106.3, 139.5, '第三章', 'Chapter III', '代价'],
  [140.3, 159.5, '第四章', 'Chapter IV', '另一种声音'],
  [160.3, 193.5, '第五章', 'Chapter V', '新卢德主义'],
];
const LABELS = ['卢德主义', 'The Luddites', '从1812年的剪绒工，到AI时代', '降本增效', '自助结账', '收费站', 'ETC', 'Yorkshire · c. 1800', '剪绒工', 'Cropper',
  '起绒机', 'Gig Mill', '剪绒机', 'Shearing Frame', '请愿书', '废除', '1809', 'Sir,', 'Ned Ludd', '1811', '以诺', 'Enoch', '工钱下调', 'Luddite', '/ˈlʌdaɪt/  n.',
  '卢德分子：', '害怕、反对', '新技术的人。', '1780', '1840', '1900', '产出 +46%', '工资 +12%', 'Neo-Luddite', '新卢德主义者', '1995 · New York', 'STRIKE', '第', '天', '148',
  'ATM', 'MDCCCXII', '「我想把那些卢德派剪绒工，', '从后人居高临下的傲慢中拯救出来。」', '—— E. P. 汤普森《英国工人阶级的形成》1963'];
const KEEP = ['剪绒工', '起绒机', '剪绒机', '约克郡', '「卢德将军」', '「以诺」', '以诺', '霍布斯鲍姆', '「卢德分子」', '霍斯福尔', '卢德分子', '1809年', '1811年', '1812年4月',
  '4月28日', '1813年1月', '1780—1840年', '一怒之下', '近20公斤重的大剪刀', '46%', '12%', '1995年', '2023年', '148天', 'AI条款', '阿西莫格鲁', 'ATM', '「想」', '近20公斤', '降本增效', '自助机', '收费亭', '塞尔', '一万多名'];
// ------------------------------------------------------------------ the frame: a printed broadside of 1812 (woodcut rules on rag paper)
FRAME_BUILD = function () {
  const c = mk(W, H), g = c.getContext('2d');
  g.fillStyle = '#ECE1C8'; g.fillRect(0, 0, W, H);
  g.save(); g.globalAlpha = 0.18; g.globalCompositeOperation = 'multiply'; for (let y = 0; y < H; y += 512) for (let x = 0; x < W; x += 512) g.drawImage(TEX.paper, x, y); g.restore();
  const vg = g.createRadialGradient(540, 860, 300, 540, 960, 1200); vg.addColorStop(0, 'rgba(120,88,48,0)'); vg.addColorStop(1, 'rgba(120,88,48,0.3)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  const r = mulberry32(3); for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(130,95,50,${0.025 + r() * 0.05})`; g.beginPath(); g.arc(r() * W, r() * H, 2 + r() * 16, 0, 7); g.fill(); }
  g.strokeStyle = INK; g.lineWidth = 9; g.strokeRect(38, 34, W - 76, 1404); g.lineWidth = 2; g.strokeRect(54, 50, W - 108, 1372);
  g.lineWidth = 2; g.beginPath(); g.moveTo(110, 112); g.lineTo(420, 112); g.moveTo(660, 112); g.lineTo(970, 112); g.stroke();
  g.fillStyle = INK; for (const x of [420, 660]) { g.save(); g.translate(x, 112); g.rotate(Math.PI / 4); g.fillRect(-6, -6, 12, 12); g.restore(); }
  g.font = `italic 400 34px ${EB}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('MDCCCXII', 540, 112);
  g.lineWidth = 8; g.strokeRect(MX0 - 20, MY0 - 20, MX1 - MX0 + 40, MY1 - MY0 + 40); g.lineWidth = 2; g.strokeRect(MX0 - 7, MY0 - 7, MX1 - MX0 + 14, MY1 - MY0 + 14);
  for (const [x, y] of [[MX0 - 20, MY0 - 20], [MX1 + 20, MY0 - 20], [MX0 - 20, MY1 + 20], [MX1 + 20, MY1 + 20]]) { g.save(); g.translate(x, y); g.rotate(Math.PI / 4); g.fillRect(-11, -11, 22, 22); g.restore(); }
  g.fillStyle = LINEN; g.fillRect(MX0, MY0, MX1 - MX0, MY1 - MY0);
  g.save(); g.beginPath(); g.rect(MX0, MY0, MX1 - MX0, MY1 - MY0); g.clip();
  const hot = g.createRadialGradient(540, 700, 60, 540, 735, 640); hot.addColorStop(0, 'rgba(255,250,236,0.7)'); hot.addColorStop(0.6, 'rgba(255,246,226,0.12)'); hot.addColorStop(1, 'rgba(120,96,60,0.22)'); g.fillStyle = hot; g.fillRect(0, 0, W, H);
  g.restore();
  g.save(); g.globalAlpha = 0.5; g.translate(540, 1640); g.strokeStyle = INK2; g.fillStyle = INK2; g.lineWidth = 6; g.lineCap = 'round';
  for (const k of [-1, 1]) { g.save(); g.rotate(k * 0.6); g.beginPath(); g.moveTo(0, -110); g.lineTo(0, 110); g.stroke(); g.restore(); }
  g.save(); g.rotate(-0.6); g.fillRect(-28, -132, 56, 34); g.restore(); g.save(); g.rotate(0.6); g.beginPath(); g.moveTo(-8, -120); g.lineTo(8, -120); g.lineTo(3, 30); g.lineTo(-3, 30); g.fill(); g.restore();
  g.restore();
  g.strokeStyle = 'rgba(23,18,14,0.5)'; g.lineWidth = 2; g.beginPath(); g.moveTo(200, 1800); g.lineTo(880, 1800); g.stroke();
  return c;
};
THEME = { cap: INK, capShadow: null, capGlow: 'rgba(242,234,214,0.92)', chapTop: GOLD_DK, chapMain: INK, chapLine: INK2, pit: false };
// ------------------------------------------------------------------ helpers
const TAU = Math.PI * 2;
function wash(g, a, col) { if (a <= 0.003) return; g.fillStyle = `rgba(${col},${a})`; g.fillRect(MX0, MY0, MX1 - MX0, MY1 - MY0); }
const cool = (g, a = 0.17) => wash(g, a, '92,116,138');                 // the present
const night = (g, a = 0.5) => wash(g, a, '26,20,15');                  // 1812, after dark
function glow(g, x, y, r, a = 1, col = '230,203,131') { if (a <= 0.003) return; const gr = g.createRadialGradient(x, y, 2, x, y, r); gr.addColorStop(0, `rgba(${col},${0.85 * a})`); gr.addColorStop(1, `rgba(${col},0)`); g.save(); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); }
function coin(g, x, y, r = 11, a = 1) { if (a <= 0.003) return; g.save(); g.globalAlpha *= a; g.fillStyle = GOLD; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = GOLD_DK; g.lineWidth = 2; g.stroke(); g.fillStyle = GOLD_HI; g.beginPath(); g.arc(x - r * 0.3, y - r * 0.3, r * 0.3, 0, 7); g.fill(); g.restore(); }
function sledge(g, hx, hy, ang, len, s = 1, col = INK) {                // a sledgehammer gripped at (hx, hy); ang: 0 = head straight up, + = tilted forward (clockwise)
  const ex = hx + Math.sin(ang) * len, ey = hy - Math.cos(ang) * len;
  g.save(); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 9 * s; g.lineCap = 'round';
  g.beginPath(); g.moveTo(hx - Math.sin(ang) * 26 * s, hy + Math.cos(ang) * 26 * s); g.lineTo(ex, ey); g.stroke();
  g.translate(ex, ey); g.rotate(ang); g.beginPath(); g.roundRect(-34 * s, -22 * s, 68 * s, 40 * s, 5 * s); g.fill(); g.restore();
  return [ex, ey];
}
// swing: 0 = resting on the shoulder, 1 = raised overhead (behind), 2 = struck down in front
function swingPose(x, y, s, d, u) {
  const keys = [{ h: [x + 18 * d * s, y - 196 * s], a: -1.05 * d }, { h: [x - 6 * d * s, y - 330 * s], a: -0.7 * d }, { h: [x + 70 * d * s, y - 150 * s], a: 1.9 * d }];
  const k = clamp(u, 0, 2), i = Math.min(1, Math.floor(k)), f = k - i, A = keys[i], B = keys[i + 1];
  return { h: [lerp(A.h[0], B.h[0], f), lerp(A.h[1], B.h[1], f)], a: lerp(A.a, B.a, f) };
}
function swinger(g, o) {                                               // a figure with a sledgehammer, pose from swingPose
  const { x, y, s } = o, d = o.dir ?? 1, P = swingPose(x, y, s, d, o.u ?? 0);
  const out = fig(g, { kind: o.kind || 'man', cap: o.cap ?? true, x, y, s, dir: d, walk: o.walk, wa: o.wa, lean: o.lean ?? (o.u > 1 ? 0.25 * (o.u - 1) : 0), reachF: P.h, reachB: [P.h[0] - 8 * d * s, P.h[1] + 22 * s], upF: (o.u ?? 0) > 0.5 && (o.u ?? 0) < 1.5, upB: (o.u ?? 0) > 0.5 && (o.u ?? 0) < 1.5, col: o.col, look: o.look ?? 0 });
  sledge(g, P.h[0], P.h[1], P.a, 150 * s, s, o.col || INK); return out;
}
const swingU = (t, tUp0, tUp1, tHit) => t < tUp0 ? 0 : t < tUp1 ? ease(seg(t, tUp0, tUp1)) : t < tHit - 0.32 ? 1 : 1 + easeIn(seg(t, tHit - 0.32, tHit));
function shatter(g, t, t0, x, y, n = 9, col = INK, spread = 1) {        // pieces flying from an impact at t0
  if (t < t0) return; const r = mulberry32(Math.round(x * 7 + y)), u = t - t0;
  for (let i = 0; i < n; i++) { const vx = (r() - 0.3) * 260 * spread, vy = -(120 + r() * 220) * spread, px = x + vx * u, py = y + vy * u + 520 * u * u; if (py > FLOOR + 4) continue;
    g.save(); g.translate(px, Math.min(py, FLOOR - 4)); g.rotate(u * (r() * 10 - 5)); g.fillStyle = col; g.fillRect(-6 - r() * 10, -4, 12 + r() * 16, 8); g.restore(); }
}
function topHatMan(g, o) { const out = fig(g, { kind: 'suit', hat: true, ...o }); return out; }
function blackSeal(g, x, y, s, text, a = 1) {
  if (a <= 0.003) return; g.save(); g.globalAlpha *= a; g.translate(x, y); g.rotate(-0.04); g.scale(s, s);
  g.fillStyle = INK; g.beginPath(); g.roundRect(-110, -60, 220, 120, 8); g.fill();
  g.fillStyle = '#F4EAD2'; g.font = `900 84px ${SERIF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 0, 4); g.restore();
}
function horseRider(g, x, y, s, dir, ph, o = {}) {                     // a mill owner on horseback (top hat); o.rear lifts the forehand, o.slump folds the rider
  const col = INK, rear = o.rear ?? 0, slump = o.slump ?? 0;
  g.save(); g.translate(x, y); g.scale(dir * s, s); g.translate(-60, 0); g.rotate(-0.14 * rear); g.translate(60, 0); g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round';
  const leg = (hx, q, front) => { const a = (front ? -0.6 * rear : 0) + 0.35 * Math.sin(ph + q) * (1 - rear), k = 0.5 * Math.max(0, Math.sin(ph + q + 1.2)) * (1 - rear) + (front ? 1.2 * rear : 0); const kn = [hx + 44 * Math.sin(a), -120 + 44 * Math.cos(a)];
    g.lineWidth = 12; g.beginPath(); g.moveTo(hx, -128); g.lineTo(kn[0], kn[1]); g.lineTo(kn[0] + 52 * Math.sin(a - k), kn[1] + 52 * Math.cos(a - k)); g.stroke(); };
  leg(-62, 0, false); leg(-44, Math.PI, false); leg(52, Math.PI * 0.5, true); leg(70, Math.PI * 1.5, true);
  g.beginPath(); g.ellipse(0, -140, 92, 36, 0, 0, 7); g.fill();
  g.lineWidth = 36; g.beginPath(); g.moveTo(66, -156); g.quadraticCurveTo(92, -196, 104, -232); g.stroke();
  g.beginPath(); g.ellipse(122, -226, 36, 16, 0.55, 0, 7); g.fill(); g.beginPath(); g.moveTo(98, -250); g.lineTo(104, -276); g.lineTo(112, -248); g.fill();
  g.lineWidth = 9; g.beginPath(); g.moveTo(-88, -150); g.quadraticCurveTo(-118, -120, -112, -70); g.stroke();
  g.save(); g.translate(0, -168); g.rotate(0.9 * slump); g.lineWidth = 26; g.beginPath(); g.moveTo(-4, -2); g.lineTo(6, -78); g.stroke();
  g.lineWidth = 10; g.beginPath(); g.moveTo(8, -62); g.lineTo(52, -32 + 20 * slump); g.lineTo(84, -28 + 30 * slump); g.stroke();
  g.beginPath(); g.arc(10, -100, 19, 0, 7); g.fill(); g.fillRect(-8, -150, 34, 40); g.beginPath(); g.ellipse(9, -112, 26, 5, 0, 0, 7); g.fill(); g.restore();
  g.lineWidth = 12; g.beginPath(); g.moveTo(-2, -166); g.lineTo(22, -120); g.lineTo(14, -88); g.stroke();
  g.restore();
}
function hourglass(g, x, y, s, u, flip = 0) {                          // u: fraction of gold sand run through
  g.save(); g.translate(x, y - 46 * s); g.rotate(Math.PI * flip); g.scale(s, s);
  g.fillStyle = INK; g.fillRect(-30, -52, 60, 8); g.fillRect(-30, 44, 60, 8); g.fillRect(-28, -46, 5, 92); g.fillRect(23, -46, 5, 92);
  g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(-20, -44); g.quadraticCurveTo(-20, -6, -3, 0); g.quadraticCurveTo(-20, 6, -20, 44); g.moveTo(20, -44); g.quadraticCurveTo(20, -6, 3, 0); g.quadraticCurveTo(20, 6, 20, 44); g.stroke();
  g.fillStyle = GOLD; const top = 1 - u; if (top > 0.01) { g.beginPath(); g.moveTo(-18 * top, -4 - 36 * top); g.lineTo(18 * top, -4 - 36 * top); g.lineTo(0, -2); g.closePath(); g.fill(); }
  if (u > 0.01) { g.beginPath(); g.moveTo(-18, 43); g.lineTo(18, 43); g.lineTo(0, 43 - 30 * u); g.closePath(); g.fill(); }
  if (u > 0.01 && u < 0.99) g.fillRect(-1, -2, 2, 44);
  g.restore();
}
// ------------------------------------------------------------------ the office (hook + callback)
function officeSet(g, L, t, o) {
  cool(g);
  g.fillStyle = INK; g.fillRect(704, MY0, 4, 110); g.beginPath(); g.moveTo(672, MY0 + 132); g.lineTo(740, MY0 + 132); g.lineTo(722, MY0 + 106); g.lineTo(690, MY0 + 106); g.closePath(); g.fill();
  if (o.shadow) o.shadow(g);
  floorBand(g);
  desk(g, 400, FLOOR, 440, INK, 150);
  g.fillStyle = INK; g.fillRect(690, 868, 14, 46); g.fillRect(652, 906, 90, 8); g.fillRect(572, 700, 252, 172);
  g.fillStyle = '#E9ECEA'; g.fillRect(584, 712, 228, 148);
  const gen = o.gen ?? 0;
  if (gen > 0) { g.save(); g.beginPath(); g.rect(584, 712, 228, 148 * gen); g.clip(); g.fillStyle = '#C3CACF'; g.fillRect(584, 712, 228, 148);
    g.fillStyle = '#F6F1E6'; g.beginPath(); g.arc(752, 748, 16, 0, 7); g.fill(); g.fillStyle = INK2; shape(g, [[584, 860], [584, 806], [640, 760], [676, 790], [724, 742], [812, 812], [812, 860]]); g.fill(); g.fillStyle = INK; shape(g, [[584, 860], [584, 836], [660, 818], [740, 840], [812, 826], [812, 860]]); g.fill(); g.restore(); }
  const ba = o.barA ?? 0; if (ba > 0.003) { g.save(); g.globalAlpha = ba; g.fillStyle = '#BFC5C9'; g.fillRect(608, 840, 180, 8); g.fillStyle = INK; g.fillRect(608, 840, 180 * clamp(gen), 8); g.restore(); }
  const na = o.note ?? 0; if (na > 0.003) { g.save(); g.globalAlpha = na; g.fillStyle = INK; g.beginPath(); g.roundRect(612, 730 + 8 * (1 - na), 172, 52, 6); g.fill(); g.fillStyle = '#E9ECEA'; g.font = `700 26px ${SERIF}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('降本增效', 698, 757 + 8 * (1 - na)); g.restore(); }
  g.fillStyle = INK; g.fillRect(446, 902, 112, 10);
  if (o.hg !== undefined) hourglass(g, 520, 912, 0.62, o.hg, o.hgFlip ?? 0);
  chairP(g, 336, FLOOR, 0.86 * 0.92, 1, INK2);
  const dr = o.draw ?? 0, hx = 482 + Math.sin(t * 5.2) * 10 * dr, hy = 896 - Math.abs(Math.sin(t * 3.1)) * 4 * dr;
  return fig(g, { kind: 'arendt', x: 340, y: FLOOR, s: 0.86, seat: 1, dir: 1, reachF: o.reachF || [hx, hy], reachB: [468, 906], look: o.look ?? -0.18, pen: true });
}
function herShadow(c, t, look) { fig(c, { kind: 'arendt', x: 236, y: FLOOR - 6, s: 1.24, seat: 1, dir: 1, reachF: [430, 870], reachB: [410, 884], look }); c.fillRect(180, FLOOR - 128, 22, 128); c.fillRect(150, FLOOR - 250, 24, 250); }
function cropperShadow(c, t, u, o = {}) { swinger(c, { x: 250, y: FLOOR, s: 1.22, dir: o.dir ?? 1, u, look: o.look ?? 0.05 }); }
function sOffice(g, L, t) {
  const gen = ease(seg(t, 0.9, 3.6)), m = sm(seg(t, 12.6, 14.4)), raise = ease(seg(t, 14.6, 16.0));
  officeSet(g, L, t, { gen, barA: appear(t, 0.8, 4.2, 0.3), draw: 1 - sm(seg(t, 3.6, 4.6)), look: t < 4 ? -0.18 : t < 12.4 ? lerp(-0.18, 0.02, sm(seg(t, 4.0, 4.8))) : lerp(0.02, -0.1, sm(seg(t, 12.4, 13.2))), note: appear(t, 8.8, 12.4, 0.4),
    shadow: (c) => { grp(c, 0.33 * (1 - m), (q) => herShadow(q, t, t < 4.4 ? -0.18 : 0.02)); grp(c, 0.36 * m, (q) => cropperShadow(q, t, raise)); } });
}
TITLE = (g, t) => {
  const a = appear(t, 16.8, 23.6, 0.6); if (a <= 0) return;
  lab(g, '卢德主义', 540, 1258, { a, size: 92, w: 900, c: INK });
  frl(g, 'The Luddites', 540, 1336, { a: a * sm(seg(t, 17.2, 17.9)), size: 42 });
  lab(g, '从1812年的剪绒工，到AI时代', 540, 1394, { a: a * sm(seg(t, 17.5, 18.2)), size: 28, w: 500, f: SANS, c: INK2 });
};
// ------------------------------------------------------------------ phenomena in passing (the present: cool)
function sCheckout(g, L, t) {
  cool(g); floorBand(g);
  g.fillStyle = INK; g.fillRect(170, 930, 230, 132); g.fillRect(170, 920, 260, 14); g.fillRect(318, 870, 60, 50);
  const off = sm(seg(t, 25.6, 26.4)); g.fillStyle = mixC('#F4ECD8', '#7E7466', off); g.beginPath(); g.arc(270, 560, 18, 0, 7); g.fill(); g.fillStyle = INK; g.fillRect(268, 578, 4, 120);
  fig(g, { kind: 'woman', x: 250, y: FLOOR, s: 0.78, dir: 1, look: -0.1 - 0.15 * off, reachF: [lerp(320, 290, off), lerp(900, 960, off)] });
  for (const x of [560, 700, 840]) { g.fillStyle = INK; g.fillRect(x - 40, 820, 80, 242); g.save(); g.translate(x, 812); g.rotate(-0.25); g.fillRect(-44, -60, 88, 66); g.fillStyle = '#DDE3E6'; g.fillRect(-36, -52, 72, 50); g.restore(); g.fillRect(x - 56, 900, 112, 10); }
  sign(g, 700, 600, 170, 48, '自助结账', { fs: 26 });
  const sc = pulse(t, 25.0, 0.3) + pulse(t, 26.0, 0.3) + pulse(t, 27.0, 0.3);
  fig(g, { kind: 'man', x: 470, y: FLOOR, s: 0.78, dir: 1, reachF: [528 + 6 * sc, 896 - 10 * sc], box: false, look: -0.15 });
}
function sToll(g, L, t) {
  cool(g); floorBand(g);
  g.fillStyle = INK; g.fillRect(150, 660, 300, 28); g.fillRect(150, 688, 300, 240); for (const x of [190, 280, 370]) { const off = sm(seg(t, 29.0 + (x - 190) / 90, 29.6 + (x - 190) / 90)); g.fillStyle = mixC('#F4ECD8', '#6E6658', off); g.fillRect(x - 26, 730, 52, 70); g.fillStyle = INK; g.fillRect(x - 3, 800, 6, 128); }
  g.fillStyle = INK; g.fillRect(560, 600, 14, 462); g.fillRect(900, 600, 14, 462); g.fillRect(560, 600, 354, 24); for (const x of [640, 740, 840]) g.fillRect(x - 10, 624, 20, 26);
  sign(g, 736, 572, 90, 40, 'ETC', { fs: 24 });
  for (let k = 0; k < 4; k++) { const u = ((t - 28) * 0.42 + k / 4) % 1, x = lerp(1120, 60, u); g.fillStyle = INK; g.beginPath(); g.roundRect(x - 70, FLOOR - 56, 140, 40, 10); g.fill(); g.beginPath(); g.roundRect(x - 40, FLOOR - 86, 76, 36, 12); g.fill(); g.beginPath(); g.arc(x - 40, FLOOR - 14, 14, 0, 7); g.arc(x + 42, FLOOR - 14, 14, 0, 7); g.fill(); }
}
// ------------------------------------------------------------------ Chapter I · the croppers (1812: warm)
function shears(g, x, y, s, open, col = INK) {                       // cropping shears lying on the cloth: pivot + bow at the left, blades to the right
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.strokeStyle = col;
  g.beginPath(); g.moveTo(0, -2); g.lineTo(420, 2); g.lineTo(420, 10); g.lineTo(0, 16); g.closePath(); g.fill();
  g.save(); g.rotate(-open); g.beginPath(); g.moveTo(0, -10); g.lineTo(404, -8); g.lineTo(404, 0); g.lineTo(0, 4); g.closePath(); g.fill(); g.beginPath(); g.roundRect(14, -32, 96, 24, 8); g.fill(); g.restore();
  g.lineWidth = 11; g.beginPath(); g.arc(-12, 2, 22, Math.PI * 0.5, Math.PI * 1.5); g.stroke();
  g.restore(); return [x + 60 * s * Math.cos(open), y - 18 * s - 60 * s * Math.sin(open)];
}
function sCropper(g, L, t) {
  const strokes = [34, 36, 38, 40, 42, 44, 46], k = strokes.filter((b) => t >= b).length;
  const last = k ? strokes[k - 1] : 34, press = k ? pulse(t, last - 0.05, 0.5) : 0, slide = k ? ease(seg(t, last + 0.9, last + 1.7)) : 0;
  const sx = 250 + 40 * Math.max(0, k - 1) + 40 * slide * (k > 0 && k < 7 ? 1 : 0), cut = k ? 250 + 40 * (k - 1) + 400 : 300;
  g.fillStyle = INK; g.fillRect(300, 880, 600, 22); g.fillRect(330, 902, 16, 160); g.fillRect(850, 902, 16, 160);
  g.fillStyle = PROP; g.fillRect(290, 858, 620, 22); g.beginPath(); g.moveTo(290, 858); g.quadraticCurveTo(270, 900, 280, 990); g.lineTo(296, 990); g.quadraticCurveTo(292, 900, 304, 870); g.fill(); g.beginPath(); g.moveTo(910, 858); g.quadraticCurveTo(930, 900, 920, 990); g.lineTo(904, 990); g.quadraticCurveTo(908, 900, 896, 870); g.fill();
  g.strokeStyle = INK2; g.lineWidth = 1.6; const r = mulberry32(21); for (let x = 292; x < 908; x += 5) { if (x < cut) continue; const h = 8 + r() * 7; g.beginPath(); g.moveTo(x, 858); g.lineTo(x + (r() - 0.5) * 3, 858 - h); g.stroke(); }
  floorBand(g);
  const grip = shears(g, sx, 846, 1, 0.07 * (1 - press));
  fig(g, { kind: 'man', cap: true, x: sx - 70, y: FLOOR, s: 0.88, dir: 1, lean: 0.32 + 0.08 * press, reachF: [grip[0] + 6, grip[1] + 6 * press], reachB: [grip[0] - 30, grip[1] + 14], look: -0.35 });
  const ap = sm(seg(t, 43.0, 43.8)); if (ap > 0) grp(g, ap, (c) => fig(c, { kind: 'boy', x: 160, y: FLOOR, s: 0.9, dir: 1, look: 0.05, lean: 0.05 }));
  frl(L, 'Yorkshire · c. 1800', 540, 420, { a: appear(t, 32.8, 47.6, 0.4), size: 32 });
  lab(L, '剪绒工', 540, 476, { a: appear(t, 37.8, 47.6, 0.4), size: 40 }); frl(L, 'Cropper', 540, 518, { a: appear(t, 38.0, 47.6, 0.4), size: 26 });
}
function sMachine(g, L, t) {
  const ang = (t - 48) * 2.6, off = ((t - 48) * 60) % 24;
  g.fillStyle = INK; g.fillRect(MX0, 366, MX1 - MX0, 8); g.beginPath(); g.arc(580, 370, 26, 0, 7); g.fill();
  g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(562, 384); g.lineTo(566, 800); g.moveTo(598, 384); g.lineTo(594, 800); g.stroke();
  g.fillStyle = INK; g.beginPath(); shape(g, [[420, FLOOR], [446, 650], [470, 650], [478, FLOOR]]); g.fill(); g.beginPath(); shape(g, [[680, FLOOR], [690, 650], [714, 650], [740, FLOOR]]); g.fill();
  g.strokeStyle = PROP; g.lineWidth = 16; g.setLineDash([14, 10]); g.lineDashOffset = -off; g.beginPath(); g.moveTo(MX0, 700); g.lineTo(458, 684); g.quadraticCurveTo(500, 940, 580, 942); g.quadraticCurveTo(660, 940, 702, 684); g.lineTo(820, 700); g.lineTo(830, 1000); g.stroke(); g.setLineDash([]);
  gear(g, 580, 820, 104, 22, ang, INK, true); gear(g, 580, 820, 30, 10, -ang * 3, PROP2, false);
  for (const [x, y] of [[458, 680], [702, 680]]) { g.fillStyle = INK; g.beginPath(); g.arc(x, y, 18, 0, 7); g.fill(); }
  g.fillStyle = PROP; for (let i = 0; i < 6; i++) g.fillRect(800, 1046 - i * 14, 110, 12);
  fig(g, { kind: 'boy', x: 330, y: FLOOR, s: 0.9, dir: 1, reachF: [438, 900], look: -0.05 });
  const own = fig(g, { kind: 'suit', hat: true, x: 880, y: FLOOR, s: 0.8, dir: -1, reachF: [840, 900], look: 0.15 });
  g.fillStyle = INK; g.beginPath(); g.ellipse(836, 924, 30, 34, 0, 0, 7); g.fill(); g.fillRect(824, 884, 24, 10);
  for (let k = 0; k < 9; k++) { const t0 = 48.5 + k * 1.0, u = seg(t, t0, t0 + 0.9); if (u <= 0 || u >= 1) continue; coin(g, lerp(620, 836, u), lerp(660, 900, u) - Math.sin(u * Math.PI) * 170, 11); }
  const cr = sm(seg(t, 53.2, 54.0)); if (cr > 0) grp(g, cr, (c) => fig(c, { kind: 'man', cap: true, x: 190, y: FLOOR, s: 0.88, dir: 1, look: -0.12 - 0.1 * cr }));
  lab(L, '起绒机', 270, 448, { a: appear(t, 48.8, 57.6, 0.4), size: 34 }); frl(L, 'Gig Mill', 270, 486, { a: appear(t, 49.0, 57.6, 0.4), size: 24 });
  lab(L, '剪绒机', 270, 548, { a: appear(t, 49.4, 52.9, 0.4), size: 34 }); frl(L, 'Shearing Frame', 270, 586, { a: appear(t, 49.6, 52.9, 0.4), size: 24 });
}
function sPetition(g, L, t) {
  floorBand(g);
  g.fillStyle = INK; g.fillRect(560, 1030, 380, 32); g.fillRect(580, 1004, 340, 26); g.fillRect(560, 560, 380, 40);
  g.beginPath(); g.moveTo(560, 562); g.lineTo(750, 478); g.lineTo(940, 562); g.closePath(); g.fill(); for (let i = 0; i < 5; i++) g.fillRect(604 + i * 72, 600, 30, 404);
  const un = ease(seg(t, 58.4, 60.4)), low = lerp(780, 1030, un);
  fig(g, { kind: 'man', cap: true, x: 330, y: FLOOR, s: 0.88, dir: 1, reachF: [440, 772], reachB: [430, 790], look: 0.12 });
  g.fillStyle = PAPER; g.fillRect(420, 770, 92, low - 770); g.strokeStyle = PROP; g.lineWidth = 1.5; for (let y = 792; y < low - 10; y += 16) { g.beginPath(); g.moveTo(430, y); g.lineTo(500, y); g.stroke(); }
  g.fillStyle = INK; g.beginPath(); g.roundRect(410, 760, 112, 14, 7); g.fill(); g.beginPath(); g.roundRect(410, low - 6, 112, 14, 7); g.fill();
  const dn = easeIn(seg(t, 63.4, 64.0)), upS = ease(seg(t, 64.3, 65.2));
  blackSeal(g, 466, 900, 0.36, '废除', sm(seg(t, 63.98, 64.1)) * (1 - sm(seg(t, 65.6, 66.0))));
  if (t > 63.0 && t < 65.4) { g.save(); g.translate(466, lerp(380, 878, dn) - 600 * upS); rubberStamp(g, 0, 0, 0.42, INK); g.restore(); }
  lab(L, '1809', 300, 440, { a: appear(t, 62.8, 65.8, 0.4), size: 84, f: EB, w: 400 });
  frl(L, 'Petition', 300, 440, { a: appear(t, 58.8, 62.4, 0.4), size: 34 });
}
// ------------------------------------------------------------------ Chapter II · General Ludd
function scribble(g, x, y, w, rows, seed) { const r = mulberry32(seed); g.strokeStyle = INK2; g.lineWidth = 2; for (let i = 0; i < rows; i++) { g.beginPath(); let xx = x; const yy = y + i * 26; g.moveTo(xx, yy); while (xx < x + w * (i === rows - 1 ? 0.5 : 0.9 + r() * 0.1)) { xx += 6 + r() * 8; g.lineTo(xx, yy + (r() - 0.5) * 6); } g.stroke(); } }
function sLetter(g, L, t) {
  night(g, 0.45);
  g.fillStyle = INK; g.fillRect(MX0, 980, MX1 - MX0, 160);
  g.fillStyle = INK; g.fillRect(786, 900, 18, 82); g.fillRect(770, 976, 50, 8); const fl = 1 + 0.08 * Math.sin(t * 13) + 0.05 * Math.sin(t * 7.3);
  glow(g, 795, 880, 200 * fl, 0.55, '255,236,200'); g.fillStyle = '#FFF4DC'; g.beginPath(); g.ellipse(795, 884, 7 * fl, 17 * fl, 0, 0, 7); g.fill();
  const le = sm(seg(t, 71.0, 71.8)), yin = lerp(1240, 600, easeOut(seg(t, 66.1, 67.1)));
  if (le < 1) grp(g, 1 - le, (c) => {
    c.save(); c.translate(500, yin); c.rotate(-0.04); c.fillStyle = '#F2E6CC'; c.fillRect(-190, 0, 380, 300); c.strokeStyle = PROP; c.lineWidth = 2; c.strokeRect(-190, 0, 380, 300);
    c.fillStyle = INK; c.font = `italic 400 30px ${EB}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('Sir,', -160, 36);
    scribble(c, -160, 76, 320, 6, 11); c.font = `italic 400 40px ${EB}`; c.textAlign = 'right'; c.fillText('Ned Ludd', 160, 262); c.restore();
    fig(c, { kind: 'suit', x: 760, y: FLOOR + 40, s: 1.0, dir: -1, reachF: [690, yin + 200], look: -0.3 });
  });
  if (le > 0) grp(g, le * 0.55, (c) => {
    c.fillStyle = INK; c.fillRect(560, 820, 180, 160); c.fillRect(540, 800, 220, 22); for (let i = 0; i < 6; i++) c.fillRect(574 + i * 28, 836, 6, 130);
    swinger(c, { x: 420, y: 980, s: 0.85, dir: 1, u: swingU(t, 71.6, 72.6, 74.0), cap: false });
    shatter(c, t, 74.0, 600, 860, 8, INK, 0.8);
  });
}
function moonNight(g, t, a = 0.5) { night(g, a); glow(g, 780, 450, 160, 0.5, '255,244,220'); g.fillStyle = '#F4EBD4'; g.beginPath(); g.arc(780, 450, 44, 0, 7); g.fill(); }
function sRaid(g, L, t) {
  const ph2 = sm(seg(t, 80.6, 81.3));
  if (ph2 < 1) grp(g, 1 - ph2, (c) => {
    moonNight(c, t); c.fillStyle = INK; c.beginPath(); c.moveTo(MX0, 960); c.quadraticCurveTo(400, 900, 640, 930); c.quadraticCurveTo(820, 950, MX1, 910); c.lineTo(MX1, MY1); c.lineTo(MX0, MY1); c.fill();
    const u = seg(t, 76.2, 80.8), x0 = lerp(-120, 330, u);
    for (let i = 0; i < 6; i++) { const x = x0 + i * 92, y = 948 - 22 * Math.sin((x - 128) / 820 * Math.PI) * 0.6; swinger(c, { x, y, s: 0.6, dir: 1, u: 0, walk: (x0 + 120) / 60, wa: 1 }); }
  });
  if (ph2 > 0) grp(g, ph2, (c) => {
    night(c, 0.3); glow(c, 300, 470, 220, 0.5, '255,236,200'); c.fillStyle = INK; c.fillRect(298, MY0, 4, 120); c.fillRect(286, 450, 28, 34);
    floorBand(c);
    const hitT = 84.0, broke = t > hitT;
    c.save(); if (broke) { c.translate(640, FLOOR); c.rotate(0.12 * easeOut(seg(t, hitT, hitT + 0.5))); c.translate(-640, -FLOOR); }
    c.fillStyle = INK2; c.fillRect(560, 780, 260, 22); c.fillRect(570, 802, 18, 260); c.fillRect(792, 802, 18, 260); c.beginPath(); c.arc(690, 880, 50, 0, 7); c.fill(); c.fillRect(590, 950, 210, 14);
    c.restore();
    shatter(c, t, hitT, 650, 800, 11, INK2, 1.1);
    swinger(c, { x: 470, y: FLOOR, s: 0.9, dir: 1, u: swingU(t, 81.6, 82.8, hitT) });
  });
  frl(L, 'Enoch', 300, 440, { a: appear(t, 81.8, 85.8, 0.4) * 0, size: 30 });
}
function shop(g, x, w, kind, t) {
  g.fillStyle = INK; g.fillRect(x, 640, w, 422); g.beginPath(); g.moveTo(x - 10, 642); g.lineTo(x + w / 2, 580); g.lineTo(x + w + 10, 642); g.closePath(); g.fill();
  g.fillStyle = '#F4ECD8'; g.fillRect(x + 22, 700, w - 44, 150); g.fillStyle = PROP; g.fillRect(x + 40, 790, w - 80, 14); g.beginPath(); g.arc(x + w / 2, 770, 26, 0, 7); g.fill(); g.fillRect(x + 46, 804, 10, 46); g.fillRect(x + w - 56, 804, 10, 46);
  g.fillStyle = INK2; g.fillRect(x + w / 2 - 22, 900, 44, 162);
}
function sTarget(g, L, t) {
  const ph2 = sm(seg(t, 91.4, 92.1));
  if (ph2 < 1) grp(g, 1 - ph2, (c) => {
    floorBand(c); shop(c, 170, 180, 0, t); shop(c, 400, 180, 0, t); shop(c, 630, 180, 1, t);
    const hitT = 90.0; if (t > hitT) { c.fillStyle = LINEN; c.fillRect(652, 700, 136, 150); }
    sign(c, 720, 880, 120, 40, '工钱下调', { fs: 22 });
    shatter(c, t, hitT, 720, 780, 10, PROP, 0.9);
    const u = seg(t, 86.4, 89.0), x = lerp(60, 600, ease(u));
    swinger(c, { x, y: FLOOR, s: 0.86, dir: 1, walk: x / 60, wa: wav(u), u: swingU(t, 89.0, 89.62, hitT), look: x > 230 && x < 330 ? 0.12 : x > 460 && x < 560 ? 0.12 : 0 });
  });
  if (ph2 > 0) grp(g, ph2, (c) => {
    floorBand(c); c.fillStyle = INK; c.fillRect(400, 900, 290, 14); c.fillRect(420, 914, 14, 148); c.fillRect(656, 914, 14, 148);
    c.fillStyle = PAPER; c.save(); c.translate(545, 896); c.rotate(-0.05); c.fillRect(-36, -6, 72, 6); c.restore();
    chairP(c, 336, FLOOR, 0.86 * 0.92, 1, INK2); fig(c, { kind: 'man', cap: true, x: 340, y: FLOOR, s: 0.86, seat: 1, dir: 1, reachF: [470, 894], look: 0.02 });
    chairP(c, 754, FLOOR, 0.86 * 0.92, -1, INK2); fig(c, { kind: 'suit', hat: true, x: 750, y: FLOOR, s: 0.86, seat: 1, dir: -1, reachF: [630, 894], look: 0.02 });
    c.save(); c.translate(220, FLOOR - 8); c.rotate(Math.PI / 2); sledge(c, 0, 0, 0, 120, 0.8); c.restore();
  });
}
function sMeaning(g, L, t) {
  const ph2 = sm(seg(t, 100.8, 101.6));
  if (ph2 < 1) grp(g, 1 - ph2, (c) => {
    c.fillStyle = INK; c.beginPath(); c.moveTo(270, 980); c.lineTo(540, 1000); c.lineTo(810, 980); c.lineTo(810, 560); c.lineTo(540, 580); c.lineTo(270, 560); c.closePath(); c.fill();
    c.fillStyle = '#F4ECD8'; c.beginPath(); c.moveTo(284, 966); c.lineTo(536, 986); c.lineTo(536, 592); c.lineTo(284, 574); c.closePath(); c.fill(); c.beginPath(); c.moveTo(544, 986); c.lineTo(796, 966); c.lineTo(796, 574); c.lineTo(544, 592); c.closePath(); c.fill();
    const ta = sm(seg(t, 96.6, 97.4));
    c.save(); c.globalAlpha = ta; c.fillStyle = INK; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.font = `700 52px ${EB}`; c.fillText('Luddite', 312, 650); c.font = `italic 400 26px ${EB}`; c.fillText('/ˈlʌdaɪt/  n.', 314, 700);
    c.font = `700 28px ${SERIF}`; c.fillText('卢德分子：', 314, 770); c.font = `400 28px ${SERIF}`; c.fillText('害怕、反对', 314, 818); c.fillText('新技术的人。', 314, 860); c.restore();
    c.strokeStyle = PROP; c.lineWidth = 2; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(572, 640 + i * 34); c.lineTo(770, 640 + i * 34 - 4); c.stroke(); }
  });
  if (ph2 > 0) grp(g, ph2, (c) => {
    floorBand(c); const ang = (t - 101) * 2.2;
    c.fillStyle = INK; c.fillRect(470, 760, 160, 302); gear(c, 550, 720, 70, 16, ang, INK, true);
    c.fillRect(630, 840, 70, 10); c.save(); c.translate(700, 845); c.rotate(-0.9 - 0.25 * Math.sin(t * 2.2)); c.fillRect(-4, -90, 8, 90); c.beginPath(); c.arc(0, -92, 10, 0, 7); c.fill(); c.restore();
    const lx = 700 + Math.sin(-0.9 - 0.25 * Math.sin(t * 2.2)) * 92, ly = 845 - Math.cos(-0.9 - 0.25 * Math.sin(t * 2.2)) * 92;
    fig(c, { kind: 'suit', hat: true, x: 820, y: FLOOR, s: 0.86, dir: -1, reachF: [lx + 4, ly + 4], look: 0 });
    for (let k = 0; k < 6; k++) { const t0 = 101.4 + k * 0.7, u = seg(t, t0, t0 + 0.65); if (u <= 0 || u >= 1) continue; coin(c, lerp(560, 860, u), lerp(660, 920, u) - Math.sin(u * Math.PI) * 120, 10); }
    fig(c, { kind: 'man', cap: true, x: 290, y: FLOOR, s: 0.86, dir: 1, look: 0.08 });
  });
}
// ------------------------------------------------------------------ Chapter III · the cost
function sRawfolds(g, L, t) {
  moonNight(g, t, 0.52);
  g.fillStyle = INK; g.fillRect(540, 520, 412, 542); g.beginPath(); g.moveTo(530, 522); g.lineTo(746, 460); g.lineTo(962, 522); g.closePath(); g.fill();
  const flashes = [[600, 610, 108.0], [740, 610, 108.5], [880, 750, 109.0], [670, 890, 110.0]];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { g.fillStyle = 'rgba(244,236,216,0.55)'; g.fillRect(580 + c * 100, 590 + r * 140, 46, 60); }
  for (const [x, y, tf] of flashes) { const f = pulse(t, tf, 0.35); if (f > 0) { glow(g, x + 23, y + 30, 120, f, '255,248,230'); } const sm_ = seg(t, tf, tf + 2.5); if (sm_ > 0 && sm_ < 1) { g.save(); g.globalAlpha = 0.5 * (1 - sm_); g.fillStyle = PROP2; g.beginPath(); g.arc(x + 23 - 60 * sm_, y + 20 - 40 * sm_, 14 + 36 * sm_, 0, 7); g.fill(); g.restore(); } }
  floorBand(g);
  const adv = seg(t, 106.2, 107.8), ret = seg(t, 110.4, 113.4);
  for (let i = 0; i < 6; i++) {
    const fallT = i === 2 ? 109.0 : i === 4 ? 110.0 : null, x = 160 + i * 58 + 90 * ease(adv) - (fallT ? 0 : 300 * ease(ret));
    if (fallT && t > fallT) { const f = ease(seg(t, fallT, fallT + 0.6)); g.save(); g.translate(x, FLOOR); g.rotate(-f * Math.PI / 2 * 0.95); fig(g, { kind: 'man', x: 0, y: 0, s: 0.56, dir: 1, bow: 0.2 * f }); g.restore(); continue; }
    const back = t > 110.4; fig(g, { kind: 'man', cap: i % 2 === 0, x, y: FLOOR, s: 0.56, dir: back ? -1 : 1, walk: (adv + ret) * 6 + i * 0.3, wa: back ? wav(ret) : wav(adv), look: 0.05 });
  }
}
function sHorsfall(g, L, t) {
  floorBand(g, 1000);
  g.fillStyle = INK2; g.fillRect(560, 900, 392, 100); g.strokeStyle = PROP; g.lineWidth = 2; for (let y = 920; y < 1000; y += 20) for (let x = 560 + ((y / 20) % 2) * 20; x < 952; x += 40) g.strokeRect(x, y, 40, 20);
  const shot = 120.0, ride = seg(t, 114.2, shot), x = lerp(150, 520, ride);
  const rear = sm(seg(t, shot, shot + 0.5)) * (1 - sm(seg(t, shot + 1.0, shot + 1.8))), slump = ease(seg(t, shot + 0.3, shot + 1.2));
  horseRider(g, x, 1000, 0.86, 1, ride * 22, { rear, slump });
  const sm_ = seg(t, shot - 0.05, shot + 3.0); if (sm_ > 0 && sm_ < 1) { g.save(); g.globalAlpha = 0.65 * (1 - sm_); g.fillStyle = PROP2; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(700 + k * 22 + 30 * sm_, 880 - k * 10 - 50 * sm_, 16 + 30 * sm_, 0, 7); g.fill(); } g.restore(); }
}
function soldier(g, x, s, ph, wa) { const o = fig(g, { kind: 'guard', x, y: FLOOR, s, dir: 1, walk: ph, wa, reachF: [x + 30 * s, FLOOR - 196 * s], look: 0 }); g.fillStyle = INK; const tp = o.top;
  g.beginPath(); g.moveTo(tp[0] - 20 * s, tp[1] + 8 * s); g.lineTo(tp[0] - 24 * s, tp[1] - 40 * s); g.lineTo(tp[0] + 26 * s, tp[1] - 40 * s); g.lineTo(tp[0] + 22 * s, tp[1] + 8 * s); g.closePath(); g.fill(); g.fillRect(tp[0] + 14 * s, tp[1] + 2 * s, 26 * s, 6 * s); g.beginPath(); g.ellipse(tp[0] + 2 * s, tp[1] - 56 * s, 6 * s, 16 * s, 0, 0, 7); g.fill();
  g.save(); g.translate(o.handF[0], o.handF[1]); g.rotate(-0.2); g.fillRect(-3.5 * s, -270 * s, 7 * s, 300 * s); g.restore(); }
function sTroops(g, L, t) {
  const ph2 = sm(seg(t, 128.8, 129.5));
  if (ph2 < 1) grp(g, 1 - ph2, (c) => { floorBand(c); const u = seg(t, 124.2, 129.4), x0 = lerp(-200, 260, u); for (let i = 0; i < 8; i++) soldier(c, x0 + i * 82, 0.66, (x0 + 200) / 60, 1); });
  if (ph2 > 0) grp(g, ph2, (c) => {
    wash(c, 0.22, '40,30,22');
    c.fillStyle = PROP; c.fillRect(640, 640, 50, 422); c.fillRect(760, 640, 50, 422); c.fillRect(640, 760, 170, 302); for (const x of [640, 662, 760, 782]) c.fillRect(x, 616, 14, 24);
    c.fillStyle = INK; c.beginPath(); c.moveTo(200, FLOOR); c.quadraticCurveTo(360, 860, 520, FLOOR); c.fill(); c.fillRect(290, 760, 140, 150); for (let k = 0; k < 5; k++) c.fillRect(290 + k * 30, 740, 18, 20);
    floorBand(c);
  });
}
function sHats(g, L, t) {
  floorBand(g); const r = mulberry32(5);
  g.fillStyle = INK; g.save(); g.translate(460, FLOOR); g.rotate(-0.08); g.beginPath(); g.ellipse(0, -6, 62, 10, 0, 0, 7); g.fill(); g.fillRect(-38, -96, 76, 92); g.restore();
  g.save(); g.translate(630, FLOOR); g.rotate(0.06); g.beginPath(); g.moveTo(-50, -2); g.quadraticCurveTo(-52, -34, -10, -40); g.quadraticCurveTo(40, -42, 52, -16); g.quadraticCurveTo(80, -12, 92, -2); g.closePath(); g.fill(); g.restore();
  for (let i = 0; i < 24; i++) { const u = ((t - 134) * 0.08 + r()) % 1; g.fillStyle = 'rgba(74,62,53,0.4)'; g.fillRect(lerp(300, 820, u), FLOOR - 10 - r() * 40 - Math.sin(u * 9) * 6, 3, 3); }
}
// ------------------------------------------------------------------ Chapter IV · other voices: the long run, and the pause
const CX = (yr) => lerp(220, 880, (yr - 1780) / 120), CYv = (v) => 1000 - (v - 60) * 2.0;
function series(yr, kind) { if (kind === 'out') return yr <= 1840 ? 100 + 46 * (yr - 1780) / 60 : 146 + 131 * (yr - 1840) / 60; return yr <= 1840 ? 100 + 12 * (yr - 1780) / 60 : 112 + 138 * ((yr - 1840) / 60) ** 1.2; }
function sChart(g, L, t) {
  g.strokeStyle = INK2; g.lineWidth = 3; g.beginPath(); g.moveTo(220, 470); g.lineTo(220, 1000); g.lineTo(890, 1000); g.stroke();
  for (const yr of [1780, 1840, 1900]) { g.beginPath(); g.moveTo(CX(yr), 1000); g.lineTo(CX(yr), 1012); g.stroke(); }
  const draw = ease(seg(t, 140.6, 144.4)), focus = sm(seg(t, 145.2, 146.0)), yEnd = 1780 + 120 * draw;
  const line = (kind, col, w, from, to, a) => { if (to <= from) return; g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); for (let yr = from; yr <= to + 0.01; yr += 2) { const p = [CX(yr), CYv(series(yr, kind))]; yr === from ? g.moveTo(p[0], p[1]) : g.lineTo(p[0], p[1]); } g.stroke(); g.restore(); };
  if (focus > 0) { g.save(); g.globalAlpha = 0.28 * focus; g.fillStyle = GOLD; g.beginPath(); for (let yr = 1780; yr <= 1840; yr += 2) g.lineTo(CX(yr), CYv(series(yr, 'out'))); for (let yr = 1840; yr >= 1780; yr -= 2) g.lineTo(CX(yr), CYv(series(yr, 'wage'))); g.closePath(); g.fill(); g.restore(); }
  line('out', GOLD, 7, 1780, Math.min(yEnd, 1840), 1); line('out', GOLD, 7, 1840, yEnd, 1 - 0.7 * focus * (1 - sm(seg(t, 150.6, 152.6))));
  line('wage', INK, 6, 1780, Math.min(yEnd, 1840), 1); line('wage', INK, 6, 1840, yEnd, 1 - 0.7 * focus * (1 - sm(seg(t, 150.6, 152.6))));
  const fa = sm(seg(t, 146.2, 146.8)) * (1 - sm(seg(t, 151.0, 152.4))); if (fa > 0) grp(g, fa, (c) => fig(c, { kind: 'man', cap: true, x: CX(1840), y: CYv(112), s: 0.3, dir: 1 }));
  const la = appear(t, 141.0, 153.6, 0.4);
  for (const yr of [1780, 1840, 1900]) lab(L, String(yr), CX(yr), 1040, { a: la, size: 30, f: EB, w: 400 });
  lab(L, '产出 +46%', 400, 812, { a: appear(t, 145.6, 153.6, 0.4), size: 32, c: GOLD_DK }); lab(L, '工资 +12%', 400, 944, { a: appear(t, 145.9, 153.6, 0.4), size: 32 });
}
function sBridge(g, L, t) {
  cool(g, 0.17 * sm(seg(t, 154.4, 157.0))); floorBand(g);
  g.save(); g.translate(400, FLOOR - 10); g.rotate(Math.PI / 2 - 0.05); sledge(g, 0, 0, 0, 150, 1); g.restore();
  const lp = sm(seg(t, 155.2, 156.2)); if (lp > 0) grp(g, lp, (c) => { c.fillStyle = INK; c.fillRect(584, FLOOR - 12, 196, 12); shape(c, [[596, FLOOR - 12], [770, FLOOR - 12], [752, FLOOR - 138], [578, FLOOR - 138]]); c.fill(); c.fillStyle = '#DDE3E6'; shape(c, [[606, FLOOR - 22], [760, FLOOR - 22], [745, FLOOR - 128], [591, FLOOR - 128]]); c.fill(); glow(c, 676, FLOOR - 76, 130, 0.45, '220,230,235'); });
}
// ------------------------------------------------------------------ Chapter V · Neo-Luddism and the age of AI (the present: cool)
function sSale(g, L, t) {
  cool(g); floorBand(g);
  g.fillStyle = INK; g.beginPath(); shape(g, [[230, FLOOR], [250, 880], [330, 880], [350, FLOOR]]); g.fill(); g.fillRect(236, 866, 108, 16);
  g.fillRect(590, 930, 200, 14); g.fillRect(604, 944, 12, 118); g.fillRect(764, 944, 12, 118);
  const hitT = 164.0, br = t > hitT;
  g.save(); if (br) { g.translate(690, 930); g.rotate(0.2 * easeOut(seg(t, hitT, hitT + 0.5))); g.translate(-690, -930); } g.fillStyle = INK; g.fillRect(620, 790, 140, 130); g.fillRect(670, 920, 40, 10); g.fillStyle = br ? PROP : '#DDE3E6'; g.fillRect(636, 806, 108, 90); g.restore();
  if (br) { g.strokeStyle = INK; g.lineWidth = 2; const r = mulberry32(4); for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(690, 850); g.lineTo(690 + (r() - 0.5) * 120, 850 + (r() - 0.5) * 90); g.stroke(); } }
  shatter(g, t, hitT, 690, 840, 10, INK, 0.9);
  swinger(g, { kind: 'suit', cap: false, x: 520, y: FLOOR, s: 0.86, dir: 1, u: swingU(t, 161.8, 163.0, hitT) });
  for (let i = 0; i < 8; i++) bust(g, 170 + i * 100, 1150, 0.9, i % 2 ? -1 : 1, INK);
  lab(L, '新卢德主义者', 540, 430, { a: appear(t, 160.8, 167.6, 0.4), size: 40 }); frl(L, 'Neo-Luddite · 1995 · New York', 540, 478, { a: appear(t, 161.0, 167.6, 0.4), size: 26 });
}
function sStrike(g, L, t) {
  const ph2 = sm(seg(t, 173.4, 174.1));
  if (ph2 < 1) grp(g, 1 - ph2, (c) => {
    cool(c); floorBand(c);
    for (let i = 0; i < 7; i++) { const x = ((t - 168) * 70 + i * 130) % 910 + 80; const o = fig(c, { kind: i % 3 === 1 ? 'woman' : 'man', x, y: FLOOR, s: 0.7, dir: 1, walk: x / 60, wa: 1, reachF: [x + 26, FLOOR - 190], upF: true });
      c.fillStyle = INK; c.fillRect(o.handF[0] - 3, o.handF[1] - 120, 6, 130); sign(c, o.handF[0], o.handF[1] - 150, 96, 56, 'STRIKE', { fs: 20 }); }
    const n = Math.max(1, Math.round(148 * ease(seg(t, 168.8, 172.4))));
    lab(L, `第 ${n} 天`, 540, 450, { a: appear(t, 168.6, 173.4, 0.4), size: 44 });
  });
  if (ph2 > 0) grp(g, ph2, (c) => {
    cool(c); floorBand(c); c.fillStyle = INK; c.fillRect(400, 900, 290, 14); c.fillRect(416, 914, 14, 148); c.fillRect(660, 914, 14, 148);
    c.fillStyle = PAPER; c.fillRect(520, 892, 60, 8);
    chairP(c, 336, FLOOR, 0.82 * 0.92, 1, INK2); fig(c, { kind: 'suit', x: 340, y: FLOOR, s: 0.82, seat: 1, dir: 1, reachF: [460, 896], look: 0.02 });
    const w = seg(t, 174.0, 175.6), st = ease(seg(t, 175.6, 176.4)), x = lerp(960, 750, ease(w));
    chairP(c, 754, FLOOR, 0.82 * 0.92, -1, INK2);
    fig(c, { kind: 'woman', x: st > 0 ? 750 : x, y: FLOOR, s: 0.82, dir: -1, seat: st, walk: (960 - x) / 60, wa: wav(w) * (1 - st), reachF: st > 0.5 ? [640, 896] : undefined, look: 0.02 });
  });
}
function sATM(g, L, t) {
  const ph2 = sm(seg(t, 182.9, 183.6));
  if (ph2 < 1) grp(g, 1 - ph2, (c) => {
    cool(c); floorBand(c);
    c.fillStyle = INK; c.fillRect(170, 640, 160, 422); c.fillStyle = '#DDE3E6'; c.fillRect(196, 676, 108, 76); c.fillStyle = INK2; c.fillRect(214, 780, 72, 10); c.fillRect(214, 810, 72, 40);
    fig(c, { kind: 'man', x: 380, y: FLOOR, s: 0.8, dir: -1, reachF: [300, 800] });
    for (let i = 0; i < 3; i++) { const a = sm(seg(t, 179.2 + i * 1.0, 179.7 + i * 1.0)); if (a > 0) grp(c, a, (q) => fig(q, { kind: i === 1 ? 'woman' : 'man', x: 560 + i * 140, y: FLOOR, s: 0.8, dir: -1, look: 0.02 })); }
    c.fillStyle = INK; c.fillRect(470, 900, 460, 162); c.fillRect(460, 888, 480, 14);
    lab(L, 'ATM', 250, 590, { a: appear(t, 178.8, 182.8, 0.4), size: 40, f: EB, w: 400 });
  });
  if (ph2 > 0) grp(g, ph2, (c) => {
    cool(c); floorBand(c); desk(c, 360, FLOOR, 400, INK, 150);
    c.fillStyle = INK; c.fillRect(500, 900, 200, 12); c.save(); c.translate(520, 900); c.rotate(-1.35); c.fillRect(0, -10, 170, 10); c.restore();
    c.save(); c.translate(510, 724); c.rotate(-0.22); c.fillStyle = '#E9ECEA'; c.fillRect(0, 0, 150, 150); c.restore();
    const n = Math.floor(seg(t, 183.6, 187.0) * 14); c.save(); c.translate(510, 724); c.rotate(-0.22); c.fillStyle = INK2; for (let i = 0; i < n; i++) { const row = Math.floor(i / 2), w = i % 2 ? 50 : 70; c.fillRect(14 + (i % 2) * 76, 16 + row * 18, w, 5); } c.restore();
    chairP(c, 296, FLOOR, 0.84 * 0.92, 1, INK2);
    const lift = sm(seg(t, 184.2, 184.8)); fig(c, { kind: 'man', x: 300, y: FLOOR, s: 0.84, seat: 1, dir: 1, reachF: [lerp(480, 440, lift), lerp(896, 850, lift)], reachB: [lerp(470, 430, lift), lerp(900, 870, lift)], look: 0.05 + 0.08 * lift });
  });
}
function sFork(g, L, t) {
  floorBand(g);
  g.save(); g.strokeStyle = PROP2; g.lineWidth = 34; g.lineCap = 'round'; g.beginPath(); g.moveTo(540, 1062); g.lineTo(540, 900); g.quadraticCurveTo(540, 820, 300, 700); g.moveTo(540, 900); g.quadraticCurveTo(540, 820, 780, 700); g.stroke(); g.restore();
  gear(g, 540, 1000, 46, 12, (t - 188) * 2, INK, true);
  g.fillStyle = INK; g.fillRect(536, 760, 8, 140); g.save(); g.translate(540, 780); g.fillRect(-60, -10, 56, 18); g.fillRect(4, -10, 56, 18); g.restore();
  fig(g, { kind: 'suit', hat: true, x: 270, y: 700, s: 0.5, dir: 1 }); for (let k = 0; k < 9; k++) coin(g, 320, 692 - k * 9, 12);
  [680, 730, 780, 830, 880].forEach((x, i) => { fig(g, { kind: i % 2 ? 'woman' : 'man', x, y: 700 + (i - 2) * 6, s: 0.42, dir: -1 }); coin(g, x - 18, 690 + (i - 2) * 6, 8); });
  for (let k = 0; k < 6; k++) { const u = ((t - 188) * 0.4 + k / 6) % 1, side = k % 2 ? 1 : -1; const p = u < 0.4 ? [540, lerp(1040, 900, u / 0.4)] : [lerp(540, 540 + side * 240, (u - 0.4) / 0.6), lerp(900, 700, (u - 0.4) / 0.6)]; coin(g, p[0], p[1] - 22, 9, 0.9); }
}
// ------------------------------------------------------------------ coda: the same office; the past sits down beside her
function sOffice2(g, L, t) {
  const gen = ease(seg(t, 194.8, 197.4)), app = sm(seg(t, 198.4, 199.4)), down = ease(seg(t, 202.6, 204.4)), turn = seg(t, 205.0, 205.6);
  const u = 1 - down;
  officeSet(g, L, t, { gen, barA: appear(t, 194.6, 197.8, 0.3), draw: 1 - sm(seg(t, 197.4, 198.2)), hg: ease(seg(t, 198.8, 210.0)), look: t < 198.2 ? -0.18 : -0.05,
    shadow: (c) => { if (app > 0) grp(c, 0.36 * app, (q) => {
      if (down < 1) cropperShadow(q, t, u, { dir: 1 });
      else { const d = turn < 0.5 ? 1 : 1; fig(q, { kind: 'man', cap: true, x: 250, y: FLOOR, s: 1.22, dir: d, flip: 1, reachF: [318, FLOOR - 150], look: lerp(-0.1, 0.12, sm(seg(t, 205.0, 205.8))) }); sledge(q, 318, FLOOR - 150, Math.PI - 0.1, 118, 1.0); }
    }); } });
}
function sEnd(g, L, t) {
  floorBand(g);
  shears(g, 280, FLOOR - 20, 1.05, 0.02);
  hourglass(g, 760, FLOOR - 26, 0.8, 1);
}
ENDCARD = (g, t) => {
  const a = appear(t, 212.6, 219.4, 0.8); if (a <= 0) return;
  lab(g, '「我想把那些卢德派剪绒工，', 540, 1250, { a, size: 42, c: INK });
  lab(g, '从后人居高临下的傲慢中拯救出来。」', 540, 1314, { a: a * sm(seg(t, 213.2, 213.9)), size: 42, c: INK });
  lab(g, '—— E. P. 汤普森《英国工人阶级的形成》1963', 540, 1390, { a: a * sm(seg(t, 214.0, 214.7)), size: 26, w: 500, f: SANS, c: INK2 });
};
const SCN = [
  [0, 24, sOffice], [24, 28, sCheckout], [28, 32, sToll],
  [32, 48, sCropper], [48, 58, sMachine], [58, 66, sPetition],
  [66, 76, sLetter], [76, 86, sRaid], [86, 96, sTarget], [96, 106, sMeaning],
  [106, 114, sRawfolds], [114, 124, sHorsfall], [124, 134, sTroops], [134, 140, sHats],
  [140, 154, sChart], [154, 160, sBridge],
  [160, 168, sSale], [168, 178, sStrike], [178, 188, sATM], [188, 194, sFork],
  [194, 212, sOffice2], [212, 220, sEnd],
];
const END = 220.0;
