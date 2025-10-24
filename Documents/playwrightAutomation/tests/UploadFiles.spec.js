const {test, expect}=require('@playwright/test')

test('Single File', async({page})=>{

    await page.goto('https://demoqa.com/upload-download')
    await page.waitForSelector("//input[@id='uploadFile']")
    await page.locator("//input[@id='uploadFile']").click()
    await page.waitForTimeout(5000)
    await page.locator('#uploadFile').setInputFiles('tests/uploadFiles/sampleFile.jpeg')
    await page.waitForTimeout(5000)

})

test.only('Multiple Files', async({page})=>{
    await page.goto('https://davidwalsh.name/demo/multiple-file-upload.php')
    await page.locator("#filesToUpload")
        .setInputFiles(['tests/uploadFiles/sampleFile.jpeg',
        'tests/uploadFiles/sampleFile1.jpeg'
    ])

    await page.waitForTimeout(5000)
    expect(await page.locator('#fileList li:nth-child(1)')).toHaveText('sampleFile.jpeg')
    expect(await page.locator('#fileList li:nth-child(2)')).toHaveText('sampleFile1.jpeg')
    await page.waitForTimeout(5000)

    // Removing the files
    await page.locator('#filesToUpload').setInputFiles([])
    await page.waitForTimeout(5000)
    expect(await page.locator('#fileList li:nth-child(1)')).toHaveText('No Files Selected')
    await page.waitForTimeout(5000)

})