import { chromium } from 'playwright';

const origin = process.env.ORIGIN || 'http://127.0.0.1:4321';
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin });
const page = await context.newPage();
const failures = [];
const errors = [];

page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
page.on('console', (message) => {
  if (message.type() === 'error') errors.push(`console: ${message.text()}`);
});

const check = (name, condition, detail = '') => {
  if (condition) {
    console.log(`PASS  ${name}`);
  } else {
    console.log(`FAIL  ${name}${detail ? ` (${detail})` : ''}`);
    failures.push(name);
  }
};

const go = async (path) => {
  await page.goto(`${origin}/${path}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
};

// Home and keyboard palette.
await go('');
check('home title', (await page.title()).includes('Rohan.Zes'));
await page.keyboard.press('Meta+K');
await page.waitForTimeout(250);
check('palette opens with Cmd K', await page.locator('#palette').evaluate((dialog) => dialog.open));
await page.fill('#palette-input', 'ghost');
await page.waitForTimeout(250);
const paletteText = await page.locator('#palette-results').innerText();
check('palette finds Ghost Data', paletteText.includes('Ghost Data'));
await page.keyboard.press('Enter');
await page.waitForURL('**/projects/ghost-data/', { timeout: 5000 }).catch(() => {});
check('palette navigates to case study', page.url().includes('projects/ghost-data/'));

// Work filters, search and quick view.
await go('projects/');
check('Projects direct route loads', (await page.locator('h1').innerText()).includes('Built, shipped'));
check('all case study routes are linked', (await page.locator('.work-row__title a').count()) === 6);
await page.goto(`${origin}/projects`, { waitUntil: 'networkidle' });
check('canonical Projects route without trailing slash loads', (await page.locator('h1').innerText()).includes('Built, shipped'));
await page.goto(`${origin}/projects/`, { waitUntil: 'networkidle' });
await page.click('[data-filter="Health"]');
await page.waitForTimeout(150);
check('health filter shows one project', (await page.locator('[data-project]:not([hidden])').count()) === 1);
await page.fill('[data-work-search]', 'lurkr');
await page.waitForTimeout(250);
check('empty state on no match', (await page.locator('[data-project]:not([hidden])').count()) === 0 && (await page.locator('[data-work-empty]').isVisible()));
await page.click('[data-reset-work]');
await page.waitForTimeout(250);
check('reset restores all projects', (await page.locator('[data-project]:not([hidden])').count()) === 6);
await page.selectOption('[data-work-sort]', 'title');
check('project sorting changes order', (await page.locator('[data-project]').first().getAttribute('data-title')) === 'BillNest');
await page.fill('[data-work-search]', 'billnest');
await page.click('[data-work-clear]');
check('project search clear works', (await page.locator('[data-work-search]').inputValue()) === '');
await page.click('[data-quickview="ghost-data"]');
await page.waitForTimeout(250);
check('quick view opens', await page.locator('#quickview').evaluate((dialog) => dialog.open));
check('quick view has title', (await page.locator('#quickview-title').innerText()).includes('Ghost Data'));
await page.click('[data-close-quickview]');
await page.waitForTimeout(150);
check('quick view closes', !(await page.locator('#quickview').evaluate((dialog) => dialog.open)));

for (const slug of ['ghost-data', 'smartpill', 'lurkr', 'repoquest', 'inkloom', 'billnest']) {
  const response = await page.goto(`${origin}/projects/${slug}/`, { waitUntil: 'networkidle' });
  check(`${slug} direct route loads`, Boolean(response && response.ok()) && (await page.locator('h1').count()) === 1);
}
await page.goto(`${origin}/projects/ghost-data/`, { waitUntil: 'networkidle' });
await page.reload({ waitUntil: 'networkidle' });
check('case study survives refresh', (await page.locator('h1').innerText()).includes('Ghost Data'));
await page.goto(`${origin}/work.html`, { waitUntil: 'networkidle' });
check('legacy Work route forwards to Projects', page.url().includes('/projects/'));
await page.goto(`${origin}/work/smartpill.html`, { waitUntil: 'networkidle' });
check('legacy case-study route forwards to current route', page.url().includes('/projects/smartpill/'));
await page.goto(`${origin}/projects/`, { waitUntil: 'networkidle' });
await page.click('.work-row__title a[href*="smartpill"]');
await page.waitForURL('**/projects/smartpill/');
await page.goBack({ waitUntil: 'networkidle' });
check('browser back returns to Projects', page.url().endsWith('/projects/'));
await page.goForward({ waitUntil: 'networkidle' });
check('browser forward reopens the case study', page.url().includes('/projects/smartpill/'));
const invalidProject = await page.request.get(`${origin}/projects/does-not-exist/`);
check('unknown project returns not found', invalidProject.status() === 404);

// Terminal.
await go('lab.html');
await page.fill('#terminal-input', 'whoami');
await page.press('#terminal-input', 'Enter');
await page.waitForTimeout(200);
let output = await page.locator('[data-terminal-output]').innerText();
check('terminal whoami', output.includes('Rohan Kumar'));
await page.fill('#terminal-input', 'cat lurkr');
await page.press('#terminal-input', 'Enter');
await page.waitForTimeout(200);
output = await page.locator('[data-terminal-output]').innerText();
check('terminal cat project', output.includes('Lurkr') && output.includes('Flask'));
await page.fill('#terminal-input', 'help');
await page.press('#terminal-input', 'Enter');
await page.waitForTimeout(200);
output = await page.locator('[data-terminal-output]').innerText();
check('terminal help', output.includes('Available commands'));
await page.fill('#terminal-input', 'open smartpill');
await page.press('#terminal-input', 'Enter');
await page.waitForURL('**/projects/smartpill/', { timeout: 5000 }).catch(() => {});
check('terminal open navigates', page.url().includes('projects/smartpill/'));

// Theme persistence across static routes.
await go('');
const initialTheme = await page.locator('html').getAttribute('data-theme');
const switchedTheme = initialTheme === 'light' ? 'dark' : 'light';
await page.click('[data-theme-toggle]');
check('theme switches', (await page.locator('html').getAttribute('data-theme')) === switchedTheme);
await page.reload({ waitUntil: 'networkidle' });
check('theme preference persists', (await page.locator('html').getAttribute('data-theme')) === switchedTheme);
await page.click('[data-theme-toggle]');

// Contact form validation.
await go('contact.html');
await page.click('[data-contact-form] button[type="submit"]');
await page.waitForTimeout(250);
check('contact form blocks empty submit', (await page.locator('.field.has-error').count()) >= 3);
check('contact form status', (await page.locator('[data-form-status]').innerText()).includes('Check the marked fields'));
await page.fill('#contact-name', 'Test Person');
await page.fill('#contact-email', 'test@example.com');
await page.fill('#contact-message', 'A short test message for the contact form.');
await page.click('[data-contact-form] button[type="submit"]');
await page.waitForTimeout(300);
check('contact form composes mailto', (await page.locator('[data-form-status]').innerText()).includes('Opening your email app'));

// Copy email.
await page.click('[data-copy]');
await page.waitForTimeout(300);
const copied = await page.evaluate(() => navigator.clipboard.readText());
check('copy email writes to clipboard', copied === 'devrohanzes@gmail.com');

// Resources filter.
await go('resources.html');
await page.click('[data-resource-filter="Books"]');
await page.waitForTimeout(200);
check('resource filter shows books', (await page.locator('[data-resource]:not([hidden])').count()) === 5);

// Back to top.
await page.evaluate(() => window.scrollTo(0, 2200));
await page.waitForTimeout(400);
check('back to top appears', await page.locator('[data-to-top]').evaluate((button) => button.classList.contains('is-visible')));
await page.click('[data-to-top]');
await page.waitForTimeout(700);
check('back to top returns to top', (await page.evaluate(() => window.scrollY)) < 40);

// Mobile menu.
await page.setViewportSize({ width: 390, height: 844 });
await go('');
await page.click('[data-open-menu]');
await page.waitForTimeout(300);
check('mobile menu opens', await page.locator('#menu').evaluate((dialog) => dialog.open));
check('mobile menu has pages', (await page.locator('#menu .menu-dialog__nav a').count()) === 10);
await page.click('[data-close-menu]');
await page.waitForTimeout(200);
check('mobile menu closes', !(await page.locator('#menu').evaluate((dialog) => dialog.open)));

// 404.
await page.setViewportSize({ width: 1440, height: 1000 });
await go('404.html');
check('404 has one h1', (await page.locator('h1').count()) === 1);
check('404 is noindex', (await page.locator('meta[name="robots"]').getAttribute('content')).includes('noindex'));

await browser.close();

console.log('');
if (errors.length) {
  console.log('Console / page errors:');
  [...new Set(errors)].forEach((error) => console.log(' - ' + error));
}
console.log(failures.length ? `${failures.length} failures` : 'All functional checks passed.');
if (failures.length || errors.length) process.exitCode = 1;
