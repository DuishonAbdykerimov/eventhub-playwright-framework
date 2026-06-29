const mysql = require('mysql2/promise');
const { DB_CONFIG } = require('./env.config');

/** @type {import('mysql2/promise').Pool | null} */
let pool = null;

/**
 * Returns true when all required MySQL env vars are set.
 * Used to skip DB tests in CI/local when credentials are absent.
 */
function isDbConfigured() {
    return Boolean(
        DB_CONFIG.host &&
        DB_CONFIG.user &&
        DB_CONFIG.password &&
        DB_CONFIG.database,
    );
}

/**
 * Lazily creates a shared connection pool (singleton).
 * @returns {Promise<import('mysql2/promise').Pool>}
 */
async function getPool() {
    if (!isDbConfigured()) {
        throw new Error(
            'MySQL is not configured. Set DB_HOST, DB_USER, DB_PASSWORD, and DB_NAME in .env',
        );
    }

    if (!pool) {
        pool = mysql.createPool({
            host: DB_CONFIG.host,
            port: DB_CONFIG.port,
            user: DB_CONFIG.user,
            password: DB_CONFIG.password,
            database: DB_CONFIG.database,
            waitForConnections: true,
            connectionLimit: 5,
            connectTimeout: 10_000,
        });
    }

    return pool;
}

/**
 * Executes a parameterized SQL query and returns result rows.
 * @param {string} sql
 * @param {unknown[]} [params]
 * @returns {Promise<Record<string, unknown>[]>}
 */
async function query(sql, params = []) {
    try {
        const connectionPool = await getPool();
        const [rows] = await connectionPool.execute(sql, params);
        return /** @type {Record<string, unknown>[]} */ (rows);
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        throw new Error(`MySQL query failed: ${message}`);
    }
}

/**
 * Normalizes a DB row to the same shape as the EventHub API `Event` object.
 * Supports both snake_case (Sequelize default) and camelCase column names.
 * @param {Record<string, unknown>} row
 */
function normalizeEventRow(row) {
    const get = (...keys) => {
        for (const key of keys) {
            if (row[key] !== undefined && row[key] !== null) {
                return row[key];
            }
        }
        return undefined;
    };

    const price = get('price');
    const eventDate = get('event_date', 'eventDate');

    return {
        id: Number(get('id')),
        title: String(get('title') ?? ''),
        category: String(get('category') ?? ''),
        city: String(get('city') ?? ''),
        venue: String(get('venue') ?? ''),
        price: price === undefined || price === null ? '' : String(price),
        totalSeats: Number(get('total_seats', 'totalSeats')),
        availableSeats: Number(get('available_seats', 'availableSeats')),
        eventDate: eventDate instanceof Date ? eventDate.toISOString() : String(eventDate ?? ''),
    };
}

/**
 * Fetches all events from the `events` table ordered by primary key.
 * @returns {Promise<ReturnType<typeof normalizeEventRow>[]>}
 */
async function getEvents() {
    const rows = await query(`
        SELECT
            id,
            title,
            category,
            city,
            venue,
            price,
            total_seats,
            available_seats,
            event_date
        FROM events
        ORDER BY id
    `);

    return rows.map(normalizeEventRow);
}

/**
 * Closes the connection pool. Call in test teardown to release resources.
 */
async function closePool() {
    if (pool) {
        await pool.end();
        pool = null;
    }
}

module.exports = {
    isDbConfigured,
    getPool,
    query,
    getEvents,
    normalizeEventRow,
    closePool,
};
