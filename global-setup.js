const fs = require('fs');
const path = require('path');

module.exports = async () => {
    const resultsDir = path.join(__dirname, 'allure-results');

    if (!fs.existsSync(resultsDir)) {
        fs.mkdirSync(resultsDir, { recursive: true });
    }

    // Environment metadata is written by allure-playwright via playwright.config.js → environmentInfo

    const categoriesSource = path.join(__dirname, 'config/allure/categories.json');
    if (fs.existsSync(categoriesSource)) {
        fs.copyFileSync(categoriesSource, path.join(resultsDir, 'categories.json'));
    }
};
