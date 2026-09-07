class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.locator('input[name="username"]');
    this.password = page.locator('input[name="password"]');
    this.signInButton = page.locator('button[type="submit"]');
    this.forgotPasswordLink = page.getByText('Forgot Password?');
  }

  async goto() {
    await this.page.goto('/#/login');
  }

  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
    await Promise.all([
      this.page.waitForURL(/#\/home\/homepage/, { timeout: 45000 }).catch(() => {}),
      this.signInButton.click(),
    ]);
  }
}

module.exports = { LoginPage };
