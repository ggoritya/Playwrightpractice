import { test, expect } from "@playwright/test";

test("Test Get by Role locator", async ({ page }) => {

 /*  await page.goto("https://practicetestautomation.com/practice-test-login/");
  await page.waitForTimeout(2000);
 await page.getByRole("link", { name: "Home" }).click(); */
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
await page.waitForTimeout(10000);
await page.getByRole("textbox", {name : "username"}).fill("admin");
await page.getByRole("textbox",{name: "password"}).fill ("admin");
await page.getByRole("button", {name: "Login"}).click();


})