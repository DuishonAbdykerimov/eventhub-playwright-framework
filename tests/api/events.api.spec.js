const { test, expect } = require('@playwright/test');
const { suiteMeta } = require('../../utils/allure.helper');
const { getAuthToken } = require('../../utils/auth.helper.js');

test.describe('EventHub — API Events', () => {

    let authToken;

    test.beforeAll(async ({ request }) => {
        authToken = await getAuthToken(request);
    });

    test.beforeEach(async () => {
        await suiteMeta({
            epic: 'Events',
            feature: 'REST API',
            layer: 'api',
            severity: 'critical',
        });
    });

    test('GET /api/events — returns event list', {
        tag: ['@smoke', '@regression'],
    }, async ({ request }) => {
        const response = await request.get('/api/events', {
            headers: { Authorization: `Bearer ${authToken}` },
        });

        expect(response.ok()).toBeTruthy();
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(body.success).toBe(true);
        expect(Array.isArray(body.data)).toBe(true);
        expect(body.data.length).toBeGreaterThan(0);
    });

    test('GET /api/bookings — returns user bookings', {
        tag: ['@regression'],
    }, async ({ request }) => {
        const response = await request.get('/api/bookings', {
            headers: { Authorization: `Bearer ${authToken}` },
        });

        expect(response.ok()).toBeTruthy();

        const body = await response.json();
        expect(body.success).toBe(true);
        expect(Array.isArray(body.data)).toBe(true);
    });
});
