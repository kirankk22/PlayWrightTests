import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demoblaze.com/index.html');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').click();
  await page.locator('#loginusername').fill('Admin');
  await page.locator('#loginusername').press('Tab');
  await page.locator('#loginpassword').fill('admin123');
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.locator('#loginusername').click();
  await page.locator('#loginusername').press('ControlOrMeta+Shift+ArrowLeft');
  await page.locator('#loginusername').fill('kirankk1');
  await page.locator('#loginusername').press('Tab');
  await page.locator('#loginpassword').fill('Welcome_123');
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.getByRole('link', { name: 'Log out' }).click();
});