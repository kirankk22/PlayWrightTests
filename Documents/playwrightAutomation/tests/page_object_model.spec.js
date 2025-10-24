import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/CartPage';

test('test', async ({ page }) => {
  /* 
  await page.goto('https://demoblaze.com/index.html');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').fill('kirankk1');
  await page.locator('#loginpassword').fill('Welcome_123');
  await page.getByRole('button', { name: 'Log in' }).click();
  */

  //Login
    const login=new LoginPage(page)
    await login.gotoLoginPage()
    await login.login('kirankk1','Welcome_123')
    await page.waitForTimeout(5000)

  //Home
  const home = new HomePage(page)
  await home.addProductToCart("Nexus 6")
  await page.waitForTimeout(5000)
  await home.gotoCart()
  await page.waitForTimeout(5000)

  //Cart
  const cart = new CartPage(page)
  await page.waitForTimeout(5000)
  const status=await cart.checkProductInCart('Nexus 6')
  expect(await status).toBe(true)
});