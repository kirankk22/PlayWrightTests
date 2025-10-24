const {test, expect}=require('@playwright/test')

test('Alert with OK', async({page})=> {

    await page.goto('https://testautomationpractice.blogspot.com/')

    //Enabling dialog window handler
    page.on('dialog', async dialog => {
        await expect(dialog.type()).toContain('alert')
        await expect(dialog.message()).toContain('I am an alert box!')
        await dialog.accept()
    })

    await page.locator("//button[@id='alertBtn']").click()
    await page.waitForTimeout(5000)
})

test.skip('Confirmation dialog alert with OK and Cancel', async({page})=> {

    await page.goto('https://testautomationpractice.blogspot.com/')

    //Enabling dialog window handler
    page.on('dialog', async dialog => {
        await expect(dialog.type()).toContain('confirm')
        await expect(dialog.message()).toContain('Press a button!')
        await dialog.accept()
    })

    await page.locator("//button[@id='confirmBtn']").click()
    await expect(page.locator("//p[@id='demo']")).toHaveText('You pressed OK!')
    await page.waitForTimeout(5000)
})

test.skip('Prompt dialog alert', async({page})=> {

    await page.goto('https://testautomationpractice.blogspot.com/')

    //Enabling dialog window handler
    page.on('dialog', async dialog => {
        await expect(dialog.type()).toContain('prompt')
        await expect(dialog.message()).toContain('Please enter your name:')
        await expect(dialog.defaultValue()).toContain('Harry Potter')
        await dialog.accept('Kiran')
    })

    await page.locator("//button[@id='promptBtn']").click()
    await expect(page.locator("//p[@id='demo']")).toHaveText('Hello Kiran! How are you today?')
    await page.waitForTimeout(5000)
})