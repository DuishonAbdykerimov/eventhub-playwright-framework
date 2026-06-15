const { expect } = require('@playwright/test');

class BookingPage {

    constructor(page) {
        this.page = page;

        this.fullNameInput = page.getByPlaceholder('Your full name');
        this.emailInput = page.getByPlaceholder('you@email.com');
        this.phoneInput = page.getByPlaceholder('+91 98765 43210');

        this.ticketPlusButton = page.locator('button').filter({ hasText: '+' }).first();
        this.confirmBookingBtn = page.getByRole('button', { name: 'Confirm Booking' });
        this.successMessage = page.getByRole('heading', { name: /Booking Confirmed|Success/i });
        this.totalRow = page.getByText('Total', { exact: true }).locator('..');
    }

    async fillBookingForm(name, email, phone, tickets = 1) {
        await this.fullNameInput.fill(name);
        await this.emailInput.fill(email);
        await this.phoneInput.fill(phone);

        for (let i = 1; i < tickets; i++) {
            await this.ticketPlusButton.click();
        }

        await expect(this.confirmBookingBtn).toBeEnabled({ timeout: 10000 });
        console.log(`✅ Booking form filled with ${tickets} ticket(s)`);
    }

    async confirmBooking() {
        await this.confirmBookingBtn.scrollIntoViewIfNeeded();
        await this.confirmBookingBtn.click();
        await this.page.waitForLoadState('networkidle');
        console.log('✅ Confirm Booking clicked');
    }

    async verifyBookingSuccess() {
        await expect(this.successMessage).toBeVisible({ timeout: 15000 });
        console.log('🎉 Booking confirmed successfully!');
    }

    async verifyTotalAmount(expectedAmount) {
        const formattedAmount = `$${expectedAmount.toLocaleString('en-US')}`;
        await expect(this.totalRow).toContainText(formattedAmount);
        console.log(`✅ Total amount verified: ${formattedAmount}`);
    }
}

module.exports = { BookingPage };
