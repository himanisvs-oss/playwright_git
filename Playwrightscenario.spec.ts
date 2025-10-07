const { test, expect } = require('@playwright/test');

test('scenario', async ({ page }) => {
await page.goto('https://www.epam.com');
await page.click('text=Services');
await page.click('text=Explore Our Client Work');
await expect(page).toHaveText('Client Work').toBeVisible();
});