const {test, expect}=require('@playwright/test')

test('Keyboard actions', async({page})=> {

    await page.goto('https://gotranscript.com/text-compare')

    await page.locator("//textarea[@placeholder='Paste one version of the text here.']").fill("Welcome to selenium")

    // Select text - Ctrl + A
    await page.keyboard.press('Meta+A')

    // Copy - Ctrl + C
    await page.keyboard.press('Meta+C')

    // Tab
    await page.keyboard.down('Tab')
    await page.keyboard.up('Tab')

    // Paste - Ctrl + V
    await page.keyboard.press('Meta+V')

    await page.waitForTimeout(5000)

})