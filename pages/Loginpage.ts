import { Locator,Page } from "@playwright/test";
export class Loginpage{
    readonly page:Page
    readonly userNameTextbox:Locator
    readonly passwordTextbox:Locator
    readonly loginButton:Locator

    constructor(page:Page){
        this.page=page
        this.userNameTextbox=page.locator('id=user-name')
        this.passwordTextbox=page.locator('id=password')
        this.loginButton=page.locator('id=login-button')
    }
    async openapplication(){
        await this.page.goto("https://www.saucedemo.com/")
}
    async login(username: string, password: string) {
    await this.userNameTextbox.fill(username);
    await this.passwordTextbox.fill(password);
    await this.loginButton.click();
}
}