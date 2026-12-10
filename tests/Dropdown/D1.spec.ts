import{test,expect,Locator} from "@playwright/test"
test("test normal dropdwon" , async({page})=>
{
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.waitForTimeout(2000);
    await expect(page.locator("#country")).toBeVisible();
    await page.waitForTimeout(2000);
})