import { test, expect, Locator } from "@playwright/test";



test.describe('OrangeHRM suite', () => {

    // test block
    test('Orange HRM E2E test', async ({ page }) => {
        await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
        await page.waitForLoadState();



        // Login Page
        const UserName: Locator = page.getByPlaceholder('Username');
              await expect(UserName).toBeVisible();
await UserName.fill("Admin");

        const UserPassword: Locator = page.getByPlaceholder('Password');
        await expect(UserPassword).toBeVisible();
        await UserPassword.fill('admin123');

    const loginBtn = page.getByRole('button', { name: 'Login' });
await loginBtn.click();


        // find the list of side panel menu
        const sideMenuModule:Locator = page.locator("//ul[@class='oxd-main-menu']//li");
        await page.waitForTimeout(2000);
     
 
await expect(sideMenuModule.first()).toBeVisible();
          
        
               console.log("Total Side Menu Module:" + await sideMenuModule.count());

               // print all the module name
const moduleNames:string[]=(await sideMenuModule.allTextContents()).map(text=>text.trim());
console.log(moduleNames);
 await page.waitForTimeout(2000);
expect(moduleNames).toContain('PIM');

//click on PIM
await page.getByRole('link', { name: 'PIM' }).click();

await expect(page).toHaveURL(/viewEmployeeList/);

await expect(
    page.getByRole('heading', { name: 'PIM' })
).toBeVisible();



// Click on the Employee Status dropdown
await page.locator("form i").nth(2).click();

// Locate dropdown options
const dropdownOptions = page.locator("div[role='listbox'] span");

// Wait until the dropdown is displayed
await expect(dropdownOptions.first()).toBeVisible();

// Get total options
const count = await dropdownOptions.count();

console.log(`Total Number of Dropdown Options: ${count}`);

// Print all options
for (let i = 0; i < count; i++) {
    const option = await dropdownOptions.nth(i).innerText();
    console.log(option.trim());
}


console.log('code is working');









      






    })











});

