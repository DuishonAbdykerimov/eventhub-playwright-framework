const { test, expect } = require('../../fixtures/auth.fixture');
const { getAuthToken, API_BASE_URL } = require('../../utils/auth.helper');

test.describe('EventHub - Hybrid UI + API Tests', () => {

    let authToken;

    test.beforeAll(async ({ request }) => {
        authToken = await getAuthToken(request);
    });

    test('Hybrid: UI Events page + API validation', async ({ loggedInPage, poManager, request }) => {

        const eventsPage = poManager.getEventsPage();

        console.log('🚀 Starting UI part...');
        await eventsPage.goToEvents();

        console.log('🔗 Starting API part...');

        const apiResponse = await request.get(`${API_BASE_URL}/api/events`, {
            headers: {
                Authorization: `Bearer ${authToken}`,
            },
        });

        expect(apiResponse.ok()).toBeTruthy();
        const apiBody = await apiResponse.json();

        const apiEventCount = apiBody.data?.length || 0;
        console.log(`📊 API: Найдено событий = ${apiEventCount}`);

        await expect(eventsPage.eventCards).toHaveCount(apiEventCount, { timeout: 15000 });
        const uiEventCount = await eventsPage.getEventCount();
        console.log(`📊 UI: Найдено событий на странице = ${uiEventCount}`);

        expect(uiEventCount).toBe(apiEventCount);
        console.log('🎉 UI и API данные совпадают!');

        expect(apiEventCount).toBeGreaterThan(0);
        expect(apiBody.success).toBe(true);
    });
});
