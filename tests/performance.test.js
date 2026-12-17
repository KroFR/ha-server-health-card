/**
 * Translation and locale checks currently contained in performance.test.js.
 * Despite its filename, this file currently duplicates translation tests:
 * dictionary integrity, language resolution, plural rules and locale formatting.
 * It does not measure rendering speed or update frequency.
 */

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { card, Editor } = require('./fixtures/card.cjs');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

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

const pluralCategories = new Set(['zero', 'one', 'two', 'few', 'many', 'other']);
const isPlural = value => value && typeof value === 'object' && !Array.isArray(value);
const flatten = (object, prefix = '') => {
    const entries = new Map();
    for (const [key, value] of Object.entries(object)) {
        const name = prefix ? `${prefix}.${key}` : key;
        if (isPlural(value) && !Object.keys(value).every(key => pluralCategories.has(key))) {
            for (const [nested, text] of flatten(value, name)) entries.set(nested, text);
        } else entries.set(name, value);
    }
    return entries;
};
const placeholders = value => [...String(value).matchAll(/\{([^{}]+)\}/g)].map(match => match[1]).sort();
const baseline = flatten(translations.en);
for (const language of Object.keys(translations)) {
    const entries = flatten(translations[language]);
    test(`${language}: translation keys match English`, () => {
        assert.deepEqual([...baseline.keys()].filter(key => !entries.has(key)), []);
        assert.deepEqual([...entries.keys()].filter(key => !baseline.has(key)), []);
    });
    test(`${language}: valid text and plural categories`, () => {
        for (const [key, value] of entries) {
            const english = baseline.get(key);
            assert.equal(isPlural(value), isPlural(english), `${language}.${key}: type mismatch`);
            if (!isPlural(value)) {
                assert.equal(typeof value, 'string');
                assert.ok(value.trim(), `${language}.${key}: empty translation`);
                assert.deepEqual(placeholders(value), placeholders(english), `${language}.${key}: placeholders`);
                continue;
            }
            assert.ok(Object.hasOwn(value, 'other'), `${language}.${key}: missing other`);
            const allowed = new Intl.PluralRules(language).resolvedOptions().pluralCategories;
            for (const [category, text] of Object.entries(value)) {
                assert.ok(pluralCategories.has(category) && allowed.includes(category), `${language}.${key}: invalid ${category}`);
                assert.equal(typeof text, 'string');
                assert.ok(text.trim(), `${language}.${key}.${category}: empty translation`);
                assert.deepEqual(placeholders(text), placeholders(english.other), `${language}.${key}.${category}: placeholders`);
            }
        }
    });
}

// Execute the production language utilities, not a duplicate implementation.
const utilitiesStart = source.indexOf('function resolveLanguage(');
const utilitiesEnd = source.indexOf('function escapeHtml(', utilitiesStart);
assert.ok(utilitiesStart >= 0 && utilitiesEnd > utilitiesStart, 'Language utilities not found');
const utilities = vm.runInNewContext(
    `${source.slice(start, end + 3)}\n${source.slice(utilitiesStart, utilitiesEnd)}\n({resolveLanguage, translatePlural})`,
    { Intl }
);
const resolve = (tag, configured = 'auto') => utilities.resolveLanguage({ language: tag }, configured);

test('BCP 47 normalization, regional fallback and explicit language', () => {
    for (const [tag, expected] of [['FR_ca', 'fr'], ['de-AT', 'de'], ['xx-XX', 'en'], ['pt-BR', 'en']]) {
        assert.equal(resolve(tag), expected, tag);
    }
    assert.equal(resolve('en', 'FR_ca'), 'fr');
});

test('Chinese script resolution never substitutes another script', () => {
    for (const tag of ['zh-CN', 'zh-SG', 'zh-TW', 'zh-HK', 'zh-MO', 'zh-Hant', 'ZH-Hans']) {
        assert.equal(resolve(tag), 'en', tag); // Neither Chinese script is installed yet.
    }
    const scriptSource = source.slice(start, end + 3).replace(/\n};$/, '\n  "zh-hans": { meta: { name: "Simplified" } },\n  "zh-hant": { meta: { name: "Traditional" } }\n};');
    const scripted = vm.runInNewContext(`${scriptSource}\n${source.slice(utilitiesStart, utilitiesEnd)}\nresolveLanguage`, { Intl });
    for (const tag of ['zh-CN', 'zh-SG', 'ZH-Hans']) assert.equal(scripted({ language: tag }), 'zh-hans');
    for (const tag of ['zh-TW', 'zh-HK', 'zh-MO', 'zh-Hant']) assert.equal(scripted({ language: tag }), 'zh-hant');
});

test('Plural translations and locale-aware numbers', () => {
    const cases = [
        ['en', 1, '1 backup'], ['en', 2, '2 backups'],
        ['fr', 0, '0 sauvegarde'], ['fr', 1, '1 sauvegarde'],
        ['fr', 2, '2 sauvegardes'], ['fr', 1000, '1\u202f000 sauvegardes'],
        ['de', 1, '1 Backup'], ['de', 5, '5 Backups']
    ];
    for (const [lang, count, expected] of cases) {
        assert.equal(utilities.translatePlural(lang, 'labels.backupCount', count), expected);
    }
    assert.equal(utilities.translatePlural('fr', 'labels.available', 1), 'disponible');
    assert.equal(utilities.translatePlural('fr', 'labels.available', 2), 'disponibles');
    assert.equal(utilities.translatePlural('fr', 'editor.unavailableExclusionsCount', 2), '2 exclusions');
});

test('Polish plural categories are supported without changing English keys', () => {
    const forms = { one: '{count} kopia', few: '{count} kopie', many: '{count} kopii', other: '{count} kopii' };
    const rules = new Intl.PluralRules('pl');
    for (const [n, category] of [[1, 'one'], [2, 'few'], [5, 'many'], [22, 'few'], [1.5, 'other']]) {
        assert.equal(rules.select(n), category);
        assert.ok(forms[category].includes('{count}'));
    }
});

for (const language of Object.keys(translations)) {
	test(`${language} CPU label resolves`, () => {
		const instance = card();
		instance._hass.language = language;

		assert.equal(
			instance._t('labels.cpu'),
			translations[language].labels.cpu
		);
	});
}

test('Unknown language falls back to English', () => { const instance = card(); instance._hass.language = 'xx'; assert.equal(instance._t('diagnostic.missing'), 'Sensor not found'); });
test('Editor defaults contain the card type', () => assert.equal(Editor.DEFAULTS.type, 'custom:ha-server-health-card'));

for (const [locale, language] of [['fr-FR', 'fr'], ['de-DE', 'de']]) {
	test(`${locale} resolves to ${language}`, () => {
		const instance = card();
		instance._hass.language = locale;
		assert.equal(instance._t('common.unavailable'), translations[language].common.unavailable);
	});
}
