const { test, expect } = require('../../fixtures/auth.fixture');
const { suiteMeta } = require('../../utils/allure.helper');
const { TEST_DATA } = require('../../utils/test-data');

test.describe('EventHub — Full Booking Flow', () => {

    test.beforeEach(async () => {
        await suiteMeta({
            epic: 'Booking',
            feature: 'End-to-End',
            layer: 'e2e',
            severity: 'critical',
        });
    });

    test('Login → Events → Book → Admin', {
        tag: ['@smoke', '@regression'],
    }, async ({ loggedInPage, poManager }) => {

        const eventsPage = poManager.getEventsPage();
        const bookingPage = poManager.getBookingPage();
        const adminEventsPage = poManager.getAdminEventsPage();
        const { user, customer, event } = TEST_DATA;

        await eventsPage.goToEvents();
        await eventsPage.clickBookNowOnSecondEvent();

        await bookingPage.fillBookingForm(
            customer.name,
            user.email,
            customer.phone,
        );
        await bookingPage.confirmBooking();
        await bookingPage.verifyBookingSuccess();

        await adminEventsPage.goToAdminEvents();

        const eventTitle = `${event.titlePrefix} ${Date.now()}`;
        const futureDate = new Date();
        futureDate.setMonth(futureDate.getMonth() + 3);

        await adminEventsPage.addEvent({
            title: eventTitle,
            description: event.description,
            category: event.category,
            city: event.city,
            venue: event.venue,
            dateTime: futureDate.toISOString().slice(0, 16),
            price: event.price,
            seats: event.seats,
        });
        await adminEventsPage.verifyEventAdded(eventTitle);
    });

    test('My Bookings → View Details', {
        tag: ['@regression'],
    }, async ({ loggedInPage, poManager }) => {

        const myBookingsPage = poManager.getMyBookingsPage();
        const { booking } = TEST_DATA;

        await myBookingsPage.goToMyBookings();
        await myBookingsPage.clickViewDetailsOnFirstBooking();
        await myBookingsPage.verifyEventDetailsVisible();
        await myBookingsPage.verifyBookingEventTitle(booking.eventTitlePart);
    });
});
