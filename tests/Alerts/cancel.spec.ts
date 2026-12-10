import{test,expect,Locator} from "@playwright/test"
test("Testing Dismiss/Cancel alert box " , async({page})=>
{
    await page.goto("https://demoqa.com/alerts");
    page.on("dialog" ,async(d)=>
    {
         await d.dismiss();
        console.log(d.message());
        console.log(d.type());
       
    } );
    await page.locator("#confirmButton").click();
})