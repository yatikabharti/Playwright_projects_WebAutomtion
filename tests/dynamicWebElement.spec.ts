import { test, expect, Locator } from "@playwright/test";

test("Dynamic Locators", async({page})=>{


await page.goto("https://testautomationpractice.blogspot.com/");

// handle dynamic locator

for(let i =0; i<=5; i++){

    // using or 
let buttonState:Locator=page.locator("//button[text()='START' or text()='STOP']");

await buttonState.click();

//console.log(await buttonState.allTextContents);

await page.waitForTimeout(2000);


}





});