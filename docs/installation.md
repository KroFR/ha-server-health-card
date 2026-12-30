# 📦 Installation

[← Back to README](../README.md) · [Installation](./installation.md) · [Configuration](./configuration.md) · [Integrations](./integrations.md) · [Features](./features.md) · [Troubleshooting](./troubleshooting.md) · [Translations](./translations.md)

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
