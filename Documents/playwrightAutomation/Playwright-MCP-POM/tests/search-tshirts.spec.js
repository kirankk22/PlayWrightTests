// search-tshirts.spec.js
// Example Playwright test using the POM classes

const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { SearchResultsPage } = require('../pages/SearchResultsPage');

test('Search for T-shirts and verify product', async ({ page }) => {
  const homePage = new HomePage(page);
  const searchResultsPage = new SearchResultsPage(page);

  await homePage.goto();
  await homePage.searchFor('T-shirts');

  const isVisible = await searchResultsPage.isProductVisible('Faded Short Sleeve T-shirts');
  expect(isVisible).toBeTruthy();
});
