# ✨ Features and sections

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

## 🔒 Runtime safeguards

- Numeric thresholds are validated and constrained before use
- Entity IDs are validated before opening the Home Assistant More Info dialog
- Missing optional entities render a localized Not available state
- Unsupported languages fall back to English
- Health analysis can be disabled without leaving an unused status indicator
- User preferences use Home Assistant frontend user data
