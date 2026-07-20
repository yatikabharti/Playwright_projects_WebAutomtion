import { test, expect, Locator } from "@playwright/test";

test("Xpath use in Playwright", async ({ page }) => {


    await page.goto("https://demowebshop.tricentis.com/");
    // Absolute xpath 
    const logo: Locator = await page.locator("//*[@alt='Tricentis Demo Web Shop']");
    await expect(logo).toBeVisible();


    // 2. contains

    const product: Locator = await page.locator("//h2/a[contains(@href,'computer')]");
    const productCount: number = await product.count();
    console.log(productCount);
    const productTitles: string[] = await product.allTextContents();
    for (let pt of productTitles) {
        console.log(pt);
    }

    // link count
    const alllinks: Locator = await page.getByRole("link");
    const allLinkNames: string[] = await alllinks.allTextContents();
    console.log(allLinkNames);
    const linkCount: number = await alllinks.count();



    // starts-with
     const bulidingProduct=page.locator("//h2/a[starts-with(@href,'/build')]");
const count:number=await bulidingProduct.count();

expect(count).toBeGreaterThan(0);


//5. text()

const regLink=await page.locator("//a[.='Register']") // same for use text()
//await page.locator("//a[text()='Register']") // same for use text()  -- consider spaces also
//await page.locator("//a[normalize-space()='Register']") // normalize-space()= ignore the spaces in the value
expect(regLink).toBeVisible();



// 6. last()
 const lastItem:Locator=await page.locator("//div[@class='column follow-us']//li[last()]");
expect(lastItem).toBeVisible();
console.log(await lastItem.textContent);



//7. position()
const positionItem:Locator=await page.locator("//div[@class='column customer-service']//li[position()=3]");
expect(positionItem).toBeVisible();
console.log(await positionItem.textContent);
});
