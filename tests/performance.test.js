const { test } = require('node:test');
const assert = require('node:assert/strict');
const { card, state } = require('./fixtures/card.cjs');
const id = 'sensor.cpu';
function setup() {
	const instance = card({ [id]: state(id, 20, { unit_of_measurement: '%' }) });
	const element = { dataset: { metricEntity: id, metricOptions: '{}' } };
	let updates = 0;
	instance.shadowRoot.querySelectorAll = () => [element];
	instance._updateMiniGraphElement = () => { updates++; };
	instance._updateSystemInfoValues = () => {};
	instance._refreshSectionSummaries = () => {};
	return { instance, element, updates: () => updates };
}
test('Initial metric is rendered once', () => { const x = setup(); x.instance._updateLiveMetrics(); assert.equal(x.updates(), 1); });
test('Unchanged metric skips repeated rendering', () => { const x = setup(); x.instance._updateLiveMetrics(); x.instance._updateLiveMetrics(); assert.equal(x.updates(), 1); });
test('Changed state triggers rendering', () => { const x = setup(); x.instance._updateLiveMetrics(); x.instance._hass.states[id] = state(id, 21); x.instance._updateLiveMetrics(); assert.equal(x.updates(), 2); });
test('Recorder version change triggers rendering', () => { const x = setup(); x.instance._updateLiveMetrics(); x.instance._containerRecorderMetrics.loadedAt = 123; x.instance._updateLiveMetrics(); assert.equal(x.updates(), 2); });
test('History version change triggers rendering', () => { const x = setup(); x.instance._updateLiveMetrics(); x.instance._metricHistory.loadedAt = 123; x.instance._updateLiveMetrics(); assert.equal(x.updates(), 2); });
test('Language change triggers rendering', () => { const x = setup(); x.instance._updateLiveMetrics(); x.instance._hass.language = 'fr'; x.instance._updateLiveMetrics(); assert.equal(x.updates(), 2); });

// The rolling graph window must refresh when the 30-second bucket changes.
test('Unchanged metric is not rendered again within the same 30-second bucket', () => {
	const originalNow = Date.now;
	try {
		let now = 90000;
		Date.now = () => now;
		const x = setup();
		x.instance._updateLiveMetrics();
		now = 119999;
		x.instance._updateLiveMetrics();
		assert.equal(x.updates(), 1);
	} finally {
		Date.now = originalNow;
	}
});
test('Unchanged metric refreshes after crossing a 30-second bucket boundary', () => {
	const originalNow = Date.now;
	try {
		let now = 90000;
		Date.now = () => now;
		const x = setup();
		x.instance._updateLiveMetrics();
		now = 120000;
		x.instance._updateLiveMetrics();
		assert.equal(x.updates(), 2);
		x.instance._updateLiveMetrics();
		assert.equal(x.updates(), 2);
	} finally {
		Date.now = originalNow;
	}
});
