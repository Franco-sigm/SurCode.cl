// Exporta el creativo HTML a PNG 1080x1350 listo para subir a Meta Ads.
// Uso: node ads/export.mjs [nombre-del-html-sin-extension]
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const dir = path.dirname(fileURLToPath(import.meta.url));
const name = process.argv[2] ?? 'meta-cotiza-gratis';

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1180, height: 1450 },
  deviceScaleFactor: 1,
});
await page.goto(`file://${path.join(dir, name + '.html')}`);
await page.waitForLoadState('networkidle');
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(400);

const out = path.join(dir, `${name}.png`);
await page.locator('#ad').screenshot({ path: out });
await browser.close();

console.log('✓', out);
