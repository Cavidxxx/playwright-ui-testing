import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, process.env.TEST_ENV ? `.env.${process.env.TEST_ENV}` : '.env') });


export default defineConfig({
  timeout: 30000,
  globalTimeout: 300000,
  expect: {
    timeout: 6000
  },
  retries: 1,
  reporter: 'html',
  use: {
    baseURL: process.env.URL,
    trace: 'on-first-retry',
    video: 'off',
  },

  projects: [

    {
      name: 'mobile-test',
      testMatch: '**/test-mobile.spec.ts',
      use: { ...devices['iPhone 17 Pro'] },
    },

    {
      name: 'page-object-tests',
      testMatch: '*page-object.spec.ts',
    },

    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    }],

});
