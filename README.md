# EventHub Playwright Test Framework

![Playwright Tests](https://github.com/DuishonAbdykerimov/eventhub-playwright-framework/actions/workflows/playwright.yml/badge.svg)
[![Allure Report](https://img.shields.io/badge/Allure%20Report-GitHub%20Pages-blue)](https://duishonabdykerimov.github.io/eventhub-playwright-framework/)

> E2E + API test automation framework for [EventHub](https://eventhub.rahulshettyacademy.com) — a practice application by Rahul Shetty Academy.

**Live Allure Report:** [duishonabdykerimov.github.io/eventhub-playwright-framework](https://duishonabdykerimov.github.io/eventhub-playwright-framework/)

---

## EN — Overview

A Playwright-based test framework demonstrating real-world QA automation skills:

- **Page Object Model** with `BasePage`, `POManager`, and reusable page classes
- **E2E tests** — login, booking, My Bookings, Admin events
- **API tests** — JWT authentication, events & bookings endpoints
- **Hybrid tests** — UI vs API data validation
- **Negative tests** — invalid login, unauthorized API access
- **Custom fixtures** — auto-login via `loggedInPage`
- **CI/CD** — GitHub Actions pipeline with HTML report artifacts
- **Allure Reports** — screenshots attached to every E2E test, published to GitHub Pages
- **Environment config** — credentials via `.env` (not hardcoded)

### Tech Stack

| Tool | Purpose |
|------|---------|
| Playwright | E2E + API testing |
| JavaScript (CommonJS) | Language |
| Page Object Model | Test architecture |
| dotenv | Environment variables |
| Allure Report | Test reporting with screenshots |
| GitHub Actions | CI pipeline + GitHub Pages |

### Project Structure

```
eventhub-playwright-framework/
├── fixtures/
│   └── auth.fixture.js       # loggedInPage + poManager fixtures
├── pageobjects/
│   ├── BasePage.js           # shared UI helpers
│   ├── POManager.js          # page object factory
│   ├── LoginPage.js
│   ├── EventsPage.js
│   ├── BookingPage.js
│   ├── MyBookingsPage.js
│   └── AdminEventsPage.js
├── tests/
│   ├── api/                  # API tests (*.api.spec.js)
│   └── e2e/                  # UI / hybrid tests
├── utils/
│   ├── env.config.js         # env variables loader
│   └── auth.helper.js        # JWT token helper
├── .github/workflows/        # CI pipeline
├── playwright.config.js
└── .env.example
```

### Getting Started

```bash
# 1. Clone & install
git clone https://github.com/DuishonAbdykerimov/eventhub-playwright-framework.git
cd eventhub-playwright-framework
npm install
npx playwright install

# 2. Configure environment
cp .env.example .env
# Edit .env with your EventHub credentials

# 3. Run tests
npm test              # all tests
npm run test:e2e      # UI tests only
npm run test:api      # API tests only
npm run test:headed   # with browser visible
npm run report        # open HTML report
npm run test:allure   # run tests + generate Allure report
npm run allure:open   # open Allure report locally
```

### Allure Report

Every E2E test attaches a full-page screenshot. After CI runs on `main`, the report is published to GitHub Pages.

```bash
npm run test:allure   # run tests and generate allure-report/
npm run allure:open   # open report in browser
```

**Live report:** [duishonabdykerimov.github.io/eventhub-playwright-framework](https://duishonabdykerimov.github.io/eventhub-playwright-framework/)

> Enable GitHub Pages: repo **Settings → Pages → Source: GitHub Actions**

### Docker

Run tests in an isolated container (no local Playwright install needed):

```bash
cp .env.example .env
# Edit .env with your credentials

npm run docker:build     # build image
npm run docker:test      # run all tests
npm run docker:test:e2e  # UI tests only
npm run docker:test:api  # API tests only
```

Reports are saved to `./playwright-report` and `./test-results` on your machine.

### Test Scenarios

| Type | Scenario |
|------|----------|
| E2E | Full flow: Login → Events → Book → Admin |
| E2E | My Bookings → View Details |
| E2E | Booking with 2 tickets + total amount check |
| E2E | Invalid login (negative) |
| API | GET /api/events, GET /api/bookings |
| API | Invalid credentials, missing/invalid token (negative) |
| Hybrid | Compare event count: UI vs API |

---

## RU — Обзор

Фреймворк автоматизации на Playwright для демонстрации навыков QA:

- **Page Object Model** — `BasePage`, `POManager`, переиспользуемые page-классы
- **E2E тесты** — логин, бронирование, My Bookings, Admin
- **API тесты** — JWT-авторизация, events & bookings
- **Hybrid тесты** — сравнение данных UI и API
- **Негативные тесты** — неверный логин, неавторизованный API
- **Фикстуры** — автологин через `loggedInPage`
- **CI/CD** — GitHub Actions + HTML-отчёты + Allure на GitHub Pages
- **Конфигурация через .env** — креды не в коде

### Быстрый старт

```bash
git clone https://github.com/DuishonAbdykerimov/eventhub-playwright-framework.git
cd eventhub-playwright-framework
npm install
npx playwright install

cp .env.example .env
# Укажи свои credentials в .env

npm test              # все тесты
npm run test:e2e      # только UI
npm run test:api      # только API
npm run test:headed   # с браузером
npm run report        # HTML-отчёт
npm run test:allure   # тесты + Allure отчёт
npm run allure:open   # открыть Allure локально
```

**Allure отчёт онлайн:** [duishonabdykerimov.github.io/eventhub-playwright-framework](https://duishonabdykerimov.github.io/eventhub-playwright-framework/)

> Включи GitHub Pages: **Settings → Pages → Source: GitHub Actions**

### Docker

Запуск тестов в контейнере (без установки Playwright локально):

```bash
cp .env.example .env
# Укажи credentials в .env

npm run docker:build     # собрать образ
npm run docker:test      # все тесты
npm run docker:test:e2e  # только UI
npm run docker:test:api  # только API
```

Отчёты сохраняются в `./playwright-report` и `./test-results` на твоём компьютере.

### Переменные окружения

| Variable | Description |
|----------|-------------|
| `BASE_URL` | UI app URL |
| `API_BASE_URL` | API app URL |
| `TEST_EMAIL` | Test user email |
| `TEST_PASSWORD` | Test user password |

---

## Author

Portfolio project — QA Automation with Playwright.

**App under test:** [eventhub.rahulshettyacademy.com](https://eventhub.rahulshettyacademy.com)
