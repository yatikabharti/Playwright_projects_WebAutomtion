import { test, expect,  } from "@playwright/test";



test.describe('UI Asserstion',()=>{

test('UI Automation Asserstions for validations', async({page})=>{
await page.goto("https://rahulshettyacademy.com/locatorspractice/");

//1. auto re-trying assertion(will not retry, will retry until timeout)
await page.waitForTimeout(5000);
await expect(page.getByRole('heading',{name:'Sign in'})).toBeVisible();

//2. Non-auto-retrying(will not retry, will fail immediately if not met)
await expect(
  page.getByRole('heading', { name: 'Sign in' })
).toHaveText('Sign in');

//3. Negating matchers
await expect(page.locator("//p[@class='error']")).not.toBeVisible();

//4. Soft Assertions
await expect.soft(page).toHaveURL('https://rahulshettyacademy.com/locatorspractice/');

//5. last assertions
await expect(page.getByRole("button",{name:'Sign In'})).toBeEnabled();
})



test('UI Automation Soft', async({page})=>{
// Soft Assertions
  await expect.soft(page).toHaveURL(
    'locatorspractice'
  );

  await expect.soft(
    page.getByRole('heading', { name: 'Sign in' })
  ).toBeVisible();

  // Check if any soft assertions failed
  const errors = test.info().errors;
  expect(
    errors.length,
    `There were ${errors.length} soft assertion error(s).`
  ).toBe(2);
})



    
})






