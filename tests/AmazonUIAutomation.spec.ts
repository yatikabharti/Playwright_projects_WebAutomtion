import { test, expect, Locator } from "@playwright/test";

test("Amazon Locators", async ({page})=>{

await page.goto("https://www.amazon.in");
await expect(page.locator('#twotabsearchtextbox')).toBeVisible();

const searchbox:Locator=page.locator('#twotabsearchtextbox');

await searchbox.click();

await searchbox.fill('iPhone');

const searchboxbtn:Locator=page.locator('#nav-search-submit-text');

await searchboxbtn.click();

await page.waitForTimeout(5000);


const productList = page.locator("//div[@class='left-pane-results-container']/child::div");

const count = await productList.count();

console.log("Total Products: " + count);




});