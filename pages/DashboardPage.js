const { BasePage } = require('./BasePage');

class DashboardPage extends BasePage {
  constructor(page) {
    super(page);
    this.dashboardHeading = page.locator('h6').filter({ hasText: 'Dashboard' });
    this.profileMenu = page.locator('.oxd-userdropdown-tab');
  }

  async open() {
    await this.goto('/web/index.php/dashboard/index');
  }
}

module.exports = { DashboardPage };
