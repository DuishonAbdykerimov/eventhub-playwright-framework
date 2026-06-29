const { test, expect } = require('@playwright/test');
const { suiteMeta } = require('../../utils/allure.helper');
const { getAuthToken } = require('../../utils/auth.helper');
const { isDbConfigured, getEvents, closePool } = require('../../utils/db.helper');

const dbReady = isDbConfigured();

/** Fields compared between API response and MySQL `events` table */
const COMPARED_FIELDS = ['title', 'category', 'city', 'venue', 'price', 'totalSeats', 'availableSeats'];

/**
 * Normalizes API event payload for apples-to-apples comparison with DB rows.
 * @param {Record<string, unknown>} event
 */
function normalizeApiEvent(event) {
    return {
        id: Number(event.id),
        title: String(event.title ?? ''),
        category: String(event.category ?? ''),
        city: String(event.city ?? ''),
        venue: String(event.venue ?? ''),
        price: event.price === undefined || event.price === null ? '' : String(event.price),
        totalSeats: Number(event.totalSeats),
        availableSeats: Number(event.availableSeats),
        eventDate: event.eventDate ? new Date(event.eventDate).toISOString() : '',
    };
}

test.describe('EventHub — API ↔ Database Cross-Check', () => {
    test.skip(!dbReady, 'MySQL credentials are not configured — set DB_* variables in .env');

    let authToken;

    test.beforeAll(async ({ request }) => {
        authToken = await getAuthToken(request);
    });

    test.afterAll(async () => {
        await closePool();
    });

    test.beforeEach(async () => {
        await suiteMeta({
            epic: 'Events',
            feature: 'Data Consistency',
            story: 'API vs MySQL events table',
            layer: 'api',
            severity: 'critical',
            tags: ['database'],
        });
    });

    test('API event list matches MySQL events table', {
        tag: ['@regression'],
    }, async ({ request }) => {
        const apiResponse = await request.get('/api/events', {
            headers: { Authorization: `Bearer ${authToken}` },
        });

        expect(apiResponse.ok()).toBeTruthy();
        expect(apiResponse.status()).toBe(200);

        const apiBody = await apiResponse.json();
        expect(apiBody.success).toBe(true);
        expect(Array.isArray(apiBody.data)).toBe(true);

        const apiEvents = apiBody.data.map(normalizeApiEvent).sort((a, b) => a.id - b.id);
        const dbEvents = (await getEvents()).sort((a, b) => a.id - b.id);

        // 1. Record count must match
        expect(apiEvents.length).toBe(dbEvents.length);

        // 2. Build lookup maps by event id for detailed field comparison
        const dbById = new Map(dbEvents.map((event) => [event.id, event]));

        for (const apiEvent of apiEvents) {
            const dbEvent = dbById.get(apiEvent.id);
            expect(dbEvent, `Event id=${apiEvent.id} exists in DB`).toBeDefined();

            for (const field of COMPARED_FIELDS) {
                expect(
                    apiEvent[field],
                    `Event id=${apiEvent.id}: API.${field} vs DB.${field}`,
                ).toBe(dbEvent[field]);
            }

            // Compare dates at millisecond precision (API ISO vs MySQL DATETIME)
            expect(new Date(apiEvent.eventDate).getTime()).toBe(new Date(dbEvent.eventDate).getTime());
        }
    });
});
