require('dotenv').config();

const BASE_URL = process.env.BASE_URL || 'https://eventhub.rahulshettyacademy.com';
const API_BASE_URL = process.env.API_BASE_URL || 'https://api.eventhub.rahulshettyacademy.com';

const TEST_USER = {
    email: process.env.TEST_EMAIL || 'mrsnouden47@yahoo.com',
    password: process.env.TEST_PASSWORD || 'learningDk123*',
};

module.exports = { BASE_URL, API_BASE_URL, TEST_USER };
