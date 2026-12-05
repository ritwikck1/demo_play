export class LoginPage {
    constructor(page){
        this.page=page;
        this.username_field=page.locator('//input[@id="user-name"]');
        this.password_field=page.locator('//input[@id="password"]');
        this.loginButton=page.getByRole('button', { name: 'Login' });
    }
    async enterUsername(username)
    {
      await this.username_field.fill(username);
    }
    async givePassword(password)
    {
      await this.password_field.fill(password);
    }
    async clickLogin()
    {
       await this.loginButton.click();
    }
    
}