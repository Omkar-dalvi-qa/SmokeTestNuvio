const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test.use({ storageState: { cookies: [], origins: [] } }); // run logged-out

test('valid credentials reach the homepage', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login(process.env.DASHBOARD_USERNAME, process.env.DASHBOARD_PASSWORD);
  await page.waitForURL(/#\/home\/homepage/);
  await expect(page).toHaveURL(/#\/home\/homepage/);
});

test('invalid credentials stay on login', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('not-a-real-user', 'wrong-password');
  await page.waitForURL(/#\/home\/homepage/);
  await expect(page).toHaveURL(/#\/login/);
});
