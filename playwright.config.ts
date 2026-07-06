import { defineConfig } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';

const bddConfig = defineBddConfig({
  features: 'features/**/*.feature',
  // Feed both the core step definitions file and our generated files directly into the configuration array
  steps: ['src/steps/*.ts', 'src/fixtures/stepsCore.ts'],
});

export default defineConfig({
  testDir: bddConfig,
  reporter: 'html',
  use: {
    headless: false,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure'
  },
});