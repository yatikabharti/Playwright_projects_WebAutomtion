import { test, expect, Locator } from "@playwright/test";



test.describe('OrangeHRM suite', () => {

    // test block
    test('Orange HRM E2E test', async ({ page }) => {
        await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

        // Login Page
        const UserName: Locator = page.getByPlaceholder('Username');
        await UserName.fill('Admin');

        const UserPassword: Locator = page.getByPlaceholder('Password');
        await UserPassword.fill('admin123');

        const LoginBtn: Locator = page.locator("//button[@type='submit']");
        await LoginBtn.click()


        // find the list of side panel menu
        const sideMenuModule:Locator = await page.locator("//ul[@class='oxd-main-menu']//li");


        const sideMenuModuleCount: any = await sideMenuModule.count()
               await page.waitForTimeout(2000);
        
               console.log("Total Side Menu Module:" + await sideMenuModule.count());

               // print all the module name
const moduleNames:string[]=(await sideMenuModule.allTextContents()).map(text=>text.trim());
console.log(moduleNames);
expect(moduleNames).toContain('PIM');

//click on PIM
await page.getByRole('link', { name: 'PIM' }).click();

// validate URL
await expect(page).toHaveURL(/viewEmployeeList/);



await page.waitForTimeout(2000);
//click on dropdown
await page.locator("form i").nth(2).click();
await page.waitForTimeout(2000);
// capture the values from the dropdown

const dropdownOptions:Locator=page.locator("div[role='listbox'] span");

const count:number= await dropdownOptions.count();
console.log("Total Numbers of dropdwon:"+count);

for(let i=0; i<count; i++){
console.log(await dropdownOptions.nth(i).innerText());
}








console.log('code is working');









      






    })











});

