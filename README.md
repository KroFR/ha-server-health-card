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
| <img width="502" height="836" alt="image" src="https://github.com/user-attachments/assets/28b38771-62e3-4a56-98a9-9b9e3f35034a" /> | <img width="503" height="837" alt="image" src="https://github.com/user-attachments/assets/7f3336d7-1ac3-4559-b2d3-f189297033fc" /> |

## ✨ Features

- **Health at a glance:** configurable Healthy, Warning, and Critical status, with issue details.
- **System monitoring:** CPU, memory, disk, network, database, and 24-hour trends.
- **Home Assistant insights:** versions, entities, automations, and available updates.
- **Storage and backups:** disk usage, optional Disk Lifetime monitoring, and per-location backup status with cloud upload percentage.
- **Containers & Apps:** detailed Supervisor monitoring and optional global warnings for selected stopped or failed Apps.
- **Easy customization:** automatic entity discovery, visual editor, reorderable sections, and English, French, and German translations.

## 📦 Installation

Install **HA Server Health Card** from the Home Assistant Marketplace (2026.11+).

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=KroFR&repository=ha-server-health-card)

or

- Open the Marketplace
- Search for **HA Server Health Card**
- Select the card and install it
- The Marketplace installs the plugin and adds it as a dashboard resource

For HACS or manual installation instructions, including resource configuration, see the [installation guide](docs/installation.md).

## ℹ️ Requirements

- Home Assistant 2025.1 or newer recommended.
- Optional integrations such as **[System Monitor](https://www.home-assistant.io/integrations/systemmonitor/)**, **[Uptime](https://www.home-assistant.io/integrations/uptime/)**, and **[Version](https://www.home-assistant.io/integrations/version/)** provide additional metrics.
- Some Supervisor, backup, and Blueprint information requires an administrator account.
- Missing optional sensors do not prevent the other sections from working.

See [integrations and data sources](docs/integrations.md) for the complete requirements.

## 📚 Documentation

| Guide | What you will find |
|---|---|
| [Installation](docs/installation.md) | Marketplace, HACS, and manual installation |
| [Configuration](docs/configuration.md) | Visual editor, YAML options, Health thresholds, and entity overrides |
| [Integrations](docs/integrations.md) | Supported sources, required sensors, and Docker update detection |
| [Features](docs/features.md) | Detailed explanations of all card sections |
| [Troubleshooting](docs/troubleshooting.md) | Missing metrics, unavailable sensors, and common issues |
| [Translations](docs/translations.md) | Adding languages, locale fallback, and plural forms with `Intl.PluralRules` |

## 📄 License

Released under the MIT License. See [LICENSE](LICENSE).
