import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const out = join(root, '.shots/qa');
const origin = process.env.ORIGIN || 'http://127.0.0.1:4321';
await mkdir(out, { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
const page = await context.newPage();
const errors = [];

page.on('console', (message) => {
  if (message.type() === 'error') errors.push(`console: ${message.text()}`);
});
page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
page.on('requestfailed', (request) => errors.push(`failed: ${request.url()} ${request.failure()?.errorText || ''}`));

const settle = async () => {
  await page.waitForTimeout(1500);
  await page.evaluate(async () => {
    const height = document.documentElement.scrollHeight;
    const step = window.innerHeight * 0.75;
    for (let y = 0; y < height; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 90));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(900);
  await page.evaluate(() => {
    document.querySelectorAll('[data-reveal]').forEach((element) => element.classList.add('is-revealed'));
  });
  await page.waitForTimeout(900);
};

const shot = async (name, path, options = {}) => {
  await page.goto(`${origin}/${path}`, { waitUntil: 'networkidle' });
  await settle();
  await page.screenshot({ path: join(out, `${name}.jpg`), fullPage: true, type: 'jpeg', quality: 78 });
  if (options.viewport) {
    await page.screenshot({ path: join(out, `${name}-fold.jpg`), type: 'jpeg', quality: 82 });
  }
  console.log(name);
};

await shot('home-1440', '', { viewport: true });
await shot('projects-1440', 'projects/');
await shot('about-1440', 'about.html');
await shot('case-ghost-1440', 'projects/ghost-data/', { viewport: true });
await shot('case-smartpill-1440', 'projects/smartpill/');
await shot('expertise-1440', 'expertise.html');
await shot('journey-1440', 'journey.html');
await shot('lab-1440', 'lab.html');
await shot('journal-1440', 'journal.html');
await shot('article-1440', 'journal/evidence-over-claims.html');
await shot('resources-1440', 'resources.html');
await shot('now-1440', 'now.html');
await shot('contact-1440', 'contact.html');
await shot('404-1440', '404.html');
await shot('resume-1440', 'resume.html');

await page.setViewportSize({ width: 768, height: 1024 });
await shot('home-768', '', { viewport: true });
await shot('projects-768', 'projects/');
await shot('case-smartpill-768', 'projects/smartpill/');
await shot('contact-768', 'contact.html');

await page.setViewportSize({ width: 390, height: 844 });
await shot('home-390', '', { viewport: true });
await shot('projects-390', 'projects/');
await shot('case-smartpill-390', 'projects/smartpill/');
await shot('journal-390', 'journal.html');
await shot('contact-390', 'contact.html');
await shot('resume-390', 'resume.html');
await shot('404-390', '404.html');

await browser.close();

if (errors.length) {
  console.log('\nErrors:');
  [...new Set(errors)].forEach((error) => console.log(' - ' + error));
  process.exitCode = 1;
} else {
  console.log('\nNo console, page or request errors.');
}
