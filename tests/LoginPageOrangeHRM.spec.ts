import {test} from '@playwright/test'
import { LoginPageOrangeHRM } from '../pages/LoginPageOrangeHRM'



test("Login with correct creds", async({page})=>{

    const loginPage =new LoginPageOrangeHRM(page);

    await loginPage.navigate();
    await loginPage.login('Admin','admin123');




})

test("Login with incorrect creds", async({page})=>{

    const loginPage =new LoginPageOrangeHRM(page);

    await loginPage.navigate();
    await loginPage.login('Admin','admin1');




})