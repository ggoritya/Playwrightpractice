import {test,expect,Locator} from"@playwright/test"
test("test iframe dropdown" , async({page})=>
{
    await page.goto("https://jqueryui.com/selectmenu/");
    await page.waitForTimeout(2000);
    const F : any= page.frameLocator(".demo-frame"); //stroing frame as variable
   // await expect(F.locator("select[name='salutation']")).toBeVisible();
    const DD = F.locator("select[name='salutation']")  //stroing drop down as variable
    const DDvalues = await DD.locator("//option").count();
    const DDvaluenames = await DD.locator("//option").allTextContents();
    console.log("count of all values are :" + DDvalues);
    console.log("count of all value names are : " + DDvaluenames);

})