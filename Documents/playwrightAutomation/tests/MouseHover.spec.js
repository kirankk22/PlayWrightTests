const {test, expect}=require('@playwright/test')

test('Mouse hover actions', async({page})=> {

    await page.goto('https://demoqa.com/menu/')

    const menuItem2=await page.locator("//a[normalize-space(text())='Main Item 2']")
    const submenuItem1=await page.locator("(//a[normalize-space(text())='Sub Item'])[1]")

    await menuItem2.hover()
    await submenuItem1.hover()

    await page.waitForTimeout(5000)

})