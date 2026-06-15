const { test, expect } = require('@playwright/test');
const { TEST_USER } = require('../../utils/env.config');

test.describe('EventHub API - Negative Tests', () => {

    test('POST /api/auth/login - неверный пароль возвращает 400', async ({ request }) => {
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

    test('GET /api/events - без токена возвращает 401', async ({ request }) => {
        const response = await request.get('/api/events');

        expect(response.status()).toBe(401);

        const body = await response.json();
        expect(body.success).toBe(false);
        expect(body.error).toBe('Unauthorized');
    });

    test('GET /api/bookings - невалидный токен возвращает 401', async ({ request }) => {
        const response = await request.get('/api/bookings', {
            headers: {
                Authorization: 'Bearer invalid-token',
            },
        });

        expect(response.status()).toBe(401);
    });
});
