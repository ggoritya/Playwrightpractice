import{test,expect,Locator} from "@playwright/test"
test("testing realtive xpath", async({page})=>
{
    await page.goto("https://practicetestautomation.com/practice-test-login/");
    await page.waitForTimeout(6222);
    await expect(page.locator("//label[@for='username']")).toBeVisible();
    await page.locator("//input[@name='username']").fill("student")
    const status = await page.getByLabel("Password").isVisible();
    console.log("status of password " +status);
    await page.locator("//input[@type='password']").fill("Password123");
    
})