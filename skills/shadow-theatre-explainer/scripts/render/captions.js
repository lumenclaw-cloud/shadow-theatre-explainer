// node captions.js <page-url> <out.srt> [maxCps=6.6]  — writes the SRT, prints every caption's on-screen line break,
// and flags captions read faster than maxCps characters per second (punctuation counts).
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const [url, out, mx] = process.argv.slice(2); const MAX = +(mx || 6.6);
  const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.goto(url); await page.evaluate(() => FILM.init());
  const caps = await page.evaluate(() => FILM.caps()), wraps = await page.evaluate(() => FILM.wraps()); await browser.close();
  const ts = (x) => { const ms = Math.round(x * 1000), h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60, r = ms % 1000; return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(r).padStart(3, '0')}`; };
  let srt = '', bad = 0;
  caps.forEach(([a, b, t], i) => { srt += `${i + 1}\n${ts(a)} --> ${ts(b)}\n${t}\n\n`; const cps = [...t.replace(/\s/g, '')].length / (b - a);
    console.log(`${a.toFixed(1).padStart(6)}  ${cps.toFixed(1)}  ${wraps[i]}${cps > MAX ? '   <-- too fast' : ''}`); if (cps > MAX) bad++;
    if (i && a < caps[i - 1][1]) console.log('        overlaps previous caption'); });
  fs.writeFileSync(out, srt); console.log(caps.length, 'captions,', bad, 'too fast →', out);
})();
