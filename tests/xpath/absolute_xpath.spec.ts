import{test,expect,Locator} from "@playwright/test"
test("test xpath" , async({page})=>
{
    page.goto("https://practicetestautomation.com/practice-test-login/");
    await page.locator("xpath = /html/body/div/div/header/div[3]/div/div/div[2]/div/nav/ul/li[2]/a").click();
})
