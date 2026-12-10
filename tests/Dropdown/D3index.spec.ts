import { test, expect } from "@playwright/test";

test("test iframe dropdown", async ({ page }) => {

    await page.goto("https://jqueryui.com/selectmenu/");

    const frame = page.frameLocator(".demo-frame");

    const DD = frame.locator("select[name='salutation']");

    await DD.selectOption({ label: "Mr." });

    await expect(DD).toHaveValue("Mr");
});