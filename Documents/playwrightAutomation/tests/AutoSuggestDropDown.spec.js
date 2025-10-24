const {test, expect}=require('@playwright/test')

test('Auto suggest dropdown', async({page}) => {

    await page.goto('https://www.google.com/')
    
    await page.locator("//textarea[@id='APjFqb']").fill("Selenium")
    await page.waitForSelector("//li[contains(@class,'sbct')]//div[@role='option']")

    const googleSearchOptions = await page.$$("//li[contains(@class,'sbct')]//div[@role='option']")

    for(let option of googleSearchOptions){
        const value=await option.textContent()
        //console.log(value)
        if(value.includes('selenium interview questions for experienced')){
            await option.click()
            break
        }
    }

    await page.waitForTimeout(5000)
})