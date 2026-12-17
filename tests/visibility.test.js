/**
 * Section visibility regression tests.
 * Checks default visibility and explicitly hidden sections.
 */

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { card, state } = require('./fixtures/card.cjs');
test('Sections default to visible', () => assert.equal(card()._sectionVisible('system'), true));
test('Hidden section stays hidden', () => {
	const instance = card(); instance._config.show_system = false;
	assert.equal(instance._sectionVisible('system'), false);
});
