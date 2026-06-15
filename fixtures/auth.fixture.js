const { test: baseTest, expect } = require('@playwright/test');
const { POManager } = require('../pageobjects/POManager');
const { TEST_USER } = require('../utils/env.config');

const test = baseTest.extend({
    poManager: async ({ page }, use) => {
        await use(new POManager(page));
    },

    loggedInPage: async ({ page, poManager }, use) => {
        console.log('🔑 Performing auto login...');
        await poManager.getLoginPage().login(TEST_USER.email, TEST_USER.password);
        await use(page);
    },
});

module.exports = { test, expect };
