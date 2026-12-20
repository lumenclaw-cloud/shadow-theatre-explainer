// node stills.js <page-url> <out-dir> t1 t2 …   → <out-dir>/still_<t>.png  (renders single frames for review)
const { chromium } = require('playwright');
(async () => {
  const [url, dir, ...ts] = process.argv.slice(2); require('fs').mkdirSync(dir, { recursive: true });
  const browser = await chromium.launch(); const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  page.on('pageerror', e => console.log('[err]', e.message)); page.on('console', m => console.log('[page]', m.text()));
  await page.goto(url); await page.evaluate(() => FILM.init());
  for (const t of ts) { await page.evaluate((tt) => FILM.render(+tt), t); await page.screenshot({ path: `${dir}/still_${t}.png` }); }
  await browser.close(); console.log('stills', ts.length);
})();
