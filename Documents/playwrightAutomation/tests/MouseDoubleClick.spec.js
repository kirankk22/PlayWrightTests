const {test, expect}=require('@playwright/test')

test('Mouse double click', async({page})=> {

    await page.goto('https://testautomationpractice.blogspot.com/')

    const dblClickBtn=await page.locator("//button[normalize-space()='Copy Text']")

    await dblClickBtn.dblclick()
    await expect(page.locator("#field2")).toHaveValue("Hello World!")

    await page.waitForTimeout(5000)
})