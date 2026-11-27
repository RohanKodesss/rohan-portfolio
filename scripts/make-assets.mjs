import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const serif = `file://${join(root, 'assets/fonts/instrument-serif-400.woff2')}`;
const serifItalic = `file://${join(root, 'assets/fonts/instrument-serif-400-italic.woff2')}`;
const sans = `file://${join(root, 'assets/fonts/inter-400.woff2')}`;
const mono = `file://${join(root, 'assets/fonts/jetbrains-mono-400.woff2')}`;

const fontFaces = `
@font-face{font-family:'Instrument Serif';src:url('${serif}') format('woff2');font-weight:400;font-style:normal}
@font-face{font-family:'Instrument Serif';src:url('${serifItalic}') format('woff2');font-weight:400;font-style:italic}
@font-face{font-family:'Inter';src:url('${sans}') format('woff2');font-weight:400;font-style:normal}
@font-face{font-family:'JetBrains Mono';src:url('${mono}') format('woff2');font-weight:400;font-style:normal}
`;

const browser = await chromium.launch();

// Open Graph image, 1200 x 630.
const og = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await og.setContent(`<!DOCTYPE html><html><head><meta charset="utf-8"><style>
${fontFaces}
*{box-sizing:border-box;margin:0}
html,body{width:1200px;height:630px;background:#000;color:#F5F5F2;overflow:hidden}
body{font-family:'Inter',sans-serif;padding:34px 40px;display:flex;flex-direction:column}
.frame{position:absolute;inset:18px;border:1px solid #292929;pointer-events:none}
.top{display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#858585}
.top .dot{color:#C0C0C0}
h1{font-family:'Instrument Serif',Georgia,serif;font-weight:400;font-size:118px;line-height:.84;letter-spacing:-.04em;margin-top:96px;white-space:nowrap}
h1 em{font-style:italic;color:#D9D9D6}
.bottom{margin-top:auto;display:flex;align-items:flex-end;justify-content:space-between;border-top:1px solid #292929;padding-top:18px}
.bottom p{font-size:16px;color:#C0C0C0;max-width:430px;line-height:1.45}
.meta{font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:#858585;text-align:right;line-height:1.9}
.meta strong{display:block;color:#F5F5F2;font-weight:400}
</style></head><body>
<div class="frame"></div>
<div class="top"><span>Rohan<span class="dot">.</span>Zes</span><span>Portfolio 2026</span></div>
<h1>Building <em>ideas</em><br>into experiences.</h1>
<div class="bottom">
  <p>Developer and creative technologist in India. Products, interfaces and applied AI, from first sketch to live URL.</p>
  <div class="meta"><strong>rohan-portfolio.vercel.app</strong>Selected work / Case studies</div>
</div>
</body></html>`);
await og.evaluate(() => document.fonts.ready);
await og.waitForTimeout(200);
await og.screenshot({ path: join(root, 'assets/img/og.jpg'), type: 'jpeg', quality: 90 });
console.log('assets/img/og.jpg');

// Apple touch icon, 180 x 180.
const icon = await browser.newPage({ viewport: { width: 180, height: 180 }, deviceScaleFactor: 1 });
await icon.setContent(`<!DOCTYPE html><html><head><meta charset="utf-8"><style>
${fontFaces}
*{margin:0;box-sizing:border-box}
html,body{width:180px;height:180px;background:#000;overflow:hidden}
.wrap{width:100%;height:100%;display:grid;place-items:center;border:1px solid #292929}
.mark{font-family:'Instrument Serif',Georgia,serif;font-size:112px;line-height:1;color:#F5F5F2;letter-spacing:-.06em;transform:translateY(-4px)}
.mark span{color:#C0C0C0}
</style></head><body><div class="wrap"><div class="mark">R<span>.</span></div></div></body></html>`);
await icon.evaluate(() => document.fonts.ready);
await icon.waitForTimeout(150);
await icon.screenshot({ path: join(root, 'assets/img/apple-touch-icon.png'), type: 'png' });
console.log('assets/img/apple-touch-icon.png');

await browser.close();
