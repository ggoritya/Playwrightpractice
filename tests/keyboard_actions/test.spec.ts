import { test, expect } from '@playwright/test';

test('test drag and drop', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/');
  await page.waitForTimeout(3000);
   await page.getByLabel("Username").fill("student1234");
   await page.keyboard.press('Delete');
   await page.waitForTimeout(3000);
  await page.getByLabel("Username").fill("student");
    await page.getByLabel("Password").fill("Password123");
    await page.waitForTimeout(2222);
    await page.keyboard.press('Enter');
 await page.waitForTimeout(5000);

})