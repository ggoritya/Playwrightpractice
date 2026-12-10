import { test, firefox, expect } from '@playwright/test';

test('Test context demo', async () => {
    const browser = await firefox.launch();
    const context = await browser.newContext();
    const page1 = await context.newPage();
    const page2 = await context.newPage();

    await page1.goto('https://practicetestautomation.com/practice-test-login/');
    await expect(page1).toHaveTitle("Test Login | Practice Test Automation");
    await page1.waitForTimeout(5000);

    await page2.goto('https://playwright.dev');
    await expect(page2).toHaveTitle("Fast and reliable end-to-end testing for modern web apps | Playwright");
    await page1.waitForTimeout(5000);

    console.log("No. of pages " , context.pages().length);



});