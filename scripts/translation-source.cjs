/* Extract the standalone TRANSLATIONS object without executing the card. */
const vm = require('node:vm');

function extractTranslations(source) {
	const declaration = /\bconst\s+TRANSLATIONS\s*=\s*\{/g;
	const match = declaration.exec(source);
	if (!match) throw new Error('TRANSLATIONS declaration not found');
	const start = match.index + match[0].lastIndexOf('{');
	let depth = 0;
	let quote = null;
	let comment = null;
	let escaped = false;
	let end = -1;
	for (let i = start; i < source.length; i++) {
		const ch = source[i], next = source[i + 1];
		if (comment === 'line') { if (ch === '\n') comment = null; continue; }
		if (comment === 'block') { if (ch === '*' && next === '/') { comment = null; i++; } continue; }
		if (quote) {
			if (escaped) { escaped = false; continue; }
			if (ch === '\\') { escaped = true; continue; }
			if (ch === quote) quote = null;
			continue;
		}
		if (ch === '/' && next === '/') { comment = 'line'; i++; continue; }
		if (ch === '/' && next === '*') { comment = 'block'; i++; continue; }
		if (ch === '"' || ch === "'" || ch === '`') { quote = ch; continue; }
		if (ch === '{') depth++;
		if (ch === '}' && --depth === 0) { end = i + 1; break; }
	}
	if (end < 0) throw new Error('Unclosed TRANSLATIONS dictionary');
	const object = vm.runInNewContext(`(${source.slice(start, end)})`, Object.create(null), { timeout: 1000 });
	const dictionaries = JSON.parse(JSON.stringify(object));
	if (!dictionaries.en || !Object.keys(dictionaries).length) throw new Error('English translations missing');
	return { translations: dictionaries, declaration: source.slice(match.index, end) + ';' };
}
module.exports = { extractTranslations };
