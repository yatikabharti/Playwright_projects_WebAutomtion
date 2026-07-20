import { test, expect, Locator } from "@playwright/test";

test.describe(()=>{

test('Amazon all pages links', async({page})=>{

await page.goto('https://www.amazon.in/')
const allLinks:Locator= page.locator("//a");
await page.waitForTimeout(5000);
console.log(await allLinks.allTextContents());
   }); 


test('Amazon searchbox product list', async({page})=>{

await page.goto('https://www.amazon.in/');

await page.waitForTimeout(5000);

const amzonSearchBox:Locator=page.locator("#searchDropdownBox>option");
console.log( await amzonSearchBox.count());


const seacrhboxValues:string[]=await amzonSearchBox.allTextContents();
console.log(seacrhboxValues);

  });


test('single select  dropdown handle', async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/');
// select option from the dropdown ( 4 ways)
 //await page.locator("#country").selectOption('Germany');      // slect by visible text
 // await page.locator("#country").selectOption({value:"australia"});   // select By attibute Value
 // await page.locator('#country').selectOption({label:"Brazil"});  // select by using label
//await page.locator("#country").selectOption({index:6});
  

// check number of options available in the dropdown (count)
 const dropdownOptions:Locator=page.locator("#country>option");
 console.log(await dropdownOptions.count());

 await page.waitForTimeout(2000);
await expect(dropdownOptions).toHaveCount(10);

// check option is present in the dropdown
 const dropdownValues:string[]=(await dropdownOptions.allTextContents()).map(text=>text.trim());
console.log(dropdownValues);
expect(dropdownValues).toContain("Japan");


// print option from the drop down

for( const value of dropdownValues){

    console.log(value);
}


}) 










})