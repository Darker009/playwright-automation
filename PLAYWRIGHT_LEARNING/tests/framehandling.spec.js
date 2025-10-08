const { test, expect } = require('@playwright/test');

test('Handle Frames', async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/", {
    timeout: 6000,
    waitUntil: 'domcontentloaded',
  });
 await page.waitForTimeout(90 * 1000);
  const framePage = page.frameLocator('#courses-iframe');

  // Wait for the link to be visible and clickable
  const linkLocator = framePage.locator("a[href*='lifetime-access']:visible");

  // Wait for the locator to be visible (optional but recommended)
  await linkLocator.waitFor({ state: 'visible', timeout: 10000 });
  // Click the link
  await framePage.locator("a[href*='lifetime-access']:visible").click();
});
