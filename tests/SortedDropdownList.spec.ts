import { test, expect, Locator } from "@playwright/test";
test.describe(() => {

    test('Sorted Drodown List', async ({ page }) => {


        await page.goto("https://testautomationpractice.blogspot.com/");

        const dropdownList: Locator = page.locator("#animals>option");
        //const dropdownList:Locator=page.locator("#searchDropdownBox>option")

        // console.log(await dropdownList.allTextContents());

        const dropdownOption: string[] = (await dropdownList.allTextContents()).map(text => text.trim());
        console.log(dropdownOption);
    })



    test('', async ({ page }) => {
        await page.goto("https://www.amazon.in/")
        const AmazondropdownList: Locator = page.locator("#searchDropdownBox>option")
        await page.waitForTimeout(5000);

        const dropdownOptionText: string[] = (await AmazondropdownList.allTextContents()).map(text => text.trim());

// compare orignal List and sorted list equal or not

        const orignalList: string[] = [...dropdownOptionText];
        const sortedList: string[] = [...dropdownOptionText].sort();


        console.log(orignalList);
        console.log(sortedList);
      // expect(orignalList).toEqual(sortedList);

    })










})

