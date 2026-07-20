import { test } from '@playwright/test';
import { LoginPage } from "../pages/loginPage";


test('Valid Login', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login('standard_user', 'secret_sauce');

    await loginPage.verifyLoginSuccess();

});

test('Invalid Login', async ({ page }) => {const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login('admin', '12345');

    await loginPage.verifyErrorMessage(
        'Epic sadface: Username and password do not match any user in this service'
    );


});

    
