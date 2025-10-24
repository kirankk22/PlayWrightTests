const {test, expect}=require('@playwright/test');
const { stat } = require('fs');

test('handling dropdowns', async({page}) => {

    await page.goto('https://testautomationpractice.blogspot.com/')
    
    // Handling dropdown multiple ways
    // await page.locator("//select[@id='country']").selectOption({label:'India'}); //label or visible text
    // await page.locator("//select[@id='country']").selectOption('India'); // visible text
    // await page.locator("//select[@id='country']").selectOption({value:'uk'}); // by using value
    // await page.locator("//select[@id='country']").selectOption({index:1}); // by using index 
    // await page.selectOption("//select[@id='country']", 'India'); // by using shortcut from page object
    
    // Assertions
    // 1. to check number of options in dropdown - Approach1
    //const options = await page.locator('#country option')
    //await expect(options).toHaveCount(10)

    // 2. to check number of options in dropdown - Approach2 using array
    //const options = await page.$$('#country option')
    //console.log("Total : ", options.length)
    //await expect(options.length).toBe(10);
    
    // 3. to check presence of value in the dropdown - Approach1
    //const content = await page.locator('#country').textContent()
    //await expect(content.includes('India')).toBeTruthy()
    
    // 4. to check presence of value in the dropdown - Approach2 using looping
    /* const options = await page.$$('#country option')
    let status = false

    for(const option of options){
        //console.log(await option.textContent())

        let value = await option.textContent()
        if(value.includes('France')){
            status = true
            break
        }
    }
    expect(status).toBeTruthy
    */

    // 5. select option from the dropdown using loop
    const options = await page.$$('#country option')
    
    for(const option of options){
        let label = await option.textContent()
        if(label.includes('India')){
            const value = await option.getAttribute('value');
            await page.selectOption("#country", value);
            break;
        }
    }
    
    await page.waitForTimeout(5000);
});