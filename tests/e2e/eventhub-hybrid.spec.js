const { test, expect } = require('../../fixtures/auth.fixture');
const { suiteMeta } = require('../../utils/allure.helper');
const { getAuthToken, API_BASE_URL } = require('../../utils/auth.helper');

test.describe('EventHub — Hybrid UI + API', () => {

    let authToken;

    test.beforeAll(async ({ request }) => {
        authToken = await getAuthToken(request);
    });

    test.beforeEach(async () => {
        await suiteMeta({
            epic: 'Events',
            feature: 'Data Consistency',
            story: 'UI vs API event count',
            layer: 'hybrid',
            severity: 'normal',
        });
    });

    test('UI event count matches API response', {
        tag: ['@regression'],
    }, async ({ loggedInPage, poManager, request }) => {

        const eventsPage = poManager.getEventsPage();

        await eventsPage.goToEvents();

        const apiResponse = await request.get(`${API_BASE_URL}/api/events`, {
            headers: { Authorization: `Bearer ${authToken}` },
        });

        expect(apiResponse.ok()).toBeTruthy();
        const apiBody = await apiResponse.json();
        const apiEventCount = apiBody.data?.length || 0;

        await expect(eventsPage.eventCards).toHaveCount(apiEventCount, { timeout: 15_000 });

        const uiEventCount = await eventsPage.getEventCount();
        expect(uiEventCount).toBe(apiEventCount);
        expect(apiBody.success).toBe(true);
    });
});
