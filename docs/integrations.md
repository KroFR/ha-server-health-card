# 📈 Integrations and data sources

[← Back to README](../README.md) · [Installation](./installation.md) · [Configuration](./configuration.md) · [Integrations](./integrations.md) · [Features](./features.md) · [Troubleshooting](./troubleshooting.md) · [Translations](./translations.md)

- Home Assistant 2025.1 or newer recommended
- [System Monitor](https://www.home-assistant.io/integrations/systemmonitor/) is recommended for host CPU, memory, disk, uptime, IP address, network, storage, and swap metrics
- The [Uptime integration](https://www.home-assistant.io/integrations/uptime/) is required only for the Home Assistant Core uptime
- The card works for both administrator and non-administrator users. The Containers & Apps section requires an administrator account because it relies on the Home Assistant Supervisor API
- Backup entities are required for backup summary tiles. Backup destinations and detailed Backup Manager data require an administrator account
- Native update entities provide update availability. Without Supervisor, the optional [Version integration](https://www.home-assistant.io/integrations/version/) or a manually selected binary sensor provides Docker Core update availability.

If an optional integration is unavailable or a required entity is disabled, the affected tile displays **Not available** or **Non disponible**. Other sections continue to work normally.

### Entity sources

The card combines native Home Assistant data with entities supplied by optional integrations. Not every value displayed by the card requires System Monitor.

| Data displayed | Source | Required entity or data | Administrator required? |
|---|---|---|---|
| Home Assistant Core version and update | Home Assistant / [Version](https://www.home-assistant.io/integrations/version/) | Native `update` entity with Supervisor, optional Version `binary_sensor` without Supervisor | No |
| Supervisor version and update | Home Assistant | Native update entity | No |
| Home Assistant OS version and update | Home Assistant | Native update entity | No |
| Devices and entities statistics | Home Assistant | Native registries | No |
| Automations, Scripts, Scenes, and Helpers statistics | Home Assistant | Native registries, states, and APIs (administrator accounts only) | Yes (API statistics) |
| Automation Blueprints count | Home Assistant | `blueprint/list` WebSocket API | Yes |
| Available updates | Home Assistant / Version | Native `update` entities, plus a Docker Core binary sensor without Supervisor | No |
| Backup status, dates, size, destinations, and history | Home Assistant | Backup entities and Backup Manager APIs | Partially (destinations and history) |
| Recorder status and backlog | Home Assistant | Recorder API | No |
| Database size | Home Assistant or another integration | Compatible data-size sensor | No |
| Home Assistant Core and Supervisor CPU/RAM | Home Assistant | Recorder statistics exposed for the related containers, when available | No |
| Containers & Apps | Home Assistant Supervisor | Supervisor API for system containers and installed Apps, including status, version, CPU, memory, and updates | Yes |
| Disk Lifetime | Home Assistant | Numeric estimated lifetime consumed (%) | No |
| Home Assistant Core uptime | [Uptime integration](https://www.home-assistant.io/integrations/uptime/) | Enabled Uptime entity | No |
| Host CPU usage | [System Monitor](https://www.home-assistant.io/integrations/systemmonitor/) | Processor usage | No |
| Host memory usage | [System Monitor](https://www.home-assistant.io/integrations/systemmonitor/) | Memory usage (%) | No |
| Host disk usage | [System Monitor](https://www.home-assistant.io/integrations/systemmonitor/) | Disk usage (%) | No |
| Host uptime | [System Monitor](https://www.home-assistant.io/integrations/systemmonitor/) | Last boot or uptime | No |
| Host IPv4 address | [System Monitor](https://www.home-assistant.io/integrations/systemmonitor/) | IPv4 address | No |
| Network download and upload | [System Monitor](https://www.home-assistant.io/integrations/systemmonitor/) | Incoming and outgoing network throughput | No |
| Storage volumes | [System Monitor](https://www.home-assistant.io/integrations/systemmonitor/) | Disk free, disk used, and/or disk usage (%) | No |
| Swap storage | [System Monitor](https://www.home-assistant.io/integrations/systemmonitor/) | Swap free, swap used, and/or swap usage (%) | No |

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

| System Monitor entity | Used by the card for | Example | Administrator required? |
|---|---|---|---|
| Processor usage | Host CPU tile, 24-hour history, and Health analysis | `sensor.system_monitor_processor_use` | No |
| Memory usage (%) | Host memory tile, 24-hour history, and Health analysis | `sensor.system_monitor_memory_usage` | No |
| Disk usage (%) | Primary disk tile, storage percentage, and Health analysis | `sensor.system_monitor_disk_usage`, `sensor.system_monitor_diskdata_usage`, ... | No |
| Disk used | Used storage size | `sensor.system_monitor_disk_use`, `sensor.system_monitor_diskdata_use`, ... | No |
| Disk free | Free and total storage size | `sensor.system_monitor_disk_free`, `sensor.system_monitor_diskdata_free`, ... | No |
| Last boot or uptime | Host uptime | `sensor.system_monitor_last_boot` | No |
| IPv4 address | Host IPv4 address | `sensor.system_monitor_ipv4_address_enp0s5` | No |
| Network throughput in | Download activity for the selected interface | `sensor.system_monitor_network_throughput_in_enp0s5` | No |
| Network throughput out | Upload activity for the selected interface | `sensor.system_monitor_network_throughput_out_enp0s5` | No |
| Swap usage (%) | Swap usage percentage | `sensor.system_monitor_swap_usage` | No |
| Swap used | Used swap size | `sensor.system_monitor_swap_use` | No |
| Swap free | Free and total swap size | `sensor.system_monitor_swap_free` | No |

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

| Uptime entity | Used by the card for | Example | Administrator required? |
|---|---|---|---|
| Uptime | HA Core uptime | `sensor.uptime` | No |

If the Uptime integration is missing or its entity is disabled, only the Home Assistant Core uptime is unavailable. Host metrics and the other card sections continue to work.
