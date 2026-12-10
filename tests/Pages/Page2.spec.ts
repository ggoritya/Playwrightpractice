import {test,expect} from '@playwright/test'
test("open my browser", async({page})=>
{
    await page.goto("https://www.google.com/");
    await page.waitForTimeout(2000);
})