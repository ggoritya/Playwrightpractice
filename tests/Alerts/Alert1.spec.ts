import { test, expect } from "@playwright/test";

test("testing alerts", async ({ page }) => {
    await page.goto("https://demoqa.com/alerts");

    // 1. Register the dialog listener BEFORE triggering the alert
    page.on("dialog", async (dialog) => {
        await dialog.accept();
        console.log("print type: " + dialog.type());
        console.log("print the message on alert: " + dialog.message());
    });

    // 2. Click the button to trigger the alert
    await page.locator("#confirmButton").click();
});
