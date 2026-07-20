import { test, expect, Locator } from "@playwright/test";


test.describe('', ()=>{

test('Visual Testing',async({page})=>{
 await page.goto("https://rahulshettyacademy.com/locatorspractice/");
   await expect(page).toHaveScreenshot();
    console.log("Baseline Screenshot captured!!!!!!!!!!!")
 })


 test('Amazon page',async({page})=>{
 await page.goto("https://rahulshettyacademy.com/practice");

 await page.waitForLoadState('networkidle');
  await expect(page).toHaveScreenshot({
    fullPage: true,
  });

  console.log('RS website full page screenshot');
 })

})
