const {test, expect}=require('@playwright/test')

test('Mouse Drag and Drop', async({page})=> {

    await page.goto('https://testautomationpractice.blogspot.com/')

    const src = await page.locator("//p[normalize-space()='Drag me to my target']")
    const tar = await page.locator("//div[@id='droppable']")

    //await page.dragAndDrop({source: src, target: tar})

    //Approach 1 - using mouse actions
    /*
    await src.hover()
    await page.mouse.down()

    await tar.hover()
    await page.mouse.up()
    */
    
    // Approach 2 - dragTo
    await src.dragTo(tar)

    await page.waitForTimeout(5000)

})