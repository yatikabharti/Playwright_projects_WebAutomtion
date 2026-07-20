import { test, expect, Locator} from "@playwright/test";

test("Locators prac", async({page})=>{

await page.goto("https://rahulshettyacademy.com/locatorspractice/");

   const title:string = await page.title();

    console.log("Page Title:", title);

    await expect(page).toHaveTitle("Rahul Shetty Academy - Login page");


    
//1. fail Login creds -- validation
await page.getByPlaceholder("Username").fill("yatikabharti28@gmail.com");

await page.getByPlaceholder("Password").fill("India@12345#");
await page.getByRole("button",{name:"Sign In"}).click();

await page.waitForTimeout(5000); 

const wrongCredsMsg:Locator=await page.locator("//form/p");
expect(wrongCredsMsg).toBeVisible();

await page.locator("//form/div/a").click();

await page.waitForTimeout(5000); 

// forgot password

const formName:Locator=page.locator("//form/h2");
expect(formName).toBeVisible();

await page.locator("//input[@placeholder='Name']").fill("Yatika");
await page.locator("//input[@placeholder='Email']").fill("yatikabharti28@gmail.com");
await page.locator("//input[@placeholder='Phone Number']").fill("7289830381");

await page.getByRole("button", {name: "Reset Login"}).click();


const resetLoginmsg:Locator=page.locator("//form/h2");
expect(resetLoginmsg).toBeVisible();


 await page.locator("//button[@class='go-to-login-btn']").click();
 

await page.waitForTimeout(6000); 


const SignInformName:Locator=page.locator("//form/h1");
expect(SignInformName).toBeVisible();


await page.getByPlaceholder("Username").fill("yatikabharti28@gmail.com");

await page.getByPlaceholder("Password").fill("rahulshettyacademy");



await page.getByRole("button",{name:"Sign In"}).click();


 await page.waitForTimeout(2000); 
 const LogedINMsg:Locator=page.locator("//h2");
expect(LogedINMsg).toBeVisible();
 await page.getByRole('button', { name: 'Log Out' }).click();
})


