/**
 * Security regression tests for generated HTML, URLs and navigation.
 * Checks escaping of untrusted content, safe path segment encoding,
 * reviewed HTML-writing sinks, absence of dynamic execution patterns,
 * trusted image origins and rejection of unsafe external navigation.
 */

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { card, state } = require('./fixtures/card.cjs');
const payload = '<img src=x onerror=alert(1)>"\'&';
const escaped = '&lt;img src=x onerror=alert(1)&gt;&quot;&#39;&amp;';

function protectedText(html) {
	assert.ok(html.includes(escaped), 'Escaped payload is missing');
	assert.ok(!html.includes(payload), 'Raw HTML injection found');
	assert.ok(!html.includes('<img src=x onerror='), 'Executable markup found');
}

test('HTML encoder escapes all five special characters', () => {
	assert.equal(card()._escape('&<>"\''), '&amp;&lt;&gt;&quot;&#39;');
});
test('Hero title and subtitle escape configuration input', () => {
	const instance = card();
	instance._config.title = payload;
	instance._config.subtitle = payload;
	instance._renderConfiguredSections = () => '';
	instance._healthStatusVisible = () => false;
	instance._bindEvents = () => {};
	instance._captureSectionSignatures = () => {};
	instance._render();
	assert.equal(instance.shadowRoot.innerHTML.split(escaped).length - 1, 2);
	protectedText(instance.shadowRoot.innerHTML);
});
test('Entity unit is escaped in mini graph HTML', () => {
	const id = 'sensor.cpu';
	const instance = card({ [id]: state(id, 22, { unit_of_measurement: payload }) });
	protectedText(instance._miniGraphTile('mdi:cpu-64-bit', 'CPU', id));
});
test('Mini graph label and data attributes are escaped', () => {
	const id = 'sensor.cpu';
	const instance = card({ [id]: state(id, 22) });
	const html = instance._miniGraphTile('mdi:cpu-64-bit', payload, id, { missingTooltip: payload });
	protectedText(html);
	assert.match(html, /data-metric-options="\{&quot;/);
});
test('Update title, version and icon attribute are escaped', () => {
	const instance = card();
	const html = instance._renderUpdateRow({ entity_id: 'update.sample', state: 'on', attributes: {
		title: payload, installed_version: payload, latest_version: payload, icon: payload
	} });
	protectedText(html);
});
test('App name, version and diagnostic help are escaped', () => {
	const instance = card();
	instance._availableUpdates = () => [];
	const html = instance._renderContainerRow({ slug: 'local_sample', name: payload, version: payload, state: 'started', diagnostics: { cpu: 'disabled' } }, true);
	protectedText(html);
});
test('Backup name and failed folder are escaped', () => {
	const instance = card();
	instance._backupManager.backups = [{ backup_id: 'abc', name: payload, date: '2026-12-16T10:00:00Z', failed_folders: [payload], agents: {} }];
	protectedText(instance._renderBackupDetails());
});
test('Diagnostic tooltip escapes externally supplied label', () => {
	const html = card()._diagnosticTile('<button><strong data-role="metric-value">--</strong></button>', payload, 'missing');
	protectedText(html);
});
test('Invalid entity identifiers are rejected before more-info navigation', () => {
	const instance = card();
	assert.equal(instance._isValidEntityId('sensor.cpu'), true);
	for (const id of ['javascript:alert(1)', payload, 'sensor.cpu" onclick="alert(1)', '../sensor.cpu']) {
		assert.equal(instance._isValidEntityId(id), false);
	}
});
test('App slug is encoded as a single path segment', () => {
	const instance = card();
	instance._availableUpdates = () => [];
	const html = instance._renderContainerRow({ slug: '../evil?x="', name: 'Safe', state: 'started' }, true);
	assert.match(html, /data-navigate="\/config\/app\/\.\.%2Fevil%3Fx%3D%22\/info"/);
	assert.doesNotMatch(html, /data-navigate="[^"]*" onclick=/);
});
test('Backup id is encoded as a single path segment', () => {
	const instance = card();
	instance._backupManager.backups = [{ backup_id: '../evil?x="', name: 'Safe', date: '2026-12-16T10:00:00Z', agents: {} }];
	assert.match(instance._renderBackupDetails(), /data-navigate="\/config\/backup\/details\/\.\.%2Fevil%3Fx%3D%22"/);
});

// Static HTML security checks.
const fs = require('node:fs');
const path = require('node:path');
const sourcePath = [
	path.resolve(__dirname, '../dist/ha-server-health-card.js'),
	path.resolve(__dirname, '../ha-server-health-card.js')
].find(file => fs.existsSync(file));
assert.ok(sourcePath, 'Production source not found (dist/ or repository root)');
const source = fs.readFileSync(sourcePath, 'utf8');
const lineOf = index => source.slice(0, index).split('\n').length;

// Explicit review inventory: a new HTML-writing sink requires security review.
// Keys describe the receiver and expression, not line numbers.
const approvedSinks = [
	'template.innerHTML = markup',
	'template.innerHTML = this._sectionMarkup(id).trim()',
	'template.innerHTML = this._healthPanelMarkup(health)',
	'template.innerHTML = this._sectionSummary(id)',
	'this.shadowRoot.innerHTML = `<ha-card>',
	'this.shadowRoot.innerHTML = `',
	'popup.innerHTML = source.innerHTML',
	'this.innerHTML=`<style>',
	'button.innerHTML = \'<ha-icon icon="mdi:close"></ha-icon>\''
];

function htmlSinks() {
	const results = [];
	const pattern = /\b(?:[\w.]+\.)?(?:innerHTML|outerHTML)\s*=|\binsertAdjacentHTML\s*\(|\bdocument\.write\s*\(/g;
	for (const match of source.matchAll(pattern)) {
		const tail = source.slice(match.index, match.index + 120).split('\n')[0].trim();
		results.push({ line: lineOf(match.index), text: tail });
	}
	return results;
}

test('HTML writing sinks match the reviewed inventory', () => {
	const found = htmlSinks();
	assert.equal(found.length, approvedSinks.length, `HTML sink count changed. Review: ${JSON.stringify(found)}`);
	for (const expected of approvedSinks) {
		assert.ok(found.some(item => item.text.startsWith(expected)), `Unreviewed or changed HTML sink: ${expected}`);
	}
});

test('No dynamic code execution or script injection APIs', () => {
	for (const pattern of [
		/\beval\s*\(/g,
		/\bnew\s+Function\s*\(/g,
		/\bsetTimeout\s*\(\s*['"`]/g,
		/\bsetInterval\s*\(\s*['"`]/g,
		/\bcreateElement\s*\(\s*['"]script['"]\s*\)/g
	]) {
		assert.equal([...source.matchAll(pattern)].length, 0, `Dangerous execution pattern: ${pattern}`);
	}
});

test('HTML encoder escapes text and quoted attribute delimiters', () => {
	assert.match(source, /function escapeHtml\(value\)/);
	for (const token of ['"&": "&amp;"', '"<": "&lt;"', '">": "&gt;"', '\'"\': "&quot;"', '"\'": "&#39;"']) {
		assert.ok(source.includes(token), `HTML encoder mapping missing: ${token}`);
	}
});

test('Render methods do not directly interpolate external properties into markup', () => {
	const unsafe = [];
	const pattern = /\$\{\s*(?:this\._config(?:\?\.)?\.|(?:state|item|backup|agent|entry|device)\??\.)(?:[\w?.]+)\s*\}/g;
	for (const match of source.matchAll(pattern)) {
		unsafe.push(`line ${lineOf(match.index)}: ${match[0]}`);
	}
	const reviewedNonHtml = new Set(['${entry.entity_id}', '${state.state}', '${item.slug}', '${item.id}', '${item.name}']);
	const unexpected = unsafe.filter(item => !reviewedNonHtml.has(item.slice(item.indexOf('${'))));
	assert.deepEqual(unexpected, [], `Review direct interpolation before merging:\n${unexpected.join('\n')}`);
});

test('Navigation inputs use validation or segment encoding', () => {
	assert.match(source, /_isValidEntityId\(entityId\)/);
	assert.match(source, /encodeURIComponent\(appSlug\)/);
	assert.match(source, /encodeURIComponent\(backupId\)/);
});

// URL validation regression tests.
test('Image URLs reject script, data and other unsafe schemes', async () => {
	const instance = card();
	instance._hass.callWS = async () => { throw new Error('Unexpected signing request'); };
	instance._refreshDynamicContent = () => {};
	instance._hass.user = { is_admin: true };
	const urls = ['javascript:alert(1)', 'data:image/svg+xml,<svg onload=alert(1)>', 'vbscript:msgbox(1)', 'https://evil.example/icon.png'];
	const context = require('./fixtures/card.cjs').context;
	context.window.location = { origin: 'https://ha.example' };
	for (const url of urls) {
		await instance._loadSignedPictureUrl(url);
		assert.equal(instance._signedPictureUrls.get(url), null, `Unsafe image URL accepted: ${url}`);
	}
});
test('Only approved external image origins are accepted', async () => {
	const instance = card();
	instance._refreshDynamicContent = () => {};
	const context = require('./fixtures/card.cjs').context;
	context.window.location = { origin: 'https://ha.example' };
	const approved = 'https://raw.githubusercontent.com/Koenkk/zigbee2mqtt/master/images/logo.png';
	const rejected = 'https://raw.githubusercontent.com/attacker/repo/main/logo.png';
	await instance._loadSignedPictureUrl(approved);
	await instance._loadSignedPictureUrl(rejected);
	assert.equal(instance._signedPictureUrls.get(approved), approved);
	assert.equal(instance._signedPictureUrls.get(rejected), null);
});
test('Navigation rejects external origins and unsafe protocols', () => {
	const instance = card();
	const context = require('./fixtures/card.cjs').context;
	const navigations = [];
	context.history = { pushState: (_state, _title, url) => navigations.push(url) };
	context.window.dispatchEvent = () => {};
	context.CustomEvent = class { constructor(type) { this.type = type; } };
	for (const unsafe of ['//evil.example/path', 'https://evil.example/', 'javascript:alert(1)', 'data:text/html,<script>alert(1)</script>']) {
		instance._navigate(unsafe);
	}
	assert.deepEqual(navigations, [], 'Unsafe navigation destinations must be rejected');
	instance._navigate('/config/devices/dashboard');
	assert.deepEqual(navigations, ['/config/devices/dashboard']);
});
test('HTML attributes escape quotes in image and navigation paths', () => {
	const instance = card();
	instance._availableUpdates = () => [];
	const html = instance._renderContainerRow({ slug: 'x" onmouseover="alert(1)', name: 'Safe', state: 'started' }, true);
	assert.doesNotMatch(html, /data-navigate="[^"]*" onmouseover=/);
	assert.match(html, /%22/);
	const update = instance._renderUpdateRow({ entity_id: 'update.safe', attributes: { icon: 'mdi:x" onerror="alert(1)', title: 'Safe' } });
	assert.doesNotMatch(update, /icon="[^"]*" onerror=/);
	assert.match(update, /&quot;/);
});


test('Backup navigation rejects unsafe destinations', () => {
	const instance = card();
	const context = require('./fixtures/card.cjs').context;
	const destinations = [];
	context.window.location = { assign: (path) => destinations.push(path) };
	for (const path of [null, '', 123, '//evil.example/path', 'https://evil.example/', 'javascript:alert(1)', 'data:text/html,<script>alert(1)</script>', 'vbscript:msgbox(1)', '/\\evil.example', '/config/backup/\nmalicious', '/config/backup/\u007fmalicious']) {
		instance._navigateBackup(path);
	}
	assert.deepEqual(destinations, []);
});

test('Backup navigation preserves internal Home Assistant paths', () => {
	const instance = card();
	const context = require('./fixtures/card.cjs').context;
	const destinations = [];
	context.window.location = { assign: (path) => destinations.push(path) };
	for (const path of ['/config/backup/details/123', '/config/backup/details/abc%2Fdef', '/config/backup/settings']) {
		instance._navigateBackup(path);
	}
	assert.deepEqual(destinations, ['/config/backup/details/123', '/config/backup/details/abc%2Fdef', '/config/backup/settings']);
});
