/**
 * Navigation regression tests.
 * Checks more-info on available integrations, navigation for missing integrations,
 * encoded App paths, and rejection of invalid entity identifiers.
 */

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { card, state } = require('./fixtures/card.cjs');
test('Available integration tile uses more-info', () => {
	const instance = card({ 'sensor.uptime': state('sensor.uptime', 123) });
	assert.match(instance._optionalIntegrationTile('mdi:clock', 'Uptime', '1d', 'sensor.uptime', '/config/integrations', ''), /data-more-info="sensor.uptime"/);
});
test('Missing integration tile uses navigation', () => {
	assert.match(card()._optionalIntegrationTile('mdi:clock', 'Uptime', '--', null, '/config/integrations', ''), /data-navigate="\/config\/integrations"/);
});
test('App row uses encoded slug navigation', () => {
	const instance = card();
	instance._availableUpdates = () => [];
	assert.match(instance._renderContainerRow({ slug: 'local_test', name: 'Test', state: 'started' }, true), /data-navigate="\/config\/app\/local_test\/info"/);
});
test('Invalid entity identifiers are rejected', () => {
	const instance = card();
	for (const id of ['', 'bad', 'sensor.a b', '../test']) assert.equal(instance._isValidEntityId(id), false);
	assert.equal(instance._isValidEntityId('sensor.valid_1'), true);
});
