const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.resolve(__dirname, '../../dist/ha-server-health-card.js'), 'utf8');
const registry = new Map();
class HTMLElement {
	attachShadow() {
		this.shadowRoot = { querySelector: () => null, querySelectorAll: () => [] };
	}
}
const context = {
	HTMLElement,
	document: { currentScript: { src: "https://ha.example/hacsfiles/ha-server-health-card/ha-server-health-card.js" }, scripts: [] },
	fetch: async () => ({ ok: false, status: 404 }),
	customElements: { get: key => registry.get(key), define: (key, value) => registry.set(key, value) },
	window: { customCards: [] },
	console: { info() {}, warn() {}, debug() {}, error() {} },
	setTimeout,
	clearTimeout,
	setInterval,
	clearInterval,
	URL,
	URLSearchParams,
	Intl,
	Date,
};
vm.runInNewContext(source, context, { filename: 'ha-server-health-card.js' });
const Card = registry.get('ha-server-health-card');
const Editor = registry.get('ha-server-health-card-editor');
function card(states = {}, entities = []) {
	const instance = new Card();
	instance._config = { type: 'custom:ha-server-health-card' };
	instance._hass = {
		states,
		entities: Object.fromEntries(entities.map(entry => [entry.entity_id, entry])),
		config: { components: ['hassio'] },
		language: 'en'
	};
	instance._entityRegistry = entities;
	return instance;
}
function state(entity_id, value, attributes = {}) {
	return { entity_id, state: String(value), attributes, last_updated: '2026-12-16T10:00:00Z' };
}
module.exports = { card, state, Card, Editor, context };
