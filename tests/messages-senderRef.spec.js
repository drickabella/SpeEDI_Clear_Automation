import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://clearuat.speedisoftware.com/message');
  await page.getByRole('textbox', { name: 'user@example.com' }).fill('meldrick.abella@tradewindow.io');
  await page.locator('input[name="password"]').click();
  await page.locator('input[name="password"]').fill('R1o5&YH9T3g$iD');
  await page.getByRole('button', { name: 'Log on' }).click();
  await page.getByRole('textbox', { name: 'Sender Ref' }).click();
  await page.getByRole('textbox', { name: 'Sender Ref' }).fill('395110');
  await page.getByRole('textbox', { name: 'Sender Ref' }).press('Enter');
  await page.locator('form').getByRole('button').click();
});