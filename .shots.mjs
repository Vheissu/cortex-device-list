import { chromium } from '@playwright/test';
const out = process.argv[2];
const b = await chromium.launch();
const shots = [
  ['desktop', '/', {width:1440,height:900}, false],
  ['desktop-scrolled', '/', {width:1440,height:900}, 'scroll'],
  ['desktop-coros', '/coros/', {width:1440,height:900}, false],
  ['desktop-dark-amps', '/amps/', {width:1440,height:900}, 'dark'],
  ['desktop-empty', '/plugins/', {width:1440,height:900}, 'empty'],
  ['desktop-modal', '/amps/', {width:1440,height:900}, 'modal'],
  ['mobile', '/', {width:390,height:844}, false],
  ['mobile-scrolled', '/effects/', {width:390,height:844}, 'scroll'],
];
for (const [name, path, vp, mode] of shots) {
  const p = await b.newPage({ viewport: vp, deviceScaleFactor: 1 });
  if (mode === 'dark') await p.addInitScript(() => localStorage.setItem('cortex-theme','dark'));
  await p.goto('http://localhost:9000' + path); await p.waitForSelector('tbody tr');
  await p.evaluate(() => document.fonts.ready);
  if (mode === 'scroll') await p.mouse.wheel(0, 1400);
  if (mode === 'empty') await p.getByPlaceholder('Device name or real gear').fill('zzzz');
  if (mode === 'modal') await p.getByRole('button', { name: 'Rols Jazz CH120' }).click();
  await p.waitForTimeout(400);
  await p.screenshot({ path: `${out}/${name}.png` });
  await p.close();
}
await b.close();
