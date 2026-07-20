import{test, expect, Locator} from "@playwright/test";

test("verify the page URL",async({page})=>{

await page.goto("https://rahulshettyacademy.com/practice");

const pageURL= await page.url();
console.log(pageURL);



await expect(page).toHaveURL(pageURL);




});

test("verify the page Title",async({page})=>{

const pageTitle= await page.title();
console.log(pageTitle);

await expect(page).toHaveTitle(pageTitle);

})





  