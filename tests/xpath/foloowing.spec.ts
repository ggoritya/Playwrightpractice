import{test,expect,Locator} from "@playwright/test"
test("following testing", async({page})=>
{
    await page.goto("https://practicetestautomation.com/practice-test-login/");
   // await page.getByRole('textbox' ,{name:'username'}).fill("student");
    await page.waitForTimeout(4444);
    await page.locator("//input[@id='username']//following::div[1]/input").fill("test");
     await page.waitForTimeout(4444);
})