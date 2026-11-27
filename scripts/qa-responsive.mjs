import { chromium } from 'playwright';

const origin = process.env.ORIGIN || 'http://127.0.0.1:4321';
const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
const routes = [
  '', 'projects/', 'projects/ghost-data/', 'projects/smartpill/',
  'projects/lurkr/', 'projects/repoquest/', 'projects/inkloom/', 'projects/billnest/',
  'about.html', 'expertise.html', 'journey.html', 'lab.html', 'journal.html',
  'journal/evidence-over-claims.html', 'journal/interface-is-architecture.html',
  'journal/small-tools-sharp-edges.html', 'resources.html', 'now.html',
  'contact.html', 'resume.html', '404.html'
];
const pages = process.env.QA_ROUTES ? process.env.QA_ROUTES.split(',') : routes;

const browser = await chromium.launch();
const page = await browser.newPage();
const failures = [];
const errors = [];
await page.route('**/api/analytics*', (route) => {
  const action = new URL(route.request().url()).searchParams.get('action');
  return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(action === 'session' ? { authenticated: true } : { error: 'setup_required' }) });
});
page.on('pageerror', (error) => errors.push(error.message));
page.on('console', (message) => {
  if (message.type() === 'error') errors.push(message.text());
});

for (const theme of ['dark', 'light']) {
  await page.goto(`${origin}/`, { waitUntil: 'domcontentloaded' });
  await page.evaluate((value) => localStorage.setItem('rz-theme', value), theme);
  for (const route of pages) {
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      const response = await page.goto(`${origin}/${route}`, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      const dimensions = await page.evaluate(() => {
        const viewport = document.documentElement.clientWidth;
        const describe = (element) => ({
          tag: element.tagName.toLowerCase(),
          className: typeof element.className === 'string' ? element.className : '',
          right: Math.round(element.getBoundingClientRect().right),
          left: Math.round(element.getBoundingClientRect().left),
          width: Math.round(element.getBoundingClientRect().width),
          grid: getComputedStyle(element).gridTemplateColumns
        });
        const overflow = [...document.body.querySelectorAll('*')]
          .map((element) => ({
            ...describe(element),
            ancestors: [element.parentElement, element.parentElement?.parentElement, element.parentElement?.parentElement?.parentElement]
              .filter(Boolean).map(describe)
          }))
          .filter((element) => element.right > viewport + 1 || element.left < -1)
          .slice(0, 5);
        return {
          viewport,
          theme: document.documentElement.getAttribute('data-theme'),
          document: document.documentElement.scrollWidth,
          body: document.body.scrollWidth,
          overflow
        };
      });
      if (!response?.ok()) failures.push(`${theme} ${route || '/'} at ${width}px: HTTP ${response?.status()}`);
      if (dimensions.theme !== theme) failures.push(`${route || '/'} at ${width}px: theme was ${dimensions.theme}, expected ${theme}`);
      if (dimensions.document > dimensions.viewport || dimensions.body > dimensions.viewport) {
        failures.push(`${theme} ${route || '/'} at ${width}px: overflow ${JSON.stringify(dimensions)}`);
      }
    }
  }
}

await browser.close();
console.log(`Checked ${pages.length} target routes in both themes at ${widths.length} widths (${pages.length * widths.length * 2} layouts).`);
if (failures.length) console.log(failures.join('\n'));
if (errors.length) console.log(`Browser errors:\n${[...new Set(errors)].join('\n')}`);
if (failures.length || errors.length) process.exitCode = 1;
else console.log('No horizontal overflow or browser errors.');
