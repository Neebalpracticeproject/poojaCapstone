const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { DashboardPage } = require('../pages/DashboardPage');

test.describe('Dashboard module', () => {
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.loginAsDefaultUser();
  });

  test('dashboard is displayed after login', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.open();
    await expect(dashboard.dashboardHeading).toBeVisible();
    await expect(page).toHaveURL(/dashboard/);
  });

  test('profile menu is visible', async ({ page }) => {
    const dashboard = new DashboardPage(page);
    await dashboard.open();
    await expect(dashboard.profileMenu).toBeVisible();
  });
});
