const {test, expect}=require('@playwright/test')

test('Handle frames', async({page})=> {

    await page.goto('https://ui.vision/demo/webtest/frames/')

    // total frames available on page
    const totalFrames = await page.frames()
    console.log("Total frames on page : ", totalFrames.length)

    // approach-1 : using name or url
    // const var = await page.frame('name') // if present
    //const frame1 = await page.frame({url: "https://ui.vision/demo/webtest/frames/frame_1.html"})
    //frame1.fill("//input[@name='mytext1']", "Hello")

    // approach-2 : using framelocator
    const inputbox1 = await page.frameLocator("frame[src='frame_1.html']").locator("//input[@name='mytext1']")
    await inputbox1.fill("Hello")
    
    await page.waitForTimeout(5000)
})