import {test,expect,chromium} from '@playwright/test'
test("open my browser", async()=>
{
    const BE = await chromium.launch();
    const BC= await BE.newContext();
    const mypage = await BC.newPage();
    await mypage.goto("https://www.google.com/");
    await mypage.waitForTimeout(2000);
})