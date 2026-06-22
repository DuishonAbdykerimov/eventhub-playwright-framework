const { test, expect } = require('../../fixtures/auth.fixture');
const { suiteMeta } = require('../../utils/allure.helper');
const { POManager } = require('../../pageobjects/POManager');
const { BASE_URL } = require('../../utils/env.config');
const { TEST_DATA } = require('../../utils/test-data');

test.describe('EventHub — Negative E2E', () => {

    test.beforeEach(async () => {
        await suiteMeta({
            epic: 'Authentication',
            feature: 'Login',
            layer: 'e2e',
            severity: 'normal',
            tags: ['negative'],
        });
    });

    test('Invalid credentials show error and stay on login page', {
        tag: ['@negative'],
    }, async ({ page }) => {
        const loginPage = new POManager(page).getLoginPage();
        const { invalidUser } = TEST_DATA;

        await loginPage.attemptLogin(invalidUser.email, invalidUser.password);

        await expect(page).toHaveURL(`${BASE_URL}/login`);
        await expect(loginPage.errorMessage).toBeVisible();
    });

    test('Empty credentials prevent login', {
        tag: ['@negative'],
    }, async ({ page }) => {
        const loginPage = new POManager(page).getLoginPage();

        await loginPage.submitEmptyForm();

        await expect(page).toHaveURL(`${BASE_URL}/login`);
        await expect(loginPage.loginButton).toBeVisible();
        await expect(loginPage.emailInput).toBeVisible();
    });
});
