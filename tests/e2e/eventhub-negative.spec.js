const { test, expect } = require('../../fixtures/auth.fixture');
const { POManager } = require('../../pageobjects/POManager');
const { BASE_URL } = require('../../utils/env.config');

test.describe('EventHub E2E - Negative Tests', () => {

    test('Неверные credentials — остаёмся на странице логина', async ({ page }) => {
        const poManager = new POManager(page);
        const loginPage = poManager.getLoginPage();

        await loginPage.attemptLogin('wrong@test.com', 'wrongpass');

        await expect(page).toHaveURL(`${BASE_URL}/login`);
        await expect(loginPage.errorMessage).toBeVisible();
    });
});
