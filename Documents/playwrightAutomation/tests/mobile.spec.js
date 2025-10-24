import { test, expect, devices } from '@playwright/test';

test.use({
  ...devices['Pixel 4'],
});

test('test', async ({ page }) => {
  await page.goto('https://www.google.com/?gws_rd=ssl');
});