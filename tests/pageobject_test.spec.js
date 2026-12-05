import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginpage';

test('Page Object Test', async ({ page }) => {
    const lp=new LoginPage(page);
    await page.goto('https://www.saucedemo.com/')
   await lp.enterUsername('standard_user');
   await lp.givePassword('secret_sauce');
   await lp.clickLogin();

    //await page.pause()
    // await page.locator('[data-test="username"]').fill('standard_user');
    // await page.locator('[data-test="password"]').fill('secret_sauce');
    // await page.locator('[data-test="login-button"]').click();
    // await page.getByRole('button', { name: 'Open Menu' }).click();
    // await page.locator('[data-test="logout-sidebar-link"]').click();
})
