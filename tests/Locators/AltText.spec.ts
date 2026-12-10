import{test,expect,Locator} from "@playwright/test"
test("Verify Playwright locator Alt text", async({page})=>
{
    await page.goto("https://practicetestautomation.com/practice/");
   /*  const logo:Locator = page.getByAltText("nopCommerce demo store")
    await page.waitForTimeout(5000);
    await expect(logo).toBeVisible;
    await page.waitForTimeout(5000); */
    await page.waitForTimeout(5000);
    await page.getByAltText("Practice Test Automation").click();
    await page.waitForTimeout(5000);
})