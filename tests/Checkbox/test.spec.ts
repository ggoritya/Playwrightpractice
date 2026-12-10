import {test, expect,Locator} from "@playwright/test"
test("test css  for learning purpose" , async({page})=>
{
    await page.goto("https://jqueryui.com/checkboxradio/");
    await page.waitForTimeout(2000);
      const F : any= page.frameLocator(".demo-frame");
    await  F.locator('//label[@for="checkbox-1"]').click();
     await F.locator('//label[@for="checkbox-nested-2"]').click();
       await page.waitForTimeout(5000);
})