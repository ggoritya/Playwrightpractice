import{test,expect,Locator} from "@playwright/test"
test("Test placeholder", async({page})=>
{
    await page.goto("https://www.amazon.in/");
    await page.waitForTimeout(8888);
    await page.getByPlaceholder("Search Amazon.in").fill("iphone 16");
    await page.locator("#nav-search-submit-text").click();
   


})