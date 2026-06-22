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
| **Best practices** | Auto-waiting, role-based locators, `data-testid`, retries in CI |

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
└──────────────────────────┬──────────────────────────────────┘
                           │
         ┌─────────────────┴─────────────────┐
         ▼                                   ▼
   EventHub UI                         EventHub API
 eventhub.rahulshettyacademy.com    api.eventhub.rahulshettyacademy.com
```

---

## Project Structure

```
eventhub-playwright-framework/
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
│   └── allure.helper.js        # Allure labels & metadata
├── global-setup.js             # Allure environment.properties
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

> Credentials are never committed. Use `.env` locally and GitHub Secrets in CI.

---

## Test Coverage

| Tag | Type | Scenario |
|-----|------|----------|
| `@smoke` | E2E | Login → Events → Book event |
| `@smoke` | API | GET /api/events with JWT |
| `@regression` | E2E | Full flow + Admin event creation |
| `@regression` | E2E | My Bookings → View Details |
| `@regression` | Hybrid | UI event count vs API response |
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
| [Docker](https://www.docker.com/) | Containerized test execution |
| [GitHub Actions](https://github.com/features/actions) | CI/CD + Pages deployment |

---

## RU — Кратко

Фреймворк автоматизации для портфолио **Middle+/Senior QA**:

- POM + фикстуры + hybrid UI/API тесты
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
