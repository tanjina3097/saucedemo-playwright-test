# Copilot Instructions for Playwright Test Project

## Project Overview
This is a **Playwright test automation project** using the `@playwright/test` framework. The codebase follows the Page Object Model (POM) pattern to organize automation logic, separating page interactions from test specifications.

## Architecture

### Page Object Model (POM) Structure
- **`pages/`** - Contains Page Object classes that encapsulate page-specific interactions and selectors
  - Each page class represents a distinct page/component in the application
  - Methods in page classes use Playwright's `page` locator APIs (e.g., `getByRole`, `getByText`)
  - Example: `LoginPage.js` should export a class that accepts a Playwright `page` fixture
- **`tests/`** - Contains test specifications that use page objects
  - Tests import page object classes and instantiate them with the Playwright `page` fixture
  - Tests focus on user workflows and assertions, not selector details
  - Example: `example.spec.js` demonstrates importing and using page objects

### Configuration
- **`playwright.config.js`** - Central Playwright configuration defining:
  - Test directory: `./tests`
  - Reporter: HTML output (viewable at `playwright-report/index.html`)
  - Projects: Runs tests across Chromium, Firefox, and WebKit browsers
  - CI optimizations: Retries (2x on CI), sequential execution on CI (1 worker)
  - Trace collection: Enabled on first retry for debugging failed tests
  - Optional webServer configuration available for local dev server integration

## Developer Workflows

### Running Tests
```bash
# Install dependencies
npm install

# Run all tests
npx playwright test

# Run tests in a specific file
npx playwright test tests/example.spec.js

# Run tests in UI mode (interactive)
npx playwright test --ui

# Run tests with headed browser (see browser)
npx playwright test --headed

# Debug tests with inspector
npx playwright test --debug
```

### Viewing Test Reports
After test execution, view the HTML report with:
```bash
npx playwright show-report
```

## Key Patterns & Conventions

### Page Object Pattern
```javascript
// pages/LoginPage.js
export class LoginPage {
  constructor(page) {
    this.page = page;
  }

  async fillUsername(username) {
    await this.page.getByRole('textbox', { name: /username/i }).fill(username);
  }

  async fillPassword(password) {
    await this.page.getByRole('textbox', { name: /password/i }).fill(password);
  }

  async clickLogin() {
    await this.page.getByRole('button', { name: /login/i }).click();
  }
}
```

### Test Pattern
```javascript
// tests/login.spec.js
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('user can log in', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await page.goto('https://app.example.com/login');
  
  await loginPage.fillUsername('user@example.com');
  await loginPage.fillPassword('password123');
  await loginPage.clickLogin();
  
  await expect(page).toHaveURL(/dashboard/);
});
```

### Selector Strategy
- Prefer accessible selectors: `getByRole`, `getByLabel`, `getByPlaceholder`, `getByText`
- Avoid brittle selectors: Minimize CSS class/ID selectors; use only as fallback
- Locator chaining: `page.getByRole('button').filter({ hasText: 'Submit' })`

## Dependencies
- `@playwright/test@^1.56.1` - Test runner and automation library
- `@types/node@^24.10.1` - Node.js type definitions for development

## CI/CD Integration
- CI detection: Uses `process.env.CI` environment variable
- CI behavior: 2 retries, 1 worker (sequential), forbidOnly enabled
- Local behavior: No retries (faster development loop), parallel workers

## Critical Notes
- The project structure expects page classes in `pages/` and test files in `tests/`
- Playwright config has commented-out mobile and edge browser configurations—uncomment if needed
- WebServer configuration is commented out; enable if tests require a local dev server
- Always use Page Object methods rather than inline selectors in tests for maintainability
