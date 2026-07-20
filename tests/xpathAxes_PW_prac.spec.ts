import { test, expect, Locator } from "@playwright/test";

test("Xpath Axes", async({page})=>{
await page.goto("https://rahulshettyacademy.com/AutomationPractice/");


await page.waitForTimeout(5000);
// self
const selfLocator:Locator=page.locator("//tr/td[text()='WebServices / REST API Testing with SoapUI']/self::td");
await expect(selfLocator).toHaveText("WebServices / REST API Testing with SoapUI");

// parent
const parentLocator:Locator=page.locator("//td[text()='WebServices / REST API Testing with SoapUI']/parent::tr");
await expect(parentLocator).toContainText("Rahul Shetty")

//child
const childLocator:Locator=page.locator("//table[@id='product']//tr[5]/child::td"); // returns multiple element
await expect(childLocator).toHaveCount(7);

//ancestor
const ancestorLocator:Locator=page.locator("//td[text()='WebServices / REST API Testing with SoapUI']/ancestor::table"); 
await expect(ancestorLocator).toHaveAttribute('name','courses');


//desendent
const desendentLocator:Locator=page.locator("//table[@id='product']/descendant::td");


//following 
const following_RSH_Locator:Locator=page.locator("//div[@class='tableFixHead']/following::td[1]"); 
await expect(following_RSH_Locator).toHaveText('Discount Coupons  REST API SoapUI Appium JMeter');

//following-Sibling
const following_RHS_Sibling_Locator:Locator=page.locator("//div[@class='tableFixHead']/following-sibling::tr"); 
await expect(following_RHS_Sibling_Locator).toHaveCount(0);


// preceding 
const preceding_LHS_Locator:Locator=page.locator("//td[text()='0']/preceding::td[1]"); 
await expect(preceding_LHS_Locator).toHaveText('Write effective QA Resume that will turn to interview call');

// preceding 
const preceding_LHS_Sibling_Locator:Locator=page.locator("//td[text()='35']/preceding-sibling::td[1]"); 
await expect(preceding_LHS_Sibling_Locator).toHaveText('WebServices / REST API Testing with SoapUI');





})
