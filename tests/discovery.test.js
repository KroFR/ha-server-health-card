/**
 * Entity discovery regression tests.
 * Covers stable Home Assistant translation keys, renamed and disabled sensors,
 * manual overrides, invalid states, physical network and IPv4 selection,
 * disk and backup metadata, uptime, and Core/Supervisor metric ambiguity.
 */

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

// Additional discovery coverage for Home Assistant integrations.
test('System Monitor memory is discovered from translation key', () => {
	const sensor = 'sensor.custom_memory';
	const registry = [{ entity_id: sensor, platform: 'systemmonitor', translation_key: 'memory_use_percent' }];
	assert.equal(card({ [sensor]: state(sensor, 38) }, registry)._detectEntities().memory, sensor);
});
test('Network throughput is grouped by physical interface', () => {
	const incoming = 'sensor.throughput_network_in_enp0s5';
	const outgoing = 'sensor.throughput_network_out_enp0s5';
	const registry = [
		{ entity_id: incoming, platform: 'systemmonitor', translation_key: 'throughput_network_in' },
		{ entity_id: outgoing, platform: 'systemmonitor', translation_key: 'throughput_network_out' }
	];
	const found = card({ [incoming]: state(incoming, 10), [outgoing]: state(outgoing, 20) }, registry)._discoverEntitiesFromRegistry();
	assert.equal(found.networks.enp0s5.networkIn, incoming);
	assert.equal(found.networks.enp0s5.networkOut, outgoing);
});
test('Virtual network interfaces are excluded from visible network list', () => {
	const physical = 'sensor.throughput_network_in_eth0';
	const virtual = 'sensor.throughput_network_in_docker0';
	const registry = [physical, virtual].map(entity_id => ({ entity_id, platform: 'systemmonitor', translation_key: 'throughput_network_in' }));
	const instance = card({ [physical]: state(physical, 1), [virtual]: state(virtual, 2) }, registry);
	assert.deepEqual(Array.from(instance._systemMonitorNetworks(), item => item[0]), ['eth0']);
});
test('IPv4 selection prefers physical private address over loopback', () => {
	const physical = 'sensor.ipv4_address_eth0';
	const loopback = 'sensor.ipv4_address_lo';
	const registry = [physical, loopback].map(entity_id => ({ entity_id, platform: 'systemmonitor', translation_key: 'ipv4_address' }));
	const instance = card({ [physical]: state(physical, '192.168.1.5'), [loopback]: state(loopback, '127.0.0.1') }, registry);
	assert.equal(instance._detectEntities().ipv4, physical);
});
test('Root disk usage percentage is selected', () => {
	const root = 'sensor.disk_use_percent';
	const other = 'sensor.disk_use_percent_data';
	const registry = [
		{ entity_id: root, platform: 'systemmonitor', translation_key: 'disk_use_percent' },
		{ entity_id: other, platform: 'systemmonitor', translation_key: 'disk_use_percent' }
	];
	const instance = card({ [root]: state(root, 40, { friendly_name: 'Disk use /' }), [other]: state(other, 70, { friendly_name: 'Disk use /data' }) }, registry);
	assert.equal(instance._detectEntities().disk, root);
});
test('Backup integration entities are discovered from stable translation keys', () => {
	const ids = {
		backupStatus: ['sensor.backup_manager_state', 'backup_manager_state'],
		lastBackup: ['sensor.last_successful_automatic_backup', 'last_successful_automatic_backup'],
		nextBackup: ['sensor.next_scheduled_automatic_backup', 'next_scheduled_automatic_backup']
	};
	const registry = Object.values(ids).map(([entity_id, translation_key]) => ({ entity_id, platform: 'backup', translation_key }));
	const states = Object.fromEntries(registry.map(entry => [entry.entity_id, state(entry.entity_id, 'ready')]));
	const found = card(states, registry)._detectEntities();
	for (const [key, [entity_id]] of Object.entries(ids)) assert.equal(found[key], entity_id);
});
test('Backup size requires data size metadata', () => {
	const id = 'sensor.last_backup_size';
	const entry = { entity_id: id, platform: 'backup', translation_key: 'last_successful_automatic_backup_size' };
	assert.equal(card({ [id]: state(id, 123, { state_class: 'measurement', device_class: 'data_size' }) }, [entry])._detectEntities().lastBackupSize, id);
	assert.equal(card({ [id]: state(id, 123) }, [entry])._detectEntities().lastBackupSize, null);
});
test('Uptime integration timestamp is discovered as Core uptime', () => {
	const id = 'sensor.home_assistant_uptime';
	const entry = { entity_id: id, platform: 'uptime' };
	assert.equal(card({ [id]: state(id, '2026-12-16T08:00:00Z') }, [entry])._detectEntities().coreUptime, id);
});
test('Disabled uptime integration entity is excluded', () => {
	const id = 'sensor.home_assistant_uptime';
	const entry = { entity_id: id, platform: 'uptime', disabled_by: 'user' };
	assert.equal(card({ [id]: state(id, '2026-12-16T08:00:00Z') }, [entry])._detectEntities().coreUptime, null);
});
test('Core CPU and RAM Recorder sensors are matched by device', () => {
	const cpu = 'sensor.core_cpu';
	const ram = 'sensor.core_memory';
	const registry = [
		{ entity_id: cpu, original_name: 'CPU' },
		{ entity_id: ram, original_name: 'Memory' }
	];
	const states = {
		[cpu]: state(cpu, 10, { unit_of_measurement: '%', state_class: 'measurement' }),
		[ram]: state(ram, 20, { unit_of_measurement: '%', state_class: 'measurement' })
	};
	const instance = card(states, registry);
	const result = instance._deviceMetrics(registry, new Set([cpu, ram]));
	assert.equal(result.cpuEntity, cpu);
	assert.equal(result.ramEntity, ram);
});
test('Ambiguous Supervisor CPU sensors do not select an arbitrary entity', () => {
	const ids = ['sensor.supervisor_cpu', 'sensor.supervisor_cpu_2'];
	const registry = ids.map(entity_id => ({ entity_id, original_name: 'CPU' }));
	const states = Object.fromEntries(ids.map(entity_id => [entity_id, state(entity_id, 10, { unit_of_measurement: '%', state_class: 'measurement' })]));
	assert.equal(card(states, registry)._deviceMetrics(registry, new Set(ids)).cpuEntity, null);
});
