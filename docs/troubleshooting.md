# 🛠️ Troubleshooting

[← Back to README](../README.md) · [Installation](./installation.md) · [Configuration](./configuration.md) · [Integrations](./integrations.md) · [Features](./features.md) · [Troubleshooting](./troubleshooting.md) · [Translations](./translations.md)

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

### A monitored App shows a warning but Containers & Apps still says Running

- Check that the App is selected in **Health Analysis → Additional checks → Monitor selected Apps**.
- Allow up to 30 seconds for the selected-App status check.
- Verify the App state in **Settings > System > Apps** and ensure the current user has Supervisor access.
- If the mismatch persists, reload the dashboard and check for Supervisor API errors in the browser console.

### Backup sizes differ between the summary and Backup Locations

The summary's **Last backup size** comes from the Home Assistant last successful automatic backup sensor. Backup Locations shows sizes of backups currently present in each destination. If you delete the newest backup, the sensor may still show its historical size while the inventory shows an older remaining backup. This is expected and does not by itself indicate a failed backup.

### Upload percentage is not displayed

- The percentage appears only during a remote agent upload, not during backup creation.
- Local storage remains **In progress** and never shows a remote upload percentage.
- Verify that Backup Manager emits agent progress events and that the dashboard remains connected while the transfer runs.

