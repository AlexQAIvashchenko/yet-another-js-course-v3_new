# Playwright Test Project

End-to-end browser tests for [Practice Software Testing](https://practicesoftwaretesting.com), built with Playwright and TypeScript.

## Setup

```bash
npm install
npx playwright install
```

## Run Tests

```bash
npx playwright test
```

Run tests in one browser:

```bash
npx playwright test --project=chromium
```

Open the latest HTML report:

```bash
npx playwright show-report
```

Tests are located in `tests/`. The Playwright configuration runs them in Chromium, Firefox, and WebKit.
