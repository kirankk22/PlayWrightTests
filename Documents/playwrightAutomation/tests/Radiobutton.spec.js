const {test, expect}=require('@playwright/test')

test('handling radiobutton assertions', async({page}) => {

	await page.goto('https://testautomationpractice.blogspot.com/')

    


	// clicking on male radio button
    await page.locator("//input[@id='male']").check();

	// validations on radio button
	await expect (await page.locator("//input[@id='male']")).toBeChecked();
	await expect(await page.locator("//input[@id='male']").isChecked()).toBeTruthy; //male

	// validation on female radio button
	//await expect(await page.locator("//input[@id='female']")).toBeFalsy; //female
    await expect(await page.locator("//input[@id='female']").isChecked()).toBeFalsy
	
	await page.waitForTimeout(5000);

});