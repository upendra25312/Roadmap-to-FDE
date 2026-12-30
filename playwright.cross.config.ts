import { defineConfig, devices } from '@playwright/test';
import base from './playwright.config';

/** Compatibility smoke in Firefox, WebKit and emulated phones: npx playwright test -c playwright.cross.config.ts */
export default defineConfig({
  ...base,
  testMatch: ['path.spec.ts', 'practice.spec.ts', 'smoke.spec.ts'],
  grep: /F0[167]|F14|F28|F30|F35|F2[357]|PRAC|TC-01|TC-21/,
  projects: [
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'android-chrome', use: { ...devices['Pixel 7'] } },
    { name: 'iphone-webkit', use: { ...devices['iPhone 14'] } },
  ],
});
