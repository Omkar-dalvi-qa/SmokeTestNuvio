const { expect } = require('@playwright/test');

// Shared across every page object: the app is a hash-routed SPA behind one
// shell (sidebar + topbar). Route-specific page objects extend this instead
// of re-implementing "did the page actually load" checks.
class BasePage {
  constructor(page) {
    this.page = page;
    this.breadcrumb = page.locator('text=Home >').first();
  }

  async gotoRoute(href) {
    await this.page.goto(`/${href.replace(/^#?\/?/, '#/')}`);
    await this.page.waitForLoadState('networkidle');
  }

  /** Fails fast on the SPA's own error states, not just a 200 response. */
  async assertLoaded() {
    const body = this.page.locator('body');
    await expect(body).not.toBeEmpty();
    await expect(this.page.locator('text=/Cannot GET|404 Not Found/i')).toHaveCount(0);
  }
}

module.exports = { BasePage };
