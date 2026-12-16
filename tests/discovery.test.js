const { test } = require('node:test');
const assert = require('node:assert/strict');
const { card, state } = require('./fixtures/card.cjs');
const id = 'sensor.processor_use';
const entry = { entity_id: id, platform: 'systemmonitor', translation_key: 'processor_use', disabled_by: null };
test('System Monitor CPU is discovered', () => {
	assert.equal(card({ [id]: state(id, 42) }, [entry])._detectEntities().cpu, id);
});
test('Renamed CPU sensor uses translation key', () => {
	const renamed = 'sensor.my_custom_cpu';
	assert.equal(card({ [renamed]: state(renamed, 42) }, [{ ...entry, entity_id: renamed }])._detectEntities().cpu, renamed);
});
test('Disabled CPU is not discovered', () => {
	assert.equal(card({ [id]: state(id, 42) }, [{ ...entry, disabled_by: 'user' }])._detectEntities().cpu, null);
});
test('Missing CPU is not invented', () => {
	assert.equal(card()._detectEntities().cpu, null);
});
test('Manual override takes precedence', () => {
	const instance = card({ [id]: state(id, 42) }, [entry]);
	instance._config.cpu_entity = 'sensor.manual';
	assert.equal(instance._detectEntities().cpu, 'sensor.manual');
});
test('Unknown state is excluded from numeric values', () => {
	assert.equal(card({ [id]: state(id, 'unknown') })._numericState(id), null);
});
test('Unavailable state is excluded from numeric values', () => {
	assert.equal(card({ [id]: state(id, 'unavailable') })._numericState(id), null);
});
