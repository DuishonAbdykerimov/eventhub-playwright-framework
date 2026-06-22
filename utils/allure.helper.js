const { epic, feature, story, severity, label, tag } = require('allure-js-commons');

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

module.exports = { suiteMeta };
