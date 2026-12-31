# ⚙️ Configuration reference

[← Back to README](../README.md) · [Installation](./installation.md) · [Configuration](./configuration.md) · [Integrations](./integrations.md) · [Features](./features.md) · [Troubleshooting](./troubleshooting.md) · [Translations](./translations.md)

## Configuration

The visual editor covers the main settings. Every option below can also be configured directly in YAML.

#### General options

| Option | Type | Default | Description |
|---|---|---|---|
| `type` | string | Required | Must be `custom:ha-server-health-card`. |
| `title` | string | Localized title | Overrides the card title. An empty value uses the translated default. |
| `subtitle` | string | Localized subtitle | Overrides the card subtitle. An empty value uses the translated default. |
| `language` | string | `auto` | Translation language: `auto`, `en`, `fr`, or `de`. `auto` follows the Home Assistant user preference. |
| `show_icon` | boolean | `true` | Shows the Home Assistant icon in the card header. |
| `show_header` | boolean | `true` | Shows the card title and subtitle. |
| `section_order` | list | See below | Controls the order of the eight card sections. Unknown or missing section IDs are normalized automatically. |

Default section order:

```yaml
section_order:
  - home-assistant
  - system
  - network
  - storage
  - database
  - containers-apps
  - updates
  - backups
```

#### Section visibility

| Option | Type | Default | Description |
|---|---|---|---|
| `show_home_assistant` | boolean | `true` | Shows Home Assistant versions, components, and entity statistics. |
| `show_system` | boolean | `true` | Shows host CPU, memory, disk, IPv4, and uptime, plus Home Assistant Core and Supervisor CPU/RAM metrics when available. |
| `show_network` | boolean | `true` | Shows detected network interfaces and throughput. |
| `show_storage` | boolean | `true` | Shows detected storage volumes and usage. |
| `show_database` | boolean | `true` | Shows Recorder status, backlog, database size, and seven-day growth. |
| `show_containers_apps` | boolean | `true` | Shows Supervisor system containers and Apps for administrator users. |
| `show_updates` | boolean | `true` | Shows available update entities. |
| `show_backups` | boolean | `true` | Shows backup status, size, dates, and schedule. Per-destination details require an administrator account. |

Sections can be reordered in the visual editor. When no user preference exists, all sections start collapsed.

#### Health analysis

- All numeric Health options accept zero or positive values.
- Percentage thresholds are constrained to `0–100`.
- Database and backup sizes are expressed in decimal megabytes (`MB`). 
- Setting a metric’s Warning threshold to `0` disables its monitoring. 
- Setting Critical to `0` disables only Critical alerts.

| Option | Type | Default | Unit | Description |
|---|---|---:|---|---|
| `health_analysis_enabled` | boolean | `true` | — | Enables the global Health status, issue list, threshold coloring, and Health checks. |
| `health_status_display` | string | `always` | — | Controls Health status visibility: `always`, `problems` (only when at least one issue is detected), or `never`. Health analysis remains active unless `health_analysis_enabled` is disabled. |
| `health_cpu_warning` | number | `90` | `%` | CPU Warning threshold. |
| `health_cpu_critical` | number | `98` | `%` | CPU Critical threshold. |
| `health_memory_warning` | number | `90` | `%` | Memory Warning threshold. |
| `health_memory_critical` | number | `98` | `%` | Memory Critical threshold. |
| `health_disk_warning` | number | `85` | `%` | Disk and storage-volume Warning threshold. |
| `health_disk_critical` | number | `95` | `%` | Disk and storage-volume Critical threshold. |
| `health_disk_lifetime_warning` | number | `80` | `%` | Disk Lifetime Warning threshold (estimated lifetime consumed). |
| `health_disk_lifetime_critical` | number | `90` | `%` | Disk Lifetime Critical threshold (estimated lifetime consumed). |
| `health_database_warning` | number | `1500` | `MB` | Database-size Warning threshold. |
| `health_database_critical` | number | `3000` | `MB` | Database-size Critical threshold. |
| `health_backup_size_warning` | number | `1500` | `MB` | Latest-backup-size Warning threshold. |
| `health_backup_size_critical` | number | `3000` | `MB` | Latest-backup-size Critical threshold. |
| `health_database_variation_warning` | number | `25` | `%` | Warning threshold for the absolute database-size change over the last 24 hours. |
| `health_database_variation_critical` | number | `50` | `%` | Critical threshold for the absolute database-size change over the last 24 hours. |
| `health_backup_variation_warning` | number | `25` | `%` | Warning threshold for the absolute size change from the previous successful backup. |
| `health_backup_variation_critical` | number | `50` | `%` | Critical threshold for the absolute size change from the previous successful backup. |
| `health_unavailable_mode` | string | `percentage` | — | Threshold mode for unavailable entities: `percentage` or `count`. |
| `health_unavailable_warning` | number | `5` | `%` or entities | Warning threshold. In `percentage` mode, the value is a percentage. In `count` mode, the value is an entity count. |
| `health_unavailable_critical` | number | `15` | `%` or entities | Critical threshold. In `percentage` mode, the value is a percentage. In `count` mode, the value is an entity count. |
| `health_unavailable_excluded_entities` | list | `[]` | entity IDs | Entity IDs ignored by the unavailable count, percentage, and Health analysis. |
| `health_unavailable_excluded_patterns` | list | `[]` | wildcard patterns | Wildcard patterns ignored by the unavailable count, percentage, and Health analysis, for example `sensor.mower_*`. |
| `health_unavailable_excluded_labels` | list | `[]` | label IDs | Entities directly assigned any selected Home Assistant label are excluded from unavailable-entity calculations. Device and area labels are not inherited. |
| `health_updates_warning` | number | `10` | updates | Available-update Warning threshold. |
| `health_updates_critical` | number | `20` | updates | Available-update Critical threshold. |
| `health_pending_restarts_warning` | number | `1` | repairs | Warning threshold for confirmed Marketplace restart repairs. |
| `health_pending_restarts_critical` | number | `5` | repairs | Critical threshold for confirmed Marketplace restart repairs. |
| `health_check_core_update` | boolean | `true` | — | Adds a Warning issue when a Home Assistant Core update is available. |
| `health_check_os_update` | boolean | `true` | — | Adds a Warning issue when a Home Assistant OS update is available. |
| `health_check_backup` | boolean | `true` | — | Adds a Warning issue when the latest backup status indicates a failure. |
| `health_monitored_apps` | list | `[]` | App slugs | Optional Supervisor Apps to monitor. A selected App in `stopped` or `error` state adds a global Warning issue. Other Apps are not monitored. |

Unavailable-entity thresholds support two modes:

- `percentage`: evaluates unavailable entities as a percentage of monitored entities.
- `count`: evaluates the number of unavailable entities directly.

Only excluded entities that are currently `unavailable` are removed from the unavailable count and from the total used for the percentage calculation. An exclusion that currently matches an available entity has no effect until that entity becomes unavailable.

You can exclude specific entity IDs, use wildcard patterns, or select Home Assistant labels. Label exclusions apply only to labels directly assigned to entities, not labels on their devices or areas. All three exclusion methods are combined. Every wildcard pattern must contain at least one `*`, which matches any sequence of characters. Patterns are normalized and deduplicated automatically. Each pattern is limited to 128 characters, with a maximum of 100 wildcard patterns per card.

Valid wildcard examples:

- `sensor.mower_*`
- `sensor.iphone_*_battery`

Invalid wildcard example:

- `sensor.mower_battery` -> no `*` character

```yaml
type: custom:ha-server-health-card
health_unavailable_mode: count
health_unavailable_warning: 100
health_unavailable_critical: 200
health_unavailable_excluded_entities:
  - sensor.robot_mower_battery
health_unavailable_excluded_patterns:
  - sensor.mower_*
  - binary_sensor.mower_*
```

When one or more unavailable entities are excluded, the **Unavailable** counter displays the number of entities actually filtered from the calculation, for example `95 Unavailable · 5 filtered`. Exclusions that currently match available entities do not affect this indicator. Compiled wildcard patterns are cached to keep filtering responsive on large Home Assistant installations.


Warning is reached when the measured value is greater than or equal to the Warning threshold. Critical takes priority when the Critical threshold is reached.

Database variation compares the current database size with its earliest available value in the last 24 hours. Backup variation compares the latest successful backup size with the previous distinct value found in up to 30 days of history. Both checks use the absolute percentage change, so a `+30%` increase and a `-30%` decrease trigger the same Warning threshold. Variation checks are evaluated only when enough Recorder history is available.

#### Entity overrides

Entity discovery is enabled by default. The visual editor displays the effective automatically detected entity directly in each picker and labels it **Automatic**. Selecting another compatible entity creates an **Override**, which always takes priority. Clearing the picker removes the YAML key and immediately restores automatic discovery.

Overrides are grouped in the visual editor by the card section they affect:

- **Home Assistant** (only without Supervisor): Core update `binary_sensor`
- **System > Host**: CPU, memory, disk usage, IPv4, and host uptime
- **System > Home Assistant Core**: Core CPU, memory, and uptime
- **Network**: download and upload throughput

The Home Assistant Core update picker appears only when Supervisor is absent. It displays the detected Version binary sensor when available and remains empty otherwise. The picker filters available entities by the expected metric type. CPU, memory, and disk expect percentage sensors; uptime accepts timestamp, duration, or uptime sensors; Network accepts compatible data-rate or data-size sensors.

| Option | Type | Default | Expected entity |
|---|---|---|---|
| `core_cpu_entity` | entity ID | Auto-detected | Home Assistant Core CPU usage sensor in `%`. |
| `core_memory_entity` | entity ID | Auto-detected | Home Assistant Core memory usage sensor in `%`. |
| `core_uptime_entity` | entity ID | Auto-detected | Home Assistant Core start timestamp or duration sensor. |
| `cpu_entity` | entity ID | Auto-detected | Host CPU usage sensor, normally `%`. |
| `memory_entity` | entity ID | Auto-detected | Memory usage sensor, normally `%`. |
| `disk_entity` | entity ID | Auto-detected | Primary disk usage sensor, normally `%`. |
| `database_entity` | entity ID | Auto-detected | Home Assistant database-size sensor with a data-size unit. |
| `uptime_entity` | entity ID | Auto-detected | Uptime or last-boot sensor. |
| `ipv4_entity` | entity ID | Auto-detected | IPv4 address sensor. |
| `network_in_entity` | entity ID | Auto-detected | Incoming network-throughput sensor. |
| `network_out_entity` | entity ID | Auto-detected | Outgoing network-throughput sensor. |
| `ha_core_update_entity` | entity ID | Auto-detected | Native HA Core update entity with Supervisor. |
| `core_update_entity` | entity ID | Auto-detected / optional | Core update `binary_sensor` without Supervisor. |
| `supervisor_update_entity` | entity ID | Auto-detected | Home Assistant Supervisor update entity. |
| `ha_os_update_entity` | entity ID | Auto-detected | Home Assistant OS update entity. |
| `backup_status_entity` | entity ID | Auto-detected | Backup Manager status entity. |
| `last_backup_entity` | entity ID | Auto-detected | Latest successful automatic-backup date entity. |
| `last_backup_size_entity` | entity ID | Auto-detected | Latest successful automatic-backup size entity. |
| `next_backup_entity` | entity ID | Auto-detected | Next scheduled automatic-backup date entity. |

All options remain available in YAML. Empty or automatically detected values are not written to the YAML configuration.

Example for a Home Assistant Container installation using custom Core and Network sensors:

```yaml
type: custom:ha-server-health-card
core_cpu_entity: sensor.docker_home_assistant_cpu
core_memory_entity: sensor.docker_home_assistant_memory
core_uptime_entity: sensor.home_assistant_started
network_in_entity: sensor.router_download_speed
network_out_entity: sensor.router_upload_speed
```
