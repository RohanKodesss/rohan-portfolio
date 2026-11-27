import { chromium } from 'playwright';

const origin = process.env.ORIGIN || 'http://127.0.0.1:4321';
const axeUrl = 'https://cdn.jsdelivr.net/npm/axe-core@4.10.2/axe.min.js';
const axeSource = await fetch(axeUrl).then((response) => {
  if (!response.ok) throw new Error(`Could not download axe-core: ${response.status}`);
  return response.text();
});
const allPages = [
  '', 'projects/',
  'projects/ghost-data/', 'projects/smartpill/', 'projects/lurkr/',
  'projects/repoquest/', 'projects/inkloom/', 'projects/billnest/',
  'about.html', 'expertise.html', 'journey.html', 'lab.html', 'journal.html',
  'resources.html', 'now.html', 'contact.html', 'journal/evidence-over-claims.html',
  'journal/interface-is-architecture.html', 'journal/small-tools-sharp-edges.html',
  '404.html', 'resume.html'
];
const pages = process.env.QA_PAGES ? process.env.QA_PAGES.split(',') : allPages;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
let total = 0;

for (const path of pages) {
  await page.goto(`${origin}/${path}`, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.documentElement.classList.contains('rz-ready'), { timeout: 7000 });
  await page.waitForFunction(() => {
    const loader = document.getElementById('preloader');
    return !loader || getComputedStyle(loader).display === 'none' || getComputedStyle(loader).visibility === 'hidden';
  }, { timeout: 2000 });
  await page.addScriptTag({ content: axeSource });
  for (const theme of ['dark', 'light']) {
    await page.evaluate((value) => {
      document.documentElement.setAttribute('data-theme', value);
      document.documentElement.style.colorScheme = value;
    }, theme);
    await page.waitForTimeout(350);
    const themeState = await page.evaluate(() => ({
      attribute: document.documentElement.getAttribute('data-theme'),
      backgroundToken: getComputedStyle(document.documentElement).getPropertyValue('--black').trim()
    }));
    const expectedBackground = theme === 'light' ? '#f5f4f0' : '#000000';
    if (themeState.attribute !== theme || themeState.backgroundToken !== expectedBackground) {
      throw new Error(`Theme did not apply: ${JSON.stringify(themeState)}`);
    }
    const results = await page.evaluate(async () => {
      return await window.axe.run(document, {
        runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'],
        rules: { 'color-contrast': { enabled: true } }
      });
    });
    const violations = results.violations.filter((v) => v.impact !== 'minor');
    total += violations.length;
    console.log(`\n${path || 'index'} (${theme}) : ${results.violations.length} violations (${violations.length} serious+)`);
    for (const violation of results.violations) {
      console.log(`  [${violation.impact}] ${violation.id}: ${violation.nodes.length} node(s)`);
      for (const node of violation.nodes.slice(0, 3)) {
        console.log(`    ${node.target.join(' ')}`);
        console.log(`    ${node.failureSummary?.split('\n').slice(1, 3).join(' | ') || ''}`);
      }
    }
  }
}

await browser.close();
console.log(`\nSerious or critical violations total: ${total}`);
if (total) process.exitCode = 1;
