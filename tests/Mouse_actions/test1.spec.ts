import {test,expect ,Locator} from "@playwright/test"
test("testing mouse actions", async({page})=>
{
    await page.goto("https://jqueryui.com/selectmenu/");
    await page.waitForTimeout(2000);
    await page.getByRole("link", {name:"Blog"}).click({button:"right"});
    await page.waitForTimeout(4000);
    await page.getByRole("link", {name:"Contribute"}).hover();
})