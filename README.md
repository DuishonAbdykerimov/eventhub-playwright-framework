<div align="center">

# EventHub Playwright Test Framework

**Production-ready E2E + API automation framework** built with Playwright, Page Object Model, Allure, Docker & GitHub Actions.

[![Playwright Tests](https://github.com/DuishonAbdykerimov/eventhub-playwright-framework/actions/workflows/playwright.yml/badge.svg)](https://github.com/DuishonAbdykerimov/eventhub-playwright-framework/actions/workflows/playwright.yml)
[![Allure Report](https://img.shields.io/badge/Allure%20Report-Live-00bcd4?style=flat&logo=allure&logoColor=white)](https://duishonabdykerimov.github.io/eventhub-playwright-framework/)
[![Playwright](https://img.shields.io/badge/Playwright-1.60-2EAD33?style=flat&logo=playwright&logoColor=white)](https://playwright.dev/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=flat&logo=docker&logoColor=white)](./docker-compose.yml)
[![Node.js](https://img.shields.io/badge/Node.js-LTS-339933?style=flat&logo=nodedotjs&logoColor=white)](https://nodejs.org/)

[Live Allure Report](https://duishonabdykerimov.github.io/eventhub-playwright-framework/) · [EventHub App](https://eventhub.rahulshettyacademy.com) · [API Docs](https://api.eventhub.rahulshettyacademy.com/api/docs)

</div>

---

## Overview

End-to-end test automation framework for [**EventHub**](https://eventhub.rahulshettyacademy.com) — a practice application by Rahul Shetty Academy. Designed to demonstrate **Middle+/Senior QA Automation** competencies: scalable architecture, hybrid UI+API testing, CI/CD, containerization, and rich reporting.

### Key Features

| Area | Implementation |
|------|----------------|
| **Architecture** | Page Object Model, `BasePage`, `POManager`, custom fixtures |
| **Test types** | E2E UI · REST API · Hybrid (UI ↔ API validation) · Negative |
| **Reporting** | Playwright HTML + **Allure** (screenshots, categories, environment info) |
| **CI/CD** | GitHub Actions → tests → Allure → **GitHub Pages** |
| **Docker** | Isolated test runs via `Dockerfile` + `docker-compose` |
| **Config** | `.env` driven — no hardcoded credentials in tests |
| **Database** | MySQL cross-validation — API response vs `events` table |
| **Best practices** | Auto-waiting, role-based locators, `data-testid`, retries in CI |

---

## Screenshots

### UI Automation (EventHub)

<p align="center">
  <img src="docs/screenshots/eventhub-events.png" alt="EventHub Events page with event cards" width="900"/>
  <br><em>Events page — search, filters, and Book Now flow (POM + fixtures)</em>
</p>

<p align="center">
  <img src="docs/screenshots/eventhub-booking.png" alt="EventHub booking form" width="900"/>
  <br><em>Booking page — form validation, ticket counter, total amount check</em>
</p>

### Allure Report (CI → GitHub Pages)

<p align="center">
  <img src="docs/screenshots/allure-overview.png" alt="Allure report overview dashboard" width="900"/>
  <br><em>Live Allure dashboard — 12 tests, E2E + API suites, GitHub Actions executor</em>
</p>

<p align="center">
  <img src="docs/screenshots/allure-environment.png" alt="Allure environment with MySQL metadata" width="700"/>
  <br><em>Environment metadata — UI + API + MySQL validation layers</em>
</p>

> Refresh screenshots after major changes: `npm run screenshots:readme`

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Test Layer                           │
│  tests/e2e/          tests/api/         fixtures/           │
│  (UI, Hybrid)        (REST API)         (auth, screenshots) │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                     Page Object Layer                       │
│  POManager → LoginPage · EventsPage · BookingPage · ...     │
│              BasePage (shared helpers)                        │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                      Utils & Config                         │
│  env.config · test-data · auth.helper · allure.helper       │
│  db.helper (MySQL pool & queries)                           │
└──────────────────────────┬──────────────────────────────────┘
                           │
         ┌─────────────────┼─────────────────┐
         ▼                 ▼                 ▼
   EventHub UI      EventHub API       MySQL Database
 eventhub...        api.eventhub...    events table (optional)
```

---

## Project Structure

```
eventhub-playwright-framework/
├── docs/
│   └── screenshots/            # README portfolio screenshots
├── .github/workflows/
│   └── playwright.yml          # CI: tests → artifacts → Allure → GitHub Pages
├── config/allure/
│   └── categories.json         # Allure report categories
├── fixtures/
│   └── auth.fixture.js         # loggedInPage, poManager, screenshots
├── pageobjects/
│   ├── BasePage.js             # Reusable UI actions
│   ├── POManager.js            # Page object factory
│   ├── LoginPage.js
│   ├── EventsPage.js
│   ├── BookingPage.js
│   ├── MyBookingsPage.js
│   └── AdminEventsPage.js
├── tests/
│   ├── api/                    # *.api.spec.js
│   └── e2e/                    # UI & hybrid specs
├── utils/
│   ├── env.config.js           # Environment loader
│   ├── test-data.js            # Centralized test data
│   ├── auth.helper.js          # JWT token helper
│   ├── allure.helper.js        # Allure labels & metadata
│   └── db.helper.js            # MySQL connection pool & queries
├── scripts/
│   └── capture-readme-screenshots.js  # Regenerate README screenshots
├── global-setup.js             # Allure categories setup
├── playwright.config.js
├── Dockerfile
├── docker-compose.yml
└── .env.example
```

---

## Quick Start

### Prerequisites

- Node.js 18+
- npm 9+

### 1. Clone & Install

```bash
git clone https://github.com/DuishonAbdykerimov/eventhub-playwright-framework.git
cd eventhub-playwright-framework
npm install
npx playwright install chromium
```

### 2. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` with your EventHub practice account credentials.

### 3. Run Tests

```bash
npm test                 # all tests (E2E + API)
npm run test:e2e         # UI tests only
npm run test:api         # API tests only
npm run test:smoke       # smoke suite (@smoke tag)
npm run test:headed      # visible browser
npm run test:allure      # tests + generate Allure report
npm run allure:open      # open Allure locally
```

---

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `BASE_URL` | UI application URL | `https://eventhub.rahulshettyacademy.com` |
| `API_BASE_URL` | API base URL | `https://api.eventhub.rahulshettyacademy.com` |
| `TEST_EMAIL` | Test user email | — |
| `TEST_PASSWORD` | Test user password | — |
| `TEST_CUSTOMER_NAME` | Booking form name | `Duishon Abdykerimov` |
| `TEST_CUSTOMER_PHONE` | Booking form phone | `+996704084169` |
| `DB_HOST` | MySQL host | — |
| `DB_PORT` | MySQL port | `3306` |
| `DB_USER` | MySQL username | — |
| `DB_PASSWORD` | MySQL password | — |
| `DB_NAME` | MySQL database name | — |

> Credentials are never committed. Use `.env` locally and GitHub Secrets in CI.
> Database tests are **skipped automatically** when `DB_*` variables are not set.

---

## Database Validation

Three-layer data consistency checks across the EventHub stack:

| Layer | Test | What is validated |
|-------|------|-------------------|
| **UI ↔ API** | `tests/e2e/eventhub-hybrid.spec.js` | Event card count on UI matches `GET /api/events` |
| **API ↔ DB** | `tests/api/database-cross-check.api.spec.js` | API payload matches MySQL `events` table (count, title, price, seats, etc.) |

Together these tests form a full **UI → API → Database** cross-check for production-level QA.

### MySQL Setup

1. **Install MySQL** locally ([MySQL Community Server](https://dev.mysql.com/downloads/mysql/) or Docker):

```bash
docker run -d --name eventhub-mysql \
  -e MYSQL_ROOT_PASSWORD=root \
  -e MYSQL_DATABASE=eventhub \
  -p 3306:3306 \
  mysql:8
```

2. **Import the EventHub schema** (provided in the RSA course materials or your backend `db.sql`).

3. **Configure `.env`** with database credentials:

```bash
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=root
DB_NAME=eventhub
```

4. **Run the database cross-check test**:

```bash
npm run test:api -- tests/api/database-cross-check.api.spec.js
```

The test compares `id`, `title`, `category`, `city`, `venue`, `price`, `totalSeats`, `availableSeats`, and `eventDate` between the REST API and the `events` table.

> **Note:** The hosted EventHub practice environment does not expose MySQL publicly. Database validation requires access to the backend database (local clone or course-provided credentials).

---

## Test Coverage

| Tag | Type | Scenario |
|-----|------|----------|
| `@smoke` | E2E | Login → Events → Book event |
| `@smoke` | API | GET /api/events with JWT |
| `@regression` | E2E | Full flow + Admin event creation |
| `@regression` | E2E | My Bookings → View Details |
| `@regression` | Hybrid | UI event count vs API response |
| `@regression` | API | API event list vs MySQL `events` table |
| `@negative` | E2E | Invalid login, empty credentials |
| `@negative` | API | Wrong password, missing/invalid token |

---

## Reporting

### Allure Report

- Full-page **screenshots** on every E2E test
- **Environment info**: browser, URLs, CI/local, Node version
- **Categories**: Product defects, Test defects, Broken tests
- **Epic / Feature / Story** labels per test suite

```bash
npm run test:allure
npm run allure:open
```

**Live report (CI):** https://duishonabdykerimov.github.io/eventhub-playwright-framework/

> Enable once: **Repo Settings → Pages → Build and deployment → GitHub Actions**

### Playwright HTML Report

```bash
npm run report
```

---

## Docker

Run the full suite without local Playwright installation:

```bash
cp .env.example .env

npm run docker:build
npm run docker:test          # all tests
npm run docker:test:e2e      # UI only
npm run docker:test:api      # API only
```

Reports are mounted to `./playwright-report` and `./test-results`.

---

## CI/CD Pipeline

On every **push** and **pull request** to `main`:

```
┌──────────┐    ┌─────────────┐    ┌────────────────┐    ┌──────────────┐
│  Checkout │ → │ npm ci +    │ → │ Run Playwright │ → │ Upload       │
│           │    │ Playwright  │    │ (E2E + API)    │    │ artifacts    │
└──────────┘    └─────────────┘    └────────────────┘    └──────┬───────┘
                                                                   │
                    ┌──────────────────────────────────────────────▼
                    │  Generate Allure → Deploy to GitHub Pages (main only)
                    └──────────────────────────────────────────────────────
```

GitHub Secrets (optional): `TEST_EMAIL`, `TEST_PASSWORD`

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| [Playwright](https://playwright.dev/) | E2E + API testing |
| [Allure Report](https://allurereport.org/) | Rich test reporting |
| [dotenv](https://github.com/motdotla/dotenv) | Environment management |
| [mysql2](https://github.com/sidorares/node-mysql2) | MySQL driver for DB validation |
| [Docker](https://www.docker.com/) | Containerized test execution |
| [GitHub Actions](https://github.com/features/actions) | CI/CD + Pages deployment |

---

## RU — Кратко

Фреймворк автоматизации для портфолио **Middle+/Senior QA**:

- POM + фикстуры + hybrid UI/API тесты
- **MySQL cross-check** — сверка API с таблицей `events`
- Allure отчёты со скриншотами на GitHub Pages
- Docker + GitHub Actions CI/CD
- Негативные сценарии (UI + API)
- Конфигурация через `.env`

```bash
cp .env.example .env && npm install && npx playwright install chromium
npm test
npm run test:allure && npm run allure:open
```

---

## Author

**Duishon Abdykerimov** — QA Automation Engineer

Portfolio project demonstrating production-level Playwright framework design.
