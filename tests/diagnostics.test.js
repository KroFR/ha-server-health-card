const { test } = require('node:test');
const assert = require('node:assert/strict');
const { card, state } = require('./fixtures/card.cjs');
const id = 'sensor.core_cpu';
const entry = { entity_id: id, disabled_by: null, original_name: 'Core CPU' };
for (const [name, entries, states, expected] of [
	['missing', [], {}, 'missing'],
	['disabled', [{ ...entry, disabled_by: 'user' }], {}, 'disabled'],
	['unavailable', [entry], { [id]: state(id, 'unavailable') }, 'unavailable'],
	['unknown', [entry], { [id]: state(id, 'unknown') }, 'unknown'],
	['no statistics', [entry], { [id]: state(id, 12, { unit_of_measurement: '%', state_class: 'measurement' }) }, 'recorder'],
	['ambiguous', [entry, { ...entry, entity_id: 'sensor.core_cpu_2' }], {}, 'ambiguous']
]) {
	test(`Container diagnostic: ${name}`, () => {
		const instance = card(states);
		assert.equal(instance._diagnoseContainerMetric(entries, new Set(), 'cpu', null), expected);
	});
}
