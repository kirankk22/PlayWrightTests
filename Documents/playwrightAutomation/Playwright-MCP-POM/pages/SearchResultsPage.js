// SearchResultsPage.js
// Page Object for the search results page

class SearchResultsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.productNames = page.locator('.product_list .product-name');
  }

  async isProductVisible(productName) {
    // Returns true if a product with the given name is visible in the results
    return await this.productNames.filter({ hasText: productName }).first().isVisible();
  }
}

module.exports = { SearchResultsPage };
