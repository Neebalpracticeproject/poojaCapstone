const { BasePage } = require('./BasePage');
const config = require('../config/config');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.usernameInput = page.locator('input[name="username"]');
    this.passwordInput = page.locator('input[name="password"]');
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  async open() {
    await this.goto('/web/index.php/auth/login');
  }

  async loginAsDefaultUser() {
    await this.usernameInput.fill(config.username);
    await this.passwordInput.fill(config.password);
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };