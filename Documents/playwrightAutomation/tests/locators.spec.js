import {test, expect} from '@playwright/test'

test('locators', async({page}) => {
    await page.goto('https://demoblaze.com')
    
    // click on login link
    await page.locator('id=login2').click()

    //enter username
    await page.fill('#loginusername','kirankk1')

    //enter password
    await page.fill('#loginpassword', 'Welcome_123')

    //click on login button
    await page.click("button[onclick='logIn()']")

    // verify logout link presence (visible)
    const logoutlink = await page.locator("//a[@id='logout2']")

    await expect(logoutlink).toBeVisible()

    await page.close()

});