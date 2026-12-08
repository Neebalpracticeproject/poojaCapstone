const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { PimPage } = require('../pages/PimPage');

test.describe('PIM module', () => {
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.loginAsDefaultUser();
  });

  test('PIM page opens', async ({ page }) => {
    const pim = new PimPage(page);
    await pim.open();
    await expect(pim.pimHeading).toBeVisible();
  });

  test('employee search controls are available', async ({ page }) => {
    const pim = new PimPage(page);
    await pim.open();
    await expect(pim.searchButton).toBeVisible();
  });
});