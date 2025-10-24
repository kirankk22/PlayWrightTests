const {test, expect}=require('@playwright/test')

test('inputbox assertions', async({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/')


    await expect (await page.locator("//input[@id='name']")).toBeEmpty
    await expect (await page.locator("//input[@id='name']")).toBeEditable
    await expect (await page.locator("//input[@id='name']")).toBeVisible
    await expect (await page.locator("//input[@id='name']")).toBeEnabled

    await page.locator("//input[@id='name']").fill("kiran");
    await page.waitForTimeout(5000) //pausing code

});