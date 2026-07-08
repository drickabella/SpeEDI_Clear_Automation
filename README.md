# SpeEDI Clear Automation

Playwright regression suite for the SpeEDI Clear UAT app (`/message`).

## Setup

```bash
npm install
npx playwright install
cp .env.example .env   # fill in UAT_USERNAME / UAT_PASSWORD
```

## Run

```bash
npm test           # headless, all browsers
npm run test:ui    # interactive UI mode
npm run test:headed
npm run report     # open the last HTML report
```

## Structure

- `pages/` — page objects (`LoginPage`, `MessageListPage`, `MessageDetailPage`)
- `tests/auth.setup.js` — logs in once and saves session state (`playwright/.auth/user.json`), reused by every other test
- `tests/login.spec.js` — login form and credential validation
- `tests/message-list.spec.js` — nav, filters, grid columns, pagination, row selection
- `tests/message-detail.spec.js` — message detail tabs, Options menu, back navigation
