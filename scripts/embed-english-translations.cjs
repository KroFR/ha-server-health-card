#!/usr/bin/env node
/** Keep the embedded English fallback synchronized with dist/translations/en.json. */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const mode = process.argv[2];
if (!['--write', '--check'].includes(mode) || process.argv.length !== 3) {
  console.error('Usage: node scripts/embed-english-translations.cjs --write|--check');
  process.exit(2);
}
const root = path.resolve(__dirname, '..');
const target = path.join(root, 'dist/ha-server-health-card.js');
const dictionary = JSON.parse(fs.readFileSync(path.join(root, 'dist/translations/en.json'), 'utf8'));
if (!dictionary || typeof dictionary !== 'object' || Array.isArray(dictionary) || dictionary.meta?.name !== 'English') {
  throw new Error('Invalid English dictionary');
}
const source = fs.readFileSync(target, 'utf8');
const begin = source.indexOf('const TRANSLATIONS =');
const next = source.indexOf('/* ---------------------------------------------------------------------- */', begin + 1);
if (begin < 0 || next < 0 || source.slice(next, next + 140).indexOf('Shared utilities') < 0) {
  throw new Error('Unable to locate the English translation block');
}
const marker = '// Generated from dist/translations/en.json. Do not edit manually.';
const prefix = source.slice(0, begin);
let replaceFrom = begin;
let markerCount = 0;
while (replaceFrom > 0) {
  const lineEnd = replaceFrom;
  const lineStart = source.lastIndexOf('\n', lineEnd - 2) + 1;
  const line = source.slice(lineStart, lineEnd).trim();
  if (line !== marker) break;
  markerCount++;
  replaceFrom = lineStart;
}
const existing = source.slice(begin, next);
const actual = vm.runInNewContext(`${existing}\nTRANSLATIONS.en`, Object.create(null), { timeout: 1000 });
const equal = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const indented = JSON.stringify(dictionary, null, '\t').split('\n').slice(1, -1).map(line => `\t\t${line}`).join('\n');
const generated = `${marker}\nconst TRANSLATIONS = {\n\ten: {\n${indented}\n\t}\n};\n\n`;
const canonical = source.slice(replaceFrom, next) === generated;
if (mode === '--check') {
  if (!equal(actual, dictionary) || markerCount !== 1 || !canonical) {
    console.error('Embedded English translations are out of sync or contain duplicate generated comments');
    process.exit(1);
  }
  console.log('Embedded English translations are synchronized.');
} else {
  if (equal(actual, dictionary) && markerCount === 1 && canonical) {
    console.log('Embedded English translations are already synchronized.');
  } else {
    fs.writeFileSync(target, source.slice(0, replaceFrom) + generated + source.slice(next));
    console.log('Updated embedded English translations.');
  }
}
