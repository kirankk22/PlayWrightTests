const {test, expect} = require('@playwright/test')

test('soft assertions', async({page}) => {

await page.goto('https://demoblaze.com/index.html')

// Hard assertions
/* await expect(page).toHaveTitle('STORE123');
await expect(page).toHaveURL('https://demoblaze.com/index.html')
await expect(page.locator('#nava')).toBeVisible() 
*/


// Soft assertions
await expect.soft(page).toHaveTitle('STORE123');
await expect.soft(page).toHaveURL('https://demoblaze.com/index.html')
await expect.soft(page.locator('#nava')).toBeVisible()

});