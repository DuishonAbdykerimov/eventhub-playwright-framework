const { test } = require('../../fixtures/auth.fixture');
const { suiteMeta } = require('../../utils/allure.helper');
const { TEST_DATA } = require('../../utils/test-data');

test.describe('EventHub — Booking with BasePage', () => {

    test.beforeEach(async () => {
        await suiteMeta({
            epic: 'Booking',
            feature: 'Ticket Purchase',
            layer: 'e2e',
            severity: 'critical',
        });
    });

    test('Book event and verify in My Bookings', {
        tag: ['@regression'],
    }, async ({ loggedInPage, poManager }) => {

        const eventsPage = poManager.getEventsPage();
        const bookingPage = poManager.getBookingPage();
        const myBookingsPage = poManager.getMyBookingsPage();
        const { user, customer, booking } = TEST_DATA;

        await eventsPage.goToEvents();
        await eventsPage.clickBookNowOnSecondEvent();

        await bookingPage.fillBookingForm(
            customer.name,
            user.email,
            customer.phone,
            booking.tickets.single,
        );
        await bookingPage.confirmBooking();
        await bookingPage.verifyBookingSuccess();

        await myBookingsPage.goToMyBookings();
        await myBookingsPage.clickViewDetailsOnFirstBooking();
        await myBookingsPage.verifyEventDetailsVisible();
        await myBookingsPage.verifyBookingEventTitle(booking.eventTitlePart);
    });
});
