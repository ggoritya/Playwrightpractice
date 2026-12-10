import{test,expect,Locator} from "@playwright/test"
test("Testing Alert prompt" , async({page})=>
{
    await page.goto("https://demoqa.com/alerts")
    page.on("dialog", async(d)=>
    {
        console.log("print message type is: " + d.type());
        console.log("print message on prompt is: " + d.message());
        await d.accept("Gayathri is testing prompt message box")
    })
    await page.locator("#promtButton").click();
    await expect(page.locator(".text-success")).toContainText("Gayathri is testing prompt message box")
})