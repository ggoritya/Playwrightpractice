import {test, expect,Locator} from "@playwright/test"
test("test css  for learning purpose" , async({page})=>
{
    await page.goto("https://practicetestautomation.com/");
    await page.waitForTimeout(2000);
    await page.locator("#menu-item-20").click();
     await page.waitForTimeout(3500);
     await page.locator("a[href$='test-login/']").click();
     //await page.getByRole("link", {name:"Test Login Page"}).click();
     await page.waitForTimeout(2000);
     await page.getByRole("textbox" , {name: "username"}).fill("student");
     await page.getByRole("textbox" , {name:"password"}).fill("Password123");
     await page.getByRole("button", {name:"submit"}).click();
     //await page.getByRole("button", {name:"submit"}).click();
}) 