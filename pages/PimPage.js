const { BasePage } = require('./BasePage');

class PimPage extends BasePage {
  constructor(page) {
    super(page);
    this.pimMenu = page.getByRole('link', { name: 'PIM' });
    this.pimHeading = page.locator('h6').filter({ hasText: 'PIM' });
    this.employeeName = page.locator('input[placeholder="Type for hints..."]').first();
    this.searchButton = page.getByRole('button', { name: 'Search' });
  }

  async open() {
    await this.pimMenu.click();
    await this.pimHeading.waitFor({ state: 'visible' });
  }

  async searchEmployee(name) {
    await this.employeeName.fill(name);
    await this.searchButton.click();
  }
}

module.exports = { PimPage };