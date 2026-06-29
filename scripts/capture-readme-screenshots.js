/**
 * Captures README portfolio screenshots (EventHub UI + live Allure report).
 * Run: npm run screenshots:readme
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('@playwright/test');
const { POManager } = require('../pageobjects/POManager');
const { BASE_URL, TEST_USER } = require('../utils/env.config');

const OUTPUT_DIR = path.join(__dirname, '../docs/screenshots');
const ALLURE_URL = 'https://duishonabdykerimov.github.io/eventhub-playwright-framework/';

async function captureEventHubScreenshots(page) {
    const poManager = new POManager(page);

    await poManager.getLoginPage().login(TEST_USER.email, TEST_USER.password);
    await poManager.getEventsPage().goToEvents();
    await page.waitForTimeout(1000);

    await page.screenshot({
        path: path.join(OUTPUT_DIR, 'eventhub-events.png'),
        fullPage: false,
    });

    await poManager.getEventsPage().clickBookNowOnSecondEvent();
    await page.waitForTimeout(1000);

    await page.screenshot({
        path: path.join(OUTPUT_DIR, 'eventhub-booking.png'),
        fullPage: false,
    });
}

async function captureAllureScreenshots(page) {
    await page.goto(ALLURE_URL, { waitUntil: 'networkidle', timeout: 60_000 });
    await page.waitForTimeout(2000);

    await page.screenshot({
        path: path.join(OUTPUT_DIR, 'allure-overview.png'),
        fullPage: false,
    });

    const environmentWidget = page.locator('.widget').filter({ hasText: 'Environment' }).first();
    await environmentWidget.scrollIntoViewIfNeeded();

    const showAllButton = environmentWidget.getByText('Show all');
    if (await showAllButton.isVisible().catch(() => false)) {
        await showAllButton.click();
        await page.waitForTimeout(300);
    }

    await environmentWidget.screenshot({
        path: path.join(OUTPUT_DIR, 'allure-environment.png'),
    });
}

async function main() {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });

    const browser = await chromium.launch();
    const context = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        deviceScaleFactor: 2,
    });
    const page = await context.newPage();

    try {
        console.log('Capturing EventHub UI screenshots...');
        await captureEventHubScreenshots(page);

        console.log('Capturing Allure report screenshots...');
        await captureAllureScreenshots(page);

        console.log(`Done. Screenshots saved to ${OUTPUT_DIR}`);
    } finally {
        await browser.close();
    }
}

main().catch((error) => {
    console.error('Screenshot capture failed:', error.message);
    process.exit(1);
});
