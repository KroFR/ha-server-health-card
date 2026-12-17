/**
 * Section visibility and diagnostic markup tests.
 * Checks default and explicitly hidden sections, diagnostic wrapping for
 * missing metrics, and unchanged markup when no diagnostic is required.
 */

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { card, state } = require('./fixtures/card.cjs');
test('Sections default to visible', () => assert.equal(card()._sectionVisible('system'), true));
test('Hidden section stays hidden', () => {
	const instance = card(); instance._config.show_system = false;
	assert.equal(instance._sectionVisible('system'), false);
});
test('Missing diagnostic wraps unavailable tile', () => {
	const html = '<button class="mini-graph"><strong data-role="metric-value">Not available</strong></button>';
	const result = card()._diagnosticTile(html, 'CPU', 'missing');
	assert.match(result, /metric-diagnostic-tile is-unavailable/);
	assert.match(result, /data-container-diagnostic/);
});
test('Valid diagnostic leaves markup unchanged', () => {
	assert.equal(card()._diagnosticTile('<button>ok</button>', 'CPU', null), '<button>ok</button>');
});
