import { Page,Locator, expect } from "@playwright/test";

export class LoginPageOrangeHRM{

readonly page: Page;
readonly username: Locator;
readonly password: Locator;
readonly loginbtn: Locator;

constructor(page:Page){
this.page=page;
this.username=page.getByPlaceholder('Username');
this.password=page.getByPlaceholder('Password');
this.loginbtn=page.locator("//button[@type='submit']");

}

async navigate(){
await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

}


async login(userName:string, passWord:string){

    await this.username.fill("Admin");
    await this.password.fill("admin123");
    await this.loginbtn.click();


}

}