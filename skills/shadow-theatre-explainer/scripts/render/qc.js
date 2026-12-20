// node qc.js <page-url> <t0> <t1> <step>  — reports every moment where a label (LB layer) sits on a drawing (FX layer)
const { chromium } = require('playwright');
(async () => {
  const [url, a, b, st] = process.argv.slice(2);
  const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  page.on('pageerror', e => console.log('[err]', e.message));
  await page.goto(url); await page.evaluate(() => FILM.init());
  const res = await page.evaluate(([a, b, st]) => { const out = []; for (let t = a; t <= b; t += st) { const r = FILM.overlap(+t.toFixed(3)); if (r.n > 30) out.push(r); } return out; }, [+a, +b, +st]);
  for (const r of res) console.log(r.t.toFixed(2), r.n, JSON.stringify(r.box));
  console.log('flagged', res.length); await browser.close();
})();
