// =====================================================================  《平庸之恶》 — a Weimar shadow theatre (core)
const SANS = '"Noto Sans SC"', SERIF = '"Noto Serif SC"', EB = '"EB Garamond", "Noto Serif SC"';
const INK = '#17120E', INK2 = '#4A3E35', PROP = '#8E8170', PROP2 = '#B9AD97', LINEN = '#EEE2C6', PAPER = '#F6EFDF';
const GOLD = '#B08A3C', GOLD_HI = '#E6CB83', GOLD_DK = '#6B4F22', RED = '#B3261E', IVORY = '#F2E8D2', IVORY2 = '#C9BB9E';
const NIGHT = '#120D0A', VEL = '#6A1B14', VEL_DK = '#2A0907', AMBER = '#E9B65A';
const MX0 = 128, MX1 = 952, MY0 = 330, MY1 = 1140, MCX = 540, MCY = 735, FLOOR = 1062, CAPY = 1290;

// ------------------------------------------------------------------ script
const CAPS = [
  [0.6, 4.2, '「上面决定的，我只管执行。」'],
  [4.4, 8.2, '「我们也是按规定办事。」'],
  [8.4, 12.2, '「大家都这么做，我只是个打工的。」'],
  [12.4, 15.2, '这些话，你一定听过。也许，你也说过。'],
  [15.4, 17.6, '说这些话的人，是坏人吗？'],
  [22.8, 26.5, '这样的场景，每天都在发生。'],
  [26.8, 30.7, '群里人人都在转：「我只是转发一下。」'],
  [31.0, 34.9, '会上人人都点头：「这是老板定的。」'],
  [35.2, 39.1, '窗口人人都摇头：「系统就是这么设计的。」'],
  [39.4, 43.4, '问执行的人，他说上面决定的；问上面，上面说按规定。'],
  [43.6, 47.6, '再问规定是谁定的——没有人知道。'],
  [47.8, 52.4, '每个人都只做了一点点。每个人，都没做错。'],
  [53.0, 57.8, '哲学家汉娜·阿伦特，给这种现象起了个名字：平庸之恶。'],
  [58.4, 62.6, '平庸，不是说罪行轻，而是说作恶的人平平无奇。'],
  [63.1, 67.6, '他们不蠢，只是不思考——从不站在别人的位置上想一想。'],
  [68.1, 71.9, '复杂的分工，把恶切成了薄片。'],
  [72.1, 77.9, '签字的、盖章的、排班的、开车的——每一片，看起来都无害。'],
  [78.4, 82.0, '米尔格拉姆让普通人电击隔壁的「学生」。'],
  [82.2, 85.5, '65%的人，一路按到了450伏。'],
  [85.9, 89.7, '而当按钮由别人来按，你只负责念题——'],
  [90.1, 93.5, '坚持到最后的人，变成了92.5%。'],
  [93.9, 98.0, '没有一个人觉得是自己干的。阿伦特称之为「无人之治」。'],
  [98.4, 102.2, '这个概念，来自1961年耶路撒冷的一场审判。'],
  [102.6, 106.2, '被告艾希曼，曾把数百万犹太人送上死亡列车。'],
  [106.8, 110.4, '阿伦特以为，会看见一个恶魔。'],
  [110.6, 114.4, '玻璃间里，只坐着一个满口套话的小职员。'],
  [114.6, 118.2, '「我只是在执行命令。」'],
  [118.8, 124.0, '她写道：最可怕的是，像他这样的人太多了——正常得可怕。'],
  [124.8, 128.4, '但后来的研究，给这个故事打上了问号。'],
  [128.6, 132.2, '他在阿根廷的录音里说：「我什么都不后悔。」'],
  [132.6, 136.2, '法庭上那个「小齿轮」，很可能是他演的。'],
  [136.6, 140.2, '哈斯拉姆发现：「你别无选择」，几乎没人照做。'],
  [140.6, 144.2, '让人按下去的，是：「实验需要你继续。」'],
  [144.4, 148.2, '他们不是没脑子，而是真心相信，自己站在正义一边。'],
  [148.6, 152.2, '哈贝马斯则批评她，把古希腊城邦理想化了：'],
  [152.4, 156.3, '那里能高谈阔论的公民，靠奴隶和妇女包揽了劳作。'],
  [156.6, 160.0, '一个吃不饱饭的人，又怎么参与公共讨论？'],
  [160.8, 164.2, '「上面决定的，我只管——」'],
  [164.4, 167.6, '「……等一下。」'],
  [167.8, 171.6, '「如果站在窗口外的，是我爸呢？」'],
  [171.8, 175.6, '他没有盖「退回」。他写下缺了哪些材料，递了出去。'],
  [175.8, 179.8, '说这些话的人，是坏人吗？大多不是。'],
  [180.0, 184.2, '恶，有时出于不思考，有时出于一句「我是对的」。'],
  [184.4, 188.4, '它们都可能始于一句：「上面决定的，我只管执行。」'],
  [188.6, 192.4, '下一次说出这句话之前，停一秒，问问自己——'],
  [192.6, 196.4, '你执行的，到底是什么？'],
];
const CHAPTERS = [
  [22.4, 52.4, '第一章', 'Kapitel I', '谁也没做错'], [53.0, 97.9, '第二章', 'Kapitel II', '什么是平庸之恶'],
  [98.4, 123.9, '第三章', 'Kapitel III', '玻璃间里的人'], [124.6, 159.8, '第四章', 'Kapitel IV', '另一种声音'],
];
const LABELS = ['Hannah Arendt', '1906 — 1975', 'Berlin 1933 → Paris → New York 1941', 'Gedankenlosigkeit', '不思考', '签字', '盖章', '排班', '开车', '念题', '按按钮', '92.5%', '按到最后：37 / 40', '无人之治', 'rule by Nobody', 'Jerusalem · 1961', 'Hannah Arendt · 1906 — 1975', 'Adolf Eichmann', 'FAHRPLAN', 'Amtssprache', '公文用语', 'Eichmann in Jerusalem', 'A Report on the Banality of Evil · 1963',
  'Yale · 1961', '请继续。', 'V', '喊叫的是演员', '电击是假的', '65%', '按到最后：26 / 40', 'Buenos Aires · 1957', 'Ich bereue nichts.', 'Yale · Milgram Papers', 'S. Alexander Haslam',
  '「你别无选择，必须继续。」', '「实验需要你继续。」', '拒绝', '科学', '国家', '信仰', '公司', 'engaged followership', '投入型追随', 'agora', 'Jürgen Habermas', 'MILGRAM PAPERS',
  '一 · 停一下', '二 · 说人话', '三 · 抬高一寸', '四 · 守住清醒', 'KPI', '情绪', '人群', '冗余人力', '毕业', '优化', '数据波动', '代价', '照办', '退回', '规定', '受理', '缺：户口本复印件',
  '平庸之恶', 'The Banality of Evil', '汉娜·阿伦特 · Hannah Arendt', '「没有人有服从的权利。」', '—— 汉娜·阿伦特', 'SCIENCE', '0123456789%.?？✕'];

// ------------------------------------------------------------------ layers
const FXc = mk(W, H), FXg = FXc.getContext('2d'), LBc = mk(W, H), LBg = LBc.getContext('2d'), CPc = mk(W, H), CPg = CPc.getContext('2d');
const FX2c = mk(W, H), FX2g = FX2c.getContext('2d'), LB2c = mk(W, H), LB2g = LB2c.getContext('2d');
const MIXc = mk(W, H), MIXg = MIXc.getContext('2d'), MIX2c = mk(W, H), MIX2g = MIX2c.getContext('2d');
const POOL = [mk(W, H), mk(W, H), mk(W, H), mk(W, H), mk(W, H)]; let poolDepth = 0;
let BGc = null; const SEALc = mk(400, 400);
function reset(g) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.filter = 'none'; g.shadowBlur = 0; g.shadowColor = 'rgba(0,0,0,0)'; g.setLineDash([]); }
function grp(g, a, fn) {                       // draw fn opaque, then composite with alpha a (no double-darkening)
  if (a <= 0.003) return; if (a >= 0.997) { fn(g); return; }
  const c = POOL[poolDepth++], p = c.getContext('2d'); reset(p); p.clearRect(0, 0, W, H); p.setTransform(g.getTransform());
  fn(p); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha *= a; g.drawImage(c, 0, 0); g.restore(); poolDepth--;
}
function cam(g, cx, cy, sc, ox = MCX, oy = MCY) { g.translate(ox, oy); g.scale(sc, sc); g.translate(-cx, -cy); }
const w2s = (C, p) => [MCX + (p[0] - C[0]) * C[2], MCY + (p[1] - C[1]) * C[2]];
const appear = (t, t0, t1, f = 0.45) => sm(seg(t, t0, t0 + f)) * (1 - sm(seg(t, t1 - f, t1)));
const wav = (u) => clamp(Math.sin(Math.PI * clamp(u)) * 3);
const pulse = (t, t0, d = 0.25) => { const u = (t - t0) / d; return u < 0 || u > 1 ? 0 : Math.sin(Math.PI * u); };
function mixC(c1, c2, u) { const p = (c) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; const a = p(c1), b = p(c2); u = clamp(u); return `rgb(${Math.round(lerp(a[0], b[0], u))},${Math.round(lerp(a[1], b[1], u))},${Math.round(lerp(a[2], b[2], u))})`; }

// ------------------------------------------------------------------ text
function lab(g, s, x, y, o = {}) {
  const a = o.a ?? 1; if (a <= 0.003) return;
  g.save(); g.globalAlpha *= a; g.font = `${o.it ? 'italic ' : ''}${o.w || 700} ${o.size || 34}px ${o.f || SERIF}`; g.textAlign = o.align || 'center'; g.textBaseline = 'middle';
  g.fillStyle = o.c || INK; g.fillText(s, x, y); g.restore();
}
const frl = (g, s, x, y, o = {}) => lab(g, s, x, y, { f: EB, w: 400, it: true, size: 30, c: GOLD_DK, ...o });
const KEEP = ['「我是对的」', '「上面决定的，我只管执行。」', '「无人之治」', '92.5%', '「你别无选择」这句', '当KPI、情绪、人群推着你往前冲', '我爱的人', '普通人', '汉娜·阿伦特', '米尔格拉姆', '450伏', '65%', '艾希曼', '哈斯拉姆', '哈贝马斯', 'KPI', '「你别无选择」', '「冗余」', '「数据波动」', '「退回」', '「投入型追随」', '「纯粹政治」', '「小齿轮」', '「不思考」', '「学生」'];
function wrapCap(g, text, maxW) {
  if (g.measureText(text).width <= maxW) return [text];
  const chars = [...text], prot = new Array(chars.length + 1).fill(false);
  for (const k of KEEP) { let i = text.indexOf(k); while (i >= 0) { const a = [...text.slice(0, i)].length, n = [...k].length; for (let j = a + 1; j < a + n; j++) prot[j] = true; i = text.indexOf(k, i + 1); } }
  for (let j = 1; j < chars.length; j++) if (/[A-Za-z0-9$,.%]/.test(chars[j - 1]) && /[A-Za-z0-9$,.%]/.test(chars[j])) prot[j] = true;
  const noStart = '，。、：；！？”」）》—…', noEnd = '「《（', punct = '，。：；！？—、';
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
    g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = IVORY;
    g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 6; lines.forEach((ln, i) => g.fillText(ln, 540, y0 + i * lh)); g.restore();
  }
}
function drawChapter(g, t) {
  for (const [t0, t1, num, de, title] of CHAPTERS) {
    if (t < t0 || t > t1) continue;
    const a = sm(seg(t, t0, t0 + 0.7)) * (1 - sm(seg(t, t1 - 0.5, t1))), dy = (1 - easeOut(seg(t, t0, t0 + 0.9))) * 10;
    g.save(); g.globalAlpha = a; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `italic 400 27px ${EB}`; g.fillStyle = GOLD_HI; g.fillText(de, 540, 214 + dy);
    g.font = `700 36px ${SERIF}`; g.fillStyle = IVORY; const s = `${num} · ${title}`, w = g.measureText(s).width; g.fillText(s, 540, 257 + dy);
    g.strokeStyle = GOLD; g.lineWidth = 1.4; g.beginPath(); g.moveTo(540 - w / 2 - 22, 257 + dy); g.lineTo(540 - w / 2 - 84, 257 + dy); g.moveTo(540 + w / 2 + 22, 257 + dy); g.lineTo(540 + w / 2 + 84, 257 + dy); g.stroke();
    g.fillStyle = GOLD; for (const sx of [-1, 1]) { g.save(); g.translate(540 + sx * (w / 2 + 92), 257 + dy); g.rotate(Math.PI / 4); g.fillRect(-4, -4, 8, 8); g.restore(); }
    g.restore();
  }
}

// ------------------------------------------------------------------ the theatre: curtains, a deco proscenium, the linen screen, footlights, the pit
function mirrorPath(g, inset = 0) { g.beginPath(); g.rect(MX0 - inset, MY0 - inset, MX1 - MX0 + 2 * inset, MY1 - MY0 + 2 * inset); }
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
function buildBG() {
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
  mirrorPath(g, 0); g.fillStyle = LINEN; g.fill();
  g.save(); mirrorPath(g, 0); g.clip();
  const hot = g.createRadialGradient(540, 700, 60, 540, 735, 620); hot.addColorStop(0, 'rgba(255,248,230,0.75)'); hot.addColorStop(0.55, 'rgba(255,244,220,0.15)'); hot.addColorStop(1, 'rgba(120,96,60,0.32)'); g.fillStyle = hot; g.fillRect(0, 0, W, H);
  // weave
  g.globalAlpha = 0.05; g.fillStyle = '#6b5a40'; for (let y = MY0; y < MY1; y += 3) g.fillRect(MX0, y, MX1 - MX0, 1); for (let x = MX0; x < MX1; x += 3) g.fillRect(x, MY0, 1, MY1 - MY0);
  g.globalAlpha = 1;
  const nw = 270, nh = 480, nc = mk(nw, nh), ng = nc.getContext('2d'), id = ng.createImageData(nw, nh);
  for (let y = 0; y < nh; y++) for (let x = 0; x < nw; x++) { const v = fbm(x / 30 + 3, y / 30, 4), i = (y * nw + x) * 4; id.data[i] = 120; id.data[i + 1] = 100; id.data[i + 2] = 70; id.data[i + 3] = clamp((v - 0.55) * 3) * 30; }
  ng.putImageData(id, 0, 0); g.drawImage(nc, 0, 0, W, H);
  g.restore();
  g.strokeStyle = GOLD_DK; g.lineWidth = 3; mirrorPath(g, 4); g.stroke(); g.strokeStyle = 'rgba(230,203,131,0.6)'; g.lineWidth = 1; mirrorPath(g, 8); g.stroke();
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

// ------------------------------------------------------------------ silhouette figures
const HEAD = [[-9, 4], [-14, -8], [-21, -24], [-23, -40], [-18, -54], [-6, -62], [8, -62], [18, -54], [22, -44], [23, -36], [22, -32], [25, -29], [31, -21], [26, -18], [26, -15], [28, -12], [25, -10], [27, -7], [23, -4], [22, 0], [14, 5], [8, 10], [7, 20], [-8, 20]];
const HEAD_C = [[-10, 4], [-17, -8], [-25, -26], [-26, -44], [-19, -58], [-5, -66], [9, -65], [19, -56], [24, -44], [25, -34], [24, -30], [28, -25], [25, -21], [25, -17], [23, -13], [24, -9], [20, -4], [12, 3], [8, 10], [7, 20], [-8, 20]];
const HAIR_A = [[-14, -6], [-24, -22], [-28, -40], [-24, -58], [-10, -68], [8, -68], [20, -60], [24, -50], [16, -54], [4, -56], [-8, -52], [-14, -40], [-12, -24], [-6, -14]];
function fig(g, o) {
  const k = o.kind || 'man', ch = (k === 'boy' || k === 'girl'), S = (o.s ?? 1) * (ch ? 0.62 : 1);
  let dir = o.dir ?? 1; const flip = o.flip ?? 1;
  const P = ch ? { hip: -150, Lt: 77, Ls: 73, tor: 96, hs: 1.42, aw: 11, lw: 16, Lu: 52, Lf: 48 } : { hip: -160, Lt: 82, Ls: 78, tor: 104, hs: 1, aw: 12.5, lw: 17, Lu: 60, Lf: 56 };
  if (k === 'arendt' || k === 'woman') { P.aw = 11; P.lw = 13; }
  const wa = o.wa ?? 0, ph = (o.walk ?? 0) * Math.PI * 2, sit = o.sit ?? 0, seat = o.seat ?? 0, bow = o.bow ?? 0, lean = (o.lean ?? 0) + bow * 0.85;
  const bob = -Math.abs(Math.cos(ph)) * 3.5 * wa;
  const hip = [0, lerp(lerp(P.hip + bob, -14, sit), -P.Ls - 10, seat)];
  const R = (p, a, o0) => { const c = Math.cos(a), s = Math.sin(a); return [o0[0] + p[0] * c - p[1] * s, o0[1] + p[0] * s + p[1] * c]; };
  const legs = [];
  for (const q of [Math.PI, 0]) {
    let th = 0.44 * wa * Math.sin(ph + q), kn = 0.8 * wa * Math.max(0, Math.sin(ph + q + 1.3));
    th = lerp(th, 1.5 + (q ? 0.06 : 0), sit); kn = lerp(kn, -0.08, sit);
    th = lerp(th, 1.5 + (q ? 0.05 : -0.05), seat); kn = lerp(kn, 1.5 + (q ? 0.12 : -0.05), seat);
    const knee = [hip[0] + P.Lt * Math.sin(th), hip[1] + P.Lt * Math.cos(th)], sa = th - kn;
    legs.push([knee, [knee[0] + P.Ls * Math.sin(sa), knee[1] + P.Ls * Math.cos(sa)]]);
  }
  const TS = ch ? 0.92 : 1, tor = P.tor;
  const T_ = (p) => R([p[0] * TS, p[1]], lean, hip);
  const sh = T_([4, -tor + 8]), neck = T_([6, -tor - 12]);
  const arm = (a0, b0) => { const e = [sh[0] + P.Lu * Math.sin(a0 + lean), sh[1] + P.Lu * Math.cos(a0 + lean)]; return [e, [e[0] + P.Lf * Math.sin(a0 + b0 + lean), e[1] + P.Lf * Math.cos(a0 + b0 + lean)]]; };
  const swing = 0.38 * wa * Math.sin(ph);
  const ikA = (tw, up) => {                       // two-bone IK: hand to a world point
    const lx = (tw[0] - o.x) / (dir * flip * S), ly = (tw[1] - o.y) / S;
    let vx = lx - sh[0], vy = ly - sh[1], d = Math.hypot(vx, vy) || 1; const L = (P.Lu + P.Lf) * 0.995; if (d > L) d = L;
    const phi = Math.atan2(vx, vy), al = Math.acos(clamp((P.Lu * P.Lu + d * d - P.Lf * P.Lf) / (2 * P.Lu * d), -1, 1));
    const a = phi - al * (up ? -1 : 1), E = [sh[0] + P.Lu * Math.sin(a), sh[1] + P.Lu * Math.cos(a)], c = Math.atan2(lx - E[0], ly - E[1]);
    return [a - lean, c - a];
  };
  const rF = o.reachF ? ikA(o.reachF, o.upF) : null, rB = o.reachB ? ikA(o.reachB, o.upB) : null;
  const aF = arm(rF ? rF[0] : (o.armF ?? (0.1 - swing)), rF ? rF[1] : (o.elbF ?? 0.18)), aB = arm(rB ? rB[0] : (o.armB ?? (0.05 + swing)), rB ? rB[1] : (o.elbB ?? 0.22));
  const hrot = lean * 0.4 - (o.look ?? 0), hs = P.hs * (o.hs ?? 1);
  const toW = (p) => [o.x + dir * flip * S * p[0], o.y + S * p[1]];
  const headPt = (p) => toW(R([p[0] * hs, p[1] * hs], hrot, neck));
  const out = { handF: toW(aF[1]), handB: toW(aB[1]), eye: headPt([18, -36]), mouth: headPt([26, -8]), head: headPt([2, -32]), chest: toW(T_([4, -tor * 0.6])), top: headPt([0, -64]), hip: toW(hip), knee: toW(legs[1][0]), S, dir: dir * flip };
  if (o.noDraw) return out;
  g.save(); g.translate(o.x, o.y); g.scale(dir * flip * S, S); const col = o.col || INK; g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round';
  const limb = (a, b, c, w0, w1) => { g.lineWidth = w0; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); g.lineWidth = w1; g.beginPath(); g.moveTo(b[0], b[1]); g.lineTo(c[0], c[1]); g.stroke(); };
  const dress = k === 'woman', skirt = k === 'girl', ar = k === 'arendt';
  for (const [knee, foot] of legs) {
    if (!dress) limb(hip, knee, foot, k === 'toga' ? P.lw - 4 : P.lw + 2, k === 'toga' ? P.lw - 6 : P.lw - 2);
    g.beginPath(); g.ellipse(foot[0] + 8, foot[1] - 3, ar ? 11 : 13, ar ? 5.5 : 6.5, 0, 0, 7); g.fill();
  }
  if (o.cane) { g.lineWidth = 5; g.beginPath(); g.moveTo(aF[1][0], aF[1][1]); g.lineTo(aF[1][0] + 14, 0); g.stroke(); }
  limb(sh, aB[0], aB[1], P.aw, P.aw - 2); g.beginPath(); g.arc(aB[1][0], aB[1][1], P.aw * 0.6, 0, 7); g.fill();
  const tw = 1;
  g.beginPath(); smoothShape(g, [[-20, 8], [18, 8], [22, -30], [24, -70], [20, -tor], [2, -tor - 6], [-18, -tor - 2], [-24, -70], [-22, -30]].map(p => T_([p[0] * tw, p[1]]))); g.fill();
  g.lineWidth = 14 * (ch ? 0.9 : 1); g.beginPath(); g.moveTo(...T_([4, -tor])); g.lineTo(...neck); g.stroke();
  if (k === 'man') { g.beginPath(); smoothShape(g, [[-20, -24], [-28, 50], [-22, 66], [-6, 62], [8, 4]].map(T_)); g.fill(); }
  if (k === 'coat') { g.save(); g.fillStyle = '#D9D0BF'; g.strokeStyle = col; g.lineWidth = 2.5; g.beginPath(); smoothShape(g, [[-24, -96], [22, -100], [26, -40], [30, 40], [34, 84], [-30, 84], [-28, 30], [-26, -40]].map(T_)); g.fill(); g.stroke(); g.restore(); }
  if (k === 'suit' || k === 'clerk' || k === 'guard') { g.beginPath(); smoothShape(g, [[-23, -14], [22, -14], [23, 16], [-25, 18]].map(T_)); g.fill(); }
  if (k === 'boy') { g.beginPath(); smoothShape(g, [[-22, -6], [22, -6], [26, 36], [-26, 36]].map(T_)); g.fill(); }
  if (dress) { const sw = 9 * wa * Math.sin(ph); const w0 = T_([-22, -46]), w1 = T_([20, -46]); g.beginPath(); smoothShape(g, [w0, w1, [w1[0] + 22, -60], [58 + sw, -4], [62 + sw, 0], [-58 + sw, 0], [-54 + sw, -4], [w0[0] - 20, -60]]); g.fill(); }
  if (ar) {
    const sw = 5 * wa * Math.sin(ph); const w0 = T_([-23, -40]), w1 = T_([21, -40]);
    if (seat > 0.5) { const kn = legs[1][0]; g.beginPath(); smoothShape(g, [w0, w1, [kn[0] + 10, kn[1] - 12], [kn[0] + 12, kn[1] + 10], [hip[0] - 24, hip[1] + 16]]); g.fill(); }
    else { g.beginPath(); smoothShape(g, [w0, w1, [w1[0] + 12, hip[1] + 20], [30 + sw, hip[1] + 92], [-30 + sw, hip[1] + 92], [w0[0] - 10, hip[1] + 20]]); g.fill(); }
  }
  if (k === 'toga') { const sw = 6 * wa * Math.sin(ph); g.beginPath(); smoothShape(g, [T_([-25, -104]), T_([24, -108]), T_([28, -40]), [32 + sw, -12], [-32 + sw, -12], T_([-30, -40])]); g.fill();
    g.save(); g.globalCompositeOperation = 'destination-out'; g.lineWidth = 3; g.beginPath(); g.moveTo(...T_([18, -100])); g.quadraticCurveTo(...T_([0, -50]), ...T_([-22, -10])); g.stroke(); g.restore(); }
  if (skirt) { const sw = 6 * wa * Math.sin(ph); g.beginPath(); smoothShape(g, [T_([-20, -40]), T_([18, -40]), T_([42 + sw, 80]), T_([-42 + sw, 80])]); g.fill(); }
  // front arm
  limb(sh, aF[0], aF[1], P.aw, P.aw - 2); g.beginPath(); g.arc(aF[1][0], aF[1][1], P.aw * 0.6, 0, 7); g.fill();
  // head
  g.save(); g.translate(neck[0], neck[1]); g.rotate(hrot); g.scale(hs, hs);
  g.beginPath(); smoothShape(g, ch ? HEAD_C : HEAD); g.fill();
  if (k === 'woman') { g.beginPath(); g.arc(-21, -48, 12, 0, 7); g.fill(); }
  if (ar) { g.beginPath(); smoothShape(g, HAIR_A); g.fill(); g.beginPath(); g.ellipse(-20, -30, 9, 13, 0.3, 0, 7); g.fill(); }
  if (k === 'girl') { g.beginPath(); g.ellipse(-27, -38, 9, 16, 0.4, 0, 7); g.fill(); }
  if (k === 'boy') { g.beginPath(); g.moveTo(-6, -64); g.quadraticCurveTo(6, -76, 14, -64); g.fill(); }
  if (o.fedora) { g.beginPath(); g.ellipse(2, -60, 34, 5, -0.05, 0, 7); g.fill(); g.beginPath(); smoothShape(g, [[-18, -60], [-16, -80], [-4, -86], [12, -84], [20, -76], [20, -60]]); g.fill(); }
  if (o.cap) { g.beginPath(); smoothShape(g, [[-22, -54], [-20, -72], [0, -78], [20, -72], [22, -56]]); g.fill(); g.beginPath(); g.moveTo(14, -56); g.quadraticCurveTo(34, -56, 40, -48); g.lineTo(14, -50); g.closePath(); g.fill(); }
  if (o.glasses) { g.lineWidth = 2.6; g.beginPath(); g.ellipse(27, -36, 6.5, 5.5, 0, 0, 7); g.stroke(); g.beginPath(); g.moveTo(21, -37); g.lineTo(-6, -38); g.stroke(); }
  if (o.headset) { g.lineWidth = 4; g.beginPath(); g.arc(-2, -36, 30, Math.PI * 1.08, Math.PI * 1.92); g.stroke(); g.beginPath(); g.ellipse(-4, -34, 8, 11, 0, 0, 7); g.fill(); }
  if (o.bald) { /* receding: nothing */ } else if (k === 'clerk' || k === 'suit' || k === 'man') { g.beginPath(); smoothShape(g, [[-20, -30], [-24, -48], [-16, -60], [0, -66], [14, -62], [20, -54], [6, -58], [-8, -52], [-14, -40]]); g.fill(); }
  g.restore();
  // accessories
  if (o.stamp) { const hx = aF[1][0], hy = aF[1][1]; g.save(); g.translate(hx, hy); g.fillRect(-6, -22, 12, 22); g.beginPath(); g.arc(0, -26, 10, 0, 7); g.fill(); g.fillRect(-16, 2, 32, 12); g.fillRect(-18, 14, 36, 8); g.restore(); }
  if (o.phone) { g.save(); g.translate(aF[1][0], aF[1][1]); g.rotate(-0.4); g.fillRect(-6, -30, 18, 32); g.restore(); }
  if (o.folder) { g.save(); g.translate(aF[1][0], aF[1][1]); g.rotate(0.15); g.fillRect(-4, -40, 34, 46); g.restore(); }
  if (o.clip) { g.save(); g.translate(aF[1][0], aF[1][1]); g.rotate(-0.25); g.fillRect(-2, -44, 32, 44); g.restore(); }
  if (o.brief) { g.save(); g.translate(aB[1][0], aB[1][1]); g.fillRect(-26, 4, 52, 36); g.lineWidth = 4; g.beginPath(); g.arc(0, 4, 8, Math.PI, 0); g.stroke(); g.restore(); }
  if (o.baby) { g.save(); g.translate(aF[1][0] - 16, aF[1][1] - 10); g.rotate(-0.25); g.beginPath(); g.ellipse(0, 0, 40, 19, 0, 0, 7); g.fill(); g.beginPath(); g.arc(30, -14, 15, 0, 7); g.fill(); g.beginPath(); g.ellipse(-30, 8, 14, 10, 0.3, 0, 7); g.fill(); g.restore(); }
  if (o.box) { g.save(); g.translate(aF[1][0] - 10, aF[1][1] - 10); g.fillRect(-34, -40, 68, 50); g.restore(); }
  if (o.bowl) { g.save(); g.translate(aF[1][0] + 4, aF[1][1] - 6); g.beginPath(); g.ellipse(0, 0, 22, 8, 0, 0, Math.PI); g.fill(); g.fillRect(-22, -2, 44, 3); g.restore(); }
  if (o.cig) { g.lineWidth = 3; g.beginPath(); g.moveTo(aF[1][0], aF[1][1] - 2); g.lineTo(aF[1][0] + 16, aF[1][1] - 10); g.stroke(); }
  if (o.pen) { g.lineWidth = 3; g.beginPath(); g.moveTo(aF[1][0], aF[1][1]); g.lineTo(aF[1][0] + 10, aF[1][1] + 20); g.stroke(); }
  g.restore();
  return out;
}
function smoke(g, x, y, t, a = 1, s = 1) {               // a curl of cigarette smoke
  if (a <= 0.003) return; g.save(); g.globalAlpha *= a * 0.55; g.strokeStyle = PROP; g.lineWidth = 2.2 * s; g.lineCap = 'round'; g.beginPath();
  for (let i = 0; i <= 30; i++) { const u = i / 30, yy = y - u * 120 * s, xx = x + Math.sin(u * 7 - t * 1.6) * 10 * u * s + u * 18 * s; i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); }
  g.stroke(); g.restore();
}
// ------------------------------------------------------------------ common props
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
function bust(g, x, y, s, dir, col = INK) { g.save(); g.translate(x, y); g.scale(dir * s, s); g.fillStyle = col; g.beginPath(); smoothShape(g, [[-44, 0], [-38, -40], [-18, -56], [20, -56], [40, -40], [46, 0]]); g.fill(); g.save(); g.translate(2, -58); g.beginPath(); smoothShape(g, HEAD); g.fill(); g.restore(); g.restore(); }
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
