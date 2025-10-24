// HomePage.js
// Page Object for the main page

class HomePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.searchInput = page.locator('#search_query_top');
    this.searchButton = page.locator('button[name="submit_search"]');
  }

  async goto() {
    await this.page.goto('http://www.automationpractice.pl/index.php');
  }

  async searchFor(query) {
    await this.searchInput.fill(query);
    await this.searchButton.click();
  }
}

module.exports = { HomePage };
