/**
 * Missing-metric diagnostic regression tests.
 * Checks missing, disabled, unavailable, unknown, ambiguous and Recorder cases;
 * verifies loading placeholders suppress premature warnings and diagnostics
 * return after loading when metrics remain unavailable.
 */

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

// Recorder loading must not be reported as missing metrics.
const metricId = 'sensor.core_cpu';
const metricState = state(metricId, 15, { unit_of_measurement: '%', state_class: 'measurement' });
const diagnosticCard = () => card({ [metricId]: metricState });

test('Core Recorder metric shows placeholder while loading, without diagnostic', () => {
	const instance = diagnosticCard();
	const html = instance._diagnosticGraph('mdi:cpu-64-bit', 'CPU', metricId,
		{ recorderMetric: true, loadingMetric: true }, 'history');
	assert.match(html, />--<\/strong>/);
	assert.doesNotMatch(html, /data-container-diagnostic/);
});
test('Supervisor Recorder metric shows placeholder while loading, without diagnostic', () => {
	const instance = diagnosticCard();
	const html = instance._diagnosticGraph('mdi:memory', 'Memory', metricId,
		{ recorderMetric: true, loadingMetric: true }, 'recorder');
	assert.match(html, />--<\/strong>/);
	assert.doesNotMatch(html, /data-container-diagnostic/);
});
test('Completed Recorder loading restores missing metric diagnostic', () => {
	const instance = diagnosticCard();
	const html = instance._diagnosticGraph('mdi:cpu-64-bit', 'CPU', metricId,
		{ recorderMetric: true, loadingMetric: false }, 'history');
	assert.match(html, /data-container-diagnostic/);
	assert.match(html, /metric-diagnostic-tile is-unavailable/);
});
test('Available Recorder statistics suppress diagnostics', () => {
	const instance = diagnosticCard();
	instance._containerRecorderMetrics.series[metricId] = [{ timestamp: Date.now(), value: 23 }];
	const html = instance._diagnosticGraph('mdi:cpu-64-bit', 'CPU', metricId,
		{ recorderMetric: true }, 'history');
	assert.match(html, /23/);
	assert.doesNotMatch(html, /data-container-diagnostic/);
});
test('Recorder loading failure is no longer treated as pending', () => {
	const instance = diagnosticCard();
	instance._containerRecorderLoadFailed = true;
	instance._containerRecorderMetrics.core = { cpuEntity: metricId, ramEntity: null, diagnostics: { cpu: 'history', ram: 'missing' } };
	const calls = [];
	instance._diagnosticGraph = (icon, label, entityId, options, reason) => {
		calls.push({ label, options, reason });
		return '';
	};
	instance._renderSection = () => '';
	instance._renderSystem();
	const coreCpu = calls.find(call => call.label === 'CPU' && call.options.recorderMetric);
	assert.ok(coreCpu);
	assert.equal(coreCpu.options.loadingMetric, false);
	assert.equal(coreCpu.reason, 'history');
});
test('System render passes loading state to Core and Supervisor metrics', () => {
	const instance = diagnosticCard();
	instance._containerRecorderMetrics.core = { cpuEntity: metricId, ramEntity: null, diagnostics: { cpu: 'history' } };
	instance._containerRecorderMetrics.supervisor = { cpuEntity: metricId, ramEntity: null, diagnostics: { cpu: 'history' } };
	const calls = [];
	instance._diagnosticGraph = (icon, label, entityId, options, reason) => {
		calls.push({ label, options, reason });
		return '';
	};
	instance._renderSection = () => '';
	instance._renderSystem();
	const recorderCalls = calls.filter(call => call.options.recorderMetric);
	assert.equal(recorderCalls.length, 4);
	assert.ok(recorderCalls.every(call => call.options.loadingMetric === true));
});

// Diagnostic markup behavior (moved from visibility tests).
test('Missing diagnostic wraps unavailable tile', () => {
	const html = '<button class="mini-graph"><strong data-role="metric-value">Not available</strong></button>';
	const result = card()._diagnosticTile(html, 'CPU', 'missing');
	assert.match(result, /metric-diagnostic-tile is-unavailable/);
	assert.match(result, /data-container-diagnostic/);
});
test('Valid diagnostic leaves markup unchanged', () => {
	assert.equal(card()._diagnosticTile('<button>ok</button>', 'CPU', null), '<button>ok</button>');
});
