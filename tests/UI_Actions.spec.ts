import { test, expect, Locator } from "@playwright/test";


test.describe.only('', () => {


    test('Text Box UI Actions', async ({ page }) => {

        await page.goto("https://testautomationpractice.blogspot.com/");


        // 1. TextBox || InputBox
        const userName: Locator = page.locator("#name");
        await expect(userName).toBeVisible();
        await expect(userName).toBeEnabled();
        const maxLength: any = await userName.getAttribute("maxlength");
        expect(maxLength).toBe('15');
        await userName.fill('Yatika');
        const enteredValue: string = await userName.inputValue();
        expect(enteredValue).toBe('Yatika');
        await page.waitForTimeout(2000);

    })


    test('Radio Button Male UI Actions', async ({ page }) => {

        await page.goto("https://testautomationpractice.blogspot.com/");

        const radioBtn: Locator = page.locator("//input[@value='male']");
        await expect(radioBtn).toBeEnabled();
        await expect(radioBtn).toBeVisible();
        expect(await radioBtn.isChecked()).toBe(false);
    })


    test('Radio Button Female UI Actions', async ({ page }) => {

        await page.goto("https://testautomationpractice.blogspot.com/");

        const radioBtn: Locator = page.locator("//input[@value='female']");
        await expect(radioBtn).toBeEnabled();
        await expect(radioBtn).toBeVisible();
        expect(await radioBtn.isChecked()).toBe(false);
    })

    test('checkbox Button UI Actions', async ({ page }) => {

        await page.goto("https://testautomationpractice.blogspot.com/");
        // 1.  select single checkbox

        const WedcheckBox: Locator = page.getByLabel('Wednesday');
        //await expect(WedcheckBox).toBeEnabled();
        //await expect(WedcheckBox).toBeVisible();
        //expect(await WedcheckBox.isChecked()).toBe(false);


        // 2.  select multiple checkbox
        const days: string[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

        const checkboxes: Locator[] = days.map(index => page.getByLabel(index));

        expect(checkboxes.length).toBe(7);

        /*    //3.  select last 3 checkboxes
            for (const checkbox of checkboxes) {
                await checkbox.check();
                await expect(checkbox).toBeChecked();
            }
    
            await page.waitForTimeout(3000);*/


        /*   //4.  select all the checkboxes
           for (const checkbox of checkboxes.slice(-3)) {
               await checkbox.check();
               await expect(checkbox).toBeChecked();
           }
   await page.waitForTimeout(3000);
   */
        //5.  toggle checkboxes : if checked, unchecked; if unchecked, check (fliped the assert)

        /*  for (const checkbox of checkboxes) {
              if (await checkbox.isChecked()) {
  
                  await checkbox.uncheck();
                  await expect(checkbox).not.toBeChecked();
              }
  
              else {
                  await checkbox.check();
                  await expect(checkbox).toBeChecked();
              }
  
                      }*/


        // 6. Select Randomly Checkboxes

        const indexes: number[] = [3, 5, 6];

        for (const i of indexes) {

            await checkboxes[i].check();
            await expect(checkboxes[i]).toBeChecked();

        }
        await page.waitForTimeout(5000);



        // 7. Selecting checkbox based on the label

        const dayName: string = 'Thursday';

        for (const labelName of days) {


            if (labelName.toLowerCase() === dayName.toLowerCase()) {
                const checkBox = page.getByLabel(labelName);
                checkBox.check();
                await expect(checkBox).toBeChecked();

            }
        }



    })





})