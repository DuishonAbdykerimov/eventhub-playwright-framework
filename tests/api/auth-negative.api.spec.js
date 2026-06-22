const { test, expect } = require('@playwright/test');
const { suiteMeta } = require('../../utils/allure.helper');
const { TEST_USER } = require('../../utils/env.config');

test.describe('EventHub — Negative API', () => {

    test.beforeEach(async () => {
        await suiteMeta({
            epic: 'Authentication',
            feature: 'REST API Security',
            layer: 'api',
            severity: 'normal',
            tags: ['negative'],
        });
    });

    test('POST /api/auth/login — invalid password returns 400', {
        tag: ['@negative'],
    }, async ({ request }) => {
        const response = await request.post('/api/auth/login', {
            data: {
                email: TEST_USER.email,
                password: 'wrong-password',
            },
        });

        expect(response.status()).toBe(400);

        const body = await response.json();
        expect(body.success).toBe(false);
        expect(body.error).toContain('Invalid email or password');
    });

    test('GET /api/events — no token returns 401', {
        tag: ['@negative'],
    }, async ({ request }) => {
        const response = await request.get('/api/events');

        expect(response.status()).toBe(401);

        const body = await response.json();
        expect(body.success).toBe(false);
        expect(body.error).toBe('Unauthorized');
    });

    test('GET /api/bookings — invalid token returns 401', {
        tag: ['@negative'],
    }, async ({ request }) => {
        const response = await request.get('/api/bookings', {
            headers: { Authorization: 'Bearer invalid-token' },
        });

        expect(response.status()).toBe(401);
    });
});
