export class PracticePage{
    constructor(page)
    {
        this.page=page;
        this.practicetext=page.locator('//button[contains(text(),"Practice")] ')
        this.dropdown=page.locator('//select[@id="dropdown-class-example"]')
        this.frame=page.frameLocator('//iframe[@id="courses-iframe"]')
    }
    async clickondropdownandSelect()
    {
        await this.dropdown.selectOption('Option2')
    }

    async navigateToFrameAndClick()
    {
        await this.frame.locator('//a[@class="btn btn-theme btn-sm btn-min-block"]').click();
    }
    async clickonParentWindow()
    {
        await this.practicetext.click();
    }
}