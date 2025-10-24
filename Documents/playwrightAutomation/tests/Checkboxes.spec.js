const {test, expect}=require('@playwright/test')

test('handling checkboxes', async({page}) => {
	await page.goto('https://testautomationpractice.blogspot.com/')

	//clicking on checkbox
	await page.locator("(//input[@id='monday' and @type='checkbox'])").check()

	//verfying checkbox is clicked
	await expect (await page.locator("(//input[@id='monday' and @type='checkbox'])")).toBeChecked();
	await expect (await page.locator("(//input[@id='monday' and @type='checkbox'])").isChecked()).toBeTruthy();

    await expect (await page.locator("(//input[@id='sunday' and @type='checkbox'])").isChecked()).toBeFalsy();
	
    // Handling multiple checkboxes by creating an array
    const checkboxLocators = [
        "(//input[@id='monday' and @type='checkbox'])",
        "(//input[@id='saturday' and @type='checkbox'])",
        "(//input[@id='sunday' and @type='checkbox'])"
    ];

    // This for loop is for selecting the checkboxes
    for(const checkboxElement of checkboxLocators) {
        await page.locator(checkboxElement).check()
    }
    await page.waitForTimeout(2000)

    // This for loop is for unselecting the checkboxes which are already selected
    for(const checkboxElement of checkboxLocators ){
        if(page.locator(checkboxElement).isChecked()){
            await page.locator(checkboxElement).uncheck();
        }
    }

    await page.waitForTimeout(5000)

});