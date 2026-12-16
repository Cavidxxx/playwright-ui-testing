# Playwright UI Testing

## Project Overview

This project contains UI automated tests developed using Playwright and TypeScript. It demonstrates test automation practices, including Page Object Model (POM), reusable page components, custom fixtures, and cross-browser testing.

## Tech Stack

- **Language:** TypeScript
- **Automation Framework:** Playwright
- **Runtime:** Node.js
- **Package Manager:** npm
- **Browsers:** Chromium, WebKit, Firefox
- **Additional Tools:** Faker, dotenv

## Project Structure

```text
playwright-ui-testing/
├── helpers/
│   └── test-step-decorator.ts
├── page-objects/
│   ├── datepicker-page.ts
│   ├── form-layouts-page.ts
│   ├── helper-base.ts
│   ├── navigation-page.ts
│   └── page-manager.ts
├── screenshots/
├── tests/
│   ├── auto-waiting.spec.ts
│   ├── first-test.spec.ts
│   ├── test-mobile.spec.ts
│   ├── test-with-page-objects.spec.ts
│   └── ui-components.spec.ts
├── fixture.ts
├── playwright.config.ts
├── package.json
├── package-lock.json
└── tsconfig.json
```

## Test Coverage

### Locators and Assertions
- Locator strategies and user-facing locators
- Parent and child element navigation
- Locator reusability
- Value extraction and assertions

### UI Components and Interactions
- Input fields, radio buttons, and checkboxes
- Dropdowns and tooltips
- Dialog boxes and web tables
- Datepicker and sliders
- iFrames and drag-and-drop

### Playwright Features
- Auto-waiting and alternative wait strategies
- Timeout configuration
- Mobile device emulation

### Page Object Model
- Page Object Model implementation
- Page Manager pattern
- Custom fixtures
- Parameterized Page Object methods

## Installation

Clone the repository:

```bash
git clone https://github.com/Cavidxxx/playwright-ui-testing
cd playwright-ui-testing
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Environment Configuration

Create `.env` and `.env.qa` files in the project root.

Add the following variables to each file:

```env
URL=https://playground.bondaracademy.com
TEST_USER_EMAIL=your_test_email
TEST_USER_PASSWORD=your_test_password
```

The tests are designed specifically for the Bondar Academy Playground. Using a different application URL will cause the tests to fail.


The default environment uses `.env`.

To run tests against the QA environment, set `TEST_ENV=qa`.

**Note:** Environment files are excluded from version control. Never commit credentials or sensitive data.

## Running Tests

Run Page Object Model tests in Chromium:

```bash
npm run po-test-chromium
```

Run Page Object Model tests in WebKit:

```bash
npm run po-test-webkit
```

Run Page Object Model tests in both browsers:

```bash
npm run po-test-all
```

Run Page Object Model tests against the QA environment:

```bash
npm run po-test-chromium:qa
```

Run all configured test projects:

```bash
npm run test:all
```

Run Firefox tests:

```bash
npm run test:firefox
```

Run mobile-specific test using the iPhone 17 Pro device configuration:

```bash
npm run test:mobile
```

## Test Reports

Playwright generates an HTML report after test execution.

Open the report:

```bash
npx playwright show-report
```

## Project Background

This project was developed as part of a Playwright training course and is based on the demo web application provided for the course.

The automated tests are designed specifically for this application and are not intended to work with arbitrary websites.

## Author

**Cavid Sultanov**
