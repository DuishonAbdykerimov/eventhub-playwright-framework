const { test, expect } = require('@playwright/test');
const { getAuthToken } = require('../../utils/auth.helper.js');

test.describe('EventHub API Tests - Events', () => {

    let authToken;

    test.beforeAll(async ({ request }) => {
        authToken = await getAuthToken(request);
    });

    test('GET /api/events - Получить список событий', async ({ request }) => {
        const response = await request.get('/api/events', {
            headers: {
                Authorization: `Bearer ${authToken}`,
            },
        });

        expect(response.ok()).toBeTruthy();
        expect(response.status()).toBe(200);

        const body = await response.json();

        expect(body.success).toBe(true);
        expect(Array.isArray(body.data)).toBe(true);
        expect(body.data.length).toBeGreaterThan(0);

        console.log(`✅ Получено событий: ${body.data.length}`);
    });

    test('GET /api/bookings - Получить мои бронирования', async ({ request }) => {
        const response = await request.get('/api/bookings', {
            headers: {
                Authorization: `Bearer ${authToken}`,
            },
        });

        expect(response.ok()).toBeTruthy();
        const body = await response.json();
        console.log(`✅ Найдено бронирований: ${body.data?.length || 0}`);
    });
});
