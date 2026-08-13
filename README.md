# the-internet — Smoke Automation

Playwright + TypeScript smoke suite for the **Form Authentication** flow of
[the-internet](https://the-internet.herokuapp.com/), built with the **Page Object Model**.

- **Environment:** Test
- **Browsers:** Chrome (Chromium), Firefox, Safari (WebKit)
- **Scope:** Smoke
- **Credentials:** read from environment variables (`.env`)

## Scenarios covered

A single end-to-end smoke test (`tests/login.smoke.spec.ts`) validates:

| # | Scenario |
|---|----------|
| TC1 | Application home page loads successfully |
| TC2 | Navigate to "Form Authentication" → login page is displayed |
| TC3 | Log in with valid credentials |
| TC4 | Secure area is displayed after login |
| TC5 | Login success message is displayed |
| TC6 | Logout button is available |
| TC7 | Log out of the secure area |
| TC8 | Login page is displayed again (with logout confirmation) |

## Project structure

```
the-internet-smoke/
├── pages/
│   ├── HomePage.ts        # home page + navigation to Form Authentication
│   ├── LoginPage.ts       # login form, assertions, login action
│   └── SecureAreaPage.ts  # secure area, flash message, logout
├── tests/
│   └── login.smoke.spec.ts
├── playwright.config.ts   # Chromium only, baseURL, HTML + list reporters
├── tsconfig.json
├── package.json
├── .env.example           # credential placeholders
└── .gitignore
```

## Prerequisites

- Node.js 18+ (20+ recommended)

## Installation

```bash
cd ~/projects/the-internet-smoke
npm install
npx playwright install chromium firefox webkit
```

## Configuration

Copy the example env file and adjust if needed:

```bash
cp .env.example .env
```

`.env` variables:

| Variable | Description |
|----------|-------------|
| `BASE_URL` | Application base URL |
| `APP_USERNAME` | Login username |
| `APP_PASSWORD` | Login password |

> The demo credentials (`tomsmith` / `SuperSecretPassword!`) are publicly
> documented on the login page itself. `.env` is git-ignored so you can replace
> them with your own environment's values without committing secrets.

## Running the tests

```bash
npm test              # all browsers: Chrome, Firefox, Safari (headless)
npm run test:headed   # watch it run in a browser
npm run test:chrome   # Chrome (Chromium) only
npm run test:firefox  # Firefox only
npm run test:safari   # Safari (WebKit) only
```

### Browser mapping

| Requested | Playwright project | Notes |
|-----------|--------------------|-------|
| Chrome | `chromium` | Bundled Chromium. For the real installed Google Chrome, add `channel: 'chrome'` to the chromium project's `use` block in `playwright.config.ts`. |
| Firefox | `firefox` | Native. |
| Safari | `webkit` | WebKit is the engine behind Safari. Playwright cannot drive the Safari app itself; WebKit is the supported, cross-platform equivalent. |

## Viewing the report

```bash
npm run report        # opens the HTML report from the last run
```

## Design notes

- **Page Object Model** — one class per page; locators and actions are encapsulated,
  tests read as plain steps.
- **Stable locators** — role-based locators (headings, links, buttons) plus the
  semantic form IDs `#username` / `#password`, verified against the live app.
- **No hardcoded waits** — assertions use Playwright's auto-waiting
  (`expect(...).toBeVisible()`, `toHaveURL`), so the suite is resilient without
  `waitForTimeout`.
- **Meaningful assertions** — each scenario asserts observable state (URL, headings,
  flash messages, control visibility) rather than just "no error".
