class BasePage {
    constructor(page) {
        this.page = page;
    }

    async goto(url) {
        await this.page.goto(url, { waitUntil: 'networkidle' });
    }

    async waitForNetworkIdle() {
        await this.page.waitForLoadState('networkidle');
    }

    async scrollAndClick(locator) {
        await locator.scrollIntoViewIfNeeded();
        await locator.click();
    }

    async safeClick(selector) {
        const element = this.page.locator(selector).first();
        await element.waitFor({ state: 'visible', timeout: 10000 });
        await this.scrollAndClick(element);
    }

    async isVisible(locator, timeout = 10000) {
        try {
            await locator.waitFor({ state: 'visible', timeout });
            return true;
        } catch {
            return false;
        }
    }
}

module.exports = { BasePage };