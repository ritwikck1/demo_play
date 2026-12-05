import { test, expect } from '@playwright/test';

test('my test', async ({ page }) => {
  // Your test code here
  await page.goto('https://www.google.com/');
  await expect(page).toHaveTitle('Google')
});