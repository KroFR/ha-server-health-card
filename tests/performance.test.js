/**
 * Rendering efficiency regression tests.
 * Ensures unchanged mini-graph signatures and section signatures skip work,
 * while state changes, forced refreshes, and language changes trigger updates.
 * Uses call counts rather than timing-sensitive benchmarks.
 */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { card, state } = require('./fixtures/card.cjs');

function graphHarness() {
    const id = 'sensor.processor_use';
    const instance = card({ [id]: state(id, 42, { unit_of_measurement: '%' }) });
    const element = { dataset: { metricEntity: id, metricOptions: '{}' } };
    const calls = [];
    instance.shadowRoot.querySelectorAll = selector =>
        selector === '.mini-graph[data-metric-entity]' ? [element] : [];
    instance._updateMiniGraphElement = target => calls.push(target);
    instance._updateSystemInfoValues = () => {};
    instance._refreshSectionSummaries = () => {};
    return { instance, element, calls, id };
}

test('Unchanged mini-graph signature skips redundant updates', () => {
    const { instance, calls } = graphHarness();
    instance._updateLiveMetrics();
    instance._updateLiveMetrics();
    assert.equal(calls.length, 1);
});

test('Mini-graph updates after entity state changes', () => {
    const { instance, calls, id } = graphHarness();
    instance._updateLiveMetrics();
    instance._hass.states[id] = state(id, 43, { unit_of_measurement: '%' });
    instance._updateLiveMetrics();
    assert.equal(calls.length, 2);
});

test('Mini-graph updates after a language change', () => {
    const { instance, calls } = graphHarness();
    instance._updateLiveMetrics();
    // Isolate signature invalidation from asynchronous manifest discovery.
    instance._language = () => 'fr';
    instance._updateLiveMetrics();
    assert.equal(calls.length, 2);
});

function sectionHarness() {
    const instance = card();
    const calls = [];
    instance.shadowRoot.querySelector = selector => selector === 'ha-card' ? {} : null;
    instance._updateLiveMetrics = () => {};
    instance._refreshHero = () => {};
    instance._sectionSignature = id => `signature:${id}`;
    instance._refreshSection = id => calls.push(id);
    return { instance, calls };
}

test('Unchanged section signatures skip redundant rendering', () => {
    const { instance, calls } = sectionHarness();
    instance._refreshDynamicContent();
    const initial = [...calls];
    assert.ok(initial.length > 0);
    instance._refreshDynamicContent();
    assert.deepEqual(calls, initial);
});

test('Changed section signature triggers a refresh', () => {
    const { instance, calls } = sectionHarness();
    instance._refreshDynamicContent();
    calls.length = 0;
    instance._sectionSignature = id => id === 'updates' ? 'new-updates' : `signature:${id}`;
    instance._refreshDynamicContent();
    assert.deepEqual(calls, ['updates']);
});

test('Forced section refresh bypasses signature cache', () => {
    const { instance, calls } = sectionHarness();
    instance._refreshDynamicContent(['updates']);
    instance._refreshDynamicContent(['updates']);
    assert.deepEqual(calls, ['updates', 'updates']);
});
