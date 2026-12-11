[![HACS Default](https://img.shields.io/badge/HACS-Default-green.svg)](https://hacs.xyz/)
[![GitHub Release](https://img.shields.io/github/v/release/KroFR/ha-server-health-card)](https://github.com/KroFR/ha-server-health-card/releases)
[![Home Assistant](https://img.shields.io/badge/Home_Assistant-2025.1+-blue)](https://www.home-assistant.io/)
[![HACS Validation](https://github.com/KroFR/ha-server-health-card/actions/workflows/hacs.yaml/badge.svg)](https://github.com/KroFR/ha-server-health-card/actions/workflows/hacs.yaml)
[![License](https://img.shields.io/github/license/KroFR/ha-server-health-card)](https://github.com/KroFR/ha-server-health-card/blob/main/LICENSE)

# ❤️‍🩹 HA Server Health Card

A custom Lovelace card for [Home Assistant](https://www.home-assistant.io/) that brings server health, system resources, Home Assistant information, network activity, storage, updates, and backups into a single compact dashboard card.

HA Server Health Card automatically discovers supported entities from Home Assistant, System Monitor, Uptime, Backup, and Recorder. It displays 24-hour trends and calculates a global health status from configurable Warning and Critical thresholds.

| Light Theme | Dark Theme |
| ----------- | ---------- |
| <img width="452" height="728" alt="image" src="https://github.com/user-attachments/assets/61af5484-521c-48a9-898b-c61e89dc7711" /> | <img width="454" height="731" alt="image" src="https://github.com/user-attachments/assets/e6bd536c-8fcc-4c0e-8bbc-1231830e5880" /> |

## ✨ Features

- Global server health status with configurable visibility and Warning and Critical thresholds
- Percentage or numeric thresholds for unavailable entities, with individual, wildcard, and Home Assistant label exclusions
- Monitor Home Assistant, CPU, memory, disk, database, network, storage, and Disk Lifetime
- Adapt Home Assistant version and uptime tiles automatically for installations without Supervisor
- Detect Docker HA Core updates using the optional Version integration and the matching Stable, Beta, or Dev channel
- Monitor Supervisor system containers and Apps with runtime status, version, CPU, and memory usage
- Track categorized updates, backup status, and backup destinations
- 24-hour mini graphs with database and backup size variation alerts
- Automatic discovery of supported Home Assistant entities
- Collapsible and reorderable sections with user-specific preferences
- Visual editor, English, French and German localization, and responsive light/dark themes

## ℹ️ Prerequisites

- Home Assistant 2025.1 or newer recommended
- [System Monitor](https://www.home-assistant.io/integrations/systemmonitor/) is recommended for host CPU, memory, disk, uptime, IP address, network, storage, and swap metrics
- The [Uptime integration](https://www.home-assistant.io/integrations/uptime/) is required only for the Home Assistant Core uptime
- The card works for both administrator and non-administrator users. The Containers & Apps section requires an administrator account because it relies on the Home Assistant Supervisor API
- Backup entities are required for backup summary tiles. Backup destinations and detailed Backup Manager data require an administrator account
- Native update entities provide update availability. Without Supervisor, the optional [Version integration](https://www.home-assistant.io/integrations/version/) or a manually selected binary sensor provides Docker Core update availability.

If an optional integration is unavailable or a required entity is disabled, the affected tile displays **Not available** or **Non disponible**. Other sections continue to work normally.

### Entity sources

The card combines native Home Assistant data with entities supplied by optional integrations. Not every value displayed by the card requires System Monitor.

| Data displayed | Source | Required entity or data |
|---|---|---|
| Home Assistant Core version and update | Home Assistant / [Version](https://www.home-assistant.io/integrations/version/) | Native `update` entity with Supervisor, optional Version `binary_sensor` without Supervisor |
| Supervisor version and update | Home Assistant | Native update entity |
| Home Assistant OS version and update | Home Assistant | Native update entity |
| Devices and entities statistics | Home Assistant | Native registries |
| Automations, Scripts, Scenes, and Helpers statistics | Home Assistant | Native registries, states, and APIs (administrator accounts only) |
| Automation Blueprints count | Home Assistant | `blueprint/list` WebSocket API |
| Available updates | Home Assistant / Version | Native `update` entities, plus a Docker Core binary sensor without Supervisor |
| Backup status, dates, size, destinations, and history | Home Assistant | Backup entities and Backup Manager APIs |
| Recorder status and backlog | Home Assistant | Recorder API |
| Database size | Home Assistant or another integration | Compatible data-size sensor |
| Home Assistant Core and Supervisor CPU/RAM | Home Assistant | Recorder statistics exposed for the related containers, when available |
| Disk Lifetime | Home Assistant | Numeric estimated lifetime consumed (%) |
| Home Assistant Core uptime | [Uptime integration](https://www.home-assistant.io/integrations/uptime/) | Enabled Uptime entity |
| Host CPU usage | [System Monitor](https://www.home-assistant.io/integrations/systemmonitor/) | Processor usage |
| Host memory usage | [System Monitor](https://www.home-assistant.io/integrations/systemmonitor/) | Memory usage (%) |
| Host disk usage | [System Monitor](https://www.home-assistant.io/integrations/systemmonitor/) | Disk usage (%) |
| Host uptime | [System Monitor](https://www.home-assistant.io/integrations/systemmonitor/) | Last boot or uptime |
| Host IPv4 address | [System Monitor](https://www.home-assistant.io/integrations/systemmonitor/) | IPv4 address |
| Network download and upload | [System Monitor](https://www.home-assistant.io/integrations/systemmonitor/) | Incoming and outgoing network throughput |
| Storage volumes | [System Monitor](https://www.home-assistant.io/integrations/systemmonitor/) | Disk free, disk used, and/or disk usage (%) |
| Swap storage | [System Monitor](https://www.home-assistant.io/integrations/systemmonitor/) | Swap free, swap used, and/or swap usage (%) |

> [!IMPORTANT]
> System Monitor entities may be disabled by default. The card detects enabled entities but does not enable them automatically. Enable the System Monitor entities that correspond to the information you want to display.

### Docker HA Core updates with Version

On Home Assistant Container installations without Supervisor, the card supports update monitoring through the official [Version integration](https://www.home-assistant.io/integrations/version/).

1. Add **Version** in **Settings > Devices & services**.
2. Configure a **Docker Hub** source for your installation's release channel (Stable, Beta, or Dev).
3. Ensure the corresponding update-availability `binary_sensor` is enabled.

The card matches the installed HA Core version to the appropriate Docker channel and identifies the Version entity using registry metadata. The binary sensor state (`on` or `off`) determines update availability. When a matching Version `sensor` shares the same `config_entry_id`, its state supplies the latest available version.

Manual selection takes priority. Without a matching Version sensor, the latest version is shown as `--`. Ambiguous candidates are not selected automatically. If no suitable entity exists, the card keeps showing the installed Core version without an update status or Updates entry.

### System Monitor entities

For the complete **System**, **Network**, and **Storage** sections, enable the following entities in the System Monitor integration:

| System Monitor entity | Used by the card for | Example |
|---|---|---|
| Processor usage | Host CPU tile, 24-hour history, and Health analysis | `sensor.system_monitor_processor_use` |
| Memory usage (%) | Host memory tile, 24-hour history, and Health analysis | `sensor.system_monitor_memory_usage` |
| Disk usage (%) | Primary disk tile, storage percentage, and Health analysis | `sensor.system_monitor_disk_usage`, `sensor.system_monitor_diskdata_usage`, ... |
| Disk used | Used storage size | `sensor.system_monitor_disk_use`, `sensor.system_monitor_diskdata_use`, ... |
| Disk free | Free and total storage size | `sensor.system_monitor_disk_free`, `sensor.system_monitor_diskdata_free`, ... |
| Last boot or uptime | Host uptime | `sensor.system_monitor_last_boot` |
| IPv4 address | Host IPv4 address | `sensor.system_monitor_ipv4_address_enp0s5` |
| Network throughput in | Download activity for the selected interface | `sensor.system_monitor_network_throughput_in_enp0s5` |
| Network throughput out | Upload activity for the selected interface | `sensor.system_monitor_network_throughput_out_enp0s5` |
| Swap usage (%) | Swap usage percentage | `sensor.system_monitor_swap_usage` |
| Swap used | Used swap size | `sensor.system_monitor_swap_use` |
| Swap free | Free and total swap size | `sensor.system_monitor_swap_free` |

You do not need to enable every System Monitor entity.

For example, to display only host CPU and memory, enable **Processor usage** and **Memory usage (%)**. Other System Monitor entities can remain disabled.

For complete storage details, enable **Disk usage (%)**, **Disk used**, and **Disk free** for the required mount points. The percentage entity provides the usage level, while the used and free entities provide size details.

For network monitoring, enable both incoming and outgoing throughput entities for the physical interface used by the Home Assistant host. The card filters common virtual interfaces such as loopback, Docker, `veth`, and bridge interfaces.

System Monitor availability depends on the Home Assistant installation method and the host operating system. If the host does not expose a supported metric, leave the related entity disabled. The card will continue to display the available metrics.

### Uptime integration

The Uptime integration provides **Home Assistant Core uptime** independently of Supervisor. It appears in the Home Assistant section when an enabled Uptime entity is available.

This differs from the host uptime supplied by System Monitor:

- **Host uptime** comes from System Monitor
- **Home Assistant Core uptime** comes from the Uptime integration

| Uptime entity | Used by the card for | Example |
|---|---|---|
| Uptime | HA Core uptime | `sensor.uptime` |

If the Uptime integration is missing or its entity is disabled, only the Home Assistant Core uptime is unavailable. Host metrics and the other card sections continue to work.

## 📦 Installation

#### Marketplace (HA 2026.11 and newer)
 
[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=KroFR&repository=ha-server-health-card)

or

- Open the Marketplace
- Search for **HA Server Health Card**
- Select the card and install it
- The Marketplace installs the plugin and adds it as a dashboard resource

#### HACS (HA before 2026.11)

- Install HACS if it is not already installed
- Open HACS in Home Assistant
- Search for **HA Server Health Card**
- Select the card and download it
- Reload the browser after installation

#### Manual

- Download `ha-server-health-card.js` from the `dist` folder of this repository
- Copy it to `/config/www/ha-server-health-card.js`
- Open **Settings > Dashboards > Resources**
- Add `/local/ha-server-health-card.js` as a **JavaScript module**
- Refresh the browser

## 🚀 Getting started

- Edit a dashboard and select **Add card**
- Search for **HA Server Health Card**
- Add the card
- Open the visual editor to select sections, reorder them, and configure Health thresholds

A minimal configuration is enough:

```yaml
type: custom:ha-server-health-card
```

The card automatically discovers supported entities from Home Assistant and the installed supported integrations.

### ⚙️ Configuration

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

All numeric Health options accept zero or positive values. Percentage thresholds are constrained to `0–100`; database and backup sizes are expressed in decimal megabytes (`MB`).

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
| `health_check_core_update` | boolean | `true` | — | Adds a Warning issue when a Home Assistant Core update is available. |
| `health_check_os_update` | boolean | `true` | — | Adds a Warning issue when a Home Assistant OS update is available. |
| `health_check_backup` | boolean | `true` | — | Adds a Warning issue when the latest backup status indicates a failure. |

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

## ❤️ Health analysis

The global Health bar summarizes the current server state:

- **Healthy**: no configured threshold or check is triggered
- **Warning**: at least one Warning threshold is reached
- **Critical**: at least one Critical threshold is reached

Select the Health bar to display the detected issues. Its open or closed state is saved per Home Assistant user. Use `health_status_display` to show the bar always, only when an issue is detected, or never. Hiding the bar does not disable Health analysis, threshold coloring, or configured checks.

| Light Theme | Dark Theme |
| ----------- | ---------- |
| <img width="451" height="183" alt="image" src="https://github.com/user-attachments/assets/0c591d51-88a0-4f2e-aa74-787b9f5aa6b2" /> | <img width="455" height="187" alt="image" src="https://github.com/user-attachments/assets/5a90bf43-08bc-460d-95ff-4f5c289a7d6d" /> |

#### Default thresholds

| Metric | Warning | Critical |
|---|---:|---:|
| CPU | 90% | 98% |
| Memory | 90% | 98% |
| Disk | 85% | 95% |
| Disk Lifetime | 80% | 90% |
| Database size | 1500 MB | 3000 MB |
| Backup size | 1500 MB | 3000 MB |
| Database size variation (24 h) | ±25% | ±50% |
| Backup size variation | ±25% | ±50% |
| Unavailable entities (`percentage`) | 5% | 15% |
| Unavailable entities (`count`) | 5 entities | 15 entities |
| Available updates | 10 | 20 |

Additional checks are enabled by default for:

- Home Assistant Core updates
- Home Assistant OS updates
- Failed backups, including the affected destination when reported by Home Assistant

## 🏠 Home Assistant

The Home Assistant section displays platform and registry information.

| Light Theme | Dark Theme |
| ----------- | ---------- |
| <img width="502" height="361" alt="image" src="https://github.com/user-attachments/assets/0fcfab35-5eed-46cb-bf68-2e07e70d096a" /> | <img width="503" height="363" alt="image" src="https://github.com/user-attachments/assets/f6616859-4199-415e-a67d-ae5282a9045f" /> |

Home Assistant statistics are arranged into three groups:

Unavailable-entity Health analysis waits for Home Assistant registry data before evaluating the configured percentage or count threshold. This avoids temporary alerts during dashboard loading.

The Entities summary displays the effective number of unavailable entities after exclusions. When unavailable entities are actually removed from the calculation, the number appears below **Unavailable** as `filtered`. The indicator is hidden when no currently unavailable entity is filtered.

## 🖥️ System

The System section combines data from several sources. System Monitor supplies host CPU, memory, disk usage, IPv4 address, and host uptime. The Uptime integration supplies Core uptime here on both Home Assistant OS and Container installations. When matching Recorder statistics are available, the card displays CPU and RAM usage for Home Assistant Core and Supervisor. Core CPU and RAM tiles are hidden individually if their metrics are missing; an empty Core group is hidden on Container installations. System Monitor host metrics are not substituted for Core container metrics.

| Light Theme | Dark Theme |
| ----------- | ---------- |
| <img width="453" height="319" alt="image" src="https://github.com/user-attachments/assets/e5481af2-a337-4521-960e-d9e491b783c0" /> | <img width="454" height="322" alt="image" src="https://github.com/user-attachments/assets/488b5e44-2dee-4bd4-acff-d24824c9e269" /> |

CPU, memory, and disk tiles use 24-hour history when available. Home Assistant Core and Supervisor CPU/RAM tiles use Recorder statistics.

## 🌐 Network

The card automatically discovers network sensors exposed by System Monitor and filters common virtual interfaces.

| Light Theme | Dark Theme |
| ----------- | ---------- |
| <img width="503" height="111" alt="image" src="https://github.com/user-attachments/assets/86427618-672f-4320-80f3-56c5bda73da7" /> | <img width="503" height="108" alt="image" src="https://github.com/user-attachments/assets/16a3f2b1-bad1-4194-af35-ce5b123c0130" /> |

Automatically detected System Monitor network speeds are normalized to `KB/s` when compatible units are available. Manually selected Network overrides keep the selected entity’s native value and unit, such as `Mbit/s`. 

## 💾 Storage

Storage volumes are automatically discovered from compatible disk sensors and display the mount point, used and total size, available free space, and usage percentage.

On supported Home Assistant Supervisor installations, the optional **Disk Lifetime** sensor displays the estimated percentage of disk lifetime already consumed. The indicator appears only for valid values from `0` to `100`; it is hidden for missing, `unknown`, or `unavailable` values.

| Light Theme | Dark Theme |
| ----------- | ---------- |
| <img width="502" height="225" alt="image" src="https://github.com/user-attachments/assets/c2d8ada8-8eb5-4b76-98b3-ffd3fc2a6a5b" /> | <img width="503" height="227" alt="image" src="https://github.com/user-attachments/assets/7431eb97-9ce0-47b9-a435-0fea0afbf258" /> |

Disk Warning and Critical thresholds are applied to storage usage.

## 🗄️ Database

The Database section provides detailed information about Home Assistant Recorder and database activity.

| Light Theme | Dark Theme |
| ----------- | ---------- |
| <img width="502" height="160" alt="image" src="https://github.com/user-attachments/assets/9217c2b7-ef9d-4c35-92c3-dc92550499d3" /> | <img width="505" height="158" alt="image" src="https://github.com/user-attachments/assets/3564c16d-6c74-4980-963d-3a567f036179" /> |

It displays the Recorder status, database size, pending backlog, and total database growth over the last seven days. Database size history is also used to track variations and identify unusual growth.

## 🐳 Containers & Apps

The Containers & Apps section monitors Home Assistant Supervisor system containers and installed Apps. It relies on Supervisor and does not provide general Docker or Portainer container discovery on Home Assistant Container installations.

| Light Theme | Dark Theme |
| ----------- | ---------- |
| <img width="453" height="379" alt="image" src="https://github.com/user-attachments/assets/fe51d429-1b8a-4ce7-866a-76aa936e25cd" /> | <img width="455" height="380" alt="image" src="https://github.com/user-attachments/assets/c951a51c-e5e4-4311-963c-abfecd220315" /> |

Each row displays the container or App name, version, runtime status, CPU usage, RAM usage, and update availability when applicable.

## 📥 Updates

The Updates section lists native update entities that currently report an available update. Without Supervisor, it also includes a Core update reported by the selected Version or custom binary sensor.

| Light Theme | Dark Theme |
| ----------- | ---------- |
| <img width="453" height="385" alt="image" src="https://github.com/user-attachments/assets/0e3c0f76-77c2-47d2-a1a8-a23134ad939e" /> | <img width="454" height="386" alt="image" src="https://github.com/user-attachments/assets/4bc54c4f-a5a6-4d7a-8614-4cbca978e988" /> |

Available updates are grouped into Home Assistant, Marketplace, Firmware, Apps, and Others. Empty groups are hidden, each visible group shows its item count, and a dedicated **All updates are installed** message is displayed when no updates remain. The total number of available updates can participate in global Health analysis.

## 🗄️ Backups

The Backups section displays backup status, latest backup details, size variation, and the next scheduled backup. For administrator accounts, it also displays Backup Manager destinations and the detailed backup history.

| Light Theme | Dark Theme |
| ----------- | ---------- |
| <img width="453" height="393" alt="image" src="https://github.com/user-attachments/assets/868e2316-14bd-4cb7-a358-4cee054c283e" /> | <img width="453" height="392" alt="image" src="https://github.com/user-attachments/assets/b889e871-262c-47a8-b0f4-20519d64beab" /> |

For each detected destination available to an administrator account, the card displays the Home Assistant-provided name, number of available backups, latest backup date, latest backup size, and current success or failure state. Destinations can include **Local**, network storage, cloud storage, and third-party backup agents such as **Google Drive**.

## 🛠️ Troubleshooting

### System tiles display Not available

- Install or enable the [System Monitor integration](https://www.home-assistant.io/integrations/systemmonitor/)
- Open the System Monitor integration and enable the entity required by the affected tile
- For CPU, enable **Processor usage**
- For memory, enable **Memory usage (%)**
- For disk usage, enable **Disk usage (%)**
- For size details, also enable **Disk used** and **Disk free**
- For host uptime, enable **Last boot** or **Uptime**
- For the IPv4 tile, enable **IPv4 address**
- Reload the integration, then refresh the dashboard

### Docker HA Core update status is missing

- Confirm that the installation has no Supervisor; otherwise native update entities are used.
- Configure the [Version integration](https://www.home-assistant.io/integrations/version/) with the Docker Hub channel matching the installed HA Core version.
- Check that the Version `binary_sensor` is enabled and reports `on` or `off`.
- If automatic detection is ambiguous, choose the binary sensor in **Entity overrides > Home Assistant > Core update** or set `core_update_entity` in YAML.
- If the latest version shows `--`, check whether a Version `sensor` shares the selected binary sensor's integration configuration.

### Home Assistant Core uptime is not displayed

- Install or enable the [Uptime integration](https://www.home-assistant.io/integrations/uptime/)
- Check that the Uptime entity exists and is enabled
- Reload the integration, then refresh the dashboard

### Disk Lifetime is missing or its thresholds are disabled

- Confirm that the optional **Disk lifetime** sensor is enabled in Home Assistant and that your storage hardware supports reporting its estimated lifetime (Settings > Devices & services > Home Assistant Supervisor > Home Assistant Host)
- If the sensor reports `unknown` or `unavailable`, the Storage indicator is hidden and its Health thresholds are grayed out.

### Database size is not displayed

- Verify that a database-size sensor exists
- Verify that the sensor reports a supported data-size unit
- Refresh the dashboard after enabling the sensor

### Network data is missing

- Verify that System Monitor exposes incoming and outgoing throughput sensors for a physical interface
- Check that the selected interface is active
- Virtual and loopback interfaces are filtered intentionally

### Containers & Apps is missing

- Confirm that the current Home Assistant user is an administrator
- Confirm that the card runs on a Home Assistant installation with Supervisor access
- Enable **Containers & Apps** in the visual editor or set `show_containers_apps: true`
- Reload the dashboard after changing the card configuration

### Container statistics display Not available

- Wait for the initial Supervisor requests to complete
- Confirm that the relevant system container or App is running
- Check the browser console for `[ha-server-health-card][containers-apps]` messages
- Verify that the current administrator account can open **Settings > System > Apps**

### Backup information is missing

- Verify that Home Assistant backup entities are available for the summary tiles
- Run at least one successful backup so that size and date information exist
- Open **Settings > System > Backups** and confirm that Home Assistant lists the expected destinations
- Verify that the current Home Assistant user can access Backup Manager information
- Reload the dashboard after adding or removing a destination; destination data is cached for up to five minutes

### Mini graphs are empty

- Check that the entity is recorded by Home Assistant Recorder
- Wait for enough state history to accumulate
- Verify that history access is available to the current user

### Database or backup variation alerts do not appear

- Verify that Home Assistant Recorder stores the database-size and backup-size entities
- Database variation requires usable history from the last 24 hours
- Backup variation requires a previous distinct backup-size value from up to 30 days of history
- Variation alerts evaluate both increases and decreases using the absolute percentage change

### Unavailable entities briefly show no Health issue

The card waits for registry counts before evaluating unavailable entities. This is intentional and prevents inconsistent alerts while Home Assistant data is loading.

### Unavailable-entity exclusions are not reflected

- Confirm that excluded entity IDs and selected Home Assistant labels still exist. Only labels assigned directly to entities are used.
- In the visual editor, enter a wildcard and validate it with `Enter`, a comma, or by leaving the field. Each saved pattern appears as a removable chip.
- Every wildcard pattern must contain at least one `*`. For example, `sensor.mower_*` is valid, while `sensor.mower_battery` is rejected.
- Each wildcard pattern is limited to 128 characters, with a maximum of 100 patterns per card.
- The `filtered` indicator counts only excluded entities that are currently `unavailable`.
- The indicator remains hidden when no currently unavailable entity is filtered.

## 🔒 Runtime safeguards

- Numeric thresholds are validated and constrained before use
- Entity IDs are validated before opening the Home Assistant More Info dialog
- Missing optional entities render a localized Not available state
- Unsupported languages fall back to English
- Health analysis can be disabled without leaving an unused status indicator
- User preferences use Home Assistant frontend user data

## 📄 License

[![License](https://img.shields.io/github/license/KroFR/ha-server-health-card)](https://github.com/KroFR/ha-server-health-card/blob/main/LICENSE)

Released under the MIT License.
