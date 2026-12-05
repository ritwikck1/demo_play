import {test,expect} from '@playwright/test';

test('Handling multiple windows', async ({ page,context }) => {
    await page.goto('https://vinothqaacademy.com/multiple-windows/');
    //const newpage=page.waitForEvent('popup')
    const[newpage]=await Promise.all([context.waitForEvent('page'),page.locator("//button[@name='newbrowserwindow123']").click()])
    //await page.locator('//button[@name="newbrowserwindow123"]').click();
    await newpage.waitForLoadState();
    await newpage.locator('//input[@id="nameInput"]').fill('Vijay')
    await expect(page.locator('//div[@class="elementor-widget-container"]/child::h2')).toHaveText('Multiple Windows');

} )