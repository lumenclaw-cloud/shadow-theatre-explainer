// =====================================================================  《模仿欲望》 — French cut-paper silhouettes in a gilt mirror
const SANS = '"Noto Sans SC"', SERIF = '"Noto Serif SC"', EB = '"EB Garamond", "Noto Serif SC"';
const INK = '#17120E', INK2 = '#4A3E35', PROP = '#8E8170', PROP2 = '#B9AD97', PAPER = '#F3ECDC', PAPER2 = '#EAE0CB', WALL = '#E8DDC6';
const GOLD = '#B08A3C', GOLD_HI = '#E6CB83', GOLD_DK = '#6B4F22', RED = '#B3261E';
const MX0 = 128, MX1 = 952, MY1 = 1140, ARCH = 470, MCX = 540, FLOOR = 1062, CAPY = 1290;

// ------------------------------------------------------------------ script
const CAPS = [
  [0.6, 4.4, '一屋子的玩具，一模一样的气球。'],
  [4.7, 8.6, '一个孩子走过来，解下其中一只。'],
  [8.9, 13.2, '另一个孩子立刻只想要它——别人手里的那一只。'],
  [13.5, 17.6, '你想要的，真的是你自己想要的吗？'],
  [22.6, 27.0, '法国思想家勒内·吉拉尔，从小说里发现了欲望的秘密。'],
  [27.3, 31.8, '1961 年，他写下《浪漫的谎言与小说的真实》。'],
  [32.1, 36.6, '我们总以为，欲望是一条直线：我想要它，因为它好。'],
  [36.9, 40.6, '吉拉尔说，这是“浪漫的谎言”。'],
  [40.9, 45.4, '真相是一个三角形：我、榜样、对象。'],
  [45.7, 50.6, '人不知道该想要什么，于是去看别人想要什么。'],
  [50.9, 55.0, '堂吉诃德想当骑士，是在模仿书中的骑士阿马迪斯。'],
  [55.3, 59.7, '说到底，我们渴望的不是东西，而是成为那个人。'],
  [60.6, 65.2, '如果榜样离得很远——书中人、大明星——你只会仰望。'],
  [65.5, 69.8, '可如果榜样就在身边，他就会变成对手。'],
  [70.1, 74.8, '你想要，我就更想要；我更想要，你就更想要。'],
  [75.1, 79.6, '争到最后，东西已经不重要，只剩下彼此。'],
  [79.9, 84.4, '两个对手越来越像，像镜子里的倒影。'],
  [84.7, 89.0, '模仿会传染，人群陷入人人相争的危机。'],
  [89.3, 93.4, '直到所有人，突然指向同一个人。'],
  [93.7, 98.0, '他成了“替罪羊”。驱逐他，人群重归平静。'],
  [98.3, 103.6, '后来，被驱逐的人又被奉为神。吉拉尔认为，神话与仪式由此而生。'],
  [104.6, 109.0, '1981 年，吉拉尔到斯坦福大学任教。'],
  [109.3, 114.0, '八十年代末，哲学系学生彼得·蒂尔，被他的理论深深吸引。'],
  [114.3, 118.8, '蒂尔做过律师，不到一年就离开了——'],
  [119.1, 123.6, '那里人人都在和身边的人比排名。'],
  [123.9, 128.6, '2004 年，他成为 Facebook 第一位外部投资人。'],
  [128.9, 133.8, '他说，Facebook 是“双重模仿”：靠口碑传播，本身又是口碑。'],
  [134.1, 138.8, '2014 年，《从 0 到 1》出版。他的口号是：竞争，是给失败者的。'],
  [139.1, 143.6, '别去抢所有人都在抢的东西——去做没人做过的事。'],
  [144.6, 149.4, '有人觉得讽刺：最懂模仿的人，投中了放大模仿的机器。'],
  [149.7, 153.8, '点赞会引来点赞，排队会引来排队。'],
  [154.1, 158.4, '人人加码，只因为身边的人在加码——像极了内卷。'],
  [158.7, 163.0, '千万人同时指向一个人——替罪羊，也搬到了网上。'],
  [163.3, 167.6, '可模仿也教会我们说话、写字，甚至学会去爱。'],
  [168.6, 173.0, '回到那间屋子。还是一模一样的气球。'],
  [173.3, 177.8, '这一次，她拿起了一只没有人碰过的。'],
  [178.1, 182.6, '可就在这时，另一个孩子，看了过来。'],
  [183.0, 187.4, '你想要的——是谁的欲望？'],
];
const CHAPTERS = [
  [22.4, 59.8, '第一章', 'Chapitre I', '欲望是一个三角形'], [60.4, 103.8, '第二章', 'Chapitre II', '从榜样到对手'],
  [104.4, 143.8, '第三章', 'Chapitre III', '斯坦福的学生'], [144.4, 167.8, '第四章', 'Chapitre IV', '镜子无处不在'],
];
const LABELS = ['René Girard', '1923 — 2015 · Avignon', 'Mensonge romantique', 'et vérité romanesque', '1961', '我', '对象', '榜样', '模仿', '欲望', '浪漫的谎言', 'mensonge romantique',
  '堂吉诃德', '阿马迪斯', '骑士之道', '远处的榜样', '身边的榜样', 'médiation externe', 'médiation interne', '替罪羊', 'bouc émissaire', 'Stanford · 1981', '彼得·蒂尔', 'Peter Thiel',
  '2004 · $500,000', '1 → n', '0 → 1', '复制', '创造', '9,999+', '1,024', '模仿欲望', 'Le désir mimétique', '勒内·吉拉尔 × 彼得·蒂尔', 'René Girard · Peter Thiel', '双重模仿', 'Facebook', '#'];

// ------------------------------------------------------------------ layers
const FXc = mk(W, H), FXg = FXc.getContext('2d'), LBc = mk(W, H), LBg = LBc.getContext('2d'), CPc = mk(W, H), CPg = CPc.getContext('2d');
const FX2c = mk(W, H), FX2g = FX2c.getContext('2d'), LB2c = mk(W, H), LB2g = LB2c.getContext('2d');
const MIXc = mk(W, H), MIXg = MIXc.getContext('2d'), MIX2c = mk(W, H), MIX2g = MIX2c.getContext('2d');
const POOL = [mk(W, H), mk(W, H), mk(W, H), mk(W, H)]; let poolDepth = 0;
let BGc = null;
function reset(g) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.filter = 'none'; g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; }
function grp(g, a, fn) {                       // draw fn opaque, then composite with alpha a (no double-darkening where shapes overlap)
  if (a <= 0.003) return; if (a >= 0.997) { fn(g); return; }
  const c = POOL[poolDepth++], p = c.getContext('2d'); reset(p); p.clearRect(0, 0, W, H); p.setTransform(g.getTransform());
  fn(p); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha *= a; g.drawImage(c, 0, 0); g.restore(); poolDepth--;
}
function cam(g, cx, cy, sc, ox = 540, oy = 740) { g.translate(ox, oy); g.scale(sc, sc); g.translate(-cx, -cy); }
const appear = (t, t0, t1, f = 0.45) => sm(seg(t, t0, t0 + f)) * (1 - sm(seg(t, t1 - f, t1)));
function mixC(c1, c2, u) { const p = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; const a = p(c1), b = p(c2); u = clamp(u); return `rgb(${Math.round(lerp(a[0], b[0], u))},${Math.round(lerp(a[1], b[1], u))},${Math.round(lerp(a[2], b[2], u))})`; }

// ------------------------------------------------------------------ text
function lab(g, s, x, y, o = {}) {
  const a = o.a ?? 1; if (a <= 0.003) return;
  g.save(); g.globalAlpha *= a; g.font = `${o.it ? 'italic ' : ''}${o.w || 700} ${o.size || 34}px ${o.f || SERIF}`; g.textAlign = o.align || 'center'; g.textBaseline = 'middle';
  g.fillStyle = o.c || INK; g.fillText(s, x, y); g.restore();
}
const frl = (g, s, x, y, o = {}) => lab(g, s, x, y, { f: EB, w: 400, it: true, size: 30, c: GOLD_DK, ...o });
const KEEP = ['彼得·蒂尔', '勒内·吉拉尔', '阿马迪斯', '堂吉诃德', 'Facebook', '《从 0 到 1》', '“浪漫的谎言”', '“替罪羊”', '“双重模仿”'];
function wrapCap(g, text, maxW) {
  if (g.measureText(text).width <= maxW) return [text];
  const chars = [...text], prot = new Array(chars.length + 1).fill(false);
  for (const k of KEEP) { let i = text.indexOf(k); while (i >= 0) { const a = [...text.slice(0, i)].length, n = [...k].length; for (let j = a + 1; j < a + n; j++) prot[j] = true; i = text.indexOf(k, i + 1); } }
  for (let j = 1; j < chars.length; j++) if (/[A-Za-z0-9$,.]/.test(chars[j - 1]) && /[A-Za-z0-9$,.]/.test(chars[j])) prot[j] = true;
  const noStart = '，。、：；！？”」）》—…', punct = '，。：；！？—、';
  let best = null;
  for (let j = 1; j < chars.length; j++) {
    if (prot[j] || noStart.includes(chars[j])) continue;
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
    g.globalAlpha = a * 0.7; const gr = g.createRadialGradient(540, CAPY, 20, 540, CAPY, 470); gr.addColorStop(0, 'rgba(247,241,228,0.95)'); gr.addColorStop(1, 'rgba(247,241,228,0)'); g.fillStyle = gr; g.fillRect(40, CAPY - 140, 1000, 280);
    g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = INK; lines.forEach((ln, i) => g.fillText(ln, 540, y0 + i * lh)); g.restore();
  }
}
function drawChapter(g, t) {
  for (const [t0, t1, num, fr, title] of CHAPTERS) {
    if (t < t0 || t > t1) continue;
    const a = sm(seg(t, t0, t0 + 0.7)) * (1 - sm(seg(t, t1 - 0.5, t1))), dy = (1 - easeOut(seg(t, t0, t0 + 0.9))) * 10;
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `italic 400 27px ${EB}`; g.fillStyle = GOLD_DK; g.fillText(fr, 540, 212 + dy);
    g.font = `700 36px ${SERIF}`; g.fillStyle = INK; const s = `${num} · ${title}`, w = g.measureText(s).width; g.fillText(s, 540, 256 + dy);
    g.strokeStyle = GOLD; g.lineWidth = 1.4; g.beginPath(); g.moveTo(540 - w / 2 - 24, 256 + dy); g.lineTo(540 - w / 2 - 96, 256 + dy); g.moveTo(540 + w / 2 + 24, 256 + dy); g.lineTo(540 + w / 2 + 96, 256 + dy); g.stroke();
    g.fillStyle = GOLD; for (const sx of [-1, 1]) { g.save(); g.translate(540 + sx * (w / 2 + 104), 256 + dy); g.rotate(Math.PI / 4); g.fillRect(-4, -4, 8, 8); g.restore(); }
    g.restore();
  }
}

// ------------------------------------------------------------------ the wall and the mirror
function mirrorPath(g, inset = 0) { g.beginPath(); g.moveTo(MX0 - inset, MY1 + inset); g.lineTo(MX0 - inset, ARCH); g.ellipse(MCX, ARCH, 412 + inset, 140 + inset, 0, Math.PI, 2 * Math.PI); g.lineTo(MX1 + inset, MY1 + inset); g.closePath(); }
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
function buildBG() {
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
  g.save(); g.shadowColor = 'rgba(60,40,20,0.38)'; g.shadowBlur = 34; g.shadowOffsetY = 14; mirrorPath(g, 30); g.fillStyle = GOLD_DK; g.fill(); g.restore();
  const gg = g.createLinearGradient(100, 300, 980, 1170); gg.addColorStop(0, GOLD_HI); gg.addColorStop(0.25, GOLD); gg.addColorStop(0.5, GOLD_HI); gg.addColorStop(0.75, GOLD_DK); gg.addColorStop(1, GOLD);
  mirrorPath(g, 28); g.fillStyle = gg; g.fill();
  g.lineWidth = 2; g.strokeStyle = GOLD_DK; mirrorPath(g, 28); g.stroke(); mirrorPath(g, 17); g.stroke(); g.strokeStyle = 'rgba(255,240,200,0.7)'; mirrorPath(g, 22); g.stroke();
  g.strokeStyle = GOLD_DK; g.lineWidth = 3; mirrorPath(g, 7); g.stroke();
  shell(g, 540, 316, 0.62); shell(g, 540, 1176, 0.42);
  // glass
  mirrorPath(g, 0); g.fillStyle = PAPER; g.fill();
  g.save(); mirrorPath(g, 0); g.clip();
  const sv = g.createRadialGradient(540, 760, 260, 540, 760, 720); sv.addColorStop(0, 'rgba(150,135,110,0)'); sv.addColorStop(1, 'rgba(150,135,110,0.30)'); g.fillStyle = sv; g.fillRect(0, 0, W, H);
  const nw = 270, nh = 480, nc = mk(nw, nh), ng = nc.getContext('2d'), id = ng.createImageData(nw, nh);
  for (let y = 0; y < nh; y++) for (let x = 0; x < nw; x++) { const v = fbm(x / 26 + 3, y / 26, 4), i = (y * nw + x) * 4; id.data[i] = 125; id.data[i + 1] = 112; id.data[i + 2] = 92; id.data[i + 3] = clamp((v - 0.58) * 3.2) * 34; }
  ng.putImageData(id, 0, 0); g.drawImage(nc, 0, 0, W, H);
  g.restore();
  g.strokeStyle = 'rgba(255,245,215,0.7)'; g.lineWidth = 1.5; mirrorPath(g, 1.5); g.stroke();
  return c;
}

// ------------------------------------------------------------------ silhouette figures
const HEAD = [[-9, 4], [-14, -8], [-21, -24], [-23, -40], [-18, -54], [-6, -62], [8, -62], [18, -54], [22, -44], [23, -36], [22, -32], [25, -29], [31, -21], [26, -18], [26, -15], [28, -12], [25, -10], [27, -7], [23, -4], [22, 0], [14, 5], [8, 10], [7, 20], [-8, 20]];
const HEAD_C = [[-10, 4], [-17, -8], [-25, -26], [-26, -44], [-19, -58], [-5, -66], [9, -65], [19, -56], [24, -44], [25, -34], [24, -30], [28, -25], [25, -21], [25, -17], [23, -13], [24, -9], [20, -4], [12, 3], [8, 10], [7, 20], [-8, 20]];
function fig(g, o) {
  const k = o.kind || 'man', ch = (k === 'boy' || k === 'girl'), S = (o.s ?? 1) * (ch ? 0.62 : 1);
  let dir = o.dir ?? 1; const flip = o.flip ?? 1;                    // flip in (-1..1): squash while turning around
  const P = ch ? { hip: -150, Lt: 77, Ls: 73, tor: 96, hs: 1.42, aw: 11, lw: 16, Lu: 52, Lf: 48 } : { hip: -160, Lt: 82, Ls: 78, tor: 104, hs: 1, aw: 12.5, lw: 17, Lu: 60, Lf: 56 };
  if (k === 'quixote') Object.assign(P, { aw: 10, lw: 12.5, hip: -170, Lt: 87, Ls: 83, tor: 112 });
  const wa = o.wa ?? 0, ph = (o.walk ?? 0) * Math.PI * 2, sit = o.sit ?? 0, bow = o.bow ?? 0, lean = (o.lean ?? 0) + bow * 0.85;
  const bob = -Math.abs(Math.cos(ph)) * 3.5 * wa;
  const hip = [0, lerp(P.hip + bob, -14, sit)];
  const R = (p, a, o0) => { const c = Math.cos(a), s = Math.sin(a); return [o0[0] + p[0] * c - p[1] * s, o0[1] + p[0] * s + p[1] * c]; };
  const legs = [];
  for (const q of [Math.PI, 0]) {
    let th = 0.44 * wa * Math.sin(ph + q), kn = 0.8 * wa * Math.max(0, Math.sin(ph + q + 1.3));
    th = lerp(th, 1.5 + (q ? 0.06 : 0), sit); kn = lerp(kn, -0.08, sit);
    const knee = [hip[0] + P.Lt * Math.sin(th), hip[1] + P.Lt * Math.cos(th)], sa = th - kn;
    legs.push([knee, [knee[0] + P.Ls * Math.sin(sa), knee[1] + P.Ls * Math.cos(sa)]]);
  }
  const TS = ch ? 0.92 : 1, tor = P.tor;
  const T_ = (p) => R([p[0] * TS, p[1]], lean, hip);
  const sh = T_([4, -tor + 8]), neck = T_([6, -tor - 12]);
  const arm = (a0, b0) => { const e = [sh[0] + P.Lu * Math.sin(a0 + lean), sh[1] + P.Lu * Math.cos(a0 + lean)]; return [e, [e[0] + P.Lf * Math.sin(a0 + b0 + lean), e[1] + P.Lf * Math.cos(a0 + b0 + lean)]]; };
  const swing = 0.38 * wa * Math.sin(ph);
  const aF = arm(o.armF ?? (0.1 - swing), o.elbF ?? 0.18), aB = arm(o.armB ?? (0.05 + swing), o.elbB ?? 0.22);
  const hrot = lean * 0.4 - (o.look ?? 0), hs = P.hs * (o.hs ?? 1);
  const toW = (p) => [o.x + dir * flip * S * p[0], o.y + S * p[1]];
  const headPt = (p) => toW(R([p[0] * hs, p[1] * hs], hrot, neck));
  const out = { handF: toW(aF[1]), handB: toW(aB[1]), eye: headPt([18, -36]), head: headPt([2, -32]), chest: toW(T_([4, -tor * 0.6])), top: headPt([0, -64]) };
  if (o.noDraw) return out;
  g.save(); g.translate(o.x, o.y); g.scale(dir * flip * S, S); const col = o.col || INK; g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round';
  const limb = (a, b, c, w0, w1) => { g.lineWidth = w0; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); g.lineWidth = w1; g.beginPath(); g.moveTo(b[0], b[1]); g.lineTo(c[0], c[1]); g.stroke(); };
  const dress = k === 'woman', skirt = k === 'girl';
  // legs & feet
  for (const [knee, foot] of legs) {
    if (!dress) limb(hip, knee, foot, P.lw + 2, P.lw - 2);
    g.beginPath(); g.ellipse(foot[0] + 8, foot[1] - 3, 13, 6.5, 0, 0, 7); g.fill();
  }
  // back arm
  limb(sh, aB[0], aB[1], P.aw, P.aw - 2); g.beginPath(); g.arc(aB[1][0], aB[1][1], P.aw * 0.6, 0, 7); g.fill();
  // torso
  const tw = k === 'quixote' ? 0.75 : 1;
  g.beginPath(); smoothShape(g, [[-20, 8], [18, 8], [22, -30], [24, -70], [20, -tor], [2, -tor - 6], [-18, -tor - 2], [-24, -70], [-22, -30]].map(p => T_([p[0] * tw, p[1]]))); g.fill();
  g.lineWidth = 14 * (ch ? 0.9 : 1); g.beginPath(); g.moveTo(...T_([4, -tor])); g.lineTo(...neck); g.stroke();
  if (k === 'man' || k === 'amadis') { g.beginPath(); smoothShape(g, [[-20, -24], [-28, 50], [-22, 66], [-6, 62], [8, 4]].map(T_)); g.fill(); }
  if (k === 'suit' || k === 'student') { g.beginPath(); smoothShape(g, [[-23, -14], [22, -14], [23, 16], [-25, 18]].map(T_)); g.fill(); }
  if (k === 'boy') { g.beginPath(); smoothShape(g, [[-22, -6], [22, -6], [26, 36], [-26, 36]].map(T_)); g.fill(); }
  if (dress) {
    const sw = 9 * wa * Math.sin(ph); const w0 = T_([-22, -46]), w1 = T_([20, -46]);
    g.beginPath(); smoothShape(g, [w0, w1, [w1[0] + 22, -60], [58 + sw, -4], [62 + sw, 0], [-58 + sw, 0], [-54 + sw, -4], [w0[0] - 20, -60]]); g.fill();
  }
  if (skirt) { const sw = 6 * wa * Math.sin(ph); g.beginPath(); smoothShape(g, [T_([-20, -40]), T_([18, -40]), T_([42 + sw, 80]), T_([-42 + sw, 80])]); g.fill(); }
  // front arm
  limb(sh, aF[0], aF[1], P.aw, P.aw - 2); g.beginPath(); g.arc(aF[1][0], aF[1][1], P.aw * 0.6, 0, 7); g.fill();
  // head
  g.save(); g.translate(neck[0], neck[1]); g.rotate(hrot); g.scale(hs, hs);
  g.beginPath(); smoothShape(g, ch ? HEAD_C : HEAD); g.fill();
  if (k === 'woman') { g.beginPath(); g.arc(-21, -48, 12, 0, 7); g.fill(); }
  if (k === 'girl') { g.beginPath(); g.ellipse(-27, -38, 9, 16, 0.4, 0, 7); g.fill(); g.beginPath(); g.moveTo(-16, -62); g.lineTo(-30, -74); g.lineTo(-30, -56); g.closePath(); g.fill(); g.beginPath(); g.moveTo(-16, -62); g.lineTo(-2, -76); g.lineTo(-4, -58); g.closePath(); g.fill(); }
  if (k === 'boy') { g.beginPath(); g.moveTo(-6, -64); g.quadraticCurveTo(6, -76, 14, -64); g.fill(); }
  if (o.hat) { g.fillRect(-16, -110, 32, 50); g.beginPath(); g.ellipse(1, -60, 30, 5, 0, 0, 7); g.fill(); }
  if (k === 'quixote') { g.beginPath(); g.ellipse(0, -62, 28, 15, 0, Math.PI, 2 * Math.PI); g.fill(); g.beginPath(); g.ellipse(0, -60, 36, 4, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(16, -4); g.lineTo(26, 2); g.lineTo(14, 34); g.closePath(); g.fill(); }
  if (k === 'amadis') { g.beginPath(); smoothShape(g, [[-22, -40], [-20, -62], [0, -72], [22, -60], [30, -34], [24, -20], [-14, -14]]); g.fill(); g.lineWidth = 7; g.beginPath(); g.moveTo(-4, -70); g.bezierCurveTo(-20, -96, -46, -92, -58, -64); g.stroke(); }
  g.restore();
  // accessories
  if (k === 'quixote') { g.lineWidth = 4; g.beginPath(); g.moveTo(aF[1][0] + 30, aF[1][1] + 96); g.lineTo(aF[1][0] - 22, aF[1][1] - 300); g.stroke(); }
  if (k === 'amadis') { g.beginPath(); g.ellipse(aB[1][0] - 6, aB[1][1] - 10, 22, 34, 0, 0, 7); g.fill(); g.lineWidth = 5; g.beginPath(); g.moveTo(aF[1][0], aF[1][1]); g.lineTo(aF[1][0] + 30, aF[1][1] - 110); g.stroke(); }
  if (k === 'student' && o.book) { g.save(); g.translate(aF[1][0], aF[1][1]); g.rotate(-0.5); g.fillRect(-4, -30, 36, 26); g.restore(); }
  g.restore();
  return out;
}
function bustG(g, x, y, s, col = INK) {                               // Girard, in a silhouette portrait
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col;
  g.beginPath(); smoothShape(g, [[-150, 160], [-120, 60], [-60, 30], [-10, 18], [40, 26], [96, 54], [130, 160]]); g.fill();
  g.save(); g.translate(0, 24); g.scale(3.3, 3.3); g.beginPath(); smoothShape(g, HEAD); g.fill();
  g.beginPath(); smoothShape(g, [[-23, -44], [-20, -58], [-6, -66], [10, -64], [18, -56], [8, -60], [-6, -58], [-16, -50]]); g.fill(); g.restore();
  g.save(); g.globalCompositeOperation = 'destination-out'; g.strokeStyle = '#000'; g.lineWidth = 3; g.lineCap = 'round';
  g.beginPath(); g.moveTo(40, 46); g.quadraticCurveTo(10, 62, 14, 110); g.stroke(); g.beginPath(); g.moveTo(-40, 44); g.quadraticCurveTo(-10, 70, 14, 110); g.stroke();
  g.beginPath(); g.moveTo(46, 60); g.lineTo(70, 150); g.stroke(); g.restore();
  g.restore();
}
function medallion(g, x, y, s, a = 1) {
  grp(g, a, (c) => {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.beginPath(); c.ellipse(0, 0, 190, 240, 0, 0, 7); c.fillStyle = '#F8F2E5'; c.fill();
    c.save(); c.beginPath(); c.ellipse(0, 0, 182, 232, 0, 0, 7); c.clip(); bustG(c, -6, 60, 1); c.restore();
    c.lineWidth = 12; c.strokeStyle = GOLD; c.beginPath(); c.ellipse(0, 0, 190, 240, 0, 0, 7); c.stroke();
    c.lineWidth = 2; c.strokeStyle = GOLD_DK; c.beginPath(); c.ellipse(0, 0, 197, 247, 0, 0, 7); c.stroke(); c.beginPath(); c.ellipse(0, 0, 183, 233, 0, 0, 7); c.stroke();
    c.fillStyle = GOLD; for (const k of [-1, 1]) { c.beginPath(); c.ellipse(k * 26, -262, 26, 13, k * 0.4, 0, 7); c.fill(); c.beginPath(); c.moveTo(k * 6, -254); c.lineTo(k * 30, -214); c.lineTo(k * 14, -212); c.closePath(); c.fill(); }
    c.beginPath(); c.arc(0, -258, 9, 0, 7); c.fillStyle = GOLD_DK; c.fill();
    c.restore();
  });
}

// ------------------------------------------------------------------ props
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
function chair(g, x, col = PROP) {
  g.save(); g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round';
  g.beginPath(); g.ellipse(x + 6, 845, 34, 56, 0.06, 0, 7); g.fill();
  g.fillRect(x - 38, 920, 92, 16); g.lineWidth = 9;
  g.beginPath(); g.moveTo(x - 30, 934); g.bezierCurveTo(x - 42, 980, x - 22, 1020, x - 34, FLOOR); g.stroke();
  g.beginPath(); g.moveTo(x + 46, 934); g.bezierCurveTo(x + 58, 980, x + 38, 1020, x + 50, FLOOR); g.stroke();
  g.lineWidth = 7; g.beginPath(); g.moveTo(x + 2, 898); g.lineTo(x - 4, 922); g.stroke();
  g.restore();
}
function windowP(g, col = PROP2) {
  g.save(); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = 9; g.strokeRect(180, 470, 210, 260); g.lineWidth = 6; g.beginPath(); g.moveTo(285, 470); g.lineTo(285, 730); g.moveTo(180, 600); g.lineTo(390, 600); g.stroke();
  for (const k of [0, 1]) { const x0 = k ? 390 : 180, d = k ? 1 : -1; g.beginPath(); g.moveTo(x0 - d * 4, 450); g.bezierCurveTo(x0 + d * 30, 520, x0 + d * 6, 600, x0 + d * 22, 640); g.bezierCurveTo(x0 + d * 4, 700, x0 + d * 30, 760, x0 + d * 26, 790); g.lineTo(x0 + d * 54, 790); g.bezierCurveTo(x0 + d * 58, 700, x0 + d * 46, 560, x0 + d * 56, 450); g.closePath(); g.fill(); }
  g.fillRect(160, 440, 250, 12); g.restore();
}
function rockHorse(g, x, rock, col = PROP) {
  g.save(); g.translate(x, FLOOR - 6); g.rotate(rock * 0.12); g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round';
  g.lineWidth = 10; g.beginPath(); g.arc(0, -300, 300, Math.PI * 0.39, Math.PI * 0.61); g.stroke();
  g.lineWidth = 8; for (const lx of [-50, 52]) { g.beginPath(); g.moveTo(lx * 0.7, -80); g.lineTo(lx, -14); g.stroke(); }
  g.lineWidth = 9; for (const [a, b] of [[-40, -52], [-22, -30], [30, 40], [48, 58]]) { g.beginPath(); g.moveTo(a, -100); g.lineTo(b, -16); g.stroke(); }
  g.beginPath(); g.ellipse(4, -112, 64, 24, 0, 0, 7); g.fill();
  g.beginPath(); smoothShape(g, [[34, -128], [50, -150], [60, -182], [74, -200], [88, -196], [112, -176], [118, -164], [106, -160], [84, -170], [74, -150], [64, -112]]); g.fill();
  g.beginPath(); g.moveTo(74, -198); g.lineTo(70, -218); g.lineTo(82, -200); g.fill();
  g.lineWidth = 5; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(62 - k * 4, -190 + k * 18); g.quadraticCurveTo(46 - k * 4, -186 + k * 18, 40 - k * 4, -170 + k * 18); g.stroke(); }
  g.lineWidth = 7; g.beginPath(); g.moveTo(-58, -116); g.quadraticCurveTo(-96, -112, -92, -70); g.stroke();
  g.fillStyle = PROP2; g.beginPath(); g.ellipse(-6, -134, 22, 6, 0, 0, 7); g.fill();
  g.restore();
}
function blocks(g, x, col = PROP) { g.save(); g.fillStyle = col; g.fillRect(x, FLOOR - 34, 34, 34); g.fillRect(x + 38, FLOOR - 30, 30, 30); g.fillRect(x + 14, FLOOR - 64, 30, 30); g.restore(); }
function floorBand(g) { g.save(); g.fillStyle = INK; g.fillRect(0, FLOOR, W, H - FLOOR); g.fillStyle = INK2; g.fillRect(0, FLOOR - 4, W, 4); g.restore(); }
function groundLine(g, y = FLOOR, a = 1) { g.save(); g.globalAlpha *= a; g.strokeStyle = PROP; g.lineWidth = 2; g.beginPath(); g.moveTo(150, y); g.lineTo(930, y); g.stroke(); g.restore(); }
const BUNDLE = [[-72, -6], [-4, -60], [66, -14], [-36, 52], [34, 50]];
function bundlePos(i, t) { const [dx, dy] = BUNDLE[i]; return [540 + dx + Math.sin(t * 0.9 + i * 1.7) * 5, 560 + dy + Math.sin(t * 1.2 + i * 2.3) * 6]; }
function arrowLine(g, x0, y0, x1, y1, p, col = INK, w = 3, dash = null, head = 16) {
  if (p <= 0.003) return; const e = clamp(p), x = lerp(x0, x1, e), y = lerp(y0, y1, e);
  g.save(); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = w; g.lineCap = 'round'; if (dash) g.setLineDash(dash);
  g.beginPath(); g.moveTo(x0, y0); g.lineTo(x, y); g.stroke(); g.setLineDash([]);
  if (head > 0 && e > 0.6) { const an = Math.atan2(y1 - y0, x1 - x0); g.globalAlpha *= sm(seg(e, 0.6, 1)); g.beginPath(); g.moveTo(x, y); g.lineTo(x - Math.cos(an - 0.42) * head, y - Math.sin(an - 0.42) * head); g.lineTo(x - Math.cos(an + 0.42) * head, y - Math.sin(an + 0.42) * head); g.closePath(); g.fill(); }
  g.restore();
}
function shorten(a, b, d0, d1) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L; return [a[0] + ux * d0, a[1] + uy * d0, b[0] - ux * d1, b[1] - uy * d1]; }
function heart(g, x, y, s, col = RED) { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col; g.beginPath(); g.moveTo(0, 10); g.bezierCurveTo(-26, -8, -14, -30, 0, -16); g.bezierCurveTo(14, -30, 26, -8, 0, 10); g.fill(); g.restore(); }
function rubin(g, cx, top, h, o = {}) {
  const sep = o.sep || 0, col = o.col || INK;
  const RB = [[0, .30], [.08, .27], [.18, .23], [.24, .235], [.28, .215], [.34, .19], [.40, .11], [.44, .055], [.47, .11], [.49, .14], [.52, .135], [.545, .12], [.565, .155], [.59, .13], [.615, .12], [.65, .175], [.69, .14], [.72, .125], [.77, .19], [.83, .24], [.9, .25], [1, .25]];
  if ((o.vase ?? 0) > 0.003) { g.save(); g.globalAlpha *= o.vase; g.fillStyle = RED; g.fillRect(cx - 0.31 * h - sep, top + 0.035 * h, 0.62 * h + 2 * sep, 1.07 * h); g.restore(); }
  for (const k of [-1, 1]) {
    g.save(); g.translate(cx, 0); g.scale(k, 1);
    const pts = [[-(0.31 * h + sep), top - 0.012 * h], [-(0.46 * h + sep), top - 0.045 * h], [-(0.62 * h + sep), top + 0.06 * h], [-(0.71 * h + sep), top + 0.3 * h], [-(0.68 * h + sep), top + 0.56 * h], [-(0.58 * h + sep), top + 0.8 * h], [-(0.8 * h + sep), top + 0.95 * h], [-(1.2 * h + sep), top + 1.1 * h], [-(0.24 * h + sep), top + 1.1 * h]];
    for (let i = RB.length - 1; i >= 0; i--) pts.push([-(RB[i][1] * h + sep), top + RB[i][0] * h]);
    g.fillStyle = col; g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
    g.closePath(); g.beginPath(); smoothShape(g, pts); g.fill();
    g.restore();
  }
}

// ------------------------------------------------------------------ the nursery (hook and coda)
function room(g, t, st) { windowP(g); rockHorse(g, 862, st.rock ?? 0); chair(g, 540); blocks(g, 304); if (!st.noFloor) floorBand(g); }
// ------------------------------------------------------------------ S0 the hook
function S0(g, L, t) {
  const zc = ease(seg(t, 13.4, 18.2)), sc = 1 + 0.6 * zc;
  g.save(); cam(g, lerp(540, 716, zc), lerp(740, 760, zc), sc);
  grp(g, 1 - 0.65 * zc, (c) => room(c, t, { rock: Math.sin(t * 1.4) * 0.3 }));
  // the girl, sitting; she looks, stands, walks, reaches
  const up = ease(seg(t, 10.0, 10.8)), wk = ease(seg(t, 10.7, 12.3));
  const gx = lerp(250, 640, wk);
  const play = Math.sin(t * 3.2) * 0.25 * (1 - seg(t, 8.9, 9.4));
  const reachG = ease(seg(t, 12.0, 12.6)), tug = Math.sin(seg(t, 12.6, 13.6) * Math.PI * 3) * seg(t, 12.6, 13.0) * (1 - seg(t, 13.4, 14));
  const G = fig(g, { kind: 'girl', x: gx, y: FLOOR, s: 1.16, sit: 1 - up, walk: (gx - 250) / 70, wa: wav(wk), look: 0.42 * sm(seg(t, 8.9, 9.6)) * (1 - reachG * 0.4),
    armF: lerp(1.0 + play, 2.35, reachG), elbF: lerp(0.5, 0.15, reachG), lean: -0.08 * tug });
  // the boy: walks in, unties a balloon, steps back, holds it
  const inn = ease(seg(t, 4.7, 6.2)), back = ease(seg(t, 6.8, 8.4));
  const bx = lerp(lerp(1010, 650, inn), 800, back);
  const reachB = ease(seg(t, 6.1, 6.5)) * (1 - ease(seg(t, 6.7, 7.2)));
  const holding = t > 6.6;
  const Bf = fig(g, { kind: 'boy', x: bx, y: FLOOR, dir: -1, s: 1.16, walk: -(bx - 1010) / 70, wa: Math.max(wav(inn), wav(back)),
    armF: holding ? lerp(2.5, 1.35, ease(seg(t, 6.7, 7.4))) + 0.12 * tug : lerp(0.1, 2.6, reachB), elbF: 0.1, look: 0.2 * sm(seg(t, 7.5, 8.4)), lean: 0.08 * tug });
  // balloons: four stay; one goes with the boy
  for (let i = 0; i < 5; i++) {
    if (i === 2) continue; const [x, y] = bundlePos(i, t); balloon(g, x, y, 44, { sx: 546, sy: 900 });
  }
  const [x0, y0] = bundlePos(2, t), hand = Bf.handF, mv = ease(seg(t, 6.6, 7.6));
  const tx = lerp(x0, hand[0] - 10, mv), ty = lerp(y0, hand[1] - 250, mv) + Math.sin(t * 1.6) * 6;
  const red = sm(seg(t, 9.3, 10.4));
  balloon(g, tx, ty, 44 + 4 * red, { sx: holding ? lerp(546, hand[0], mv) : 546, sy: holding ? lerp(900, hand[1], mv) : 900, red, sway: Math.sin(t * 1.3) });
  // her gaze
  const ga = appear(t, 9.4, 12.0, 0.5);
  if (ga > 0) { g.save(); g.globalAlpha = ga * 0.8; g.strokeStyle = RED; g.lineWidth = 2.5; g.setLineDash([3, 9]); g.lineCap = 'round'; const e = G.eye; g.beginPath(); g.moveTo(e[0] + 14, e[1] - 6); g.lineTo(tx - 30, ty + 26); g.stroke(); g.restore(); }
  g.restore();
}
function S0b(g, L, t) {                                              // the title: the object lives in the space between two faces
  const inn = easeOut(seg(t, 17.6, 19.0)), out = ease(seg(t, 21.3, 22.6));
  const sep = lerp(280, 0, inn) + 6 * Math.sin(t * 1.4) * inn + out * 140;
  rubin(g, 540, 380, 700, { sep, vase: sm(seg(t, 18.3, 19.3)) * (1 - out) });
}
function titleCard(g, t, t0, t1) {
  const a = appear(t, t0, t1, 0.7); if (a <= 0) return;
  lab(g, '模仿欲望', 540, 1258, { a, size: 88, w: 900, c: INK });
  frl(g, 'Le désir mimétique', 540, 1334, { a: a * sm(seg(t, t0 + 0.3, t0 + 1.0)), size: 38 });
  lab(g, '勒内·吉拉尔 × 彼得·蒂尔', 540, 1390, { a: a * sm(seg(t, t0 + 0.6, t0 + 1.3)), size: 28, w: 500, f: SANS, c: INK2 });
}

// ------------------------------------------------------------------ S1 the triangle
const S1P = { S: [250, 1070], M: [540, 750], O: [830, 820] };
function S1(g, L, t) {
  // A: Girard and the book
  const aG = appear(t, 22.3, 32.3, 0.6), mv = ease(seg(t, 27.0, 28.1));
  if (aG > 0) {
    const mx = lerp(540, 330, mv), my = lerp(640, 600, mv), ms = lerp(1, 0.62, mv);
    medallion(g, mx, my, ms, aG);
    lab(L, 'René Girard', 540, 942, { a: aG * appear(t, 22.8, 27.0), f: EB, w: 400, it: true, size: 46 });
    frl(L, '1923 — 2015 · Avignon', 540, 992, { a: aG * appear(t, 23.2, 27.0) });
    lab(L, 'René Girard', 330, 802, { a: aG * appear(t, 27.9, 32.3), f: EB, w: 400, it: true, size: 34 });
    frl(L, '1923 — 2015', 330, 840, { a: aG * appear(t, 28.1, 32.3), size: 26 });
    const ab = aG * sm(seg(t, 27.3, 28.2));
    if (ab > 0) grp(g, ab, (c) => {
      const bx = 720, by = 620, rise = (1 - easeOut(seg(t, 27.3, 28.4))) * 30;
      c.save(); c.translate(bx, by + rise); c.fillStyle = INK; c.fillRect(-120, -150, 240, 300); c.fillStyle = INK2; c.fillRect(-132, -150, 16, 300);
      c.strokeStyle = GOLD; c.lineWidth = 2; c.strokeRect(-100, -130, 200, 260); c.strokeRect(-92, -122, 184, 244);
      c.beginPath(); c.moveTo(0, -60); c.lineTo(48, 26); c.lineTo(-48, 26); c.closePath(); c.stroke(); c.beginPath(); c.arc(0, -60, 5, 0, 7); c.arc(48, 26, 5, 0, 7); c.fillStyle = GOLD; c.fill(); c.beginPath(); c.arc(-48, 26, 5, 0, 7); c.fill();
      c.restore();
    });
    frl(L, 'Mensonge romantique', 720, 830, { a: aG * appear(t, 27.9, 32.3), size: 30, c: INK });
    frl(L, 'et vérité romanesque', 720, 866, { a: aG * appear(t, 28.0, 32.3), size: 30, c: INK });
    lab(L, '1961', 720, 914, { a: aG * appear(t, 28.2, 32.3), f: EB, w: 400, size: 34, c: GOLD_DK });
  }
  // B–E: the line, the triangle, Don Quixote, becoming the other
  const aS = sm(seg(t, 31.9, 32.6)) * (1 - sm(seg(t, 59.4, 60.4)));
  if (aS <= 0) return;
  const q = sm(seg(t, 50.6, 51.6));                                     // → Don Quixote
  const merge = ease(seg(t, 55.6, 58.4));
  const look = 0.5 * sm(seg(t, 45.9, 46.8)) * (1 - q * 0.3);
  const sx = lerp(S1P.S[0], 540, merge), sy = lerp(S1P.S[1], 752, merge), ss = lerp(0.82, 0.55, merge);
  const tri = sm(seg(t, 40.9, 41.8));
  const ox = lerp(820, S1P.O[0], tri), oy = lerp(640, S1P.O[1], tri);
  const objA = aS * (1 - sm(seg(t, 55.3, 56.2)));
  // the object
  grp(g, objA * (1 - q), (c) => balloon(c, ox, oy, 56, { sx: ox, sy: oy + 170, red: 1, sway: Math.sin(t) }));
  grp(g, objA * q, (c) => { c.save(); c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(ox - 30, oy + 200); c.lineTo(ox - 30, oy - 90); c.stroke(); c.fillStyle = RED; c.beginPath(); c.moveTo(ox - 27, oy - 88); c.quadraticCurveTo(ox + 40, oy - 70 + Math.sin(t * 3) * 6, ox + 96, oy - 52); c.quadraticCurveTo(ox + 40, oy - 30 + Math.sin(t * 3 + 1) * 6, ox - 27, oy - 18); c.closePath(); c.fill(); c.restore(); });
  // the model
  const aM = aS * sm(seg(t, 40.9, 41.8)) * (1 - merge * 0.0);
  const mRise = (1 - easeOut(seg(t, 40.9, 42.0))) * 40;
  grp(g, aM * (1 - q), (c) => fig(c, { kind: 'man', hat: true, x: S1P.M[0], y: S1P.M[1] + mRise, s: 0.78, dir: 1, armF: 0.35, elbF: 0.3 }));
  grp(g, aM * q, (c) => {
    c.save(); c.fillStyle = PAPER2; c.strokeStyle = INK; c.lineWidth = 3; const bx = 540, by = 700;
    for (const k of [-1, 1]) { c.beginPath(); c.moveTo(bx, by - 150); c.quadraticCurveTo(bx + k * 90, by - 175, bx + k * 190, by - 150); c.lineTo(bx + k * 190, by + 20); c.quadraticCurveTo(bx + k * 90, by - 4, bx, by + 20); c.closePath(); c.fill(); c.stroke(); }
    c.strokeStyle = PROP2; c.lineWidth = 2; for (const k of [-1, 1]) for (let i = 0; i < 6; i++) { const yy = by - 120 + i * 22; c.beginPath(); c.moveTo(bx + k * 24, yy); c.lineTo(bx + k * 170, yy); c.stroke(); }
    c.restore();
    grp(c, 1 - merge, (d) => fig(d, { kind: 'amadis', x: 540, y: 706, s: 0.52, dir: 1, armF: 0.7, elbF: -0.2 }));
  });
  // the subject
  grp(g, aS * (1 - q), (c) => fig(c, { kind: 'man', x: sx, y: sy, s: ss, dir: 1, look: look * (1 - merge), armF: 0.2, elbF: 0.3 }));
  grp(g, aS * q, (c) => fig(c, { kind: 'quixote', x: sx, y: sy + 4, s: ss, dir: 1, look: look * (1 - merge), armF: 0.9, elbF: -0.5 }));
  // the straight line (the romantic lie)
  const lineA = aS * (1 - sm(seg(t, 40.4, 41.2)));
  if (lineA > 0) {
    const crack = ease(seg(t, 39.6, 40.6)), p = ease(seg(t, 32.8, 34.0));
    g.save(); g.globalAlpha = lineA; const A0 = [330, 820], A1 = [744, 682];
    if (crack < 0.01) arrowLine(g, A0[0], A0[1], A1[0], A1[1], p, INK, 3.5, null, 20);
    else { const m = [lerp(A0[0], A1[0], 0.5), lerp(A0[1], A1[1], 0.5)], gap = 0.07 * crack;
      arrowLine(g, A0[0], A0[1], lerp(A0[0], A1[0], 0.5 - gap), lerp(A0[1], A1[1], 0.5 - gap) + 14 * crack, 1, INK, 3.5, null, 0);
      arrowLine(g, lerp(A0[0], A1[0], 0.5 + gap), lerp(A0[1], A1[1], 0.5 + gap) - 14 * crack, A1[0], A1[1], 1, INK, 3.5, null, 20); }
    g.restore();
    lab(L, '浪漫的谎言', 496, 650, { a: lineA * appear(t, 36.9, 41.0), size: 36 });
    frl(L, 'mensonge romantique', 496, 694, { a: lineA * appear(t, 37.2, 41.0), size: 30 });
  }
  // the triangle
  const triA = aS * tri * (1 - sm(seg(t, 55.4, 56.4)));
  if (triA > 0) {
    const Sa = [318, 842], Ma = [520, 598], Oa = [ox, oy];
    const e1 = shorten(Sa, Ma, 10, 60), e2 = shorten(Ma, Oa, 74, 84), e3 = shorten(Sa, Oa, 20, 86);
    g.save(); g.globalAlpha = triA;
    arrowLine(g, ...e1, ease(seg(t, 41.6, 42.6)), GOLD_DK, 3, [10, 9], 16);
    arrowLine(g, ...e2, ease(seg(t, 42.6, 43.6)), RED, 3.5, null, 18);
    arrowLine(g, ...e3, ease(seg(t, 43.6, 44.8)), RED, 3, [2, 8], 16);
    const gz = appear(t, 46.2, 50.4, 0.5);
    if (gz > 0) { g.globalAlpha = triA * gz * 0.7; g.strokeStyle = INK2; g.lineWidth = 2; g.setLineDash([2, 8]); const E = fig(g, { kind: 'man', x: sx, y: sy, s: ss, look, noDraw: true }).eye; g.beginPath(); g.moveTo(E[0] + 10, E[1] - 8); g.lineTo(S1P.M[0] - 30, S1P.M[1] - 0.78 * 300); g.stroke(); }
    g.restore();
    const la = triA * (1 - merge);
    lab(L, '我', S1P.S[0], 1110, { a: la * (1 - q) * sm(seg(t, 32.4, 33.2)) });
    lab(L, '对象', ox, oy + 250, { a: la * (1 - q) });
    lab(L, '榜样', 540, 398, { a: la * (1 - sm(seg(q, 0, 0.3))) * sm(seg(t, 41.4, 42.2)) });
    lab(L, '模仿', 346, 694, { a: la * sm(seg(t, 42.1, 42.8)) * (1 - sm(seg(q, 0, 0.35))), size: 30, c: GOLD_DK });
    lab(L, '模仿', 430, 790, { a: la * sm(seg(q, 0.65, 1)), size: 30, c: GOLD_DK });
    lab(L, '欲望', 776, 636, { a: la * sm(seg(t, 43.1, 43.8)), size: 30, c: RED });
    lab(L, '堂吉诃德', S1P.S[0], 1110, { a: la * q });
    lab(L, '阿马迪斯', 540, 488, { a: la * sm(seg(q, 0.75, 1)), size: 32 });
    lab(L, '骑士之道', ox, oy + 250, { a: la * q });
  } else if (aS > 0 && t < 41) {
    lab(L, '我', S1P.S[0], 1110, { a: aS * sm(seg(t, 32.4, 33.2)) });
    lab(L, '对象', ox, oy + 230, { a: aS * sm(seg(t, 33.0, 33.8)) });
  }
  // becoming the other: a soft gold aura on the merged figure
  const au = sm(seg(t, 57.8, 58.8)) * aS;
  if (au > 0) { g.save(); g.globalCompositeOperation = 'destination-over'; const gr = g.createRadialGradient(540, 620, 20, 540, 620, 260); gr.addColorStop(0, `rgba(226,190,110,${0.45 * au})`); gr.addColorStop(1, 'rgba(226,190,110,0)'); g.fillStyle = gr; g.fillRect(260, 340, 560, 560); g.restore(); }
  // in the one case the earlier text-free beat needs it
  if (t < 32.3 && aG <= 0) return;
}

// ------------------------------------------------------------------ S2 rivalry, contagion, the scapegoat
const CROWD_F = [-60, 110, 280, 800, 970], CROWD_B = [30, 200, 370, 540, 710, 880], VICTIM = 1160, CSC = 0.62;
const wav = (u) => clamp(Math.sin(Math.PI * clamp(u)) * 3);
function S2(g, L, t) {
  const subjX = lerp(lerp(300, 360, ease(seg(t, 70.1, 74.6))), 450, ease(seg(t, 75.4, 77.4)));
  const modX = lerp(lerp(780, 720, ease(seg(t, 70.1, 74.6))), 630, ease(seg(t, 75.4, 77.4)));
  const zo = ease(seg(t, 84.6, 86.6)), csc = lerp(1, CSC, zo);
  const shake = t > 92 && t < 92.5 ? Math.sin(t * 90) * 6 * (1 - seg(t, 92, 92.5)) : 0;
  g.save(); g.translate(shake, 0); cam(g, 540, 1066, csc, 540, 1066);
  L.save(); L.translate(shake, 0);
  groundLine(g, FLOOR + 8, 1);
  // A: the model far away, in a gilt frame
  const far = appear(t, 60.0, 67.4, 0.6), step = ease(seg(t, 65.6, 67.6));
  if (far > 0) {
    grp(g, far * (1 - sm(seg(t, 66.0, 67.2))), (c) => {
      c.save(); c.strokeStyle = GOLD; c.lineWidth = 2; for (let i = 0; i < 11; i++) { const an = Math.PI * 1.08 + i / 10 * Math.PI * 0.84 + Math.sin(t * 0.6 + i) * 0.02; c.globalAlpha = 0.5; c.beginPath(); c.moveTo(540 + Math.cos(an) * 160, 560 + Math.sin(an) * 190); c.lineTo(540 + Math.cos(an) * 230, 560 + Math.sin(an) * 260); c.stroke(); } c.restore();
      c.fillStyle = '#F8F2E5'; c.fillRect(440, 430, 200, 260); c.lineWidth = 12; c.strokeStyle = GOLD; c.strokeRect(434, 424, 212, 272); c.lineWidth = 2; c.strokeStyle = GOLD_DK; c.strokeRect(426, 416, 228, 288);
    });
  }
  // the model: in the frame → steps down beside you; at 80 s she becomes your exact double
  const twin = sm(seg(t, 80.2, 81.4));
  const syncArm = Math.sin(seg(t, 81.4, 83.8) * Math.PI) * 1.6;
  const reach = (t0) => Math.sin(seg(t, t0, t0 + 1.1) * Math.PI);
  const rS = reach(70.4) + reach(72.8), rM = reach(71.6) + reach(74.0);
  const turnV = ease(seg(t, 89.6, 90.4)), point = ease(seg(t, 91.2, 91.95)), lower = ease(seg(t, 94.2, 95.4)), bowP = ease(seg(t, 99.6, 101.2));
  const pointA = point * (1 - lower);
  const agit = seg(t, 85.0, 86.0) * (1 - turnV);
  const jit = (i) => agit * Math.sin(t * 7 + i * 2.1) * 0.5;
  const crowdA = sm(seg(t, 85.0, 86.6));
  const mx = lerp(540, modX, step), my = lerp(688, FLOOR, step), ms = lerp(0.5, 0.82, step);
  const modelFig = (c, extra = {}) => fig(c, { kind: 'woman', x: mx, y: my, s: ms, dir: step > 0.5 ? -1 : 1, flip: step > 0.3 && step < 0.7 ? Math.cos((step - 0.3) / 0.4 * Math.PI) * (step < 0.5 ? 1 : -1) : 1,
    walk: step * 3, wa: wav(step), armF: step < 0.05 ? 2.6 : 0.2 + rM * 1.9 + syncArm + jit(1), elbF: 0.2, ...extra });
  const subjFig = (c, extra = {}) => fig(c, { kind: 'man', x: subjX, y: FLOOR, s: 0.82, dir: 1, look: 0.45 * (1 - step) * far, armF: 0.15 + rS * 2.0 + syncArm + jit(0), elbF: 0.2,
    walk: (subjX - 300) / 60, wa: 0.6 * Math.max(wav(seg(t, 70.1, 74.6)), wav(seg(t, 75.4, 77.4))), ...extra });
  const pairA = 1;
  // the balloon of the rivalry
  const bA = sm(seg(t, 67.0, 68.0)) * (1 - sm(seg(t, 77.0, 77.8)));
  if (bA > 0) {
    const inflate = [70.7, 71.9, 73.1, 74.3].reduce((r, t0) => r + 14 * easeOut(seg(t, t0, t0 + 0.4)), 0);
    const rise = easeIn(seg(t, 75.4, 77.8));
    const bx = 540 + Math.sin(t * 1.1) * 8, by = lerp(620, 120, rise) - inflate * 0.6;
    balloon(g, bx, by, 58 + inflate, { sx: 540, sy: lerp(FLOOR, 760, rise), red: 0.55 + 0.45 * seg(t, 70.6, 74.4), a: bA });
  }
  // red arcs: wanting, back and forth
  for (const [t0, from] of [[70.5, 0], [71.7, 1], [72.9, 0], [74.1, 1]]) {
    const a = appear(t, t0, t0 + 1.3, 0.25); if (a <= 0) continue;
    const p = easeOut(seg(t, t0, t0 + 0.7)), x0 = from ? modX - 20 : subjX + 20, x1 = from ? subjX + 20 : modX - 20;
    g.save(); g.globalAlpha = a; g.strokeStyle = RED; g.lineWidth = 3; g.beginPath();
    for (let i = 0; i <= 24; i++) { const u = i / 24 * p, x = lerp(x0, x1, u), y = 800 - Math.sin(u * Math.PI) * 150; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore();
  }
  // the pair
  grp(g, pairA, (c) => {
    subjFig(c, { dir: 1, armF: lerp((0.15 + rS * 2.0 + syncArm + jit(0)) * (1 - turnV) + turnV * lerp(0.15, 1.5, pointA), -0.36, bowP), bow: bowP * 0.62 });
    if (twin < 1) grp(c, 1 - twin, (d) => modelFig(d));
    if (twin > 0) grp(c, twin, (d) => fig(d, { kind: 'man', x: modX, y: FLOOR, s: 0.82, dir: turnV > 0.5 ? 1 : -1, flip: turnV > 0 && turnV < 1 ? Math.abs(Math.cos(turnV * Math.PI)) : 1, armF: lerp((0.15 + syncArm + jit(1)) * (1 - turnV) + turnV * lerp(0.15, 1.5, pointA), -0.36, bowP), elbF: 0.2, bow: bowP * 0.62 }));
  });
  // the mirror line between the doubles
  const ml = appear(t, 80.0, 84.9, 0.6) * (1 - zo);
  if (ml > 0) { g.save(); g.globalAlpha = ml; g.strokeStyle = GOLD; g.lineWidth = 2.5; g.beginPath(); g.moveTo(540, 700); g.lineTo(540, FLOOR); g.stroke(); g.restore(); }
  // the crowd
  const front = CROWD_F.map((x, i) => ({ x, y: FLOOR, s: 0.82, i, kind: i % 2 ? 'woman' : 'man' })), backR = CROWD_B.map((x, i) => ({ x, y: 930, s: 0.74, i: i + 10, kind: i % 2 ? 'man' : 'woman', col: INK2 }));
  const turn2 = ease(seg(t, 99.0, 99.6));
  const crowdFig = (c, p, extra = {}) => {
    const d0 = (p.i % 2 ? -1 : 1);
    let dir = d0, flip = 1;
    if (d0 === -1) { dir = turnV < 0.5 ? -1 : 1; if (turnV > 0 && turnV < 1) flip = Math.abs(Math.cos(turnV * Math.PI)); }
    if (p.x > 540 && turn2 > 0) { dir = turn2 < 0.5 ? 1 : -1; if (turn2 < 1) flip = Math.abs(Math.cos(turn2 * Math.PI)); }
    return fig(c, { kind: p.kind, x: p.x, y: p.y, s: p.s, col: p.col, dir, flip, armF: lerp((0.2 + agit * (0.9 + Math.sin(t * 5 + p.i) * 0.8)) * (1 - turnV) + turnV * lerp(0.2, 1.5, pointA), -0.36, bowP), elbF: 0.2, bow: bowP * 0.62, ...extra });
  };
  const crowdOut = [];
  grp(g, crowdA, (c) => { for (const p of backR) crowdOut.push(crowdFig(c, p)); for (const p of front) crowdOut.push(crowdFig(c, p)); });
  // the victim
  const vOut = ease(seg(t, 94.0, 96.4));
  const vA = crowdA * (1 - sm(seg(t, 95.4, 96.4)));
  const vx = lerp(VICTIM, VICTIM + 420, vOut);
  let V = null;
  grp(g, vA, (c) => { V = fig(c, { kind: 'man', x: vx, y: FLOOR, s: 0.82, dir: -1, armF: lerp(0.2, -0.3, point) + (agit > 0 ? Math.sin(t * 5) * 0.5 * agit : 0), lean: -0.12 * point * (1 - vOut), walk: vOut * 3, wa: 0.7 * wav(vOut) }); });
  // red tension between neighbours, spreading from the pair
  const order = [...backR, ...front, { x: subjX, y: FLOOR, s: 0.82 }, { x: modX, y: FLOOR, s: 0.82 }, { x: VICTIM, y: FLOOR, s: 0.82 }].sort((a, b) => a.x - b.x);
  const tension = seg(t, 85.2, 86.6) * (1 - sm(seg(t, 89.6, 90.6)));
  if (tension > 0) {
    g.save(); g.strokeStyle = RED; g.lineCap = 'round';
    for (let i = 0; i < order.length - 1; i++) {
      const a = order[i], b = order[i + 1], d = Math.abs((a.x + b.x) / 2 - 540) / 700, on = sm(seg(tension, d * 0.6, d * 0.6 + 0.35));
      if (on <= 0) continue; const ya = a.y - a.s * 300, yb = b.y - b.s * 300;
      g.globalAlpha = on * (0.6 + 0.4 * Math.sin(t * 9 + i)); g.lineWidth = 4 / csc;
      g.beginPath(); g.moveTo(a.x + 24, ya + Math.sin(t * 11 + i) * 6); g.quadraticCurveTo((a.x + b.x) / 2, Math.min(ya, yb) - 60 + Math.sin(t * 7 + i) * 20, b.x - 24, yb); g.stroke();
    }
    g.restore();
  }
  // everyone points at one
  const conv = sm(seg(t, 91.3, 92.0)) * (1 - sm(seg(t, 93.6, 94.6)));
  if (conv > 0 && V) {
    g.save(); g.globalAlpha = conv; g.strokeStyle = RED; g.lineWidth = 3 / csc;
    const target = V.chest, hands = [];
    for (const p of [...backR, ...front]) hands.push(crowdFig(g, p, { noDraw: true }).handF);
    hands.push(subjFig(g, { noDraw: true, armF: lerp(0.15, 1.5, pointA) }).handF);
    hands.push(fig(g, { kind: 'man', x: modX, y: FLOOR, s: 0.82, dir: 1, armF: lerp(0.15, 1.5, pointA), noDraw: true }).handF);
    const p = ease(seg(t, 91.3, 92.0));
    for (const h of hands) { g.beginPath(); g.moveTo(h[0], h[1]); g.lineTo(lerp(h[0], target[0], p), lerp(h[1], target[1], p)); g.stroke(); }
    g.restore();
  }
  const flash = t > 92 ? Math.exp(-(t - 92) * 3) * 0.16 : 0;
  g.restore(); L.restore();
  if (flash > 0.003) { g.save(); g.fillStyle = `rgba(179,38,30,${flash})`; g.fillRect(0, 0, W, H); g.restore(); }
  // labels (screen space)
  const vsx = 880;
  lab(L, '替罪羊', vsx, 826, { a: appear(t, 92.4, 95.0, 0.4), size: 38, c: RED });
  frl(L, 'bouc émissaire', vsx, 866, { a: appear(t, 92.6, 95.0, 0.4), size: 26 });
  lab(L, '远处的榜样', 540, 744, { a: appear(t, 60.8, 65.4), size: 32 });
  frl(L, 'médiation externe', 540, 784, { a: appear(t, 61.0, 65.4), size: 27 });
  lab(L, '身边的榜样', 780, 704, { a: appear(t, 67.4, 69.9), size: 32 });
  frl(L, 'médiation interne', 780, 744, { a: appear(t, 67.6, 69.9), size: 27 });
  // the sacred: the expelled one returns on a pedestal
  const god = sm(seg(t, 98.4, 99.8));
  if (god > 0) grp(g, god, (c) => {
    c.save(); c.strokeStyle = GOLD; c.lineWidth = 2; for (let i = 0; i < 20; i++) { const an = Math.PI + i / 19 * Math.PI; c.globalAlpha = 0.55; c.beginPath(); c.moveTo(540 + Math.cos(an) * 140, 610 + Math.sin(an) * 150); c.lineTo(540 + Math.cos(an) * (200 + (i % 2) * 30), 610 + Math.sin(an) * (210 + (i % 2) * 30)); c.stroke(); } c.restore();
    c.fillStyle = PROP2; c.beginPath(); c.moveTo(430, 770); c.lineTo(430, 560); c.ellipse(540, 560, 110, 120, 0, Math.PI, 2 * Math.PI); c.lineTo(650, 770); c.closePath(); c.fill();
    c.fillStyle = INK; c.fillRect(480, 742, 120, 26); c.fillRect(470, 768, 140, 14);
    fig(c, { kind: 'man', x: 540, y: 742 - (1 - easeOut(seg(t, 98.4, 99.8))) * 20, s: 0.52, dir: -1, armF: 0.1, look: 0.15 });
  });
}

// ------------------------------------------------------------------ S3 Stanford, the firm, Facebook, 0 → 1
function hoover(g, x, col) { g.save(); g.fillStyle = col; g.fillRect(x - 32, 560, 64, FLOOR - 560); g.fillRect(x - 38, 498, 76, 64); g.beginPath(); g.ellipse(x, 498, 34, 34, 0, Math.PI, 2 * Math.PI); g.fill(); g.fillRect(x - 8, 450, 16, 18); g.beginPath(); g.moveTo(x - 4, 452); g.lineTo(x, 418); g.lineTo(x + 4, 452); g.fill();
  g.globalCompositeOperation = 'destination-out'; for (const dx of [-18, 0, 18]) { g.beginPath(); g.moveTo(x + dx - 6, 552); g.lineTo(x + dx - 6, 518); g.arc(x + dx, 518, 6, Math.PI, 0); g.lineTo(x + dx + 6, 552); g.fill(); } g.restore(); }
function palm(g, x, top, lean, col, t) {
  g.save(); g.strokeStyle = col; g.fillStyle = col; g.lineCap = 'round';
  const tx = x + lean, ty = top; g.lineWidth = 14; g.beginPath(); g.moveTo(x, FLOOR); g.quadraticCurveTo(x + lean * 0.2, (FLOOR + top) / 2, tx, ty); g.stroke();
  for (let i = 0; i < 9; i++) { const an = -Math.PI / 2 + (i - 4) * 0.42 + Math.sin(t * 0.8 + i) * 0.03, L = 120 + (i % 3) * 18; g.lineWidth = 6; g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(tx + Math.cos(an) * L * 0.6, ty + Math.sin(an) * L * 0.6 - 30, tx + Math.cos(an) * L, ty + Math.sin(an) * L + 46); g.stroke(); }
  g.restore();
}
function arcade(g, x0, x1, col) { g.save(); g.fillStyle = col; g.fillRect(x0, 880, x1 - x0, FLOOR - 880); g.beginPath(); g.moveTo(x0 - 10, 884); g.lineTo(x0 + 20, 852); g.lineTo(x1 - 20, 852); g.lineTo(x1 + 10, 884); g.fill(); g.globalCompositeOperation = 'destination-out'; const n = 5, w = (x1 - x0) / n; for (let i = 0; i < n; i++) { const cx = x0 + w * (i + 0.5); g.beginPath(); g.moveTo(cx - w * 0.32, FLOOR); g.lineTo(cx - w * 0.32, 960); g.arc(cx, 960, w * 0.32, Math.PI, 0); g.lineTo(cx + w * 0.32, FLOOR); g.fill(); } g.restore(); }
function bust(g, x, y, s, dir, col = INK) { g.save(); g.translate(x, y); g.scale(dir * s, s); g.fillStyle = col; g.beginPath(); smoothShape(g, [[-44, 0], [-38, -40], [-18, -56], [20, -56], [40, -40], [46, 0]]); g.fill(); g.save(); g.translate(2, -58); g.beginPath(); smoothShape(g, HEAD); g.fill(); g.restore(); g.restore(); }
function S3(g, L, t) {
  // A: Stanford
  const aSt = appear(t, 104.0, 114.8, 0.7);
  if (aSt > 0) grp(g, aSt, (c) => {
    arcade(c, 150, 600, PROP2); hoover(c, 760, PROP); palm(c, 205, 600, 26, PROP, t); palm(c, 905, 640, -30, PROP, t); groundLine(c, FLOOR, 1);
    medallion(c, 520, 560, 0.3, sm(seg(t, 104.6, 105.6)));
    c.save(); c.globalAlpha = sm(seg(t, 104.6, 105.6)) * 0.6; c.strokeStyle = GOLD; c.lineWidth = 2; for (let i = 0; i < 14; i++) { const an = i / 14 * Math.PI * 2; c.beginPath(); c.moveTo(520 + Math.cos(an) * 90, 560 + Math.sin(an) * 104); c.lineTo(520 + Math.cos(an) * 122, 560 + Math.sin(an) * 138); c.stroke(); } c.restore();
    const w = ease(seg(t, 109.4, 111.6)), sx = lerp(80, 440, w);
    const stA = sm(seg(t, 109.3, 109.9));
    grp(c, stA, (d) => fig(d, { kind: 'student', book: true, x: sx, y: FLOOR, s: 0.8, dir: 1, walk: (sx - 80) / 64, wa: wav(w), armF: w >= 1 ? 1.25 : undefined, elbF: w >= 1 ? -0.9 : undefined, look: w >= 1 ? -0.25 : 0 }));
    const ti = sm(seg(t, 111.9, 112.8)); if (ti > 0) { c.save(); c.globalAlpha = ti; c.strokeStyle = GOLD_DK; c.lineWidth = 3; const cx = 440, cy = 700; c.beginPath(); c.moveTo(cx, cy - 34); c.lineTo(cx + 36, cy + 26); c.lineTo(cx - 36, cy + 26); c.closePath(); c.stroke(); c.fillStyle = RED; c.beginPath(); c.arc(cx + 36, cy + 26, 7, 0, 7); c.fill(); c.fillStyle = GOLD_DK; c.beginPath(); c.arc(cx, cy - 34, 6, 0, 7); c.fill(); c.beginPath(); c.arc(cx - 36, cy + 26, 6, 0, 7); c.fill(); c.restore(); }
  });
  frl(L, 'Stanford · 1981', 770, 1100, { a: aSt * appear(t, 104.8, 114.6), size: 40, c: INK });
  lab(L, '彼得·蒂尔', 440, 1100, { a: aSt * appear(t, 110.6, 114.6), size: 32 });
  // B: the firm
  const aF = appear(t, 114.2, 124.4, 0.7);
  if (aF > 0) {
    const cols = [250, 430, 610, 790], rows = [600, 810, 1020], leave = ease(seg(t, 121.0, 123.4));
    grp(g, aF, (c) => {
      for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) {
        const me = r === 1 && k === 2, x = cols[k], y = rows[r];
        const glance = Math.sin(t * 1.7 + r * 1.3 + k * 2.2) > 0 ? 1 : -1;
        const bx = me ? lerp(x, 1060, leave) : x, by = me ? y - 20 * sm(seg(t, 120.6, 121.2)) : y;
        if (!(me && leave > 0.98)) bust(c, bx, by, 0.95, me && leave > 0 ? 1 : glance, INK);
        c.fillStyle = PROP; c.fillRect(x - 74, y, 148, 12); c.fillRect(x - 64, y + 12, 128, 30);
        if (me && leave < 0.05) { c.save(); c.strokeStyle = GOLD; c.lineWidth = 3; c.globalAlpha = 0.8; c.beginPath(); c.ellipse(x, y - 48, 64, 64, 0, 0, 7); c.stroke(); c.restore(); }
        if (k < 3) { const ph = Math.sin(t * 2.3 + r * 3 + k * 1.7); if (ph > 0.6) { c.save(); c.globalAlpha = (ph - 0.6) * 2.2; c.strokeStyle = GOLD_DK; c.lineWidth = 2; c.setLineDash([3, 6]); c.beginPath(); c.moveTo(x + 40, y - 70); c.lineTo(x + 140, y - 70); c.stroke(); c.restore(); } }
      }
    });
    const RANK = (r, k) => 1 + ((r * 4 + k) * 5 + Math.floor(t * 1.6) * 7 + r * 3) % 12;
    for (let r = 0; r < 3; r++) for (let k = 0; k < 4; k++) {
      const me = r === 1 && k === 2; if (me && t > 120.5) continue;
      lab(L, '#' + RANK(r, k), cols[k], rows[r] - 140, { a: aF * sm(seg(t, 115.2, 116.0)) * (1 - sm(seg(t, 123.0, 123.6))), f: EB, w: 400, size: 28, c: me ? RED : GOLD_DK });
    }
  }
  // C: Facebook — contagion through a network
  const aN = appear(t, 123.6, 134.6, 0.7);
  if (aN > 0) {
    const nodes = NET.nodes;
    grp(g, aN, (c) => {
      c.save(); c.lineWidth = 1.5;
      for (const [i, j] of NET.edges) { const a = nodes[i], b = nodes[j], ra = t > a.tr, rb = t > b.tr; c.strokeStyle = ra && rb ? 'rgba(179,38,30,0.55)' : 'rgba(23,18,14,0.22)'; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke(); }
      for (const n of nodes) {
        const u = sm(seg(t, n.tr, n.tr + 0.35)); const col = mixC(INK, RED, u);
        for (const off of (t > 128.9 ? [0, 0.32] : [0])) { const e = seg(t, n.tr + off, n.tr + off + 0.9); if (e > 0 && e < 1) { c.globalAlpha = (1 - e) * 0.7; c.strokeStyle = RED; c.lineWidth = 2; c.beginPath(); c.arc(n.x, n.y - 4, 16 + e * 34, 0, 7); c.stroke(); c.globalAlpha = 1; } }
        c.fillStyle = col; c.beginPath(); c.arc(n.x, n.y - 12, 10, 0, 7); c.fill(); c.beginPath(); c.ellipse(n.x, n.y + 10, 17, 11, 0, Math.PI, 2 * Math.PI); c.fill();
      }
      c.restore();
    });
    frl(L, '2004 · $500,000', 540, 414, { a: aN * appear(t, 124.2, 134.4), size: 40, c: INK });
    lab(L, '双重模仿', 540, 1100, { a: aN * appear(t, 129.2, 134.4), size: 32, c: RED });
  }
  // D: everyone after the same thing (1 → n); then one goes elsewhere (0 → 1)
  const aC = appear(t, 133.8, 145.0, 0.7);
  if (aC > 0) {
    const T0 = [620, 700], peel = ease(seg(t, 139.3, 141.0));
    grp(g, aC, (c) => {
      c.save(); c.fillStyle = RED; c.globalAlpha = 0.9; c.beginPath(); c.arc(T0[0], T0[1], 16, 0, 7); c.fill(); c.strokeStyle = RED; c.lineWidth = 2; c.beginPath(); c.arc(T0[0], T0[1], 30, 0, 7); c.stroke(); c.restore();
      for (let i = 0; i < 16; i++) {
        const r = mulberry32(i * 31 + 7), sx = 160 + r() * 150, sy = 460 + r() * 560, st = 134.2 + r() * 1.6;
        const p = easeOut(seg(t, st, st + 1.8)), jx = Math.sin(t * 6 + i) * 10 * p, jy = Math.cos(t * 5 + i * 2) * 10 * p;
        const ex = T0[0] - 34 + jx - (i % 4) * 6, ey = T0[1] + (i % 5 - 2) * 9 + jy;
        if (i === 5) { const nx = lerp(ex, 776, peel), ny = lerp(ey, 486, peel); arrowLine(c, sx, sy, lerp(sx, nx, p), lerp(sy, ny, p), 1, peel > 0 ? mixC(INK, GOLD_DK, peel) : INK, 3, null, 14); }
        else arrowLine(c, sx, sy, lerp(sx, ex, p), lerp(sy, ey, p), 1, INK2, 2.5, null, 12);
      }
      const star = sm(seg(t, 140.6, 141.4));
      if (star > 0) { c.save(); c.translate(800, 470); c.rotate(t * 0.3); c.globalAlpha = star; c.fillStyle = GOLD; c.beginPath(); for (let k = 0; k < 10; k++) { const rr = k % 2 ? 12 : 30, an = k / 10 * Math.PI * 2 - Math.PI / 2; c.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); } c.closePath(); c.fill(); c.restore();
        c.save(); c.globalAlpha = star * 0.5; const gr = c.createRadialGradient(800, 470, 4, 800, 470, 90); gr.addColorStop(0, 'rgba(230,200,120,0.8)'); gr.addColorStop(1, 'rgba(230,200,120,0)'); c.fillStyle = gr; c.fillRect(700, 370, 200, 200); c.restore(); }
    });
    lab(L, '1 → n', T0[0], 868, { a: aC * appear(t, 135.0, 144.0) * (1 - 0.5 * peel), f: EB, w: 400, size: 50 });
    lab(L, '复制', T0[0], 920, { a: aC * appear(t, 135.3, 144.0) * (1 - 0.5 * peel), size: 30, c: INK2 });
    lab(L, '0 → 1', 826, 568, { a: aC * appear(t, 141.0, 144.0), f: EB, w: 400, size: 50, c: GOLD_DK });
    lab(L, '创造', 826, 620, { a: aC * appear(t, 141.3, 144.0), size: 30, c: GOLD_DK });
  }
}
const NET = (() => {
  const r = mulberry32(2004), nodes = [];
  let tries = 0;
  while (nodes.length < 38 && tries < 5000) {
    tries++; const x = 180 + r() * 720, y = 500 + r() * 520;
    if (y < 560 && Math.abs(x - 540) > 300) continue;
    if (nodes.some(n => Math.hypot(n.x - x, n.y - y) < 92)) continue; nodes.push({ x, y });
  }
  const edges = [];
  nodes.forEach((n, i) => { nodes.map((m, j) => [j, Math.hypot(m.x - n.x, m.y - n.y)]).filter(e => e[0] !== i).sort((a, b) => a[1] - b[1]).slice(0, 3).forEach(([j]) => { if (!edges.some(e => (e[0] === j && e[1] === i) || (e[0] === i && e[1] === j))) edges.push([i, j]); }); });
  let c0 = 0; nodes.forEach((n, i) => { if (Math.hypot(n.x - 540, n.y - 760) < Math.hypot(nodes[c0].x - 540, nodes[c0].y - 760)) c0 = i; });
  const hop = nodes.map(() => 99); hop[c0] = 0; const q = [c0];
  while (q.length) { const i = q.shift(); for (const [a, b] of edges) { const j = a === i ? b : b === i ? a : -1; if (j >= 0 && hop[j] > hop[i] + 1) { hop[j] = hop[i] + 1; q.push(j); } } }
  nodes.forEach((n, i) => { n.tr = 125.0 + Math.min(hop[i], 9) * 0.72 + r() * 0.25; });
  return { nodes, edges };
})();

// ------------------------------------------------------------------ S4 mirrors everywhere
const TICKS = (() => { const ts = [149.8]; while (ts[ts.length - 1] < 153.4) ts.push(ts[ts.length - 1] + Math.max(0.07, 0.42 * Math.pow(0.82, ts.length))); return ts; })();
function S4(g, L, t) {
  // A: the machine in a hand
  const aP = appear(t, 144.0, 150.0, 0.7);
  if (aP > 0) grp(g, aP, (c) => {
    c.save(); c.fillStyle = INK; c.beginPath(); c.roundRect(390, 500, 300, 540, 36); c.fill(); c.fillStyle = PAPER; c.beginPath(); c.roundRect(406, 530, 268, 480, 18); c.fill();
    for (const n of NET.nodes) { const x = 406 + (n.x - 180) / 720 * 268, y = 560 + (n.y - 500) / 520 * 420; c.fillStyle = RED; c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); }
    c.fillStyle = INK; c.beginPath(); smoothShape(c, [[478, 1150], [462, 1070], [414, 1010], [372, 930], [380, 846], [404, 836], [424, 900], [446, 968], [500, 1006], [680, 1004], [712, 980], [736, 1010], [704, 1072], [652, 1150]]); c.fill();
    for (let k = 0; k < 4; k++) { c.beginPath(); c.ellipse(696 - k * 2, 744 + k * 64, 32, 21, -0.15, 0, 7); c.fill(); }
    c.restore();
    for (let i = 0; i < 18; i++) { const r = mulberry32(i * 13 + 1), t0 = 144.6 + r() * 4.2, e = seg(t, t0, t0 + 2.2); if (e <= 0 || e >= 1) continue;
      const an = -Math.PI / 2 + (r() - 0.5) * 2.4, d = 60 + easeOut(e) * (220 + r() * 160); c.save(); c.globalAlpha = Math.sin(e * Math.PI); heart(c, 540 + Math.cos(an) * d, 560 + Math.sin(an) * d * 0.8, 0.9 + e * 1.4 * (1 + r()), RED); c.restore(); }
  });
  // B: likes and queues
  const aB = appear(t, 149.4, 154.4, 0.6);
  if (aB > 0) {
    let n = 0; for (const tt of TICKS) if (t >= tt) n++;
    const VAL = ['0', '1', '3', '12', '48', '210', '1,024', '9,999+'], vi = Math.min(VAL.length - 1, Math.floor(n * (VAL.length - 1) / TICKS.length + (n > 0 ? 1 : 0)));
    grp(g, aB, (c) => {
      const pulse = 1 + 0.12 * Math.exp(-((t - (TICKS[Math.max(0, n - 1)] || 0)) * 10));
      heart(c, 330, 640, 3.6 * pulse, RED);
      c.fillStyle = PROP; c.fillRect(720, 640, 210, 422); c.fillStyle = PAPER2; c.fillRect(760, 820, 90, 242);
      c.fillStyle = INK; c.beginPath(); c.moveTo(700, 640); c.lineTo(950, 640); c.lineTo(950, 680); for (let k = 0; k < 6; k++) c.arc(929 - k * 42, 680, 21, 0, Math.PI); c.closePath(); c.fill();
      const nq = Math.min(5, Math.floor(seg(t, 149.8, 153.6) * 6));
      for (let k = 0; k < 5; k++) { const ap = sm(seg(t, 149.8 + k * 0.7, 150.3 + k * 0.7)); if (ap <= 0) continue; fig(c, { kind: k % 2 ? 'woman' : 'suit', x: 700 - k * 58 - (1 - ap) * 40, y: FLOOR, s: 0.5, dir: 1, walk: ap, wa: wav(ap) }); }
      groundLine(c, FLOOR, 1);
    });
    lab(L, VAL[vi], 330, 790, { a: aB * (1 - sm(seg(t, 153.3, 153.8))), f: EB, w: 400, size: 64, c: INK });
  }
  // C: the treadmill
  const aT = appear(t, 153.8, 158.9, 0.6);
  if (aT > 0) grp(g, aT, (c) => {
    const sp = 1 + 2.2 * seg(t, 154.2, 158.2), ph = (t - 153.8) * (1 + 1.1 * seg(t, 154.2, 158.2)) * 1.6;
    c.save(); c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.roundRect(170, 1000, 740, 44, 22); c.stroke(); c.fillStyle = INK; for (const x of [192, 888]) { c.beginPath(); c.arc(x, 1022, 14, 0, 7); c.fill(); }
    c.lineWidth = 3; c.strokeStyle = PROP; for (let k = 0; k < 16; k++) { const x = 900 - ((k * 50 + (t * 160 * sp)) % 740); c.beginPath(); c.moveTo(x, 1006); c.lineTo(x - 16, 1006); c.stroke(); }
    for (let k = 0; k < 5; k++) { const x = 260 + k * 140; c.strokeStyle = PROP2; c.lineWidth = 3; for (let m = 0; m < 3; m++) { const yy = 860 + m * 30, off = (t * 300 * sp + m * 40) % 60; c.beginPath(); c.moveTo(x - 60 - off, yy); c.lineTo(x - 90 - off, yy); c.stroke(); }
      fig(c, { kind: 'suit', x, y: 1000, s: 0.62, dir: 1, walk: ph, wa: 1.25, lean: 0.14 + 0.04 * seg(t, 154.2, 158) }); }
    c.restore();
  });
  // D: the crowd online
  const aW = appear(t, 158.4, 163.6, 0.6);
  if (aW > 0) {
    const tiles = []; for (let i = 0; i < 14; i++) { const an = i / 14 * Math.PI * 2 - Math.PI / 2; tiles.push([540 + Math.cos(an) * 320, 760 + Math.sin(an) * 290]); }
    const pt = ease(seg(t, 160.0, 160.5)), shrink = ease(seg(t, 160.5, 162.0)), red = sm(seg(t, 160.3, 160.8));
    grp(g, aW, (c) => {
      for (const [x, y] of tiles) { c.fillStyle = PAPER2; c.strokeStyle = INK; c.lineWidth = 2.5; c.beginPath(); c.roundRect(x - 42, y - 42, 84, 84, 14); c.fill(); c.stroke(); c.fillStyle = INK; c.beginPath(); c.arc(x, y - 10, 13, 0, 7); c.fill(); c.beginPath(); c.ellipse(x, y + 26, 24, 16, 0, Math.PI, 2 * Math.PI); c.fill(); }
      for (const [x, y] of tiles) { const [x0, y0, x1, y1] = shorten([x, y], [540, 760], 48, 92); arrowLine(c, x0, y0, x1, y1, pt * (1 - 0.3 * shrink), RED, 2.5, null, 14); }
      const s = lerp(1, 0.62, shrink); c.save(); c.translate(540, 760); c.scale(s, s); c.fillStyle = PAPER2; c.strokeStyle = mixC(INK, RED, red); c.lineWidth = 4; c.beginPath(); c.roundRect(-66, -66, 132, 132, 20); c.fill(); c.stroke();
      c.fillStyle = mixC(INK, RED, red); c.beginPath(); c.arc(0, -16, 21, 0, 7); c.fill(); c.beginPath(); c.ellipse(0, 42, 38, 26, 0, Math.PI, 2 * Math.PI); c.fill(); c.restore();
    });
  }
  // E: imitation that teaches
  const aL = appear(t, 162.9, 168.9, 0.6);
  if (aL > 0) grp(g, aL, (c) => {
    groundLine(c, FLOOR, 1);
    const wave = (t0) => Math.sin(seg(t, t0, t0 + 1.4) * Math.PI);
    const hold = ease(seg(t, 165.6, 166.8));
    fig(c, { kind: 'woman', x: 430, y: FLOOR, s: 0.86, dir: 1, armF: 0.2 + 2.2 * wave(163.6) + hold * 0.55, elbF: 0.2 - wave(163.6) * 0.3, look: -0.15 * hold });
    fig(c, { kind: 'girl', x: lerp(640, 560, hold), y: FLOOR, s: 1, dir: -1, armF: 0.2 + 2.2 * wave(164.27) + hold * 0.9, elbF: 0.2 - wave(164.27) * 0.3, look: 0.3 * hold, walk: hold * 1.2, wa: wav(hold) });
    const gl = sm(seg(t, 166.4, 167.4)); if (gl > 0) { c.save(); c.globalCompositeOperation = 'destination-over'; const gr = c.createRadialGradient(505, 900, 6, 505, 900, 150); gr.addColorStop(0, `rgba(226,190,110,${0.55 * gl})`); gr.addColorStop(1, 'rgba(226,190,110,0)'); c.fillStyle = gr; c.fillRect(355, 750, 300, 300); c.restore(); }
  });
}

// ------------------------------------------------------------------ S5 the room again; and someone looks over
function S5(g, L, t) {
  const dim = sm(seg(t, 182.6, 183.8)), endA = 1 - sm(seg(t, 187.2, 188.2));
  if (endA > 0) grp(g, endA, (c) => {
    grp(c, 1 - 0.7 * dim, (d) => room(d, t, { noFloor: true, rock: Math.sin(t * 1.6) * 0.5 * (1 - sm(seg(t, 178.0, 178.8))) })); floorBand(c);
    const up = ease(seg(t, 173.4, 174.1)), wk = ease(seg(t, 174.0, 175.0)), back = ease(seg(t, 175.5, 176.6));
    const gx = lerp(lerp(250, 440, wk), 360, back);
    const reach = ease(seg(t, 174.8, 175.2)) * (1 - ease(seg(t, 175.3, 175.8)));
    const holding = t > 175.1;
    const G = fig(c, { kind: 'girl', x: gx, y: FLOOR, s: 1.16, sit: 1 - up, dir: 1, walk: (gx - 250) / 70, wa: Math.max(wav(wk), wav(back)),
      armF: holding ? lerp(2.5, 1.3, ease(seg(t, 175.3, 176.0))) : lerp(1.0 + Math.sin(t * 3.2) * 0.25 * (1 - up), 2.6, reach), elbF: 0.12, look: 0.15 * sm(seg(t, 176.0, 176.8)) });
    // the boy by the rocking horse turns, looks, steps
    const turn = ease(seg(t, 178.1, 178.6)), step = ease(seg(t, 180.6, 182.2));
    const bx = lerp(800, 700, step);
    const B = fig(c, { kind: 'boy', x: bx, y: FLOOR, s: 1.16, dir: turn > 0.5 ? -1 : 1, flip: turn > 0 && turn < 1 ? Math.abs(Math.cos(turn * Math.PI)) : 1, armF: turn < 0.5 ? 0.9 + Math.sin(t * 1.6) * 0.15 : lerp(0.1, 0.9, step), elbF: 0.2, look: 0.3 * sm(seg(t, 178.6, 179.4)), walk: step * 1.4, wa: wav(step) });
    for (let i = 0; i < 5; i++) {
      if (i === 0) continue; const [x, y] = bundlePos(i, t); grp(c, 1 - 0.7 * dim, (d) => balloon(d, x, y, 44, { sx: 546, sy: 900 }));
    }
    const [x0, y0] = bundlePos(0, t), mv = ease(seg(t, 175.1, 176.2)), hand = G.handF;
    const tx = lerp(x0, hand[0] + 6, mv), ty = lerp(y0, hand[1] - 250, mv) + Math.sin(t * 1.6) * 6;
    const gold = sm(seg(t, 176.0, 177.0)), red = sm(seg(t, 179.2, 180.8));
    balloon(c, tx, ty, 44, { sx: holding ? lerp(546, hand[0], mv) : 546, sy: holding ? lerp(900, hand[1], mv) : 900, gold, red, sway: Math.sin(t * 1.3) });
    const ga = appear(t, 178.9, 186.6, 0.5);
    if (ga > 0) { c.save(); c.globalAlpha = ga * 0.8; c.strokeStyle = RED; c.lineWidth = 2.5; c.setLineDash([3, 9]); c.lineCap = 'round'; const e = B.eye; c.beginPath(); c.moveTo(e[0] - 14, e[1] - 6); c.lineTo(tx + 34, ty + 26); c.stroke(); c.restore(); }
  });
  // the end card
  const ec = sm(seg(t, 187.8, 188.8));
  if (ec > 0) grp(g, ec, (c) => rubin(c, 540, 500, 520, { sep: 4 * Math.sin(t * 1.4), vase: 1 }));
}
function endCard(g, t) {
  const a = sm(seg(t, 188.0, 189.0)); if (a <= 0) return;
  lab(g, '模仿欲望', 540, 1262, { a, size: 80, w: 900 });
  frl(g, 'René Girard · Peter Thiel', 540, 1340, { a: a * sm(seg(t, 188.3, 189.2)), size: 34 });
}

// ------------------------------------------------------------------ dispatcher
const SCN = [[0, 17.8, S0], [17.8, 22.2, S0b], [22.2, 60.2, S1], [60.2, 104.2, S2], [104.2, 144.2, S3], [144.2, 168.2, S4], [168.2, 192, S5]];
function drawScene(i, gF, gL, t) {
  reset(gF); gF.clearRect(0, 0, W, H); reset(gL); gL.clearRect(0, 0, W, H);
  gF.save(); mirrorPath(gF, 0); gF.clip(); gL.save(); mirrorPath(gL, 0); gL.clip();
  SCN[i][2](gF, gL, t);
  gF.restore(); gL.restore(); reset(gF); reset(gL);
}
let LAST = { fx: FXc, lb: LBc };
function render4(t) {
  let k = 0; for (let i = 0; i < SCN.length; i++) if (t >= SCN[i][0]) k = i;
  drawScene(k, FXg, LBg, t);
  let fx = FXc, lb = LBc;
  const D = 0.8, st = SCN[k][0];
  if (k > 0 && t - st < D) {
    drawScene(k - 1, FX2g, LB2g, t);
    const a = sm((t - st) / D);
    for (const [dst, A_, B_] of [[MIXg, FX2c, FXc], [MIX2g, LB2c, LBc]]) { reset(dst); dst.clearRect(0, 0, W, H); dst.globalAlpha = 1 - a; dst.drawImage(A_, 0, 0); dst.globalAlpha = a; dst.drawImage(B_, 0, 0); dst.globalAlpha = 1; }
    fx = MIXc; lb = MIX2c;
  }
  LAST = { fx, lb };
  reset(CPg); CPg.clearRect(0, 0, W, H); drawChapter(CPg, t); drawCaption(CPg, t); titleCard(CPg, t, 18.4, 22.0); endCard(CPg, t);
  const g = X; reset(g);
  g.drawImage(BGc, 0, 0); g.drawImage(fx, 0, 0); g.drawImage(lb, 0, 0); g.drawImage(CPc, 0, 0);
  post(g, t, { grain: 0.035, vig: 0.22 });
  const fb = sm(seg(t, 189.9, 190.9)); if (fb > 0) { g.save(); g.globalAlpha = fb; g.fillStyle = '#0b0806'; g.fillRect(0, 0, W, H); g.restore(); }
  const fi = 1 - sm(seg(t, 0, 0.5)); if (fi > 0) { g.save(); g.globalAlpha = fi; g.fillStyle = '#0b0806'; g.fillRect(0, 0, W, H); g.restore(); }
}
function overlap(t) {                     // pixels where a label sits on a drawing, inside the mirror
  render4(t);
  const a = LAST.fx.getContext('2d').getImageData(0, 300, W, 860).data, b = LAST.lb.getContext('2d').getImageData(0, 300, W, 860).data;
  let n = 0, x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let i = 3; i < a.length; i += 4) if (a[i] > 60 && b[i] > 60) { n++; const p = (i - 3) / 4, x = p % W, y = 300 + Math.floor(p / W); if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  return { t, n, box: n ? [x0, y0, x1, y1] : null };
}
window.FILM = {
  async init() {
    buildTextures(); BGc = buildBG();
    const all = CAPS.map(c => c[2]).join('') + CHAPTERS.map(c => c[2] + c[4]).join('') + LABELS.join('') + '0123456789#,+→·×—';
    for (const f of [SANS, SERIF]) for (const w of [400, 500, 700, 900]) await document.fonts.load(`${w} 46px ${f}`, all);
    const lat = LABELS.join(' ') + ' Chapitre I II III IV Le désir mimétique 0123456789 #→·,+$';
    await document.fonts.load(`400 40px "EB Garamond"`, lat); await document.fonts.load(`italic 400 40px "EB Garamond"`, lat);
    await document.fonts.ready;
    return true;
  },
  render: render4, end: 191.0, overlap,
};
