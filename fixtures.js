import { test as base, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

const SESSION_STORAGE_STATE = path.resolve(__dirname, 'playwright/.auth/session-storage.json');

export const test = base.extend({
  context: async ({ context }, use) => {
    if (fs.existsSync(SESSION_STORAGE_STATE)) {
      const sessionData = JSON.parse(fs.readFileSync(SESSION_STORAGE_STATE, 'utf-8'));
      await context.addInitScript((data) => {
        for (const [key, value] of Object.entries(data)) {
          window.sessionStorage.setItem(key, value);
        }
      }, sessionData);
    }
    await use(context);
  },
});

export { expect };
