const { test } = require('../../fixtures/auth.fixture');
const { TEST_USER } = require('../../utils/env.config');

test.describe('EventHub - Full Flow with BasePage', () => {

    test('Full Booking + My Bookings Flow', async ({ loggedInPage, poManager }) => {

        const eventsPage = poManager.getEventsPage();
        const bookingPage = poManager.getBookingPage();
        const myBookingsPage = poManager.getMyBookingsPage();

        await eventsPage.goToEvents();
        await eventsPage.clickBookNowOnSecondEvent();

        await bookingPage.fillBookingForm(
            'Duishon Abdykerimov',
            TEST_USER.email,
            '+996704084169',
            1
        );

        await bookingPage.confirmBooking();
        await bookingPage.verifyBookingSuccess();

        await myBookingsPage.goToMyBookings();
        await myBookingsPage.clickViewDetailsOnFirstBooking();
        await myBookingsPage.verifyEventDetailsVisible();
        await myBookingsPage.verifyBookingEventTitle('Hollywood Monsoon Night');

        console.log('🎉 Полный цикл (Booking + My Bookings) успешно пройден с BasePage!');
    });
});
