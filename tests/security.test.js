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
