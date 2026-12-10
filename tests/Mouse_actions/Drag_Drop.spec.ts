import { test, expect } from '@playwright/test';

test('test drag and drop', async ({ page }) => {
  await page.goto('https://jqueryui.com/droppable/');
  await page.waitForTimeout(3000);
  const frame = page.frameLocator('.demo-frame');

await frame.locator('#draggable').dragTo(frame.locator('#droppable'));
await page.waitForTimeout(3000);
await expect(frame.locator('#droppable')).toHaveText('Dropped!');
await page.waitForTimeout(4000);
//await page.mouse.wheel(0,2000);
await page.locator(".icon-pencil").scrollIntoViewIfNeeded();
await page.waitForTimeout(9000);
});