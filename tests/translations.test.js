/** Regression tests for manifest-driven translations. Run with node --test. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'dist/ha-server-health-card.js'), 'utf8');
const directory = path.join(root, 'dist/translations');
const manifest = JSON.parse(fs.readFileSync(path.join(directory, 'manifest.json'), 'utf8'));
const english = JSON.parse(fs.readFileSync(path.join(directory, 'en.json'), 'utf8'));
const pluralCategories = new Set(['zero', 'one', 'two', 'few', 'many', 'other']);
const isPlural = value => value && typeof value === 'object' && !Array.isArray(value);
const flatten = (value, prefix = '', output = new Map()) => {
	for (const [key, item] of Object.entries(value)) {
		const name = prefix ? `${prefix}.${key}` : key;
		if (isPlural(item) && !Object.keys(item).every(category => pluralCategories.has(category)))
			flatten(item, name, output);
		else
			output.set(name, item);
	}
	return output;
};
const placeholders = text => [...String(text).matchAll(/\{([^{}]+)\}/g)].map(match => match[1]).sort();

for (const [language, name] of Object.entries(manifest)) {
	// Validate each distributed dictionary against the English keys, placeholders, and locale plural rules.
	test(`${language}: manifest and dictionary are valid`, () => {
		assert.match(language, /^[a-z]{2,3}(?:-[a-z0-9]+)*$/);
		assert.ok(typeof name === 'string' && name.trim());
		const dictionary = JSON.parse(fs.readFileSync(path.join(directory, `${language}.json`), 'utf8'));
		assert.equal(dictionary.meta.name, name);
		const reference = flatten(english);
		const actual = flatten(dictionary);
		assert.deepEqual([...actual.keys()].sort(), [...reference.keys()].sort());
		for (const [key, value] of actual) {
			const baseline = reference.get(key);
			assert.equal(Boolean(isPlural(value)), Boolean(isPlural(baseline)), key);
			if (!isPlural(value)) {
				assert.equal(typeof value, 'string', key);
				assert.ok(value.trim(), key);
				assert.deepEqual(placeholders(value), placeholders(baseline), key);
			} else {
				assert.ok(Object.hasOwn(value, 'other'), key);
				const allowed = new Intl.PluralRules(language).resolvedOptions().pluralCategories;
				for (const [category, text] of Object.entries(value)) {
					assert.ok(allowed.includes(category), `${key}.${category}`);
					assert.ok(typeof text === 'string' && text.trim(), `${key}.${category}`);
					assert.deepEqual(placeholders(text), placeholders(baseline.other), `${key}.${category}`);
				}
			}
		}
	});
}

// Ensure the manifest matches the JSON files shipped with the card.
test('manifest lists exactly the distributed dictionaries', () => {
	const files = fs.readdirSync(directory).filter(file => file.endsWith('.json') && file !== 'manifest.json').map(file => file.slice(0, -5)).sort();
	assert.deepEqual(Object.keys(manifest).sort(), files);
	assert.equal(manifest.en, 'English');
});

// Evaluate the actual production i18n functions in an isolated browser-like context.
const start = source.indexOf('const TRANSLATIONS =');
const end = source.indexOf('function escapeHtml(', start);
assert.ok(start >= 0 && end > start, 'Production i18n block not found');
const block = source.slice(start, end);
let runtimeNow = 1000;
function runtime(fetchImpl, scriptUrl = 'https://example.test/hacsfiles/ha-server-health-card/ha-server-health-card.js') {
	const calls = [];
	const context = {
		document: {
			currentScript: {
				src: scriptUrl
			},
			scripts: []
		},
		fetch: url => {
			calls.push(String(url));
			return fetchImpl(String(url));
		},
		URL,
		Map,
		Object,
		Intl,
		Date: {
			now: () => runtimeNow
		},
		console: {
			warn() {}
		},
	};
	const api = vm.runInNewContext(`${block}\n({loadManifest,loadLanguage,prepareLanguage,resolveLanguage,translate,translatePlural,loadedTranslations})`, context);
	return {
		...api,
		calls
	};
}
const response = value => ({
	ok: true,
	json: async() => value
});
const dictionaries = Object.fromEntries(Object.keys(manifest).map(code => [code, JSON.parse(fs.readFileSync(path.join(directory, `${code}.json`), 'utf8'))]));
const serve = url => {
	const file = url.split('/').at(-1);
	if (file === 'manifest.json')
		return Promise.resolve(response(manifest));
	const code = file.replace(/\.json$/, '');
	return Promise.resolve(dictionaries[code] ? response(dictionaries[code]) : {
		ok: false,
		status: 404
	});
};

// Check language tag normalization, user overrides, and fallback to English.
test('BCP 47, explicit preference, and unknown-language fallback', async() => {
	const app = runtime(serve);
	await app.loadManifest();
	assert.equal(app.resolveLanguage({
			language: 'FR_ca'
		}), 'fr');
	assert.equal(app.resolveLanguage({
			language: 'de-AT'
		}), 'de');
	assert.equal(app.resolveLanguage({
			language: 'fr'
		}, 'de-DE'), 'de');
	assert.equal(app.resolveLanguage({
			language: 'xx'
		}), 'en');
	assert.equal(app.resolveLanguage({
			language: 'zh-TW'
		}), 'en');
});

// Ensure concurrent consumers share downloads and receive translated strings and plurals.
test('manifest and language requests are shared across concurrent consumers', async() => {
	const app = runtime(serve);
	await Promise.all([app.prepareLanguage({
				language: 'fr'
			}), app.prepareLanguage({
				language: 'fr'
			})]);
	assert.equal(app.calls.filter(url => url.endsWith('/manifest.json')).length, 1);
	assert.equal(app.calls.filter(url => url.endsWith('/fr.json')).length, 1);
	assert.equal(app.translate('fr', 'common.unavailable'), dictionaries.fr.common.unavailable);
	assert.equal(app.translatePlural('fr', 'labels.backupCount', 2), dictionaries.fr.labels.backupCount.other.replace('{count}', '2'));
});

// Confirm the embedded English fallback does not require a network request.
test('English is available without an external dictionary request', async() => {
	const app = runtime(serve);
	await app.prepareLanguage({
		language: 'en'
	});
	assert.equal(app.calls.filter(url => url.endsWith('/en.json')).length, 0);
	assert.equal(app.translate('en', 'labels.cpu'), english.labels.cpu);
});

// Verify a missing manifest leaves English available as the default language.
test('missing manifest falls back to English', async() => {
	const app = runtime(async() => ({
				ok: false,
				status: 404
			}));
	await app.prepareLanguage({
		language: 'fr'
	});
	assert.equal(app.resolveLanguage({
			language: 'fr'
		}), 'en');
	assert.equal(app.translate('en', 'common.unavailable'), english.common.unavailable);
});

// Verify a missing language JSON falls back to English without caching invalid data.
test('missing language dictionary retains English translations', async() => {
	const app = runtime(url => url.endsWith('/manifest.json') ? serve(url) : Promise.resolve({
				ok: false,
				status: 404
			}));
	await app.prepareLanguage({
		language: 'de'
	});
	assert.equal(app.translate('de', 'common.unavailable'), english.common.unavailable);
	assert.equal(app.calls.filter(url => url.endsWith('/de.json')).length, 1);
});

// Reject malformed dictionaries and retain English for each validation failure.
test('invalid translation dictionaries fall back to English', async(t) => {
	const testLanguage = Object.keys(manifest).find(language => language !== 'en');
	assert.ok(testLanguage, 'At least one external language is required');
	const clone = () => JSON.parse(JSON.stringify(dictionaries[testLanguage]));
	const cases = {
		'missing key': value => {
			delete value.common.unavailable;
		},
		'incorrect placeholder': value => {
			value.labels.backupCount.other = '{wrong} backups';
		},
		'invalid plural category': value => {
			value.labels.backupCount.invalid = '{count} backups';
		},
		'incorrect value type': value => {
			value.common.unavailable = 42;
		},
	};
	for (const [name, mutate] of Object.entries(cases)) {
		await t.test(name, async() => {
			const invalid = clone();
			mutate(invalid);
			const app = runtime(url => url.endsWith('/manifest.json') ? serve(url) : Promise.resolve(response(invalid)));
			await app.prepareLanguage({
				language: testLanguage
			});
			assert.equal(app.loadedTranslations.has(testLanguage), false);
			assert.equal(app.translate(testLanguage, 'common.unavailable'), english.common.unavailable);
		});
	}
});

// Check failed requests, the 30-second retry delay, and caching after recovery.
test('failed translation request retries after cooldown and caches success', async() => {
	runtimeNow = 1000;
	let failures = 1;
	const app = runtime(url => {
		if (url.endsWith('/manifest.json'))
			return serve(url);
		if (failures--)
			return Promise.resolve({
				ok: false,
				status: 503
			});
		return Promise.resolve(response(dictionaries.fr));
	});
	await app.loadManifest();
	await Promise.all([app.loadLanguage('fr'), app.loadLanguage('fr')]);
	assert.equal(app.calls.filter(url => url.endsWith('/fr.json')).length, 1);
	assert.equal(app.translate('fr', 'common.unavailable'), english.common.unavailable);
	runtimeNow += 29999;
	await app.loadLanguage('fr');
	assert.equal(app.calls.filter(url => url.endsWith('/fr.json')).length, 1);
	runtimeNow += 1;
	await app.loadLanguage('fr');
	assert.equal(app.translate('fr', 'common.unavailable'), dictionaries.fr.common.unavailable);
	await app.loadLanguage('fr');
	assert.equal(app.calls.filter(url => url.endsWith('/fr.json')).length, 2);
});

// Ensure outdated asynchronous language responses cannot overwrite a newer render.
test('the card and editor guard against stale async language responses', () => {
	const cardClass = source.slice(source.indexOf('class HaServerHealthCard extends'), source.indexOf('class HaServerHealthCardEditor extends'));
	const editorClass = source.slice(source.indexOf('class HaServerHealthCardEditor extends'));
	for (const [name, text] of[['card', cardClass], ['editor', editorClass]]) {
		assert.match(text, /const request = \(this\._languageRequest =/);
		assert.match(text, /request !== this\._languageRequest/);
		assert.match(text, /this\._render\(\)/);
	}
});
