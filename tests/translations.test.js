const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { card, Editor } = require('./fixtures/card.cjs');

const sourcePath = [
	path.resolve(__dirname, '../dist/ha-server-health-card.js'),
	path.resolve(__dirname, '../ha-server-health-card.js')
].find(candidate => fs.existsSync(candidate));
assert.ok(sourcePath, 'Production JavaScript not found in dist/ or repository root');
const source = fs.readFileSync(sourcePath, 'utf8');
const start = source.indexOf('const TRANSLATIONS = {');
assert.notEqual(start, -1, 'TRANSLATIONS declaration not found');
const end = source.indexOf('\n};', start);
assert.notEqual(end, -1, 'TRANSLATIONS closing brace not found');
const translations = vm.runInNewContext(`${source.slice(start, end + 3)}\nTRANSLATIONS`, {});

const flatten = (object, prefix = '') => {
	const entries = new Map();
	for (const [key, value] of Object.entries(object)) {
		const name = prefix ? `${prefix}.${key}` : key;
		if (value && typeof value === 'object' && !Array.isArray(value)) {
			for (const [nested, text] of flatten(value, name)) entries.set(nested, text);
		} else {
			entries.set(name, value);
		}
	}
	return entries;
};
const placeholders = value => [...String(value).matchAll(/\{([^{}]+)\}/g)]
	.map(match => match[1]).sort();
const baseline = flatten(translations.en);

for (const language of ['en', 'fr', 'de']) {
	test(`${language}: all translation keys match English`, () => {
		assert.ok(translations[language], `Missing language: ${language}`);
		const actual = flatten(translations[language]);
		const missing = [...baseline.keys()].filter(key => !actual.has(key));
		const extra = [...actual.keys()].filter(key => !baseline.has(key));
		assert.deepEqual(missing, [], `Missing ${language} keys: ${missing.join(', ')}`);
		assert.deepEqual(extra, [], `Unexpected ${language} keys: ${extra.join(', ')}`);
	});
	test(`${language}: translations are non-empty strings`, () => {
		for (const [key, value] of flatten(translations[language])) {
			assert.equal(typeof value, 'string', `${language}.${key} must be a string`);
			assert.ok(value.trim(), `Empty translation: ${language}.${key}`);
		}
	});
	test(`${language}: placeholders match English`, () => {
		for (const [key, english] of baseline) {
			const translated = flatten(translations[language]).get(key);
			if (translated === undefined) continue;
			assert.deepEqual(placeholders(translated), placeholders(english),
				`Placeholder mismatch: ${language}.${key}`);
		}
	});
}
for (const [language, expected] of [['en', 'CPU'], ['fr', 'CPU'], ['de', 'CPU']]) {
	test(`${language} CPU label resolves`, () => {
		const instance = card();
		instance._hass.language = language;
		assert.equal(instance._t('labels.cpu'), expected);
	});
}
for (const [locale, expected] of [['fr-FR', 'fr'], ['de-DE', 'de']]) {
	test(`${locale} resolves to ${expected}`, () => {
		const instance = card();
		instance._hass.language = locale;
		assert.equal(instance._t('common.unavailable'), translations[expected].common.unavailable);
	});
}
test('Unknown language falls back to English', () => {
	const instance = card();
	instance._hass.language = 'es';
	assert.equal(instance._t('diagnostic.missing'), translations.en.diagnostic.missing);
});
test('Editor defaults contain the card type', () => {
	assert.equal(Editor.DEFAULTS.type, 'custom:ha-server-health-card');
});
