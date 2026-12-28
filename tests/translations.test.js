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
    if (isPlural(item) && !Object.keys(item).every(category => pluralCategories.has(category))) flatten(item, name, output);
    else output.set(name, item);
  }
  return output;
};
const placeholders = text => [...String(text).matchAll(/\{([^{}]+)\}/g)].map(match => match[1]).sort();

for (const [language, name] of Object.entries(manifest)) {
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
function runtime(fetchImpl, scriptUrl = 'https://example.test/hacsfiles/ha-server-health-card/ha-server-health-card.js') {
  const calls = [];
  const context = {
    document: { currentScript: { src: scriptUrl }, scripts: [] },
    fetch: url => { calls.push(String(url)); return fetchImpl(String(url)); },
    URL, Map, Object, Intl,
    console: { warn() {} },
  };
  const api = vm.runInNewContext(`${block}\n({loadManifest,loadLanguage,prepareLanguage,resolveLanguage,translate,translatePlural,loadedTranslations})`, context);
  return { ...api, calls };
}
const response = value => ({ ok: true, json: async () => value });
const dictionaries = Object.fromEntries(Object.keys(manifest).map(code => [code, JSON.parse(fs.readFileSync(path.join(directory, `${code}.json`), 'utf8'))]));
const serve = url => {
  const file = url.split('/').at(-1);
  if (file === 'manifest.json') return Promise.resolve(response(manifest));
  const code = file.replace(/\.json$/, '');
  return Promise.resolve(dictionaries[code] ? response(dictionaries[code]) : { ok: false, status: 404 });
};

test('BCP 47, explicit preference, and unknown-language fallback', async () => {
  const app = runtime(serve);
  await app.loadManifest();
  assert.equal(app.resolveLanguage({ language: 'FR_ca' }), 'fr');
  assert.equal(app.resolveLanguage({ language: 'de-AT' }), 'de');
  assert.equal(app.resolveLanguage({ language: 'fr' }, 'de-DE'), 'de');
  assert.equal(app.resolveLanguage({ language: 'xx' }), 'en');
  assert.equal(app.resolveLanguage({ language: 'zh-TW' }), 'en');
});

test('manifest and language requests are shared across concurrent consumers', async () => {
  const app = runtime(serve);
  await Promise.all([app.prepareLanguage({ language: 'fr' }), app.prepareLanguage({ language: 'fr' })]);
  assert.equal(app.calls.filter(url => url.endsWith('/manifest.json')).length, 1);
  assert.equal(app.calls.filter(url => url.endsWith('/fr.json')).length, 1);
  assert.equal(app.translate('fr', 'common.unavailable'), dictionaries.fr.common.unavailable);
  assert.equal(app.translatePlural('fr', 'labels.backupCount', 2), dictionaries.fr.labels.backupCount.other.replace('{count}', '2'));
});

test('English is available without an external dictionary request', async () => {
  const app = runtime(serve);
  await app.prepareLanguage({ language: 'en' });
  assert.equal(app.calls.filter(url => url.endsWith('/en.json')).length, 0);
  assert.equal(app.translate('en', 'labels.cpu'), english.labels.cpu);
});

test('missing manifest falls back to English', async () => {
  const app = runtime(async () => ({ ok: false, status: 404 }));
  await app.prepareLanguage({ language: 'fr' });
  assert.equal(app.resolveLanguage({ language: 'fr' }), 'en');
  assert.equal(app.translate('en', 'common.unavailable'), english.common.unavailable);
});

test('missing language dictionary retains English translations', async () => {
  const app = runtime(url => url.endsWith('/manifest.json') ? serve(url) : Promise.resolve({ ok: false, status: 404 }));
  await app.prepareLanguage({ language: 'de' });
  assert.equal(app.translate('de', 'common.unavailable'), english.common.unavailable);
  assert.equal(app.calls.filter(url => url.endsWith('/de.json')).length, 1);
});

test('the card and editor guard against stale async language responses', () => {
  const cardClass = source.slice(source.indexOf('class HaServerHealthCard extends'), source.indexOf('class HaServerHealthCardEditor extends'));
  const editorClass = source.slice(source.indexOf('class HaServerHealthCardEditor extends'));
  for (const [name, text] of [['card', cardClass], ['editor', editorClass]]) {
    assert.match(text, /const request = \(this\._languageRequest =/);
    assert.match(text, /request !== this\._languageRequest/);
    assert.match(text, /this\._render\(\)/);
  }
});
