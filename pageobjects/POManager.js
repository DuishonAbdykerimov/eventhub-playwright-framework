const { LoginPage } = require('./LoginPage');
const { EventsPage } = require('./EventsPage');
const { BookingPage } = require('./BookingPage');
const { MyBookingsPage } = require('./MyBookingsPage');
const { AdminEventsPage } = require('./AdminEventsPage');

class POManager {
    constructor(page) {
        this.page = page;

        this.loginPage = new LoginPage(page);
        this.eventsPage = new EventsPage(page);
        this.bookingPage = new BookingPage(page);
        this.myBookingsPage = new MyBookingsPage(page);
        this.adminEventsPage = new AdminEventsPage(page);
    }

    getLoginPage() { return this.loginPage; }
    getEventsPage() { return this.eventsPage; }
    getBookingPage() { return this.bookingPage; }
    getMyBookingsPage() { return this.myBookingsPage; }
    getAdminEventsPage() { return this.adminEventsPage; }
}

module.exports = { POManager };
