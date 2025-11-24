import { defineConfig } from '@playwright/test';
import * as dotenv from 'dotenv';

// Load environment variables from secrets.env
dotenv.config({ path: 'secrets.env' });

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'https://www.saucedemo.com',
    headless: true,
  },
  reporter: [['list']],
});
