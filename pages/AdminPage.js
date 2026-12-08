const { BasePage } = require('./BasePage');

class AdminPage extends BasePage {
  constructor(page) {
    super(page);
    this.adminMenu = page.getByRole('link', { name: 'Admin' });
    this.adminHeading = page.locator('h6').filter({ hasText: 'Admin' });
  }

  async open() {
    await this.adminMenu.click();
    await this.adminHeading.waitFor({ state: 'visible' });
  }

  async openUsers() {
    await this.goto('/web/index.php/admin/viewSystemUsers');
  }
}

module.exports = { AdminPage };
