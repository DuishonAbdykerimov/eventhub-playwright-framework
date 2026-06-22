const fs = require('fs');
const path = require('path');
const { BASE_URL, API_BASE_URL, TEST_USER } = require('./utils/env.config');

module.exports = async () => {
    const resultsDir = path.join(__dirname, 'allure-results');

    if (!fs.existsSync(resultsDir)) {
        fs.mkdirSync(resultsDir, { recursive: true });
    }

    const environment = [
        'Project=EventHub Playwright Framework',
        `Browser=Chromium`,
        `Base.URL=${BASE_URL}`,
        `API.URL=${API_BASE_URL}`,
        `Test.User=${TEST_USER.email}`,
        `Environment=${process.env.CI ? 'CI (GitHub Actions)' : 'Local'}`,
        `Node.Version=${process.version}`,
        `OS=${process.platform}`,
    ].join('\n');

    fs.writeFileSync(path.join(resultsDir, 'environment.properties'), environment);

    const categoriesSource = path.join(__dirname, 'config/allure/categories.json');
    if (fs.existsSync(categoriesSource)) {
        fs.copyFileSync(categoriesSource, path.join(resultsDir, 'categories.json'));
    }
};
