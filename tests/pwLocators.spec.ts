import { test, expect, Locator } from "@playwright/test";

test("PW Generic built-in locators", async({page})=>{

/*
These are the recommended built-in locators.

page.getByRole() to locate by explicit and implicit accessibility attributes.
page.getByText() to locate by text content.
page.getByLabel() to locate a form control by associated label's text.
page.getByPlaceholder() to locate an input by placeholder.
page.getByAltText() to locate an element, usually image, by its text alternative.
page.getByTitle() to locate an element by its title attribute.
page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).
*/ 


page.goto("https://demowebshop.tricentis.com/register");

//1. getByRole()Locating By Role -- role is not an attribute
/*Role Locator include Button, list, checkbox,link, table and many more and follow w3c specification for ARIA role
prefer for Button, list, checkbox,link, table etc. */


await page.getByRole("link",{name:'Wishlist', exact:true}).click();
//2. getByAltText()

const Logo:Locator=page.getByAltText("Tricentis Demo Web Shop");
await expect(Logo).toBeVisible();



//3. getByText()
 const hedaerText:Locator= page.getByText("Copyright © 2026 Tricentis Demo Web Shop. All rights reserved.");
 await expect(hedaerText).toBeVisible();


//await expect(page.getByText("Copyright © 2026 Tricentis Demo Web Shop. All rights reserved.")).toBeVisible();  // Full String 
//await expect(page.getByText("Copyright © 2026 Tricentis Demo Web Shop.")).toBeVisible();  // partial String 

// 4. page.getByLabel()
await page.getByLabel('First name:').fill("yatika");

// getByPlaceholder()
await page.getByPlaceholder('Search store').fill('Apple');


})