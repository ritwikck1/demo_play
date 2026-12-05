import { test, expect } from '@playwright/test';

test('Demo Login', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await expect(page).toHaveTitle('OrangeHRM')
    //await page.pause()
    //await page.getByRole('textbox', { name: 'Username' }).press('CapsLock');
    //await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
    await page.locator('//input[@name="username"]').fill('Admin');
    //await page.getByRole('textbox', { name: 'Password' }).click();
    //await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
    await page.locator('//input[@name="password"]').fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.getByRole('listitem').filter({ hasText: 'John Doe' }).locator('i').click();
    await page.getByRole('menuitem', { name: 'Logout' }).click();
    await page.close();
})
