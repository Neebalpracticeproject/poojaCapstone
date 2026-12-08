const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { AdminPage } = require('../pages/AdminPage');

test.describe('Admin module', () => {
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.loginAsDefaultUser();
  });

  test('Admin page opens', async ({ page }) => {
    const admin = new AdminPage(page);
    await admin.open();
    await expect(admin.adminHeading).toBeVisible();
  });

  test('Users page can be opened', async ({ page }) => {
    const admin = new AdminPage(page);
    await admin.open();
    await admin.openUsers();
    await expect(page).toHaveURL(/viewSystemUsers/);
  });
});
