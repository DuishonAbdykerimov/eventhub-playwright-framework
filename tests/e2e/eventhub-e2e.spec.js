const { test, expect } = require('../../fixtures/auth.fixture');
const { TEST_USER } = require('../../utils/env.config');

test('EventHub - Full Flow: Login → Events → Book Now', async ({ loggedInPage, poManager }) => {

    const eventsPage = poManager.getEventsPage();
    const bookingPage = poManager.getBookingPage();
    const adminEventsPage = poManager.getAdminEventsPage();

    await eventsPage.goToEvents();
    await eventsPage.clickBookNowOnSecondEvent();

    await bookingPage.fillBookingForm(
        'Duishon Abdykerimov',
        TEST_USER.email,
        '+996704084169'
    );
    await bookingPage.confirmBooking();
    await bookingPage.verifyBookingSuccess();

    console.log('🎉 Полный тест бронирования успешно пройден!');

    await adminEventsPage.goToAdminEvents();

    const eventTitle = `Test Event ${Date.now()}`;
    const futureDate = new Date();
    futureDate.setMonth(futureDate.getMonth() + 3);

    await adminEventsPage.addEvent({
        title: eventTitle,
        description: 'Test Description',
        category: 'Conference',
        city: 'Test City',
        venue: 'Test Location',
        dateTime: futureDate.toISOString().slice(0, 16),
        price: 100,
        seats: 100,
    });
    await adminEventsPage.verifyEventAdded(eventTitle);
});

test('EventHub - My Bookings → View Details', async ({ loggedInPage, poManager }) => {

    const myBookingsPage = poManager.getMyBookingsPage();

    await myBookingsPage.goToMyBookings();
    await myBookingsPage.clickViewDetailsOnFirstBooking();
    await myBookingsPage.verifyEventDetailsVisible();
    await myBookingsPage.verifyBookingEventTitle('Hollywood Monsoon Night');

    console.log('🎉 My Bookings → View Details тест пройден успешно!');
});
