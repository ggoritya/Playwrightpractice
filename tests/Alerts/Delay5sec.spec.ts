import { test } from "@playwright/test";

test("testing 5-second delayed alert", async ({ page }) => {
    await page.goto("https://demoqa.com/alerts");

    // 1. Start waiting for the dialog event BEFORE clicking (do not await yet)
    const d = page.waitForEvent("dialog");

    // 2. Click the button that triggers the 5-second delay
    await page.locator("#timerAlertButton").click();

    // 3. Wait for the alert to pop up after 5 seconds and capture it
    const dialog = await d;

    console.log("print type: " + dialog.type());
    console.log("print the message on alert: " + dialog.message());

    // 4. Close the alert
    await dialog.accept();
});
