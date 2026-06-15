const { expect } = require('@playwright/test');
const { API_BASE_URL, TEST_USER } = require('./env.config');

async function getAuthToken(request) {
    const response = await request.post(`${API_BASE_URL}/api/auth/login`, {
        data: TEST_USER,
    });

    expect(response.ok()).toBeTruthy();

    const body = await response.json();
    expect(body.token).toBeDefined();

    console.log('✅ Auth token received successfully');
    return body.token;
}

module.exports = { getAuthToken, TEST_USER, API_BASE_URL };
