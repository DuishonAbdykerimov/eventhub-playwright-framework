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
        console.log('✅ Navigated to My Bookings page');
    }

    async clickViewDetailsOnFirstBooking() {
        await this.viewDetailsButtons.first().click();
        await this.page.waitForLoadState('networkidle');
        console.log('✅ Clicked View Details on first booking');
    }

    async verifyEventDetailsVisible() {
        await expect(this.eventTitle).toBeVisible();
        console.log('✅ Event Details page is visible');
    }

    async verifyBookingEventTitle(titlePart) {
        await expect(this.eventTitle).toContainText(titlePart);
        console.log(`✅ Verified booking for event: ${titlePart}`);
    }
}

module.exports = { MyBookingsPage };
