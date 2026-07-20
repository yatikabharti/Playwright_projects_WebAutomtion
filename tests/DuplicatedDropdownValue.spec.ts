import { test, expect, Locator } from "@playwright/test";
test.describe(() => {



    test('Found Duplicated Values from the dropdown', async ({ page }) => {

        await page.goto("https://testautomationpractice.blogspot.com/");

        const AmazondropdownList: Locator = page.locator("#colors>option")
        await page.waitForTimeout(5000);

        const dropdownOptionText: string[] =
            (await AmazondropdownList.allTextContents()).map(text => text.trim());

        const myset = new Set<string>;
        const duplicate: string[] = [];


        for (const value of dropdownOptionText) {

            if (myset.has(value)) {
                duplicate.push(value);

            }
            else {

                myset.add(value);
            }
        }

        console.log(duplicate);

        // condition for checking duplicate values found
        if (duplicate.length > 0) {
            console.log("duplicate found");
        }
        else {
            console.log("duplicate not found");
        }


    })


    test('Not Found Duplicated Values from the dropdown', async ({ page }) => {

        await page.goto("https://www.amazon.in/");

        const AmazondropdownList: Locator = page.locator("#searchDropdownBox>option")
        await page.waitForTimeout(5000);

        const dropdownOptionText: string[] =
            (await AmazondropdownList.allTextContents()).map(text => text.trim());

        const myset = new Set<string>;
        const duplicate: string[] = [];


        for (const value of dropdownOptionText) {

            if (myset.has(value)) {
                duplicate.push(value);

            }
            else {

                myset.add(value);
            }
        }

        console.log(duplicate);

        // condition for checking duplicate values found
        if (duplicate.length > 0) {
            console.log("duplicate found");
        }
        else {
            console.log("duplicate not found");
        }


    })

    test('Test Assessment', async ({ page }) => {
        await page.goto("https://bstackdemo.com/");
       await page.locator("select").selectOption({ label: 'Lowest to highest' });
const allProductList:Locator= page.locator("//div[@class='shelf-container']//child::div[@class='shelf-item']");
await expect(allProductList.first()).toBeVisible();
const productName:string[]=(await allProductList.allTextContents()).map(text=>text.trim());
    console.log(productName);
const prices = page.locator("//div[@class='val']//following-sibling::b[1]");
const priceTexts = await prices.allTextContents();
const priceNumbers = priceTexts.map(price =>
    Number(price.replace("$", "").trim()));
const lowestPrice = Math.min(...priceNumbers);
console.log(lowestPrice);
     })


})