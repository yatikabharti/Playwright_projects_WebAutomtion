import { test, expect, Locator } from "@playwright/test";


test.describe(() => {

    test('', async ({ page }) => {

        await page.goto("https://www.amazon.in/");

        await page.locator("#twotabsearchtextbox").fill('iphone');



        const serachProdOption: Locator = page.locator('.two-pane-results-container >div>div');
        await page.waitForTimeout(2000);

        const optionsList = serachProdOption;   // locator
        const count = await optionsList.count();


        console.log("Total SearchedProductList count:"+ count);

        /*
        // print single value from the list
        console.log(await optionsList.nth(5).textContent());
*/


        //print all the searched value from the list
        for (let i = 0; i < count; i++) {
            const ProductName = await optionsList.nth(i).textContent();
            console.log(ProductName);
        }

        // select and click on the the selected product
        for (let i = 0; i < count; i++) {
            const ProductName = await optionsList.nth(i).textContent();

            if (ProductName == 'iphone') {
                await optionsList.nth(i).click();
                break;
            }

        }

        // click on searchbutton
        await page.locator('#nav-search-submit-button').click();


        const productTitle:Locator=page.locator("//div[@data-cy='title-recipe']//following::span[@class='a-price-whole']");

        

        await page.waitForTimeout(2000);
        await productTitle.count();


         const title:string[]=await productTitle.allTextContents();
    for(const pTitle of title){
    console.log("Product Title:" + pTitle);}


    })


});


