import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const out = new URL('../assets/img/projects/', import.meta.url).pathname;
await mkdir(out, { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  deviceScaleFactor: 1,
  colorScheme: 'dark',
});
const page = await context.newPage();

const sites = [
  { slug: 'lurkr', url: 'https://lurkr-bsr.vercel.app/' },
  { slug: 'repoquest', url: 'https://repoquestt.vercel.app/' },
  { slug: 'inkloom', url: 'https://inkloom.art/' },
  { slug: 'genius-idiot', url: 'https://genius-idiot.vercel.app/' },
];

for (const site of sites) {
  try {
    await page.goto(site.url, { waitUntil: 'networkidle', timeout: 45000 });
    await page.waitForTimeout(1800);
    await page.screenshot({
      path: `${out}${site.slug}.jpg`,
      type: 'jpeg',
      quality: 84,
    });
    const title = await page.title();
    const text = (await page.locator('body').innerText()).replace(/\s+/g, ' ').slice(0, 900);
    console.log(`\n=== ${site.slug} ===\nTITLE: ${title}\nTEXT: ${text}`);
  } catch (error) {
    console.error(`${site.slug}: ${error.message}`);
  }
}

// SmartPill: serve the built frontend locally, seed a demo session, screenshot the dashboard.
const smartPillUrl = process.env.SMARTPILL_URL || 'http://127.0.0.1:4181/';
try {
  await page.goto(smartPillUrl, { waitUntil: 'networkidle', timeout: 30000 });
  await page.evaluate(() => {
    const user = {
      id: 'usr_1024',
      _id: 'usr_1024',
      name: 'Rohan',
      email: 'demo@smartpill.app',
      patientId: 'SP-1024',
      role: 'Patient',
      createdAt: '2026-09-24',
    };
    const meds = [
      { id: 'seed_1', name: 'Metformin', dose: '500 mg', time: '08:00', frequency: 'Daily', type: 'Tablet', status: 'Active', startDate: '2026-01-15', prescribedBy: 'Dr. Ananya Roy', instructions: 'Take with breakfast', adherenceStatus: 'Taken' },
      { id: 'seed_2', name: 'Vitamin D3', dose: '1000 IU', time: '13:00', frequency: 'Daily', type: 'Capsule', status: 'Active', startDate: '2026-02-01', prescribedBy: 'General Physician', instructions: 'Take after lunch with water', adherenceStatus: 'Upcoming' },
      { id: 'seed_3', name: 'Atorvastatin', dose: '20 mg', time: '20:30', frequency: 'Daily', type: 'Tablet', status: 'Active', startDate: '2026-01-10', prescribedBy: 'Dr. Ananya Roy', instructions: 'Take before bedtime', adherenceStatus: 'Upcoming' },
      { id: 'seed_4', name: 'Amoxicillin', dose: '500 mg', time: '14:00', frequency: 'Twice Daily', type: 'Capsule', status: 'Completed', startDate: '2025-11-01', endDate: '2025-11-15', prescribedBy: 'ENT Specialist', discontinueReason: 'Complete 14-day antibiotic course finished', instructions: 'Course completed for throat infection', adherenceStatus: 'Taken' },
    ];
    localStorage.setItem('smartpill_user', JSON.stringify(user));
    localStorage.setItem('smartpill_token', 'demo-token');
    localStorage.setItem('smartpill_meds_usr_1024', JSON.stringify(meds));
  });
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(1800);
  await page.screenshot({
    path: `${out}smartpill.jpg`,
    type: 'jpeg',
    quality: 84,
  });
  const title = await page.title();
  const text = (await page.locator('body').innerText()).replace(/\s+/g, ' ').slice(0, 1200);
  console.log(`\n=== smartpill ===\nTITLE: ${title}\nTEXT: ${text}`);
} catch (error) {
  console.error(`smartpill: ${error.message}`);
}

await browser.close();
