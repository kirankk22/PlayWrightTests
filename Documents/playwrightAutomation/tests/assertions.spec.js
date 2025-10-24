/*

1. expect(page).toHaveURL() - Page has URL
2. expect(page).toHaveTitle() - Page has title
3. expect(locator).toBeVisible() - Element is visible
4. expect(locator).toBeEnabled() - Control is enabled
   expect(locator).toBeDisabled() - Element is disabled
5. expect(locator).toBeChecked() - Radio/Checkbox is checked
6. expect(locator).toHaveAttribute() - Element has attribute
7. expect(locator).toHaveText() - Element matches text
8. expect(locator).toContainsText() - Element contains text
9. expect(locator).toHaveValue(value) - Input has a value
10. expect(locator).toHaveCount() - List of elements has given length

*/


const {test, expect}=require('@playwright/test')

test('Assertions test', async({page}) => {

    await page.goto('https://demo.nopcommerce.com/register')

    //1. expect(page).toHaveURL() - Page has URL
    await expect(page).toHaveURL('https://demo.nopcommerce.com/register')

    //2. expect(page).toHaveTitle() - Page has title
	 await expect(page).toHaveTitle('nopCommerce demo store. Register')

	 //3. expect(locator).toBeVisible() - Element is visible
	 const logoelement = await page.locator("img[alt='nopCommerce demo store']")
	 await expect(logoelement).toBeVisible()

	 //4. expect(locator).toBeEnabled() - Control is enabled
	 const searchStoreBox = await page.locator('#small-searchterms')
	 await expect(searchStoreBox).toBeEnabled()

     //5. expect(locator).toBeChecked() - Radio/Checkbox is checked

     // Radio button
     const maleradiobutton = await page.locator('#gender-male')
     await maleradiobutton.click()
     await expect(maleradiobutton).toBeChecked()

     // Checkbox
     const newletterCheckbox = await page.locator('#Newsletter')
     await expect(newletterCheckbox).toBeChecked()

     //6. expect(locator).toHaveAttribute() - Element has attribute
     const registerbutton = await page.locator('#register-button')
     await expect(registerbutton).toHaveAttribute('type', 'submit')

    //7. expect(locator).toHaveText() - Element matches text
    await expect(await page.locator("div[class='page-title'] h1")).toHaveText('Register') // full text

    //8. expect(locator).toContainsText() - Element contains text
    await expect(await page.locator("div[class='page-title'] h1")).toContainText('Reg') // partial text

    //9. expect(locator).toHaveValue(value) - Input has a value
    const emailinput = await page.locator('#Email')
    await emailinput.fill('kiran@demo.com')
    await expect(emailinput).toHaveValue('kiran@demo.com')

    //10. expect(locator).toHaveCount() - List of elements has given length
    //const options = await page.locator('select[name="DateOfBirthMonth"] option')
    //await expect(options).toHaveCount(13)
});