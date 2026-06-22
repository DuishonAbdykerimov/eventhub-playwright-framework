const { TEST_USER } = require('./env.config');

const TEST_DATA = {
    user: TEST_USER,
    customer: {
        name: process.env.TEST_CUSTOMER_NAME || 'Duishon Abdykerimov',
        phone: process.env.TEST_CUSTOMER_PHONE || '+996704084169',
    },
    invalidUser: {
        email: 'wrong@test.com',
        password: 'wrongpass',
    },
    event: {
        titlePrefix: 'Test Event',
        description: 'Automated test event',
        category: 'Conference',
        city: 'Test City',
        venue: 'Test Location',
        price: 100,
        seats: 100,
    },
    booking: {
        eventTitlePart: 'Hollywood Monsoon Night',
        tickets: {
            single: 1,
            double: 2,
        },
        expectedTotal: 5000,
    },
};

module.exports = { TEST_DATA };
