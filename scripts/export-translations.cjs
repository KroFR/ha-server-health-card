#!/usr/bin/env node
/** Generate or verify reference JSON dictionaries from the production card. */
const fs = require('node:fs');
const path = require('node:path');
const { extractTranslations } = require('./translation-source.cjs');
const root = path.resolve(__dirname, '..');
const mode = process.argv[2];
if (!['--write', '--check'].includes(mode) || process.argv.length !== 3) {
	console.error('Usage: node scripts/export-translations.cjs --write|--check');
	process.exit(2);
}
const source = fs.readFileSync(path.join(root, 'dist', 'ha-server-health-card.js'), 'utf8');
const { translations } = extractTranslations(source);
const directory = path.join(root, 'translations');
if (mode === '--write') fs.mkdirSync(directory, { recursive: true });
let invalid = false;
const expected = new Set();
for (const [language, dictionary] of Object.entries(translations)) {
	if (!/^[a-z]{2,3}(?:-[a-z0-9]+)*$/.test(language)) throw new Error(`Invalid language code: ${language}`);
	const filename = `${language}.json`;
	expected.add(filename);
	const target = path.join(directory, filename);
	const content = JSON.stringify(dictionary, null, 2) + '\n';
	if (mode === '--write') { fs.writeFileSync(target, content, 'utf8'); console.log(`Wrote ${filename}`); }
	else if (!fs.existsSync(target) || fs.readFileSync(target, 'utf8') !== content) {
		console.error(`Out of sync: ${filename}`); invalid = true;
	}
}
if (fs.existsSync(directory)) {
	for (const file of fs.readdirSync(directory).filter(file => file.endsWith('.json'))) {
		if (expected.has(file)) continue;
		if (mode === '--write') { fs.unlinkSync(path.join(directory, file)); console.log(`Removed obsolete ${file}`); }
		else { console.error(`Obsolete translation: ${file}`); invalid = true; }
	}
}
if (invalid) process.exit(1);
if (mode === '--check') console.log('Translation JSON files are synchronized.');
