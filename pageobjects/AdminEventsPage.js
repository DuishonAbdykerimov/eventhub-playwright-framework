const { expect } = require('@playwright/test');
const { BASE_URL } = require('../utils/env.config');

class AdminEventsPage {

    constructor(page) {
        this.page = page;
        this.titleInput = page.getByPlaceholder('Event title');
        this.descriptionInput = page.getByPlaceholder('Describe the event…');
        this.categorySelect = page.getByLabel('Category*');
        this.cityInput = page.getByLabel('City*');
        this.venueInput = page.getByLabel('Venue*');
        this.dateTimeInput = page.getByLabel('Event Date & Time*');
        this.priceInput = page.getByLabel('Price ($)*');
        this.seatsInput = page.getByLabel('Total Seats*');
        this.addEventBtn = page.getByRole('button', { name: '+ Add Event' });
    }

    async goToAdminEvents() {
        await this.page.goto(`${BASE_URL}/admin/events`);
        await this.titleInput.waitFor({ state: 'visible' });
        console.log('✅ Navigated to Admin Events page');
    }

    async addEvent({ title, description, category, city, venue, dateTime, price, seats }) {
        await this.titleInput.fill(title);
        await this.descriptionInput.fill(description);
        await this.categorySelect.selectOption(category);
        await this.cityInput.fill(city);
        await this.venueInput.fill(venue);
        await this.dateTimeInput.fill(dateTime);
        await this.priceInput.fill(String(price));
        await this.seatsInput.fill(String(seats));
        await this.addEventBtn.click();
        console.log(`✅ Added event: ${title}`);
    }

    async verifyEventAdded(title) {
        await expect(this.page.getByText(title)).toBeVisible({ timeout: 10000 });
        console.log(`✅ Verified event "${title}" in the list`);
    }
}

module.exports = { AdminEventsPage };
