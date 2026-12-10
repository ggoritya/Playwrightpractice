import { test,Locator,expect, firefox } from "@playwright/test";
test("Testing  - Handle tabs" ,async()=>
{
    const browser = await firefox.launch();
    const context  = await browser.newContext();
    const parentPage = await context.newPage();
    await parentPage.goto("https://testautomationpractice.blogspot.com/");
    const [childPage] = await Promise.all([context.waitForEvent('page'), parentPage.locator("//button[@onclick='myFunction()']").click()]);
   
    const pages = context.pages()
    console.log("No. of pages " , pages.length)

 //   console.log("Print title of parent page " , await pages[0].title());
   //  console.log("Print title of child page " , await pages[1].title());

   await childPage.waitForLoadState();
    console.log("Print title of parent page " , await parentPage.title());
   console.log("Print title of child page " , await childPage.title());

}) 

