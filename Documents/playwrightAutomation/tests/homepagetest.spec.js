
const { test, expect } = require('@playwright/test');

test('homepage has title', async ({page}) => {

   await page.goto('https://demoblaze.com');

    const pageTitle = await page.title();
    console.log('Page title is : ', pageTitle);

    // verify the page title
    await expect(page).toHaveTitle('STORE');

    const pageURL = page.url();
    console.log('Page URL is : ', pageURL);

    await expect(page).toHaveURL('https://demoblaze.com');

     page.close();
});


