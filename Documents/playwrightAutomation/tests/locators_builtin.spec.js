/*

1. page.getByRole() - to locate by explicit and implicit accessibility attributes
2. page.getByText() - to locate by text content
3. page.getByLabel() - to locate a form control by associated label's text 
4. page.getByPlaceholder() - to locate an input by placeholder
5. page.getByAltText() - to locate an element, usually image, by its text attribute
6. page.getByTitle() - to locate an element based on its title attribute
7. page.getByTestId() - to locate an element based on its data-testid attribute

*/

const {test,expect} = require('@playwright/test')

test('locator builtin tests', async({page}) => {
    
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    // 5. page.getByAltText() - to locate an element, usually image, by its text attribute
    await page.waitForSelector("//img[@alt='company-branding']")
    const logo = await page.getByAltText('company-branding')
    await expect(logo).toBeVisible()

    //4. page.getByPlaceholder() - to locate an input by placeholder
    await page.getByPlaceholder('Username').fill('Admin')
    await page.getByPlaceholder('Password').fill('admin123')

    //1. page.getByRole() - to locate by explicit and implicit accessibility attributes
    await page.getByRole('button', {type:'submit'}).click()

    //2. page.getByText() - to locate by text content
    // note : everytime we login, username keeps changing, we need to handle that.
    //await expect(await page.getByText('manda user')).toBeVisible()

    //page.waitForSelector("//p[@class='oxd-userdropdown-name']")
    const name = await page.locator("//p[@class='oxd-userdropdown-name']").textContent()
    console.log(name)
    await expect(page.getByText(name)).toBeVisible()

});