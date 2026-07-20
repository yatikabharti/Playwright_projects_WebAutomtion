import { test, expect, Locator } from "@playwright/test";

test.describe(()=>{
 test(' Multi Select Dropdown ', async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/")


// Multi select Dropdown 4 ways 

//await page.locator("#colors").selectOption(['Red', 'Green', 'White']);   // Select By Visiblie text
//await page.locator("#colors").selectOption(['White', 'Green', 'Blue']);    // Select By attribute
 
//await page.locator("#colors").selectOption([{label: 'Green'}, {label: 'Red'}, {label: 'White'}]);    // Select By label 
//await page.locator("#colors").selectOption([{index: 3}, {index: 1}, {index: 5}]);  // select by indexes


// check number of options available in the dropdown (count)
const colorsOption:Locator=page.locator('#colors>option');
console.log(await colorsOption.count());
await page.waitForTimeout(2000);
await expect(colorsOption).toHaveCount(7);



// check option is present in the dropdown
 const dropdownValues:string[]=(await colorsOption.allTextContents()).map(text=>text.trim());
console.log(dropdownValues);
expect(dropdownValues).toContain("Green");


// Printing values from the dropdwon
for( const values of dropdownValues){

    console.log(values);
}

 })







})