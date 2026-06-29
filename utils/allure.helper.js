const { epic, feature, story, severity, label, tag } = require('allure-js-commons');
const { DB_CONFIG } = require('./env.config');
const { isDbConfigured } = require('./db.helper');

async function suiteMeta({ epic: epicName, feature: featureName, story: storyName, severity: level, layer, tags = [] }) {
    if (epicName) await epic(epicName);
    if (featureName) await feature(featureName);
    if (storyName) await story(storyName);
    if (level) await severity(level);
    if (layer) await label('layer', layer);

    for (const item of tags) {
        await tag(item);
    }
}

/**
 * Database / SQL metadata for Allure environment blocks.
 * Passwords are never included — only host, port, and database name when configured.
 */
function getDatabaseEnvironmentInfo() {
    const enabled = isDbConfigured();

    return {
        validation_layers: 'UI + API + MySQL',
        db_engine: 'MySQL',
        db_validation: enabled ? 'enabled' : 'skipped (credentials not set)',
        db_host: enabled ? `${DB_CONFIG.host}:${DB_CONFIG.port}` : 'not configured',
        db_name: enabled ? DB_CONFIG.database : 'not configured',
        db_cross_check: 'database-cross-check.api.spec.js',
    };
}

module.exports = { suiteMeta, getDatabaseEnvironmentInfo };
