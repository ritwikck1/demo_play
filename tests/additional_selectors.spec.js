import {test,expect} from'@playwright/test';
import {PracticePage} from '../pages/practicepage';

test('Additional WebElements',async({browser})=>{
   const context = await browser.newContext();
   const page = await context.newPage();
   const prc=new PracticePage(page);
    
   await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
   await prc.clickondropdownandSelect();
   await prc.navigateToFrameAndClick();
   await prc.clickonParentWindow();

    //await page.pause();
//    await page.locator('//select[@id="dropdown-class-example"]').selectOption({index:1});
//    //await page.screenshot({path: 'screenshot.png'});
//     const frame = page.frameLocator('//iframe[@id="courses-iframe"]');
//     console.log("Inside the frame");
//     await frame.locator('//a[@class="btn btn-theme btn-sm btn-min-block"]').click();
//     //await page.getByText('Mouse Hover').click();
//    await page.locator('//button[contains(text(),"Practice")] ').click();
})