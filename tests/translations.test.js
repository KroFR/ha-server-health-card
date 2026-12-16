const { test } = require('node:test');
const assert = require('node:assert/strict');
const { card, Editor } = require('./fixtures/card.cjs');
for (const [language, expected] of [['en', 'CPU'], ['fr', 'CPU'], ['de', 'CPU']]) {
	test(`${language} CPU label resolves`, () => {
		const instance = card(); instance._hass.language = language;
		assert.equal(instance._t('labels.cpu'), expected);
	});
}
test('Unknown language falls back to English', () => { const instance = card(); instance._hass.language = 'es'; assert.equal(instance._t('diagnostic.missing'), 'Sensor not found'); });
test('Editor defaults contain the card type', () => assert.equal(Editor.DEFAULTS.type, 'custom:ha-server-health-card'));
