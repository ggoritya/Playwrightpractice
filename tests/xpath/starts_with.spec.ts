import{test,expect,Locator} from "@playwright/test"
test("testing starts with xpath" , async({page})=>
{
    await page.goto("https://practice.expandtesting.com/inputs");
    await page.locator("//input[starts-with(@id,'input-t')]").fill("test");
    console.log("Give the text = " , await page.locator("//label[text()='Input: Password']").textContent());
    await page.locator("//input[contains(@id,'ss')]").fill("test")
})