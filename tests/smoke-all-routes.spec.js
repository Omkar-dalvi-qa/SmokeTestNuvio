const { test } = require('@playwright/test');
const { BasePage } = require('../pages/BasePage');
const routes = require('../data/routes.json');

for (const route of routes) {
  test(`loads: ${route.text} (${route.href})`, async ({ page }) => {
    const base = new BasePage(page);
    await base.gotoRoute(route.href);
    await base.assertLoaded();
  });
}
