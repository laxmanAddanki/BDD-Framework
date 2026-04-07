import page, { Locator, Page } from "@playwright/test"

export class LoginPage {

constructor (private page: Page){}
    
    async navigate(){
        await this.page.goto("https://www.saucedemo.com/")
    }

    async loginCredentials(username: string, password: string ){

        await this.page.locator("#user-name").fill(username);
        await this.page.locator("#password").fill(password);
        await this.page.getByRole('button', {name:'Login'}).click();  
    }
}