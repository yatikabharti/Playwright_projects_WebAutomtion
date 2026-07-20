import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {

    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {

        this.page = page;

        this.username = page.locator('#user-name');
        this.password = page.locator('#password');
        this.loginButton = page.locator('#login-button');
        this.errorMessage = page.locator('[data-test="error"]');
    }

    async navigate() {
        await this.page.goto('https://www.saucedemo.com/');
    }

    async login(userName: string, passWord: string) {

        await this.username.fill(userName);
        await this.password.fill(passWord);
        await this.loginButton.click();

    }

    async verifyLoginSuccess() {

        await expect(this.page).toHaveURL(/inventory/);
       

    }

    async verifyErrorMessage(message: string) {

        await expect(this.errorMessage).toHaveText(message);

    }

}