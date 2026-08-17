const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

const authFile = 'playwright/.auth/user.json';

test('authenticate', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(process.env.DASHBOARD_USERNAME, process.env.DASHBOARD_PASSWORD);
  await page.waitForURL(/#\/home\/homepage/);
  await page.context().storageState({ path: authFile });
});
