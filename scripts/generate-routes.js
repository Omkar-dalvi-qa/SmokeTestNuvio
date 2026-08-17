// Regenerates data/routes.json from the live sidebar. Run this after the
// dashboard's menu structure changes so smoke-all-routes.spec.js stays current.
require('dotenv').config();
const { chromium } = require('playwright');
const fs = require('fs');

const BASE_URL = 'https://cinemacity-dashboard.nuviotech.co/';
const TOP_LEVEL_LABELS = [
  'User Management', 'Exhibitor Management', 'Distributors', 'Masters',
  'Food & Beverages', 'Reports', 'Marketing', 'My Cinemas', 'MACCS',
  'List of Pages', 'Pop Up Pages', 'Qr Code', 'Budget Tracker',
];

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(`${BASE_URL}#/login`, { waitUntil: 'networkidle' });
  await page.fill('input[name="username"]', process.env.DASHBOARD_USERNAME);
  await page.fill('input[name="password"]', process.env.DASHBOARD_PASSWORD);
  await Promise.all([
    page.waitForURL(/#\/home\/homepage/),
    page.click('button[type="submit"]'),
  ]);

  const seen = new Map();
  for (const label of TOP_LEVEL_LABELS) {
    await page.locator(`text="${label}"`).first().click();
    await page.waitForTimeout(300);
    const links = await page.$$eval('a', els =>
      els.map(e => ({ text: e.innerText.trim(), href: e.getAttribute('href') }))
         .filter(x => x.text && x.href && x.href.startsWith('#'))
    );
    for (const link of links) {
      if (!seen.has(link.href)) seen.set(link.href, { text: link.text, href: link.href, firstSeenUnder: label });
    }
  }

  fs.writeFileSync('data/routes.json', JSON.stringify([...seen.values()], null, 2));
  console.log(`Wrote ${seen.size} routes to data/routes.json`);
  await browser.close();
})();
