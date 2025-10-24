import {test, expect} from '@playwright/test'

test('Home Page Test', async({page})=> {
    await page.goto('https://demoblaze.com/index.html')

    //Login
    await page.locator('#login2').click()
    await page.locator('#loginusername').fill('kirankk1')
    await page.locator('#loginpassword').fill('Welcome_123')
    await page.locator('//button[normalize-space()="Log in"]').click()
    await expect(page.locator("#logout")).toBeVisible()
})