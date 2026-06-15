const { BasePage } = require('./BasePage');

class EventsPage extends BasePage {

    constructor(page) {
        super(page);
        this.navEvents = page.locator('#nav-events');
        this.eventCards = page.getByTestId('event-card');
        this.bookNowLinks = page.getByTestId('event-card').getByRole('link', { name: 'Book Now' });
    }

    async goToEvents() {
        await this.navEvents.click();
        await this.page.getByRole('link', { name: 'Events' }).first().click();
        await this.eventCards.first().waitFor({ state: 'visible' });
        console.log('✅ Navigated to Events page');
    }

    async clickBookNowOnSecondEvent() {
        const secondBookNow = this.bookNowLinks.nth(1);
        await this.scrollAndClick(secondBookNow);
        await this.page.waitForURL(/\/events\/\d+/);
        console.log('✅ Clicked Book Now on $2,500 event');
    }

    async getEventCount() {
        await this.eventCards.first().waitFor({ state: 'visible' });
        return await this.eventCards.count();
    }
}

module.exports = { EventsPage };