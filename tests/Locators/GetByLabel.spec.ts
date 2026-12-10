import{test,expect,Locator} from "@playwright/test"
test("test Get BYLabel" , async({page})=>
{
   await page.goto("https://practicetestautomation.com/practice-test-login/");
    await page.waitForTimeout(2222);
    await page.getByLabel("Username").fill("student");
    await page.getByLabel("Password").fill("Password123");
    await page.waitForTimeout(2222);
   // await page.getByRole("button", {name: "Submit"} ).click();  //By get by role
   //await page.locator("#submit").click(); //By ID locator use #
    //await page.locator(".btn").click();  //By class locator use .

 /*   const count = await page.locator("button").count();
   console.log(" Total no. of buttons are: " +count) */

  // await page.locator("button").nth(2).click();

  await page.locator("button").isVisible();
})

