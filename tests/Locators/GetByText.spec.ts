import { test, expect,Locator } from "@playwright/test";

test("Verify Get by text Locator", async ({ page }) => {

    await page.goto("https://practicetestautomation.com/practice-test-login/");
    //const status = await page.getByText("Test login").isVisible();
    //console.log("Visibility Status:", status);

   // const text = await page.getByText("Test login").textContent();
    //console.log("Text to print : " , text)

    await expect(page.getByText("Test login")).toBeVisible();

});