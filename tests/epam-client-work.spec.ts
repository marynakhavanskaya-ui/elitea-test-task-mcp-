import { test, expect } from '@playwright/test';

// Scenario: Navigate to EPAM Services page, open client work, and verify Client Work text is visible.
test('EPAM client work page shows Client Work text', async ({ page }) => {
  await page.goto('https://www.epam.com/');

  await page.getByRole('menuitem', { name: 'Services' }).click();
  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

  await expect(page.getByText('Client Work')).toBeVisible();
});
