import { test as setup, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { LoginPage } from '../pages/LoginPage.js';

const STORAGE_STATE = path.resolve(__dirname, '../playwright/.auth/user.json');
const SESSION_STORAGE_STATE = path.resolve(__dirname, '../playwright/.auth/session-storage.json');

setup('authenticate', async ({ page }) => {
  const username = process.env.UAT_USERNAME;
  const password = process.env.UAT_PASSWORD;
  if (!username || !password) {
    throw new Error('UAT_USERNAME and UAT_PASSWORD must be set (see .env.example)');
  }

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(username, password);

  await expect(page).toHaveURL(/\/message/);
  await expect(page.getByRole('link', { name: 'Messages' })).toBeVisible();

  await page.context().storageState({ path: STORAGE_STATE });

  // This app's Angular route guard reads its auth flag from sessionStorage
  // (key "sc.auth"), which Playwright's storageState() does not capture.
  // Save it separately so it can be re-seeded into every test context
  // (see fixtures.js).
  const sessionStorageDump = await page.evaluate(() => {
    const out = {};
    for (let i = 0; i < window.sessionStorage.length; i++) {
      const key = window.sessionStorage.key(i);
      out[key] = window.sessionStorage.getItem(key);
    }
    return out;
  });
  fs.mkdirSync(path.dirname(SESSION_STORAGE_STATE), { recursive: true });
  fs.writeFileSync(SESSION_STORAGE_STATE, JSON.stringify(sessionStorageDump, null, 2));
});
