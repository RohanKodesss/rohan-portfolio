import { chromium } from 'playwright';

const out = new URL('../assets/img/projects/', import.meta.url).pathname;
const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  deviceScaleFactor: 1,
  colorScheme: 'dark',
});
const page = await context.newPage();

await page.route('**/api/**', (route) => route.abort());

await page.addInitScript(() => {
  const user = {
    id: 'usr_1024',
    _id: 'usr_1024',
    fullName: 'Rohan Kumar',
    name: 'Rohan Kumar',
    username: 'rohan',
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

await page.goto(process.env.SMARTPILL_URL || 'http://127.0.0.1:4181/', {
  waitUntil: 'networkidle',
  timeout: 30000,
});
await page.waitForTimeout(2200);
await page.screenshot({ path: `${out}smartpill.jpg`, type: 'jpeg', quality: 84 });
console.log('TITLE:', await page.title());
console.log((await page.locator('body').innerText()).replace(/\s+/g, ' ').slice(0, 1200));
await browser.close();
