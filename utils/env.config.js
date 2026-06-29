require('dotenv').config();

const BASE_URL = process.env.BASE_URL || 'https://eventhub.rahulshettyacademy.com';
const API_BASE_URL = process.env.API_BASE_URL || 'https://api.eventhub.rahulshettyacademy.com';

const TEST_USER = {
    email: process.env.TEST_EMAIL || 'mrsnouden47@yahoo.com',
    password: process.env.TEST_PASSWORD || 'learningDk123*',
};

const DB_CONFIG = {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
};

module.exports = { BASE_URL, API_BASE_URL, TEST_USER, DB_CONFIG };
