const {test, expect}=require('@playwright/test')

test('handling multile select dropdown', async({page})=> {

    await page.goto('https://testautomationpractice.blogspot.com/')

    //Handling multiple select dropdown using array 
    //await page.selectOption("#colors", ['Blue', 'Red', 'Yellow'])

    //Assertion
    //1. check number of options in dropdown
    //const options = await page.locator("#colors option")
    //await expect(options).toHaveCount(7)

    //2. check number of options in dropdown using javascript array
    //const options = await page.$$('#colors option')
    //console.log("Number of options :", options.length)
    //await expect(options.length).toBe(7)

    //3. check the presence of the value in dropdown
    const content = await page.locator('#colors').textContent()
    //await expect(content.includes('Blue')).toBeTruthy()
    await expect(content.includes('Black')).toBeFalsy()
    await page.waitForTimeout(5000)
})