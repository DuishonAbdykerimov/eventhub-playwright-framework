const { expect } = require('@playwright/test');

class MyBookingsPage {

    constructor(page) {
        this.page = page;
        this.myBookingsLink = page.getByRole('link', { name: 'My Bookings' });
        this.viewDetailsButtons = page.getByRole('button', { name: 'View Details' });
        this.eventTitle = page.locator('h1');
    }

    async goToMyBookings() {
        await this.myBookingsLink.first().click();
        await this.page.waitForLoadState('networkidle');
    }

    async clickViewDetailsOnFirstBooking() {
        await this.viewDetailsButtons.first().click();
        await this.page.waitForLoadState('networkidle');
    }

    async verifyEventDetailsVisible() {
        await expect(this.eventTitle).toBeVisible();
    }

    async verifyBookingEventTitle(titlePart) {
        await expect(this.eventTitle).toContainText(titlePart);
    }
}

module.exports = { MyBookingsPage };
