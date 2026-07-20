import { test, expect, Locator } from "@playwright/test";



test.describe('Test E2E Login Page', () => {
    test("Positive Test Login Page", async ({ page }) => {
        await page.goto("https://rahulshettyacademy.com/locatorspractice/");
        await page.getByPlaceholder('Username').fill("johney@2511gmail.com");
        await page.getByPlaceholder('Password').fill("rahulshettyacademy");
        await page.locator('//form/child::button').click();



        await expect(page.locator("//p[text()='You are successfully logged in.']")).toContainText("You are successfully logged in.");
        await page.getByRole('button', { name: 'Log Out' }).click();
    });

    test("Negative Test Login Page", async ({ page }) => {
        await page.goto("https://rahulshettyacademy.com/locatorspractice/");
        await page.getByPlaceholder('Username').fill("johney@2511gmail.com");
        await page.getByPlaceholder('Password').fill("rahulshe");
        await page.locator('//form/child::button').click();
        await expect(page.locator("//p[text()='* Incorrect username or password']")).toContainText("* Incorrect username or password");
    });

    test("Negative Test Login Page checkbox", async ({ page }) => {
        await page.goto("https://rahulshettyacademy.com/locatorspractice/");
        await page.getByPlaceholder('Username').fill("johney@2511gmail.com");
        await page.getByPlaceholder('Password').fill("rahulshe");
        await page.locator("//input[@id='chkboxOne']").click()
        expect(page.locator("//input[@id='chkboxOne']")).toBeChecked();

        await page.locator("//input[@id='chkboxTwo']").click()
        expect(page.locator("//input[@id='chkboxTwo']")).toBeChecked();

        await page.locator('//form/child::button').click();
        await expect(page.locator("//p[text()='* Incorrect username or password']")).toContainText("* Incorrect username or password");
    });




    


})




