/*
 * HA Server Health Card for Home Assistant
 * ===============================
 * Responsive Lovelace card for monitoring Home Assistant health.
 *
 * License: MIT
 */

const CARD_VERSION = "2027.01.1";

/* ---------------------------------------------------------------------- */
/*  Languages                                                             */
/* ---------------------------------------------------------------------- */
// Generated from dist/translations/en.json. Do not edit manually.
const TRANSLATIONS = {
	en: {
			"meta": {
				"name": "English"
			},
			"common": {
				"unavailable": "Unavailable",
				"unknown": "Unknown",
				"notAvailable": "Not available",
				"entityNotFound": "Entity not found",
				"enabled": "Enabled",
				"disabled": "Disabled"
			},
			"diagnostic": {
				"missing": "Sensor not found",
				"invalid": "No valid sensor value",
				"stoppedTitle": "App stopped",
				"stoppedMessage": "CPU and RAM metrics are unavailable while the App is not running.",
				"disabled": "Sensor disabled in Home Assistant",
				"unknown": "Sensor has no valid data",
				"unavailable": "Sensor temporarily unavailable",
				"recorder": "No Recorder statistics available",
				"history": "No recent Recorder data available",
				"ambiguous": "Multiple matching sensors found",
				"help": "Enable the CPU and Memory percentage sensors under Settings > Devices & services > Home Assistant Supervisor > {app}.",
				"title": "Missing metrics"
			},
			"card": {
				"loading": "Loading…",
				"title": "Home Assistant Server",
				"subtitle": "Server health and system monitoring",
				"healthy": "Healthy",
				"warning": "Warning",
				"critical": "Critical",
				"noIssues": "No issue detected",
				"updatesUpToDate": "All updates are installed",
				"healthDetails": "Health details"
			},
			"sections": {
				"systemVersions": "Home Assistant",
				"system": "System",
				"network": "Network",
				"storage": "Storage",
				"updates": "Updates",
				"backups": "Backups",
				"database": "Database",
				"containersApps": "Containers & Apps"
			},
			"labels": {
				"summarySize": "Size",
				"summaryGrowth": "Growth",
				"uptimeDaysHours": "{days}d {hours}h",
				"cpu": "CPU",
				"memory": "Memory",
				"disk": "Disk",
				"diskLifetime": "Disk lifetime",
				"diskLifetimeDescription": "Estimated lifetime used by the disk",
				"database": "Database",
				"backupSizeHealth": "Backup size",
				"databaseVariationHealth": "Database size variation",
				"backupVariationHealth": "Backup size variation",
				"uptime": "Uptime",
				"ipv4": "IPv4 address",
				"download": "Download",
				"upload": "Upload",
				"apps": "Apps",
				"marketplace": "Marketplace",
				"devices": "Devices",
				"entities": "Entities",
				"configuration": "Components",
				"automationGroup": "Automations",
				"blueprints": "Blueprints",
				"activeAutomations": "Active",
				"inactiveAutomations": "Disabled",
				"total": "Total",
				"enabledEntities": "Enabled",
				"disabledEntities": "Disabled",
				"automations": "Automations",
				"scripts": "Scripts",
				"scenes": "Scenes",
				"helpers": "Helpers",
				"unavailableEntities": "Unavailable",
				"filteredEntities": {
					"one": "{count} filtered",
					"other": "{count} filtered"
				},
				"unavailableRatio": "Unavailable entities",
				"availableUpdates": "Available updates",
				"haCoreUpdateAvailable": "HA Core update",
				"haOsUpdateAvailable": "HA OS update",
				"available": {
					"one": "available",
					"other": "available"
				},
				"update": "Update",
				"pendingRestart": "Pending restart",
				"updateBackingUp": "Backing up",
				"updateInstalling": "Installing",
				"updateInstallingPercent": "Installing {percent}%",
				"updateCompleting": "Completing…",
				"details": "Details",
				"updateTypeMarketplace": "Marketplace",
				"updateTypeApplication": "Application",
				"updateTypeFirmware": "Firmware",
				"updateGroupHomeAssistant": "Home Assistant",
				"updateGroupMarketplace": "Marketplace",
				"updateGroupFirmware": "Firmware",
				"updateGroupApps": "Apps",
				"updateGroupOthers": "Others",
				"lastBackup": "Last successful backup",
				"nextBackup": "Next backup",
				"backupStatus": "Manager status",
				"backupSize": "Last backup size",
				"backupOk": "Success",
				"backupInProgress": "In progress",
				"backupUploading": "Uploading",
				"backupFailed": "Failed",
				"backupSizeChange": "Change since previous backup: {percent}%",
				"databaseSizeChange": "Change over the last 24 hours: {percent}%",
				"hoursAgo": "{hours} h ago",
				"inHours": "in {hours} h",
				"haCore": "HA Core",
				"supervisor": "Supervisor",
				"haOs": "HA OS",
				"installation": "Installation",
				"container": "Container",
				"updateAvailable": "Update available",
				"upToDate": "Up to date",
				"issues": "Issues",
				"usedOf": "{used} used of {total}",
				"freeSpace": "{free} free",
				"backupLocations": "Backup locations",
				"backupCount": {
					"one": "{count} backup",
					"other": "{count} backups"
				},
				"backupLatest": "Latest: {date}",
				"backupDetails": "Backups",
				"backupAutomatic": "Automatic",
				"backupAppUpdate": "App update",
				"backupFailureReason": "Failed: {reason}",
				"backupFailedDestination": "Destination: {name}",
				"backupFailedAddon": "App: {name}",
				"backupFailedFolder": "Folder: {name}",
				"systemMonitorUnavailable": "System Monitor integration is not available or the required entity is disabled. Click to open System Monitor.",
				"uptimeIntegrationUnavailable": "Home Assistant Uptime integration is not available or its entity is disabled. Click to open Uptime.",
				"databaseSize": "Database size",
				"databaseGrowth7d": "Growth · 7 days",
				"recorder": "Recorder",
				"backlog": "Backlog",
				"host": "Host",
				"homeAssistantCore": "Home Assistant Core",
				"running": "Running",
				"notRunning": "Not running",
				"containers": "System containers",
				"containerApps": "Apps",
				"runningCount": "{running}/{total} Running",
				"stopped": "Stopped",
				"cpuShort": "CPU",
				"ramShort": "RAM"
			},
			"editor": {
				"entityOverrides": "Entity overrides",
				"entityOverridesHelp": "Manual selection takes priority over automatic discovery. Leave a field empty to keep automatic detection.",
				"automaticMode": "Automatic",
				"overrideMode": "Override",
				"coreCpuEntity": "Core CPU entity (%)",
				"coreMemoryEntity": "Core memory entity (%)",
				"coreUptimeEntity": "Core uptime entity (Timestamp / Duration)",
				"hostEntities": "Host",
				"coreEntities": "Home Assistant Core",
				"title": "Card title",
				"language": "Language",
				"auto": "Automatic",
				"general": "General",
				"cardLayout": "Card layout",
				"healthAnalysis": "Health analysis",
				"healthAnalysisEnabled": "Enable health analysis",
				"healthStatusDisplay": "Health status display",
				"healthStatusAlways": "Always",
				"healthStatusProblems": "Only when there is a problem",
				"healthStatusNever": "Never",
				"healthThresholds": "Health thresholds",
				"healthVariationThresholds": "Variation thresholds · 24 hours",
				"warningThreshold": "Warning threshold",
				"criticalThreshold": "Critical threshold",
				"thresholdOrderError": "Warning must be lower than Critical",
				"monitorSelectedApps": "Monitor selected Apps",
				"criticalThresholdDisabled": "Disabled because Warning threshold is 0",
				"diskLifetimeUnavailable": "Disk Lifetime sensor unavailable",
				"healthMetricUnavailable": "{metric}: sensor unavailable",
				"unavailableThreshold": "Unavailable entities threshold",
				"unavailableThresholdMode": "Unavailable entities threshold mode",
				"unavailableThresholdPercentage": "%",
				"unavailableThresholdCount": "Count",
				"unavailableEntitiesExclusions": "Unavailable entities exclusions",
				"unavailableExclusionsHelp": "Excluded entities are ignored when calculating the Unavailable entities health status.",
				"unavailableExclusionsCount": {
					"one": "{count} exclusion",
					"other": "{count} exclusions"
				},
				"specificExcludedEntities": "Specific entities",
				"excludedLabels": "Labels",
				"wildcardPatterns": "Wildcard patterns",
				"unavailableExcludedPatternsHelp": "Comma-separated wildcard patterns. Example: sensor.mower_*, binary_sensor.mower_*",
				"addWildcardPattern": "Add pattern...",
				"invalidWildcardPattern": "Wildcard patterns must contain at least one *.",
				"removeWildcardPattern": "Remove {pattern}",
				"updatesThreshold": "Available updates threshold",
				"platformChecks": "Additional checks",
				"checkHaCoreUpdate": "Alert when an HA Core update is available",
				"checkHaOsUpdate": "Alert when an HA OS update is available",
				"checkBackupFailure": "Alert when the latest backup failed",
				"subtitle": "Card subtitle",
				"showIcon": "Show icon",
				"showHeader": "Show title and subtitle",
				"sections": "Sections",
				"entities": "Entities",
				"moveUp": "Move up",
				"moveDown": "Move down",
				"cpuEntity": "CPU entity (%)",
				"memoryEntity": "Memory entity (%)",
				"diskEntity": "Disk usage entity (%)",
				"databaseEntity": "Database size entity",
				"uptimeEntity": "Uptime entity (Timestamp / Duration)",
				"ipv4Entity": "IPv4 entity (Text)",
				"networkInEntity": "Network download entity (Data rate)",
				"networkOutEntity": "Network upload entity (Data rate)",
				"haCoreUpdateEntity": "HA Core update entity",
				"coreUpdateBinaryEntity": "Core update (binary sensor)",
				"supervisorUpdateEntity": "Supervisor update entity",
				"haOsUpdateEntity": "HA OS update entity",
				"backupStatusEntity": "Backup status entity",
				"lastBackupEntity": "Last successful backup entity",
				"lastBackupSizeEntity": "Last successful backup size entity",
				"nextBackupEntity": "Next backup entity"
			}
	}
};

/* ---------------------------------------------------------------------- */
/* Shared utilities                                                       */
/* ---------------------------------------------------------------------- */
// English is always available; other dictionaries are loaded on demand.
let supportedLanguages = { en: TRANSLATIONS.en.meta.name };
let manifestRequest = null;
const loadedTranslations = new Map([["en", TRANSLATIONS.en]]);
const translationRequests = new Map();
const translationScriptUrl = document.currentScript?.src
	|| [...document.scripts].find((script) => /\/ha-server-health-card(?:[.-][^/]*)?\.js(?:[?#]|$)/.test(script.src))?.src
	|| null;

function loadManifest() {
	if (!manifestRequest) {
		manifestRequest = (async () => {
			if (!translationScriptUrl) throw new Error("Unable to locate card script URL");
			const response = await fetch(new URL("./translations/manifest.json", translationScriptUrl));
			if (!response.ok) throw new Error(`Manifest HTTP ${response.status}`);
			const manifest = await response.json();
			if (!manifest || typeof manifest !== "object" || Array.isArray(manifest)) throw new Error("Invalid translation manifest");
			const languages = { en: TRANSLATIONS.en.meta.name };
			for (const [code, name] of Object.entries(manifest)) {
				if (/^[a-z]{2,3}(?:-[a-z0-9]+)*$/.test(code) && typeof name === "string" && name.trim()) languages[code] = name;
			}
			supportedLanguages = languages;
			return languages;
		})().catch((error) => {
			console.warn("[ha-server-health-card][i18n] Unable to load manifest", error);
			return supportedLanguages;
		});
	}
	return manifestRequest;
}

function isValidTranslationDictionary(dictionary) {
	const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
	const pluralCategories = new Set(["zero", "one", "two", "few", "many", "other"]);
	const placeholders = (text) => [...text.matchAll(/\{([a-zA-Z][a-zA-Z0-9_]*)\}/g)].map((match) => match[1]).sort().join("|");
	const validate = (value, reference) => {
		if (typeof reference === "string") return typeof value === "string" && placeholders(value) === placeholders(reference);
		if (!isObject(reference) || !isObject(value)) return false;
		const plural = Object.hasOwn(reference, "other") && typeof reference.other === "string";
		if (plural) {
			return typeof value.other === "string"
				&& Object.entries(value).every(([key, text]) => pluralCategories.has(key)
					&& typeof text === "string" && placeholders(text) === placeholders(reference.other));
		}
		return Object.keys(reference).every((key) => Object.hasOwn(value, key) && validate(value[key], reference[key]))
			&& Object.keys(value).every((key) => Object.hasOwn(reference, key));
	};
	return isObject(dictionary) && isObject(dictionary.meta)
		&& typeof dictionary.meta.name === "string" && dictionary.meta.name.trim().length > 0
		&& validate(dictionary, TRANSLATIONS.en);
}

const translationRetryAfter = new Map();

function loadLanguage(language) {
	if (language === "en" || !Object.hasOwn(supportedLanguages, language)) return Promise.resolve(TRANSLATIONS.en);
	if (loadedTranslations.has(language)) return Promise.resolve(loadedTranslations.get(language));
	if (Date.now() < (translationRetryAfter.get(language) || 0)) return Promise.resolve(TRANSLATIONS.en);
	if (!translationRequests.has(language)) {
		const request = (async () => {
			if (!translationScriptUrl) throw new Error("Unable to locate card script URL");
			const response = await fetch(new URL(`./translations/${language}.json`, translationScriptUrl));
			if (!response.ok) throw new Error(`Translation HTTP ${response.status}`);
			const dictionary = await response.json();
			if (!isValidTranslationDictionary(dictionary)) throw new Error("Invalid translation dictionary");
			loadedTranslations.set(language, dictionary);
			translationRetryAfter.delete(language);
			return dictionary;
		})().catch((error) => {
			console.warn(`[ha-server-health-card][i18n] Unable to load ${language}`, error);
			translationRetryAfter.set(language, Date.now() + 30000);
			translationRequests.delete(language);
			return TRANSLATIONS.en;
		});
		translationRequests.set(language, request);
	}
	return translationRequests.get(language);
}

function prepareLanguage(hass, configuredLanguage) {
	return loadManifest().then(() => loadLanguage(resolveLanguage(hass, configuredLanguage)));
}

function resolveLanguage(hass, configuredLanguage = "auto") {
	const normalize = (value) => String(value || "").trim().replace(/_/g, "-").toLowerCase();
	const configured = normalize(configuredLanguage);
	const tag = configured && configured !== "auto"
		? configured
		: normalize(hass?.locale?.language || hass?.language || "en");
	const available = new Map(Object.keys(supportedLanguages).map((key) => [normalize(key), key]));
	const match = (code) => available.get(code);
	if (match(tag)) return match(tag);

	const parts = tag.split("-");
	const base = parts[0];
	if (base === "zh") {
		const script = parts.find((part) => part === "hans" || part === "hant");
		const region = parts.find((part) => ["cn", "sg", "tw", "hk", "mo"].includes(part));
		const variant = script || ({ cn: "hans", sg: "hans", tw: "hant", hk: "hant", mo: "hant" }[region]);
		if (variant && match(`zh-${variant}`)) return match(`zh-${variant}`);
		// Never substitute Simplified Chinese for Traditional Chinese or vice versa.
		return match("zh") || "en";
	}
	return match(base) || "en";
}

function translate(language, path) {
	const readPath = (source) => path.split(".").reduce((value, key) => value?.[key], source);
	return String(readPath(loadedTranslations.get(language)) ?? readPath(TRANSLATIONS.en) ?? path);
}

function translatePlural(language, path, count) {
	const readPath = (source) => path.split(".").reduce((value, key) => value?.[key], source);
	const category = new Intl.PluralRules(language).select(count);
	const localized = readPath(loadedTranslations.get(language));
	const english = readPath(TRANSLATIONS.en);
	const text = localized?.[category] ?? localized?.other ?? english?.[category] ?? english?.other ?? path;
	return String(text).replaceAll("{count}", new Intl.NumberFormat(language).format(count));
}

function escapeHtml(value) {
	return String(value ?? "").replace(/[&<>'"]/g, (character) => ({
		"&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;",
	})[character]);
}

function safeToken(value, allowed, fallback = "") {
	const token = String(value ?? "");
	return allowed.includes(token) ? token : fallback;
}

function parseIpv4Address(value) {
	const text = String(value ?? "").trim();
	const parts = text.split(".");
	if (parts.length !== 4 || parts.some((part) => !/^\d{1,3}$/.test(part))) return null;
	const octets = parts.map(Number);
	return octets.every((octet) => octet >= 0 && octet <= 255) ? octets : null;
}

function ipv4AddressType(value) {
	const octets = parseIpv4Address(value);
	if (!octets) return "invalid";
	const [first, second] = octets;
	if (first === 127) return "loopback";
	if (first === 169 && second === 254) return "link-local";
	if (first === 10 || (first === 172 && second >= 16 && second <= 31) || (first === 192 && second === 168)) return "private";
	return "public";
}

function networkInterfaceType(name) {
	const value = String(name ?? "").toLowerCase();
	if (/^(lo|docker\d*|hassio|veth.*|br-.*|virbr\d*|dummy\d*)$/.test(value)) return "virtual";
	if (/^(tailscale|tun|tap|wg)/.test(value)) return "vpn";
	if (/^(eth|en)/.test(value)) return "ethernet";
	if (/^(wlan|wlp|wl)/.test(value)) return "wifi";
	return "other";
}

function scoreIpv4Candidate(name, values, states) {
	const entityId = values?.ipv4;
	const stateValue = entityId ? states?.[entityId]?.state : null;
	const addressType = ipv4AddressType(stateValue);
	const interfaceType = networkInterfaceType(name);
	if (!entityId || ["invalid", "loopback", "link-local"].includes(addressType) || interfaceType === "virtual") return null;
	let score = addressType === "private" ? 100 : 20;
	if (interfaceType === "ethernet") score += 40;
	else if (interfaceType === "wifi") score += 35;
	else if (interfaceType === "vpn") score -= 50;
	if (values.networkIn && values.networkOut) score += 20;
	else if (values.networkIn || values.networkOut) score += 10;
	return { name, entityId, score };
}

function selectIpv4Candidate(networks, states) {
	return Object.entries(networks ?? {})
		.map(([name, values]) => scoreIpv4Candidate(name, values, states))
		.filter(Boolean)
		.sort((left, right) => right.score - left.score || left.name.localeCompare(right.name))[0] ?? null;
}

function dockerVersionChannel(version) {
	const value = String(version || "").toLowerCase().trim();
	if (/^\d{4}\.\d{1,2}\.\d+(?:\.post\d+)?$/.test(value)) return "stable";
	if (/^\d{4}\.\d{1,2}\.\d+(?:b|rc)\d+$/.test(value)) return "beta";
	if (/^\d{4}\.\d{1,2}\.\d+(?:a\d+|\.dev\d+|dev\d+)$/.test(value)) return "dev";
	return null;
}

function discoverDockerVersionUpdate(hass, registry) {
	if (hass?.config?.components?.includes("hassio")) return null;
	const channel = dockerVersionChannel(hass?.config?.version);
	if (!channel) return null;
	const entries = Array.isArray(registry) && registry.length ? registry : Object.values(hass?.entities || {});
	const expected = {
		stable: "Docker Hub Update Available",
		beta: "Docker Hub Beta Update Available",
		dev: "Docker Hub Dev Update Available",
	}[channel];
	const matches = entries.filter((entry) =>
		entry?.platform === "version"
		&& entry.entity_id?.startsWith("binary_sensor.")
		&& String(entry.unique_id || "").endsWith("_container")
		&& entry.original_name === expected
		&& entry.disabled_by == null
		&& !entry.hidden
		&& ["on", "off"].includes(hass?.states?.[entry.entity_id]?.state)
	);
	return matches.length === 1 ? matches[0].entity_id : null;
}

const MAX_UNAVAILABLE_PATTERNS = 100;
const MAX_UNAVAILABLE_PATTERN_LENGTH = 128;

function matchesUnavailableGlob(pattern, value) {
	const text = String(value).toLowerCase();
	let p = 0, t = 0, star = -1, retry = 0;
	while (t < text.length) {
		if (p < pattern.length && pattern[p] === text[t]) { p++; t++; }
		else if (p < pattern.length && pattern[p] === "*") { star = p++; retry = t; }
		else if (star !== -1) { p = star + 1; t = ++retry; }
		else return false;
	}
	while (p < pattern.length && pattern[p] === "*") p++;
	return p === pattern.length;
}

function normalizeUnavailablePatterns(value) {
	return [...new Set((Array.isArray(value) ? value : typeof value === "string" ? value.split(",") : [])
		.map((pattern) => String(pattern || "").trim().toLowerCase())
		.filter((pattern) => pattern.includes("*") && pattern.length <= MAX_UNAVAILABLE_PATTERN_LENGTH))]
		.slice(0, MAX_UNAVAILABLE_PATTERNS);
}

function buildGraphPath(series, start, end, options = {}) {

	if (!Array.isArray(series) || series.length < 2 || !Number.isFinite(start) || !Number.isFinite(end) || end <= start) return { path: "", area: "" };
	const width = options.width ?? 120;
	const height = options.height ?? 26;
	const plotHeight = options.plotHeight ?? 22;
	const baseline = options.baseline ?? 25;
	const values = series.map((point) => Number(point.value)).filter(Number.isFinite);

	if (values.length < 2) return { path: "", area: "" };
	const minimum = Math.min(...values);
	const maximum = Math.max(...values);
	const floor = options.minimumRange ?? 0.000001;
	const range = Math.max(maximum - minimum, Math.max(Math.abs(minimum), Math.abs(maximum)) * 0.05, floor);
	const padding = range * 0.1;
	const scaleMin = minimum - padding;
	const scaleRange = Math.max(maximum + padding - scaleMin, floor);
	const path = series.map((point, index) => {
		const x = ((point.timestamp - start) / (end - start)) * width;
		const normalized = (point.value - scaleMin) / scaleRange;
		const y = baseline - Math.min(Math.max(normalized, 0), 1) * plotHeight;
		return `${index ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`;
	}).join(" ");
	return { path, area: `${path} L${width},${height} L0,${height} Z` };
}

/* -------------------------------------------------------------------------- */
/*  Default configuration                                                     */
/* -------------------------------------------------------------------------- */
const DEFAULT_CONFIG = {
	type: "custom:ha-server-health-card",
	title: "",
	subtitle: "",
	language: "auto",
	show_icon: true,
	show_header: true,
	section_order: ["home-assistant", "system", "network", "storage", "database", "containers-apps", "updates", "backups"],
	show_home_assistant: true,
	show_system: true,
	show_network: true,
	show_storage: true,
	show_database: true,
	show_containers_apps: true,
	show_updates: true,
	show_backups: true,
	health_analysis_enabled: true,
	health_status_display: "always",
	health_cpu_warning: 90,
	health_cpu_critical: 98,
	health_memory_warning: 90,
	health_memory_critical: 98,
	health_disk_warning: 85,
	health_disk_critical: 95,
	health_disk_lifetime_warning: 80,
	health_disk_lifetime_critical: 90,
	health_database_warning: 1500,
	health_database_critical: 3000,
	health_backup_size_warning: 1500,
	health_backup_size_critical: 3000,
	health_database_variation_warning: 25,
	health_database_variation_critical: 50,
	health_backup_variation_warning: 25,
	health_backup_variation_critical: 50,
	health_unavailable_mode: "percentage",
	health_unavailable_warning: 5,
	health_unavailable_critical: 15,
	health_unavailable_excluded_entities: [],
	health_unavailable_excluded_labels: [],
	health_unavailable_excluded_patterns: [],
	health_updates_warning: 10,
	health_updates_critical: 20,
	health_pending_restarts_warning: 1,
	health_pending_restarts_critical: 5,
	health_check_core_update: true,
	health_check_os_update: true,
	health_check_backup: true,
	health_monitored_apps: [],
};

/* ---------------------------------------------------------------------- */
/*  Main card                                                             */
/* ---------------------------------------------------------------------- */
class HaServerHealthCard extends HTMLElement {

	constructor() {
		super();
		this.attachShadow({ mode: "open" });
		this._config = null;
		this._hass = null;
		this._entities = {};
		this._collapsed = this._defaultCollapsedSections();
		this._healthDetailsOpen = false;
		this._collapsedStorageKey = null;
		this._collapsedLoading = false;
		this._collapsedLoaded = false;
		this._unsubscribeCollapsed = null;
		this._initialized = false;
		this._metricHistory = { key: "", loadedAt: 0, loading: false, series: {} };
		this._registryCounts = { apps: null, marketplace: null, devices: null, entities: null, enabledEntities: null, disabledEntities: null, automations: null, scripts: null, scenes: null, blueprints: null, helpers: null, unavailable: null, unavailableEntityIds: [] };
		this._marketplaceUpdateEntities = new Set();
		this._entityRegistry = [];
		this._deviceRegistry = [];
		this._discoveryRegistry = null;
		this._discoveryStates = null;
		this._discoveryResult = null;
		this._signedPictureUrls = new Map();
		this._signedPictureLoading = new Set();
		this._sectionSignatures = new Map();
		this._registryLoading = false;
		this._registryLoadedFor = null;
		this._registryLoadedAt = 0;
		this._registrySourceSignature = "";
		this._localeSignature = "";
		this._translationLanguage = "";
		this._backupSizeHistory = { key: "", loading: false, loadedAt: 0, previous: null, delta: null, percent: null };
		this._backupManager = { loading: false, loadedAt: 0, backups: [], agents: [], error: null };
		this._backupDetailsOpen = false;
		this._uploadingBackupAgents = new Set();
		this._backupUploadProgress = new Map();
		this._updateProgressSeen = new Set();
		this._recentMarketplaceUpdates = new Map();
		this._previousUpdateStates = new Map();
		this._marketplaceGraceTimer = null;
		this._marketplaceRestartDomains = new Set();
		this._marketplaceRepairsLoadedAt = 0;
		this._marketplaceRepairsLoading = false;
		this._marketplaceRepairsConnection = null;
		this._marketplaceRepairsTimer = null;
		this._backupUploadConnection = null;
		this._unsubscribeBackupUploads = null;
		this._backupUploadSubscriptionToken = 0;
		this._appBackupRequests = new Map();
		this._appBackupActive = null;
		this._serviceConnection = null;
		this._unsubscribeService = null;
		this._serviceToken = 0;
		this._recorderInfo = { loading: false, loadedAt: 0, data: null };
		this._databaseHistory7d = { key: "", loading: false, loadedAt: 0, points: [] };
		this._containersApps = { loading: false, loadedAt: 0, systems: [], apps: [] };
		this._supervisorAddons = [];
		this._containerRecorderMetrics = { loadedAt: 0, series: {}, core: null, supervisor: null };
		this._containersAppsLoadPromise = null;
		this._containerRecorderLoadFailed = false;
		this._containersAppsRefreshTimer = null;
		this._containerGroupsCollapsed = new Set(["systems", "apps"]);
		this._compiledUnavailablePatterns = { key: "", patterns: [] };
	}

	static getConfigElement() {
		return document.createElement("ha-server-health-card-editor");
	}

	static getStubConfig() {
		return { ...DEFAULT_CONFIG };
	}

	setConfig(config) {
		if (!config) {
			throw new Error("Invalid configuration");
		}

		this._config = {
			...DEFAULT_CONFIG,
			...config,
			section_order: this._normalizeSectionOrder(config.section_order),
		};

		this._syncLanguage();
		this._collapsedLoaded = false;
		this._ensureCollapsedSectionsStorage();
		this._render();
	}

	set hass(hass) {
		const firstUpdate = !this._hass;
		const previousLocaleSignature = this._localeSignature;
		const previousTranslationLanguage = this._translationLanguage;
		this._hass = hass;
		this._trackMarketplaceUpdateCompletion();
		this._syncBackupUploadSubscription();
		this._syncAppBackupService();
		this._loadMarketplaceRestartRepairs();
		if (this._uploadingBackupAgents.size && this._state(this._entities.backupEvent)?.attributes?.event_type !== "in_progress") {
			this._uploadingBackupAgents.clear();
			this._backupUploadProgress.clear();
		}
		this._syncLanguage();
		this.classList.toggle("dark-mode", Boolean(hass?.themes?.darkMode));
		this._localeSignature = this._localePreferencesSignature();
		this._translationLanguage = this._language();
		const localePreferencesChanged = Boolean(previousLocaleSignature && previousLocaleSignature !== this._localeSignature);
		const translationLanguageChanged = Boolean(previousTranslationLanguage && previousTranslationLanguage !== this._translationLanguage);
		if (!this._config) return;
		this._entities = this._detectEntities();
		this._ensureCollapsedSectionsStorage();
		setTimeout(() => {
			this._loadMetricHistory();
			this._loadFrontendCounts();
			this._loadBackupManager();
			this._loadRecorderInfo();
			this._loadDatabaseHistory7d();
		}, 0);
		if (firstUpdate) this._startContainersAppsRefresh();
		if (firstUpdate || translationLanguageChanged || !this._initialized || !this.shadowRoot.querySelector("ha-card")) {
			this._initialized = true;
			this._render();
			return;
		}
		this._refreshDynamicContent(localePreferencesChanged ? ["backups"] : null);
		this._updateUpdateChips();
	}

	getCardSize() {
		return 10;
	}

	_language() {
		return resolveLanguage(this._hass, this._config?.language || "auto");
	}

	_t(path) {
		return translate(this._language(), path);
	}

	_tp(path, count) {
		return translatePlural(this._language(), path, count);
	}

	_syncLanguage() {
		const request = (this._languageRequest = (this._languageRequest || 0) + 1);
		prepareLanguage(this._hass, this._config?.language || "auto").then(() => {
			if (request !== this._languageRequest || !this.isConnected || !this._config || !this._hass) return;
			const language = this._language();
			const dictionary = loadedTranslations.get(language) || TRANSLATIONS.en;
			if (this._renderedLanguage === language && this._renderedDictionary === dictionary) return;
			this._translationLanguage = language;
			this._render();
		});
	}

	_normalizeSectionOrder(value) {
		const defaults = ["home-assistant", "system", "network", "storage", "database", "containers-apps", "updates", "backups"];
		const source = Array.isArray(value) ? value.filter((id) => defaults.includes(id)) : [];
		return [...new Set([...source, ...defaults])];
	}

	_sectionVisible(id) {
		const keys = {
			"home-assistant": "show_home_assistant", system: "show_system", network: "show_network",
			storage: "show_storage", database: "show_database", "containers-apps": "show_containers_apps", updates: "show_updates", backups: "show_backups",
		};
		return this._config?.[keys[id]] !== false;
	}

	_renderConfiguredSections(counts, updates) {
		return this._normalizeSectionOrder(this._config?.section_order).filter((id) => this._sectionVisible(id)).map((id) => {
			if (id === "home-assistant") return this._renderHomeAssistant(counts);
			if (id === "system") return this._renderSystem();
			if (id === "network") return this._renderNetwork();
			if (id === "storage") return this._renderStorage();
			if (id === "database") return this._renderDatabase();
			if (id === "containers-apps") return this._renderContainersApps();
			if (id === "updates") return this._renderUpdates(updates);
			if (id === "backups") return this._renderBackups();
			return "";
		}).join("");
	}

	_detectEntities() {
		const discovered = this._discoverEntitiesFromRegistry();
		const keys = [
			"cpu", "memory", "disk", "database", "uptime", "ipv4",
			"coreCpu", "coreMemory", "coreUptime", "networkIn", "networkOut",
			"haCoreUpdate", "supervisorUpdate", "haOsUpdate", "coreUpdate",
			"backupStatus", "backupEvent", "lastBackup", "nextBackup", "lastBackupSize",
		];
		if (!this._hasSupervisor()) discovered.coreUpdate = discoverDockerVersionUpdate(this._hass, this._entityRegistry);
		return Object.fromEntries(keys.map((key) => {
			const override = this._config?.[`${this._camelToSnake(key)}_entity`];
			return [key, override || discovered[key] || null];
		}));
	}

	_coreUpdateEntity() {
		if (this._hasSupervisor()) return this._entities.haCoreUpdate;
		return this._config?.core_update_entity || this._entities.coreUpdate || null;
	}

	_discoveryArgument(entry, state, group) {
		const name = String(state?.attributes?.friendly_name || "");
		if (group === "disk") {
			const match = name.match(/(\/[^]*)$/);
			if (match?.[1]) return match[1].trim();
		}
		const id = entry.entity_id.split(".")[1] || "";
		const patterns = group === "network"
			? [/throughput_network_(?:in|out)_(.+)$/i, /network_throughput_(?:in|out)_(.+)$/i, /ipv[46]_address_(.+)$/i, /network_(?:in|out)_(.+)$/i]
			: [/disk_(?:free|use|use_percent|usage)(?:_(.+))?$/i];
		for (const pattern of patterns) {
			const match = id.match(pattern);
			if (match) return group === "disk" ? (match[1] ? `/${match[1].replace(/_/g, "/")}` : "/") : match[1];
		}
		return group === "disk" ? "/" : "";
	}

	_discoverEntitiesFromRegistry() {
		const registry = this._entityRegistry.length ? this._entityRegistry : Object.values(this._hass?.entities || {});
		const states = this._hass?.states;
		if (!states) return {};
		const registrySource = this._entityRegistry.length ? this._entityRegistry : this._hass?.entities;
		if (this._discoveryRegistry === registrySource && this._discoveryResult && (this._entityRegistry.length || this._discoveryStates === states)) return this._discoveryResult;
		const result = { networks: {}, disks: {} };
		const backupEvents = [];
		const devicesById = new Map(this._deviceRegistry.map((device) => [device.id, device]));
		const scalarKeys = {
			processor_use: "cpu", memory_use_percent: "memory", last_boot: "uptime", uptime: "uptime",
		};
		const networkKeys = {
			throughput_network_in: "networkIn", network_throughput_in: "networkIn",
			throughput_network_out: "networkOut", network_throughput_out: "networkOut",
			ipv4_address: "ipv4",
		};
		const diskKeys = new Set(["disk_free", "disk_use", "disk_use_percent"]);
		for (const entry of registry) {
			if (!entry?.entity_id || entry.hidden || entry.disabled_by != null || !states[entry.entity_id]) continue;
			const state = states[entry.entity_id];
			const key = entry.translation_key || "";
			if (entry.platform === "uptime" && entry.entity_id.startsWith("sensor.")) {
				const timestamp = Date.parse(state.state);
				if (Number.isFinite(timestamp)) result.coreUptime ??= entry.entity_id;
			}
			if (entry.platform === "systemmonitor") {
				const scalar = scalarKeys[key] || (!key && state.attributes?.device_class === "uptime" ? "uptime" : null);
				if (scalar) result[scalar] ??= entry.entity_id;
				const network = networkKeys[key];
				if (network) {
					const iface = this._discoveryArgument(entry, state, "network");
					if (iface) (result.networks[iface] ??= {})[network] ??= entry.entity_id;
				}
				if (diskKeys.has(key)) {
					const mount = this._discoveryArgument(entry, state, "disk");
					(result.disks[mount] ??= {})[key] ??= entry.entity_id;
				}
			}
			if (entry.entity_id.startsWith("sensor.")) {
				const device = devicesById.get(entry.device_id);
				const haystack = `${device?.name || ""} ${device?.name_by_user || ""} ${entry.entity_id} ${state.attributes?.friendly_name || ""}`.toLowerCase();
				const isDataSize = state.attributes?.state_class === "measurement" && state.attributes?.device_class === "data_size";
				const isDatabase = String(state.attributes?.engine || "").toLowerCase() === "sqlite"
					|| /home.assistant_v2[._]db|database|base_de_donnees|base de données/i.test(haystack);
				if (isDataSize && isDatabase) result.database ??= entry.entity_id;
			}
			if (entry.platform === "backup") {
				if (entry.entity_id.startsWith("event.") && ["completed", "failed", "in_progress"].every((type) => state.attributes?.event_types?.includes(type))) backupEvents.push(entry.entity_id);
				if (key === "backup_manager_state") result.backupStatus ??= entry.entity_id;
				if (key === "last_successful_automatic_backup") result.lastBackup ??= entry.entity_id;
				if (key === "next_scheduled_automatic_backup") result.nextBackup ??= entry.entity_id;
				const device = devicesById.get(entry.device_id);
				const isBackupDevice = /backup|sauvegarde/i.test(`${device?.name || ""} ${device?.name_by_user || ""}`);
				const isBackupSize = state.attributes?.state_class === "measurement" && state.attributes?.device_class === "data_size";
				if (isBackupSize && (key === "last_successful_automatic_backup_size" || isBackupDevice)) result.lastBackupSize ??= entry.entity_id;
			}
		}
		if (backupEvents.length === 1) result.backupEvent = backupEvents[0];
		const physical = Object.keys(result.networks).filter((name) => networkInterfaceType(name) !== "virtual");
		const selectedInterface = physical.find((name) => result.networks[name].networkIn || result.networks[name].networkOut)
			|| Object.keys(result.networks).find((name) => result.networks[name].networkIn || result.networks[name].networkOut);
		if (selectedInterface) Object.assign(result, result.networks[selectedInterface], { networkInterface: selectedInterface });
		const selectedIpv4 = selectIpv4Candidate(result.networks, states);
		if (selectedIpv4) Object.assign(result, { ipv4: selectedIpv4.entityId, ipv4Interface: selectedIpv4.name });
		const rootMount = result.disks["/"] ? "/" : Object.keys(result.disks)[0];
		if (rootMount) result.disk = result.disks[rootMount].disk_use_percent || result.disks[rootMount].disk_use || result.disks[rootMount].disk_free;
		for (const id of new Set([...Object.keys(states), ...registry.map((entry) => entry.entity_id)])) {
			if (!states[id]) continue;
			if (/^update\.home_assistant_core(?:_|$)/.test(id)) result.haCoreUpdate ??= id;
			else if (/^update\.home_assistant_supervisor(?:_|$)/.test(id)) result.supervisorUpdate ??= id;
			else if (/^update\.home_assistant_operating_system(?:_|$)/.test(id)) result.haOsUpdate ??= id;
		}
		this._discoveryRegistry = registrySource;
		this._discoveryStates = this._entityRegistry.length ? null : states;
		this._discoveryResult = result;
		return result;
	}

	_camelToSnake(value) {
		return value.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
	}

	_state(entityId) {
		return entityId ? this._hass?.states?.[entityId] : null;
	}

	_stateValue(entityId, fallback = null) {
		const state = this._state(entityId);

		if (!state || ["unknown", "unavailable"].includes(state.state)) {
			return fallback;
		}

		return state.state;
	}

	_numericState(entityId, fallback = null) {
		const value = Number.parseFloat(this._stateValue(entityId));
		return Number.isFinite(value) ? value : fallback;
	}

	_formatEntity(entityId, options = {}) {
		const state = this._state(entityId);

		if (!state) {
			return this._t("common.notAvailable");
		}

		if (["unknown", "unavailable"].includes(state.state)) {
			return this._t(`common.${state.state}`);
		}

		const numericValue = options.raw ? NaN : Number.parseFloat(state.state);
		const decimals = options.decimals ?? 1;
		const value = Number.isFinite(numericValue)
			? new Intl.NumberFormat(this._language(), { maximumFractionDigits: decimals }).format(numericValue)
			: state.state;
		const unit = state.attributes?.unit_of_measurement || options.unit || "";

		return `${value}${unit ? ` ${unit}` : ""}`;
	}

	_formatUptime(entityId) {
		const value = this._stateValue(entityId);
		if (!value) return this._t("common.notAvailable");
		const state = this._state(entityId);
		const unit = String(state?.attributes?.unit_of_measurement || "").toLowerCase();
		let seconds;
		const numeric = Number.parseFloat(value);
		if (Number.isFinite(numeric) && ["s", "sec", "second", "seconds"].includes(unit)) seconds = numeric;
		else if (Number.isFinite(numeric) && ["min", "minute", "minutes"].includes(unit)) seconds = numeric * 60;
		else if (Number.isFinite(numeric) && ["h", "hour", "hours"].includes(unit)) seconds = numeric * 3600;
		else {
			const started = Date.parse(value);
			if (Number.isFinite(started)) seconds = Math.max(0, (Date.now() - started) / 1000);
		}
		if (!Number.isFinite(seconds)) return value;
		const totalHours = Math.floor(seconds / 3600);
		const days = Math.floor(totalHours / 24);
		const hours = totalHours % 24;
		return this._t("labels.uptimeDaysHours").replace("{days}", String(days)).replace("{hours}", String(hours));
	}

	_localePreferencesSignature() {
		const locale = this._hass?.locale || {};
		return JSON.stringify({
			language: this._hass?.language || locale.language || "",
			dateFormat: locale.date_format || "language",
			timeFormat: locale.time_format || "language",
			timeZone: locale.time_zone || "local",
			serverTimeZone: this._hass?.config?.time_zone || "",
		});
	}

	_formatDateValue(value) {
		if (!value) return this._t("common.notAvailable");
		const date = new Date(value);
		if (Number.isNaN(date.getTime())) return String(value);
		const locale = this._hass?.locale || {};
		const dateFormat = locale.date_format || "language";
		const timeFormat = locale.time_format || "language";
		const timeZonePreference = locale.time_zone || "local";
		const serverTimeZone = this._hass?.config?.time_zone;
		const timeZone = timeZonePreference === "server" && serverTimeZone ? serverTimeZone : undefined;
		const userLanguage = this._hass?.language || locale.language || navigator.language;
		const formatterLanguage = dateFormat === "system" ? undefined : userLanguage;
		const parts = new Intl.DateTimeFormat(formatterLanguage, { day: "2-digit", month: "2-digit", year: "numeric", timeZone }).formatToParts(date);
		const part = (type) => parts.find((item) => item.type === type)?.value || "";
		const literal = parts.find((item) => item.type === "literal")?.value || "/";
		let formattedDate;
		if (["DMY", "DD/MM/YYYY"].includes(dateFormat)) formattedDate = `${part("day")}${literal}${part("month")}${literal}${part("year")}`;
		else if (["MDY", "MM/DD/YYYY"].includes(dateFormat)) formattedDate = `${part("month")}${literal}${part("day")}${literal}${part("year")}`;
		else if (["YMD", "YYYY-MM-DD"].includes(dateFormat)) formattedDate = `${part("year")}${literal}${part("month")}${literal}${part("day")}`;
		else formattedDate = new Intl.DateTimeFormat(formatterLanguage, { year: "numeric", month: "numeric", day: "numeric", timeZone }).format(date);
		const timeLanguage = timeFormat === "system" ? undefined : userLanguage;
		const use12Hour = timeFormat === "12" ? true : timeFormat === "24" ? false : undefined;
		const timeOptions = { hour: "numeric", minute: "2-digit", timeZone };
		if (use12Hour !== undefined) {
			timeOptions.hour12 = use12Hour;
			timeOptions.hourCycle = use12Hour ? "h12" : "h23";
		}
		const formattedTime = new Intl.DateTimeFormat(timeLanguage, timeOptions).format(date);
		return `${formattedDate} ${formattedTime}`;
	}

	_formatDate(entityId) {
		return this._formatDateValue(this._stateValue(entityId));
	}

	_formatRelativeHours(entityId, direction) {
		const value = this._stateValue(entityId);
		const timestamp = value ? Date.parse(value) : NaN;
		if (!Number.isFinite(timestamp)) return "";
		const difference = direction === "future" ? timestamp - Date.now() : Date.now() - timestamp;
		const hours = Math.max(0, Math.round(difference / 3600000));
		const template = this._t(direction === "future" ? "labels.inHours" : "labels.hoursAgo");
		return template.replace("{hours}", new Intl.NumberFormat(this._language()).format(hours));
	}

	_backupDateTile(icon, label, entityId, direction) {
		const date = this._formatDate(entityId);
		const relative = this._formatRelativeHours(entityId, direction);
		const attributes = entityId ? ` role="button" tabindex="0" data-more-info="${this._escape(entityId)}"` : "";
		return `<div class="version-tile system-info-tile backup-date-tile"${attributes}><ha-icon icon="${this._escape(icon)}"></ha-icon><span><small>${this._escape(label)}</small><strong>${this._escape(date)}</strong>${relative ? `<em>(${this._escape(relative)})</em>` : ""}</span></div>`;
	}

	_marketplaceRestartEntity(domain) {
		const candidates = [`update.${domain}`, `update.${domain}_update`];
		const matches = candidates.filter((id) => this._hass?.states?.[id]?.entity_id === id);
		return matches.length === 1 ? matches[0] : null;
	}

	_pendingRestartEntityIds() {
		const ids = new Set();
		for (const domain of this._marketplaceRestartDomains) {
			const id = this._marketplaceRestartEntity(domain);
			if (id) ids.add(id);
		}
		return ids;
	}

	_trackMarketplaceUpdateCompletion() {
		const current = new Map();
		const now = Date.now();
		let completed = false;
		for (const state of Object.values(this._hass?.states || {})) {
			if (!state.entity_id?.startsWith("update.")) continue;
			const id = state.entity_id;
			const previous = this._previousUpdateStates.get(id);
			const progress = state.attributes?.in_progress === true;
			current.set(id, { state: state.state, progress, installed: state.attributes?.installed_version });
			if (!previous || state.state !== "off" || progress ||
				(previous.state !== "on" && !previous.progress)) continue;
			const marketplace = this._marketplaceUpdateEntities.has(id) ||
				["marketplace", "hacs"].includes(String(this._updateRegistryEntry(id)?.platform || "").toLowerCase());
			if (!marketplace) continue;
			if (!previous.progress && previous.installed === state.attributes?.installed_version) continue;
			this._recentMarketplaceUpdates.set(id, now + 5000);
			completed = true;
		}
		this._previousUpdateStates = current;
		if (completed) {
			this._marketplaceRepairsLoadedAt = 0;
			this._loadMarketplaceRestartRepairs(true);
			setTimeout(() => { if (this.isConnected && this._recentMarketplaceUpdates.size) this._loadMarketplaceRestartRepairs(true); }, 2000);
			setTimeout(() => { if (this.isConnected && this._recentMarketplaceUpdates.size) this._loadMarketplaceRestartRepairs(true); }, 4000);
			this._scheduleMarketplaceGraceExpiry();
		}
	}

	_scheduleMarketplaceGraceExpiry() {
		if (this._marketplaceGraceTimer) clearTimeout(this._marketplaceGraceTimer);
		this._marketplaceGraceTimer = null;
		const now = Date.now();
		for (const [id, deadline] of this._recentMarketplaceUpdates) {
			if (deadline <= now || this._pendingRestartEntityIds().has(id)) this._recentMarketplaceUpdates.delete(id);
		}
		if (!this._recentMarketplaceUpdates.size) return;
		const next = Math.min(...this._recentMarketplaceUpdates.values());
		this._marketplaceGraceTimer = setTimeout(() => {
			this._marketplaceGraceTimer = null;
			this._scheduleMarketplaceGraceExpiry();
			this._refreshDynamicContent(["updates"]);
		}, Math.max(1, next - now));
	}

	async _loadMarketplaceRestartRepairs(force = false) {
		const hass = this._hass;
		if (!this.isConnected || hass?.user?.is_admin !== true || !hass.callWS || this._marketplaceRepairsLoading) return;
		if (!force && this._marketplaceRepairsConnection === hass.connection && Date.now() - this._marketplaceRepairsLoadedAt < 30000) return;
		this._marketplaceRepairsLoading = true;
		try {
			const response = await hass.callWS({ type: "repairs/list_issues" });
			if (!this.isConnected || this._hass?.connection !== hass.connection) return;
			const issues = Array.isArray(response) ? response : response?.issues;
			if (!Array.isArray(issues)) return;
			const next = new Set(issues.filter((issue) =>
				issue?.domain === "marketplace" && issue.translation_key === "restart_required"
				&& issue.ignored !== true && typeof issue.issue_domain === "string"
				&& /^[a-z0-9_]+$/.test(issue.issue_domain)
			).map((issue) => issue.issue_domain));
			const firstRepairsLoad = this._marketplaceRepairsConnection !== hass.connection || !this._marketplaceRepairsLoadedAt;
			const previousIds = this._pendingRestartEntityIds();
			this._marketplaceRestartDomains = next;
			this._marketplaceRepairsConnection = hass.connection;
			this._marketplaceRepairsLoadedAt = Date.now();
			const nextIds = this._pendingRestartEntityIds();
			this._scheduleMarketplaceGraceExpiry();
			if (firstRepairsLoad || [...previousIds].some((id) => !nextIds.has(id)) || [...nextIds].some((id) => !previousIds.has(id))) {
				this._refreshDynamicContent(["updates"]);
			} else this._updateUpdateChips();
		} catch (error) {
			console.debug("[ha-server-health-card][updates] Marketplace repairs unavailable", error);
		} finally { this._marketplaceRepairsLoading = false; }
	}

	_availableUpdates() {
		if (!this._hass?.states) return [];
		const pending = this._pendingRestartEntityIds();
		const now = Date.now();
		const updates = Object.values(this._hass.states).filter((state) =>
			state.entity_id.startsWith("update.") && (state.state === "on" || state.attributes?.in_progress === true || pending.has(state.entity_id) || (this._recentMarketplaceUpdates.get(state.entity_id) > now))
		);
		if (!this._hasSupervisor()) {
			const entityId = this._coreUpdateEntity();
			const state = this._state(entityId);
			if (entityId?.startsWith("binary_sensor.") && state?.state === "on"
				&& !updates.some((item) => /^update\.home_assistant_core(?:_|$)/.test(item.entity_id))) {
				const registry = this._entityRegistry.length ? this._entityRegistry : Object.values(this._hass.entities || {});
				const entry = registry.find((item) => item.entity_id === entityId);
				const versionSensor = registry.find((item) =>
					item.platform === "version" && item.entity_id?.startsWith("sensor.")
					&& entry?.config_entry_id && item.config_entry_id === entry.config_entry_id
				);
				const latest = this._state(versionSensor?.entity_id)?.state;
				updates.push({
					entity_id: entityId,
					state: "on",
					core_version_binary: true,
					attributes: {
						friendly_name: this._t("labels.haCoreUpdateAvailable"),
						installed_version: this._hass.config?.version || "--",
						latest_version: latest && !["unknown", "unavailable"].includes(latest) ? latest : "--",
					},
				});
			}
		}
		return updates.sort((a, b) => (a.attributes?.friendly_name || a.entity_id).localeCompare(
			b.attributes?.friendly_name || b.entity_id
		));
	}

	_instanceCounts() {
		return { ...this._registryCounts };
	}

	_unavailableExclusionPatterns() {
		return normalizeUnavailablePatterns(this._config?.health_unavailable_excluded_patterns);
	}

	_compileUnavailableExclusionPatterns(patterns = this._unavailableExclusionPatterns()) {
		const key = patterns.join("\u0000");
		if (this._compiledUnavailablePatterns?.key === key) return this._compiledUnavailablePatterns.patterns;
		const compiled = patterns.map((pattern) => ({ test: (id) => matchesUnavailableGlob(pattern, id) }));
		this._compiledUnavailablePatterns = { key, patterns: compiled };
		return compiled;
	}

	_unavailableEntityStats(counts=this._instanceCounts()) {
		const ids = Array.isArray(counts.unavailableEntityIds) ? counts.unavailableEntityIds : [];
		const explicit = new Set((Array.isArray(this._config?.health_unavailable_excluded_entities) ? this._config.health_unavailable_excluded_entities : [])
			.filter((id) => this._isValidEntityId(id)));
		const excludedLabels = new Set((Array.isArray(this._config?.health_unavailable_excluded_labels) ? this._config.health_unavailable_excluded_labels : [])
			.map((labelId) => String(labelId || "").trim()).filter(Boolean));
		const registryById = new Map((this._entityRegistry || []).map((entry) => [entry.entity_id, entry]));
		const hasExcludedLabel = (id) => (registryById.get(id)?.labels || []).some((labelId) => excludedLabels.has(labelId));
		const compiled = this._compileUnavailableExclusionPatterns();
		const filteredUnavailable = ids.filter((id) => explicit.has(id) || hasExcludedLabel(id) || compiled.some((regex) => regex.test(id))).length;
		const unavailable = ids.length ? ids.length - filteredUnavailable : Math.max(0, Number(counts.unavailable) || 0);
		const total = Math.max(0, (Number(counts.entities) || 0) - filteredUnavailable);
		return { unavailable, total, ratio: total > 0 ? unavailable / total : 0, filteredUnavailable };
	}

	_unavailableThresholdMode() {
		return this._config?.health_unavailable_mode === "count" ? "count" : "percentage";
	}

	_unavailableHealthValue(stats = this._unavailableEntityStats()) {
		return this._unavailableThresholdMode() === "count" ? stats.unavailable : stats.ratio;
	}

	_frontendAutomationCount(entityRegistry) {
		const registryById = new Map((entityRegistry || []).map((entry) => [entry.entity_id, entry]));
		const automationIds = new Set();
		for (const state of Object.values(this._hass?.states || {})) {
			if (!state.entity_id.startsWith("automation.")) continue;
			const entry = registryById.get(state.entity_id);
			const automationId = state.attributes?.id;
			if (automationId == null || entry?.disabled_by != null || entry?.hidden) continue;
			automationIds.add(String(automationId));
		}
		return automationIds.size;
	}

	async _frontendHelperCount(configEntries, entityRegistry) {
		const collectionDomains = [
			"input_boolean", "input_button", "input_datetime", "input_number", "input_select",
			"input_text", "counter", "timer", "schedule",
		];
		const [collectionResults, helperHandlers] = await Promise.all([
			Promise.all(collectionDomains.map(async (domain) => {
				try {
					const result = await this._hass.callWS({ type: `${domain}/list` });
					return Array.isArray(result) ? result.length : 0;
				} catch (_error) {
					return 0;
				}
			})),
			this._hass.callApi("GET", "config/config_entries/flow_handlers?type=helper").catch(() => []),
		]);
		const helperDomains = new Set((Array.isArray(helperHandlers) ? helperHandlers : [])
			.map((domain) => String(domain || "").toLowerCase())
			.filter(Boolean));
		const helperConfigEntryIds = new Set((configEntries || [])
			.filter((entry) => entry?.disabled_by == null && helperDomains.has(String(entry?.domain || "").toLowerCase()))
			.map((entry) => entry.entry_id)
			.filter(Boolean));
		const flowHelperEntities = (entityRegistry || []).filter((entry) =>
			entry?.disabled_by == null
			&& entry?.config_entry_id
			&& helperConfigEntryIds.has(entry.config_entry_id)
		).length;
		return collectionResults.reduce((total, count) => total + count, 0) + flowHelperEntities;
	}

	async _frontendBlueprintCount() {
		if (this._hass?.user?.is_admin !== true) return null;
		try {
			const result = await this._hass.callWS({ type: "blueprint/list", domain: "automation" });
			const blueprints = result?.blueprints ?? result;
			return Array.isArray(blueprints) ? blueprints.length : blueprints && typeof blueprints === "object" ? Object.keys(blueprints).length : null;
		} catch (error) {
			console.debug("[ha-server-health-card][blueprints] Unable to list blueprints", error);
			return null;
		}
	}

	_automationStateCounts() {
		const states = Object.values(this._hass?.states || {}).filter((state) => state.entity_id.startsWith("automation."));
		return { active: states.filter((state) => state.state === "on").length, inactive: states.filter((state) => state.state === "off").length };
	}

	async _loadFrontendCounts() {
		if (!this._hass?.callWS) return;
		const source = this._hass.connection;
		const sourceSignature = `${Object.keys(this._hass?.entities || {}).length}|${Object.keys(this._hass?.devices || {}).length}|${this._hass?.user?.id || ""}|${this._hass?.user?.is_admin === true}`;
		const cacheValid = this._registryLoadedFor === source
			&& this._registrySourceSignature === sourceSignature
			&& Date.now() - this._registryLoadedAt < 300000;
		if (this._registryLoading || cacheValid) return;
		this._registryLoading = true;
		try {
			const isAdmin = this._hass?.user?.is_admin === true;
			const [configEntries, devices, entityRegistry, supervisor] = await Promise.all([
				this._hass.callWS({ type: "config_entries/get" }),
				this._hass.callWS({ type: "config/device_registry/list" }),
				this._hass.callWS({ type: "config/entity_registry/list" }),
				isAdmin ? this._hass.callWS({ type: "supervisor/api", endpoint: "/addons", method: "get" }).catch(() => null) : Promise.resolve(null),
			]);
			const previousEntities = JSON.stringify(this._entities);
			this._entityRegistry = Array.isArray(entityRegistry) ? entityRegistry : [];
			this._uptimeIntegrationInstalled = Array.isArray(configEntries) && configEntries.some((entry) => entry?.domain === "uptime");
			this._deviceRegistry = Array.isArray(devices) ? devices : [];
			this._discoveryRegistry = null;
			this._discoveryResult = null;
			this._entities = this._detectEntities();
			if (previousEntities !== JSON.stringify(this._entities)) this._metricHistory = { key: "", loadedAt: 0, loading: false, series: {} };
			const registryDevices = Array.isArray(devices) ? devices : [];
			const registryEntities = Array.isArray(entityRegistry) ? entityRegistry : [];
			const entityIds = new Set(registryEntities.map((entry) => entry?.entity_id).filter(Boolean));
			for (const entityId of Object.keys(this._hass?.states || {})) entityIds.add(entityId);
			const disabledEntityIds = new Set(registryEntities.filter((entry) => entry?.entity_id && entry?.disabled_by != null).map((entry) => entry.entity_id));
			const enabledEntityIds = new Set([...entityIds].filter((entityId) => !disabledEntityIds.has(entityId)));
			const addons = supervisor?.data?.addons ?? supervisor?.addons ?? supervisor?.data ?? supervisor;
			this._supervisorAddons = Array.isArray(addons) ? addons : [];
			const marketplaceInstalledEntities = registryEntities.filter((entry) => {
				if (!entry?.entity_id?.startsWith("update.")) return false;
				const state = this._hass?.states?.[entry.entity_id];
				if (state?.attributes?.installed_version == null) return false;
				const platform = String(entry.platform || "").toLowerCase();
				const entityId = String(entry.entity_id || "").toLowerCase();
				const name = `${state.attributes?.title || ""} ${state.attributes?.friendly_name || ""}`.toLowerCase();
				const category = String(state.attributes?.category || state.attributes?.update_category || "").toLowerCase();
				return platform === "marketplace"
					|| platform === "hacs"
					|| category === "marketplace"
					|| category === "plugin"
					|| /(?:^|[._-])hacs(?:[._-]|$)|marketplace|custom[ _-]?(?:component|card)|plugin/.test(`${entityId} ${name}`);
			});
			this._marketplaceUpdateEntities = new Set(marketplaceInstalledEntities.map((entry) => entry.entity_id));
			const unavailableEntityIds = Object.values(this._hass?.states || {}).filter((state) => state.state === "unavailable").map((state) => state.entity_id);
			this._registryCounts = {
				apps: Array.isArray(addons) ? addons.length : null,
				marketplace: marketplaceInstalledEntities.length,
				devices: registryDevices.length,
				entities: entityIds.size,
				enabledEntities: enabledEntityIds.size,
				disabledEntities: disabledEntityIds.size,
				automations: this._frontendAutomationCount(this._entityRegistry),
				scripts: [...entityIds].filter((id) => id.startsWith("script.")).length,
				scenes: [...entityIds].filter((id) => id.startsWith("scene.")).length,
				blueprints: isAdmin ? await this._frontendBlueprintCount() : null,
				helpers: await this._frontendHelperCount(Array.isArray(configEntries) ? configEntries : [], this._entityRegistry),
				unavailable: unavailableEntityIds.length,
				unavailableEntityIds,
			};
		} catch (error) {
			console.error("[ha-server-health-card][frontend-counts] Unable to load frontend counts", error);
		} finally {
			this._registryLoading = false;
			this._registryLoadedFor = source;
			this._registryLoadedAt = Date.now();
			this._registrySourceSignature = `${Object.keys(this._hass?.entities || {}).length}|${Object.keys(this._hass?.devices || {}).length}|${this._hass?.user?.id || ""}|${this._hass?.user?.is_admin === true}`;
		}
		this._refreshDynamicContent(["home-assistant", "system", "storage", "updates"]);
	}

	async _supervisorGet(endpoint) {
		return this._hass.callWS({ type: "supervisor/api", endpoint, method: "get" });
	}

	_systemContainerDefinitions() {
		return [
			["core", "Home Assistant Core", "mdi:home-assistant", "#18bcf2"],
			["supervisor", "Supervisor", "mdi:shield-home", "#41bdf5"],
			["audio", "Audio", "mdi:volume-high", "#8b5cf6"],
			["cli", "CLI", "mdi:console", "#22a06b"],
			["dns", "DNS", "mdi:dns", "#0f9d8a"],
			["multicast", "Multicast", "mdi:access-point-network", "#f59b23"],
			["observer", "Observer", "mdi:eye-outline", "#039be5"],
		];
	}

	async _pollMonitoredApps() {
		const selected = this._config?.health_monitored_apps;
		if (!this.isConnected || !Array.isArray(selected) || !selected.length || !this._hass?.callWS || this._monitoredAppsLoading) return;
		this._monitoredAppsLoading = true;
		try {
			const response = await this._hass.callWS({ type: "supervisor/api", endpoint: "/addons", method: "get" });
			if (!this.isConnected) return;
			const addons = response?.data?.addons ?? response?.addons ?? response?.data ?? response;
			if (!Array.isArray(addons)) return;
			const next = new Map(addons.filter((app) => selected.includes(app.slug)).map((app) => [app.slug, { name: app.name || app.slug, state: app.state }]));
			const before = JSON.stringify([...this._monitoredAppStates || []]);
			this._monitoredAppStates = next;
			if (before !== JSON.stringify([...next])) {
				for (const [slug, app] of next) {
					const cached = this._containersApps.apps?.find((item) => item.slug === slug);
					if (cached) cached.state = app.state;
				}
				this._updateMonitoredAppRows();
				this._refreshHero();
			}
		} catch (error) {
			console.debug("[ha-server-health-card] Monitored Apps check unavailable", error);
		} finally { this._monitoredAppsLoading = false; }
	}

	_updateMonitoredAppRows() {
		const section = this.shadowRoot?.querySelector('[data-section-id="containers-apps"]');
		if (!section) return;
		for (const row of section.querySelectorAll('.containers-group[data-container-group="apps"] .container-row[data-app-slug]')) {
			const app = this._monitoredAppStates?.get(row.dataset.appSlug);
			if (!app) continue;
			const running = app.state === "started";
			row.classList.toggle("running", running);
			row.classList.toggle("stopped", !running);
			const status = row.querySelector(".container-status");
			if (status) {
				const label = running ? this._t("labels.running") : this._t("labels.stopped");
				const icon = status.querySelector("ha-icon");
				if (icon) icon.setAttribute("icon", running ? "mdi:play" : "mdi:stop");
				if (status.lastChild?.nodeType === 3 && status.lastChild.textContent !== label) status.lastChild.textContent = label;
			}
		}
		const systems = this._containersApps.systems || [];
		const apps = this._containersApps.apps || [];
		const runningSystems = systems.filter((item) => this._systemContainerStatus(item) === "running").length;
		const runningApps = apps.filter((item) => (this._monitoredAppStates?.get(item.slug)?.state ?? item.state) === "started").length;
		const count = this._t("labels.runningCount").replace("{running}", runningSystems + runningApps).replace("{total}", systems.length + apps.length);
		const summary = section.querySelector(".containers-summary");
		if (summary && summary.textContent !== count) summary.textContent = count;
		const appCount = section.querySelector('.containers-group[data-container-group="apps"] .containers-group-head span');
		if (appCount) appCount.textContent = `${runningApps}/${apps.length}`;
	}

	_startMonitoredAppsRefresh() {
		if (this._monitoredAppsTimer) clearInterval(this._monitoredAppsTimer);
		this._monitoredAppsTimer = null;
		if (!this.isConnected || !this._config?.health_monitored_apps?.length) return;
		this._pollMonitoredApps();
		this._monitoredAppsTimer = setInterval(() => this._pollMonitoredApps(), 30000);
	}

	_startContainersAppsRefresh() {
		if (!this.isConnected || !this._hass || !this._config) return;
		if (this._containersAppsRefreshTimer) clearInterval(this._containersAppsRefreshTimer);
		this._loadContainersApps();
		this._containersAppsRefreshTimer = setInterval(() => this._loadContainersApps(), 300000);
	}

	_normalizeContainerIdentity(value) {
		return String(value ?? "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
	}

	_containerMetric(entry, metric, statisticIds) {
		const state = this._state(entry?.entity_id);
		if (!state || entry?.disabled_by != null || entry?.hidden) return null;
		if (!statisticIds.has(entry.entity_id) || state.attributes?.state_class !== "measurement") return null;
		if (state.attributes?.unit_of_measurement !== "%" || !Number.isFinite(Number(state.state))) return null;
		const text = this._normalizeContainerIdentity([
			entry.entity_id, entry.unique_id, entry.translation_key,
			entry.original_name, state.attributes?.friendly_name,
		].join(" "));
		if (metric === "cpu") {
			return text.includes("cpu") && !/temperature|frequency|load average/.test(text) ? entry.entity_id : null;
		}
		return /(memory|ram)/.test(text) && !/free|available|limit|swap/.test(text) ? entry.entity_id : null;
	}

	_diagnoseContainerMetric(entries, statisticIds, metric, selectedEntity) {
		if (selectedEntity && Number.isFinite(this._latestRecorderMean(selectedEntity))) return null;
		const candidates = entries.filter((entry) => {
			const text = this._normalizeContainerIdentity([
				entry.entity_id, entry.unique_id, entry.translation_key, entry.original_name,
				this._state(entry.entity_id)?.attributes?.friendly_name,
			].join(" "));
			return metric === "cpu" ? text.includes("cpu") && !/temperature|frequency|load average/.test(text)
				: /(memory|ram)/.test(text) && !/free|available|limit|swap/.test(text);
		});
		if (!candidates.length) return "missing";
		const enabled = candidates.filter((entry) => entry.disabled_by == null && !entry.hidden);
		if (!enabled.length) return "disabled";
		if (enabled.length > 1) return "ambiguous";
		const entry = enabled[0];
		const state = this._state(entry.entity_id);
		if (!state) return "unknown";
		if (state.state === "unavailable") return "unavailable";
		if (state.state === "unknown" || state.attributes?.unit_of_measurement !== "%"
			|| state.attributes?.state_class !== "measurement" || !Number.isFinite(Number(state.state))) return "unknown";
		if (!statisticIds.has(entry.entity_id)) return "recorder";
		return "history";
	}

	_containerDiagnostics(item) {
		return [["cpu", item?.diagnostics?.cpu], ["ram", item?.diagnostics?.ram]]
			.filter(([metric, reason]) => reason && !Number.isFinite(this._latestRecorderMean(metric === "cpu" ? item.cpuEntity : item.ramEntity)))
			.map(([metric, reason]) => `${metric === "cpu" ? this._t("labels.cpuShort") : this._t("labels.ramShort")}: ${this._t(`diagnostic.${reason}`)}`);
	}

	_deviceMetrics(entries, statisticIds) {
		const candidates = (metric) => entries
			.map((entry) => this._containerMetric(entry, metric, statisticIds))
			.filter(Boolean);
		const cpu = candidates("cpu");
		const ram = candidates("ram");
		return {
			cpuEntity: cpu.length === 1 ? cpu[0] : null,
			ramEntity: ram.length === 1 ? ram[0] : null,
		};
	}

	_deviceIdentityText(device) {
		return this._normalizeContainerIdentity([
			device?.name, device?.name_by_user, device?.manufacturer,
			device?.model, JSON.stringify(device?.identifiers || []),
		].join(" "));
	}

	_metricMatch(devices, metricsByDevice, scoreDevice) {
		const matches = devices
			.map((device) => ({ device, metrics: metricsByDevice.get(device.id), score: scoreDevice(device) }))
			.filter((match) => match.score > 0)
			.sort((left, right) => right.score - left.score);
		if (!matches.length || (matches[1] && matches[0].score === matches[1].score)) return null;
		return matches[0];
	}

	_systemMatchScore(device, id, name) {
		const identifiers = JSON.stringify(device?.identifiers || []).toLowerCase();
		const text = this._deviceIdentityText(device);
		let score = 0;
		if (identifiers.includes(`hassio_${id}`) || identifiers.includes(`hassio ${id}`)) score += 200;
		if (text.includes(this._normalizeContainerIdentity(name))) score += 100;
		if (text.includes(this._normalizeContainerIdentity(id))) score += 20;
		return score;
	}

	_addonMatchScore(device, addon) {
		const slug = String(addon?.slug || "").toLowerCase();
		const identifiers = JSON.stringify(device?.identifiers || []).toLowerCase();
		const configurationUrl = String(device?.configuration_url || "").toLowerCase();

		if (slug && configurationUrl.endsWith(`/config/app/${slug}`)) return 300;
		if (slug && identifiers.includes(slug)) return 200;

		const deviceName = this._normalizeContainerIdentity(device?.name_by_user || device?.name);
		const addonName = this._normalizeContainerIdentity(addon?.name);
		return deviceName && addonName && deviceName === addonName ? 100 : 0;
	}

	_latestRecorderMean(entityId) {
		const points = this._containerRecorderMetrics.series?.[entityId] || [];
		return points.length ? points.at(-1).value : null;
	}

	async _loadContainersApps() {
		if (this._containersAppsLoadPromise) return this._containersAppsLoadPromise;
		this._containersAppsLoadPromise = (async () => {
			if (!this._hass?.callWS || this._hass?.user?.is_admin !== true || this._config?.show_containers_apps === false) return;
			if (this._containersApps.loadedAt && Date.now() - this._containersApps.loadedAt < 300000) return;

			const definitions = this._systemContainerDefinitions();
			const [devices, entities, metadata, addonsResponse, infoResults] = await Promise.all([
				this._hass.callWS({ type: "config/device_registry/list" }),
				this._hass.callWS({ type: "config/entity_registry/list" }),
				this._hass.callWS({ type: "recorder/list_statistic_ids", statistic_type: "mean" }),
				this._supervisorGet("/addons"),
				Promise.allSettled(definitions.map(([id]) => this._supervisorGet(`/${id}/info`))),
			]);

			const statisticIds = new Set((metadata || []).map((item) => item.statistic_id));
			const entitiesByDevice = new Map();
			for (const entry of entities || []) {
				if (!entry.device_id) continue;
				if (!entitiesByDevice.has(entry.device_id)) entitiesByDevice.set(entry.device_id, []);
				entitiesByDevice.get(entry.device_id).push(entry);
			}
			const metricsByDevice = new Map((devices || []).map((device) => [
				device.id,
				this._deviceMetrics(entitiesByDevice.get(device.id) || [], statisticIds),
			]));

			const systems = definitions.map(([id, name, icon, iconColor], index) => {
				const match = this._metricMatch(
					devices || [], metricsByDevice,
					(device) => this._systemMatchScore(device, id, name),
				);
				const infoResult = infoResults[index];
				return {
					id, name, icon, iconColor,
					info: infoResult?.status === "fulfilled" ? infoResult.value : {},
					runtimeStatus: infoResult?.status === "fulfilled" ? "running" : "unknown",
					cpuEntity: match?.metrics?.cpuEntity || null,
					ramEntity: match?.metrics?.ramEntity || null,
					diagnosticEntries: match ? (entitiesByDevice.get(match.device.id) || []) : [],
				};
			});

			const rawAddons = addonsResponse?.data?.addons ?? addonsResponse?.addons ?? [];
			this._supervisorAddons = Array.isArray(rawAddons) ? rawAddons : [];
			const apps = (Array.isArray(rawAddons) ? rawAddons : []).map((addon) => {
				const match = this._metricMatch(
					devices || [], metricsByDevice,
					(device) => this._addonMatchScore(device, addon),
				);
				return {
					...addon,
					cpuEntity: match?.metrics?.cpuEntity || null,
					ramEntity: match?.metrics?.ramEntity || null,
					diagnosticEntries: match ? (entitiesByDevice.get(match.device.id) || []) : [],
				};
			});

			const metricIds = [...new Set([...systems, ...apps]
				.flatMap((item) => [item.cpuEntity, item.ramEntity]).filter(Boolean))];
			let series = {};
			if (metricIds.length) {
				const end = new Date();
				const start = new Date(end.getTime() - 24 * 3600000);
				const result = await this._hass.callWS({
					type: "recorder/statistics_during_period",
					start_time: start.toISOString(), end_time: end.toISOString(),
					statistic_ids: metricIds, period: "5minute", types: ["mean"],
				});
				series = Object.fromEntries(metricIds.map((entityId) => [entityId,
					(result?.[entityId] || [])
						.map((point) => ({ timestamp: Number(point.start), value: Number(point.mean) }))
						.filter((point) => Number.isFinite(point.timestamp) && Number.isFinite(point.value)),
				]));
			}

			for (const item of [...systems, ...apps]) {
				item.diagnostics = {
					cpu: this._diagnoseContainerMetric(item.diagnosticEntries, statisticIds, "cpu", item.cpuEntity),
					ram: this._diagnoseContainerMetric(item.diagnosticEntries, statisticIds, "ram", item.ramEntity),
				};
				delete item.diagnosticEntries;
			}

			const loadedAt = Date.now();
			this._containerRecorderLoadFailed = false;
			this._containerRecorderMetrics = {
				loadedAt,
				series,
				core: systems.find((item) => item.id === "core") || null,
				supervisor: systems.find((item) => item.id === "supervisor") || null,
			};
			this._containersApps = { loading: false, loadedAt, systems, apps };
			this._refreshDynamicContent(["containers-apps", "system"]);
		})().catch((error) => {
			this._containerRecorderLoadFailed = true;
			this._refreshDynamicContent(["system"]);
			console.debug("[ha-server-health-card][containers-apps] Unable to load Recorder metrics", error);
		}).finally(() => {
			this._containersAppsLoadPromise = null;
		});
		return this._containersAppsLoadPromise;
	}

	_containerStatsText(item) {
		const cpu = this._latestRecorderMean(item?.cpuEntity);
		const ram = this._latestRecorderMean(item?.ramEntity);
		const format = (value, digits) => Number.isFinite(value)
			? `${new Intl.NumberFormat(this._language(), { maximumFractionDigits: digits }).format(value)}%`
			: "--";
		return `${this._t("labels.cpuShort")} ${format(cpu, 2)} · ${this._t("labels.ramShort")} ${format(ram, 1)}`;
	}

	_systemContainerStatus(item) {
		const status = String(item?.runtimeStatus || "").trim().toLowerCase();
		return ["running", "stopped"].includes(status) ? status : "unknown";
	}

	_containerAppPicture(item) {
		const slug = String(item?.slug || "").trim();
		if (!slug) return null;
		const picture = `/api/hassio/addons/${encodeURIComponent(slug)}/icon`;
		if (!this._signedPictureUrls.has(picture)) this._loadSignedPictureUrl(picture, ["containers-apps"]);
		return this._signedPictureUrls.get(picture) || null;
	}

	_containerUpdateAvailable(item, app=false) {
		const updates = this._availableUpdates();
		if (!app) {
			const entityById = {
				core: this._coreUpdateEntity(),
				supervisor: this._entities.supervisorUpdate,
			};
			const entityId = entityById[item?.id];
			return Boolean(entityId && this._state(entityId)?.state === "on");
		}
		const slug = String(item?.slug || "").trim();
		if (!slug) return false;
		return updates.some((state) => this._updateAddonMatch(state)?.slug === slug);
	}

	_renderContainerRow(item, app=false) {
		const info = app ? item : item.info || {};
		const systemStatus = app ? null : this._systemContainerStatus(item);
		const running = app ? (this._monitoredAppStates?.get(item.slug)?.state ?? item.state) === "started" : systemStatus === "running";
		const stopped = app ? item.state !== "started" : systemStatus === "stopped";
		const status = running
			? this._t("labels.running")
			: stopped
				? this._t("labels.stopped")
				: this._t("common.notAvailable");
		const statusIcon = running ? "mdi:play" : "mdi:stop";
		const version = info.version || item.version || "--";
		const subtitle = app ? `${item.slug} · ${version}` : `hassio_${item.id} · ${version}`;
		const cpuLevel = this._healthLevelFor("cpu", this._latestRecorderMean(item.cpuEntity));
		const ramLevel = this._healthLevelFor("memory", this._latestRecorderMean(item.ramEntity));
		const healthLevel = [cpuLevel, ramLevel].includes("critical")
			? "critical"
			: [cpuLevel, ramLevel].includes("warning") ? "warning" : "";
		const appPicture = app ? this._containerAppPicture(item) : null;
		const iconStyle = !app && item.iconColor ? ` style="--container-icon-color:${this._escape(item.iconColor)}"` : "";
		const visual = appPicture ? `<img src="${this._escape(appPicture)}" alt="">` : `<ha-icon icon="${this._escape(app ? "mdi:docker" : item.icon)}"></ha-icon>`;
		const appSlug = app ? String(item?.slug || "").trim() : "";
		const navigation = appSlug ? ` data-navigate="/config/app/${this._escape(encodeURIComponent(appSlug))}/info" role="button" tabindex="0"` : "";
		const updateAvailable = this._containerUpdateAvailable(item, app);
		const updateEntity = updateAvailable
			? (app
				? this._availableUpdates().find((state) => this._updateAddonMatch(state)?.slug === appSlug)
				: this._state({ core: this._coreUpdateEntity(), supervisor: this._entities.supervisorUpdate }[item?.id]))
			: null;
		const updateVersion = String(updateEntity?.attributes?.latest_version || "").trim();
		const updateLabel = updateVersion ? `${this._t("labels.updateAvailable")}: ${updateVersion}` : this._t("labels.updateAvailable");
		const diagnostics = this._containerDiagnostics(item);
		const appStopped = app && (this._monitoredAppStates?.get(item.slug)?.state ?? item.state) === "stopped";
		const diagnosticTitle = this._t(appStopped ? "diagnostic.stoppedTitle" : "diagnostic.title");
		const diagnosticLines = appStopped && diagnostics.length ? [this._t("diagnostic.stoppedMessage")] : diagnostics;
		const diagnosticHelp = !appStopped && app && diagnostics.some((line) => line.includes(this._t("diagnostic.disabled")))
			? `<small>${this._escape(this._t("diagnostic.help").replace("{app}", item.name))}</small>` : "";
		const diagnosticMarkup = diagnosticLines.length ? `<span class="container-diagnostic-wrap"><button type="button" class="container-diagnostic-toggle" data-container-diagnostic aria-expanded="false" aria-label="${this._escape(diagnosticTitle)}"><ha-icon icon="mdi:information-outline"></ha-icon></button><span class="container-diagnostic-popup" role="tooltip"><b>${this._escape(diagnosticTitle)}</b>${diagnosticLines.map((line) => `<span>${this._escape(line)}</span>`).join("")}${diagnosticHelp}</span></span>` : "";
		const updateBadge = updateAvailable ? `<span class="container-update-badge" title="${this._escape(updateLabel)}" aria-label="${this._escape(updateLabel)}"><ha-icon icon="mdi:arrow-up-bold-circle-outline"></ha-icon>${updateVersion ? `<span>${this._escape(updateVersion)}</span>` : ""}</span>` : "";
		return `<div class="container-row ${running ? "running" : "stopped"} ${healthLevel}${appSlug ? " is-clickable" : ""}"${appSlug ? ` data-app-slug="${this._escape(appSlug)}"` : ""}${navigation}><div class="container-icon"${iconStyle}>${visual}</div><div class="container-main"><div class="container-name-line"><strong>${this._escape(item.name)}</strong>${updateBadge}</div><small>${this._escape(subtitle)}</small></div><small class="container-status"><ha-icon icon="${statusIcon}"></ha-icon>${this._escape(status)}</small><div class="container-stats"><strong>${this._escape(this._containerStatsText(item))}</strong>${diagnosticMarkup}</div></div>`;
	}

	_renderContainersApps() {
		if (this._hass?.user?.is_admin !== true) return "";
		const systems = this._containersApps.systems || [];
		const apps = this._containersApps.apps || [];
		const runningSystems = systems.filter((item) => this._systemContainerStatus(item) === "running").length;
		const runningApps = apps.filter((item) => (this._monitoredAppStates?.get(item.slug)?.state ?? item.state) === "started").length;
		const total = systems.length + apps.length;
		const running = runningSystems + runningApps;
		const count = this._t("labels.runningCount").replace("{running}", running).replace("{total}", total);
		const group = (key, title, rows, active) => {
			const collapsed = this._containerGroupsCollapsed.has(key);
			return `<div class="containers-group ${collapsed ? "collapsed" : ""}" data-container-group="${key}"><button type="button" class="containers-group-head" data-toggle-container-group="${key}" aria-expanded="${String(!collapsed)}"><strong>${this._escape(title)}</strong><span>${active}/${rows.length}</span><ha-icon icon="mdi:chevron-down"></ha-icon></button><div class="container-list">${rows.map((row) => row.html).join("")}</div></div>`;
		};
		const systemRows = systems.map((item) => ({ html: this._renderContainerRow(item, false) }));
		const appRows = apps.map((item) => ({ html: this._renderContainerRow(item, true) }));
		return this._renderSection("containers-apps", "mdi:docker", this._t("sections.containersApps"), `<div class="containers-apps">${group("systems", this._t("labels.containers"), systemRows, runningSystems)}${group("apps", this._t("labels.containerApps"), appRows, runningApps)}</div>`, `<span class="containers-summary">${this._escape(count)}</span>`);
	}

	async _loadRecorderInfo() {
		if (!this._hass?.callWS || this._recorderInfo.loading) return;
		if (this._recorderInfo.loadedAt && Date.now() - this._recorderInfo.loadedAt < 300000) return;
		this._recorderInfo = { ...this._recorderInfo, loading: true };
		try {
			const data = await this._hass.callWS({ type: "recorder/info" });
			this._recorderInfo = { loading: false, loadedAt: Date.now(), data };
		} catch (error) {
			console.debug("[ha-server-health-card][recorder] Unable to load Recorder information", error);
			this._recorderInfo = { loading: false, loadedAt: Date.now(), data: null };
		}
		this._refreshDynamicContent(["database"]);
		this._refreshHero();
	}

	async _loadDatabaseHistory7d() {
		const entityId = this._entities.database;
		if (!this._hass?.callApi || !this._isValidEntityId(entityId) || this._databaseHistory7d.loading) return;
		const key = entityId;
		if (this._databaseHistory7d.key === key && Date.now() - this._databaseHistory7d.loadedAt < 3600000) return;
		this._databaseHistory7d = { key, loading: true, loadedAt: 0, points: [] };
		try {
			const end = new Date();
			const start = new Date(end.getTime() - 7 * 24 * 3600000);
			const query = new URLSearchParams({ filter_entity_id: entityId, end_time: end.toISOString(), significant_changes_only: "0" });
			const history = await this._hass.callApi("GET", `history/period/${start.toISOString()}?${query.toString()}`);
			const points = this._normalizeMetricHistory(history, entityId);
			this._databaseHistory7d = { key, loading: false, loadedAt: Date.now(), points };
		} catch (error) {
			console.debug("[ha-server-health-card][database] Unable to load 7-day database history", error);
			this._databaseHistory7d = { key, loading: false, loadedAt: Date.now(), points: [] };
		}
		this._refreshDynamicContent(["database"]);
	}

	_databaseGrowth7d() {
		const state = this._state(this._entities.database);
		const currentBytes = this._dataSizeToBytes(state);
		const first = this._databaseHistory7d.points?.[0];
		if (!state || !Number.isFinite(currentBytes) || !first) return null;
		const firstBytes = this._dataSizeToBytes({ state: String(first.value), attributes: { unit_of_measurement: first.unit || state.attributes?.unit_of_measurement || "B" } });
		if (!Number.isFinite(firstBytes)) return null;
		const deltaBytes = currentBytes - firstBytes;
		const percent = firstBytes !== 0 ? deltaBytes / firstBytes * 100 : null;
		return { deltaBytes, percent };
	}

	_formatDatabaseGrowth7d() {
		const growth = this._databaseGrowth7d();
		if (!growth || !Number.isFinite(growth.deltaBytes)) return this._t("common.notAvailable");
		const sign = growth.deltaBytes > 0 ? "+" : growth.deltaBytes < 0 ? "−" : "±";
		const percent = Number.isFinite(growth.percent) ? `${sign}${new Intl.NumberFormat(this._language(), { maximumFractionDigits: 1 }).format(Math.abs(growth.percent))}%` : "";
		return `${sign}${this._formatBytes(Math.abs(growth.deltaBytes))}${percent ? ` · ${percent}` : ""}`;
	}

	_stopAppBackupService() {
		this._serviceToken++;
		this._unsubscribeService?.();
		this._unsubscribeService = null;
		this._serviceConnection = null;
		this._appBackupRequests.clear();
		this._appBackupActive = null;
	}

	_syncAppBackupService() {
		const connection = this._hass?.user?.is_admin === true ? this._hass?.connection : null;
		if (connection === this._serviceConnection) return;
		this._stopAppBackupService();
		if (!this.isConnected || !connection?.subscribeEvents) return;
		this._serviceConnection = connection;
		const token = this._serviceToken;
		Promise.resolve().then(() => connection.subscribeEvents(event => {
			if (token === this._serviceToken) this._handleAppBackupRequest(event);
		}, "call_service")).then(unsubscribe => {
			if (token !== this._serviceToken) unsubscribe?.();
			else this._unsubscribeService = unsubscribe;
		}).catch(() => { if (token === this._serviceToken) this._serviceConnection = null; });
	}

	_handleAppBackupRequest(event) {
		const data = event?.data;
		if (data?.domain !== "update" || data.service !== "install" || data.service_data?.backup !== true) return;
		const ids = data.service_data.entity_id;
		const id = typeof ids === "string" ? ids : Array.isArray(ids) && ids.length === 1 ? ids[0] : null;
		if (!this._isValidEntityId(id) || !id.startsWith("update.")) return;
		const state = this._state(id);
		if (!state || !this._updateAddonMatch(state)) return;
		this._appBackupRequests.set(id, Date.now());
	}

	_handleAppBackupStage(event) {
		const now = Date.now();
		for (const [id, time] of this._appBackupRequests) {
			if (now - time > 90000) this._appBackupRequests.delete(id);
		}
		if (event?.manager_state === "create_backup" && event.state === "in_progress") {
			if (!this._appBackupActive && this._appBackupRequests.size === 1) {
				this._appBackupActive = this._appBackupRequests.keys().next().value;
				this._updateUpdateChips();
			}
		} else if (this._appBackupActive && (event?.state === "completed" || event?.state === "failed" || event?.manager_state === "idle")) {
			const id = this._appBackupActive;
			this._appBackupActive = null;
			this._appBackupRequests.delete(id);
			this._updateUpdateChips();
		}
	}

	_stopBackupUploadSubscription() {
		this._backupUploadSubscriptionToken++;
		this._unsubscribeBackupUploads?.();
		this._unsubscribeBackupUploads = null;
		this._backupUploadConnection = null;
		this._uploadingBackupAgents.clear();
		this._backupUploadProgress.clear();
	}

	_syncBackupUploadSubscription() {
		const connection = this._hass?.user?.is_admin === true ? this._hass?.connection : null;
		if (connection === this._backupUploadConnection) return;
		this._stopBackupUploadSubscription();
		if (!this.isConnected || !connection?.subscribeMessage) return;
		this._backupUploadConnection = connection;
		const token = this._backupUploadSubscriptionToken;
		Promise.resolve().then(() => connection.subscribeMessage(
			(event) => {
				if (token !== this._backupUploadSubscriptionToken) return;
				this._handleBackupUploadEvent(event);
				this._handleAppBackupStage(event);
			},
			{ type: "backup/subscribe_events" }
		)).then((unsubscribe) => {
			if (token !== this._backupUploadSubscriptionToken) unsubscribe?.();
			else this._unsubscribeBackupUploads = unsubscribe;
		}).catch(() => {
			if (token === this._backupUploadSubscriptionToken) this._backupUploadConnection = null;
		});
	}

	_handleBackupUploadEvent(event) {
		if (!event || typeof event !== "object") return;
		if (event.manager_state !== "create_backup") {
			this._backupUploadProgress.clear();
			if (this._uploadingBackupAgents.size) {
				this._uploadingBackupAgents.clear();
				this._refreshDynamicContent(["backups"]);
			}
			this._backupManager.loadedAt = 0;
			this._loadBackupManager();
			return;
		}
		const id = event.agent_id;
		if (typeof id !== "string" || !id || id === "hassio.local") return;
		if (!Number.isFinite(event.uploaded_bytes) || !Number.isFinite(event.total_bytes)) return;
		const percent = event.total_bytes > 0 && event.uploaded_bytes >= 0
			? Math.round(Math.min(100, event.uploaded_bytes / event.total_bytes * 100)) : null;
		const previous = this._backupUploadProgress.get(id);
		if (percent === null) this._backupUploadProgress.delete(id);
		else this._backupUploadProgress.set(id, percent);
		if (!this._uploadingBackupAgents.has(id)) {
			this._uploadingBackupAgents.add(id);
			this._refreshDynamicContent(["backups"]);
		} else if (previous !== percent) {
			this._updateBackupUploadChip(id);
		}
	}

	_backupUploadingLabel(id) {
		const percent = this._backupUploadProgress.get(id);
		return this._t("labels.backupUploading") + (Number.isInteger(percent) ? ` ${percent}%` : "");
	}

	_updateBackupUploadChip(id) {
		const rows = this.shadowRoot?.querySelectorAll(".backup-agent[data-backup-agent-id]");
		if (!rows) return;
		for (const row of rows) {
			if (row.dataset.backupAgentId !== id) continue;
			const chip = row.querySelector(".backup-result-pill.uploading");
			const label = this._backupUploadingLabel(id);
			if (chip && chip.textContent !== label) chip.textContent = label;
			break;
		}
	}

	_isBackupAgentUploading(id) {
		return id !== "hassio.local" && this._uploadingBackupAgents.has(id);
	}

	async _loadBackupManager() {
		if (!this._hass?.callWS || this._backupManager.loading) return;
		if (this._hass?.user?.is_admin !== true) {
			if (this._backupManager.backups.length || this._backupManager.agents.length || this._backupManager.error) {
				this._backupManager = { loading: false, loadedAt: 0, backups: [], agents: [], error: null };
				this._refreshDynamicContent(["backups"]);
				this._refreshHero();
			}
			return;
		}
		if (this._backupManager.loadedAt && Date.now() - this._backupManager.loadedAt < 300000) return;
		this._backupManager = { ...this._backupManager, loading: true };
		try {
			const [info, agentInfo] = await Promise.all([
				this._hass.callWS({ type: "backup/info" }),
				this._hass.callWS({ type: "backup/agents/info" }),
			]);
			this._backupManager = {
				loading: false,
				loadedAt: Date.now(),
				backups: Array.isArray(info?.backups) ? info.backups : [],
				agents: Array.isArray(agentInfo?.agents) ? agentInfo.agents : [],
				error: null,
			};
		} catch (error) {
			console.debug("[ha-server-health-card][backups] Unable to load backup locations", error);
			this._backupManager = { ...this._backupManager, loading: false, loadedAt: Date.now(), error };
		}
		this._refreshDynamicContent(["backups"]);
		this._refreshHero();
	}

	_backupAgentStats() {
		const backups = this._backupManager.backups || [];
		const knownAgents = new Map((this._backupManager.agents || []).map((agent) => [agent.agent_id, agent.name || agent.agent_id]));
		const stats = new Map();
		const ordered = [...backups].sort((a, b) => {
			const left = Date.parse(a?.date);
			const right = Date.parse(b?.date);
			return (Number.isFinite(right) ? right : -Infinity) - (Number.isFinite(left) ? left : -Infinity);
		});
		for (const backup of ordered) {
			const timestamp = Date.parse(backup?.date);
			const failedIds = new Set(backup?.failed_agent_ids || []);
			const copies = backup?.agents || {};
			for (const agentId of new Set([...Object.keys(copies), ...failedIds])) {
				const current = stats.get(agentId) || { id: agentId, name: knownAgents.get(agentId) || agentId, count: 0, latest: null, size: null, protected: false, status: "unknown" };
				if (current.status === "unknown" && Number.isFinite(timestamp)) {
					current.status = failedIds.has(agentId) ? "failed" : "ok";
				}
				if (Object.prototype.hasOwnProperty.call(copies, agentId)) {
					current.count += 1;
					if (Number.isFinite(timestamp) && (!current.latest || timestamp > current.latest.timestamp)) {
						current.latest = { date: backup.date, timestamp };
						current.size = Number.isFinite(Number(copies[agentId]?.size)) ? Number(copies[agentId].size) : null;
						current.protected = copies[agentId]?.protected === true;
					}
				}
				stats.set(agentId, current);
			}
		}
		return [...stats.values()].sort((left, right) => left.name.localeCompare(right.name));
	}

	_latestFailedBackupAgents() {
		const backups = [...(this._backupManager.backups || [])].sort((left, right) => Date.parse(right?.date || 0) - Date.parse(left?.date || 0));
		const latest = backups[0];
		if (!latest) return [];
		const names = new Map((this._backupManager.agents || []).map((agent) => [agent.agent_id, agent.name || agent.agent_id]));
		return (latest.failed_agent_ids || []).map((id) => names.get(id) || id);
	}

	_backupHealth() {
		const raw = String(this._stateValue(this._entities.backupStatus, "") || "").trim().toLowerCase();
		if (!raw) return { failed: false, known: false, label: this._t("common.notAvailable") };
		const failed = /error|failed|failure|fail|erreur|échec|echec/.test(raw);
		const successful = /idle|ready|success|successful|completed|complete|ok|none/.test(raw);
		return { failed, known: failed || successful, label: failed ? this._t("labels.backupFailed") : successful ? this._t("labels.backupOk") : raw };
	}

	_healthConfigNumber(key, fallback, minimum = 0, maximum = 100) {
		const value = Number(this._config?.[key]);
		if (!Number.isFinite(value)) return fallback;
		return Math.min(maximum, Math.max(minimum, value));
	}

	_healthThresholds() {
		return {
			cpu: { warning: this._healthConfigNumber("health_cpu_warning", 90), critical: this._healthConfigNumber("health_cpu_critical", 98) },
			memory: { warning: this._healthConfigNumber("health_memory_warning", 90), critical: this._healthConfigNumber("health_memory_critical", 98) },
			disk: { warning: this._healthConfigNumber("health_disk_warning", 85), critical: this._healthConfigNumber("health_disk_critical", 95) },
			diskLifetime: { warning: this._healthConfigNumber("health_disk_lifetime_warning", 80), critical: this._healthConfigNumber("health_disk_lifetime_critical", 90) },
			database: { warning: this._healthConfigNumber("health_database_warning", 1500, 0, 1000000), critical: this._healthConfigNumber("health_database_critical", 3000, 0, 1000000) },
			backupSize: { warning: this._healthConfigNumber("health_backup_size_warning", 1500, 0, 1000000), critical: this._healthConfigNumber("health_backup_size_critical", 3000, 0, 1000000) },
			databaseVariation: { warning: this._healthConfigNumber("health_database_variation_warning", 25, 0, 10000), critical: this._healthConfigNumber("health_database_variation_critical", 50, 0, 10000) },
			backupVariation: { warning: this._healthConfigNumber("health_backup_variation_warning", 25, 0, 10000), critical: this._healthConfigNumber("health_backup_variation_critical", 50, 0, 10000) },
			unavailableRatio: this._unavailableThresholdMode() === "count"
				? { warning: this._healthConfigNumber("health_unavailable_warning", 5, 0, 1000000), critical: this._healthConfigNumber("health_unavailable_critical", 15, 0, 1000000) }
				: { warning: this._healthConfigNumber("health_unavailable_warning", 5) / 100, critical: this._healthConfigNumber("health_unavailable_critical", 15) / 100 },
			updates: { warning: this._healthConfigNumber("health_updates_warning", 10, 0, 10000), critical: this._healthConfigNumber("health_updates_critical", 20, 0, 10000) },
			pendingRestarts: { warning: this._healthConfigNumber("health_pending_restarts_warning", 1, 0, 10000), critical: this._healthConfigNumber("health_pending_restarts_critical", 5, 0, 10000) },
		};
	}

	_healthLevelFor(metric, value) {
		if (this._config?.health_analysis_enabled === false) return "";
		if (!Number.isFinite(value)) return "";
		const threshold = this._healthThresholds()[metric];
		if (!threshold || threshold.warning <= 0) return "";
		if (Number.isFinite(threshold.critical) && threshold.critical > 0 && value >= threshold.critical) return "critical";
		if (Number.isFinite(threshold.warning)) {
			const reached = threshold.operator === "greaterThan"
				? value > threshold.warning
				: value >= threshold.warning;
			if (reached) return "warning";
		}
		return "";
	}

	_metricHealthLevel(key, value = null) {
		const resolvedValue = key === "database"
			? this._dataSizeMegabytes(this._entities.database)
			: key === "backupSize"
				? this._dataSizeMegabytes(this._entities.lastBackupSize)
				: value ?? this._numericState(this._entities[key]);
		return this._healthLevelFor(key, resolvedValue);
	}

	_containerHealthIssues() {
		const sources = [
			...(this._containersApps.systems || []).map((item) => ({ ...item, section: "system" })),
			...(this._containersApps.apps || []).map((item) => ({ ...item, section: "containers-apps" })),
		];
		const issues = [];
		for (const item of sources) {
			for (const [metric, entityId, metricLabel] of [
				["cpu", item.cpuEntity, this._t("labels.cpu")],
				["memory", item.ramEntity, this._t("labels.memory")],
			]) {
				const value = this._latestRecorderMean(entityId);
				const level = this._healthLevelFor(metric, value);
				if (!level) continue;
				issues.push({
					metric: `${item.id || item.slug || item.name}:${metric}`,
					section: item.section,
					level,
					label: `${item.name} · ${metricLabel}`,
					value: `${new Intl.NumberFormat(this._language(), { maximumFractionDigits: 1 }).format(value)}%`,
				});
			}
		}
		return issues;
	}

	_healthIssues() {
		if (this._config?.health_analysis_enabled === false) return [];
		const issues = [];
		const metrics = [
			["cpu", this._t("labels.cpu")],
			["memory", this._t("labels.memory")],
			["disk", this._t("labels.disk")],
		];
		for (const [metric, label] of metrics) {
			const value = this._numericState(this._entities[metric], 0);
			const level = this._healthLevelFor(metric, value);
			if (!level) continue;
			issues.push({ metric, section: "system", level, label, value: `${new Intl.NumberFormat(this._language(), { maximumFractionDigits: 1 }).format(value)}%` });
		}
		const lifetime = this._diskLifetime();
		const lifetimeLevel = this._healthLevelFor("diskLifetime", lifetime?.value);
		if (lifetimeLevel) issues.push({
			metric: "diskLifetime", section: "storage", level: lifetimeLevel,
			label: this._t("labels.diskLifetime"),
			value: `${new Intl.NumberFormat(this._language(), { maximumFractionDigits: 1 }).format(lifetime.value)}%`,
		});
		issues.push(...this._containerHealthIssues());
		const sizeMetrics = [
			["database", this._entities.database, this._t("labels.database"), "system"],
			["backupSize", this._entities.lastBackupSize, this._t("labels.backupSizeHealth"), "backups"],
		];
		for (const [metric, entityId, label, section] of sizeMetrics) {
			const value = this._dataSizeMegabytes(entityId);
			const level = this._healthLevelFor(metric, value);
			if (!level) continue;
			issues.push({ metric, section, level, label, value: this._formatEntity(entityId, { decimals: 1 }) });
		}
		const databaseVariation = this._metricVariation24h(this._entities.database);
		const databaseVariationPercent = Number.isFinite(databaseVariation?.percent) ? Math.abs(databaseVariation.percent) : null;
		const databaseVariationLevel = this._healthLevelFor("databaseVariation", databaseVariationPercent);
		if (databaseVariationLevel) {
			const sign = databaseVariation.percent > 0 ? "+" : databaseVariation.percent < 0 ? "−" : "±";
			const percent = new Intl.NumberFormat(this._language(), { maximumFractionDigits: 1 }).format(Math.abs(databaseVariation.percent));
			issues.push({ metric: "databaseVariation", section: "system", level: databaseVariationLevel, label: this._t("labels.databaseVariationHealth"), value: `${sign}${percent}%` });
		}
		const backupVariationPercent = Number.isFinite(this._backupSizeHistory.percent) ? Math.abs(this._backupSizeHistory.percent) : null;
		const backupVariationLevel = this._healthLevelFor("backupVariation", backupVariationPercent);
		if (backupVariationLevel) {
			const sign = this._backupSizeHistory.percent > 0 ? "+" : this._backupSizeHistory.percent < 0 ? "−" : "±";
			const percent = new Intl.NumberFormat(this._language(), { maximumFractionDigits: 1 }).format(Math.abs(this._backupSizeHistory.percent));
			issues.push({ metric: "backupVariation", section: "backups", level: backupVariationLevel, label: this._t("labels.backupVariationHealth"), value: `${sign}${percent}%` });
		}

		const counts = this._instanceCounts();
		const unavailableStats = this._unavailableEntityStats(counts);
		if (Number.isFinite(unavailableStats.unavailable) && unavailableStats.total > 0) {
			const unavailableLevel = this._healthLevelFor("unavailableRatio", this._unavailableHealthValue(unavailableStats));
			if (unavailableLevel) {
				issues.push({
					metric: "unavailable",
					section: "home-assistant",
					level: unavailableLevel,
					label: this._t("labels.unavailableRatio"),
					value: `${new Intl.NumberFormat(this._language(), { maximumFractionDigits: 1 }).format(unavailableStats.ratio * 100)}% (${unavailableStats.unavailable}/${unavailableStats.total})`,
				});
			}
		}

		const updates = this._availableUpdates().filter((state) => state.state === "on").length;
		const updatesLevel = this._healthLevelFor("updates", updates);
		if (updatesLevel) {
			issues.push({
				metric: "updates",
				section: "updates",
				level: updatesLevel,
				label: this._t("labels.availableUpdates"),
				value: String(updates),
			});
		}

		// Only confirmed Marketplace repairs count. Do not infer restarts from update states.
		const repairsReady = this._marketplaceRepairsConnection === this._hass?.connection
			&& this._marketplaceRepairsLoadedAt > 0;
		const restartThreshold = this._healthThresholds().pendingRestarts;
		if (repairsReady && restartThreshold.warning > 0) {
			const count = this._marketplaceRestartDomains.size;
			const level = this._healthLevelFor("pendingRestarts", count);
			if (level) issues.push({
				metric: "pendingRestarts", section: "updates", level,
				label: this._t("labels.pendingRestart"), value: String(count),
			});
		}
		const platformUpdates = [
			["haCoreUpdate", this._coreUpdateEntity(), this._t("labels.haCoreUpdateAvailable"), this._config?.health_check_core_update !== false],
			["haOsUpdate", this._entities.haOsUpdate, this._t("labels.haOsUpdateAvailable"), this._config?.health_check_os_update !== false],
		];
		for (const [metric, entityId, label, enabled] of platformUpdates) {
			if (!enabled) continue;
			const state = this._state(entityId);
			if (state?.state !== "on") continue;
			issues.push({
				metric,
				section: "home-assistant",
				level: "warning",
				label,
				value: String(state.attributes?.latest_version || this._t("labels.updateAvailable")),
			});
		}

		const failedBackupAgents = this._latestFailedBackupAgents();
		const backup = this._backupHealth();
		if (this._config?.health_check_backup !== false && failedBackupAgents.length) {
			for (const name of failedBackupAgents) issues.push({ metric: `backup:${name}`, section: "backups", level: "warning", label: name, value: this._t("labels.backupFailed") });
		} else if (this._config?.health_check_backup !== false && backup.failed) {
			issues.push({ metric: "backup", section: "backups", level: "warning", label: this._t("labels.backupStatus"), value: this._t("labels.backupFailed") });
		}
		for (const slug of this._config?.health_monitored_apps || []) {
			const app = this._monitoredAppStates?.get(slug);
			if (app && ["stopped", "error"].includes(app.state)) {
				issues.push({ metric: `app:${slug}`, section: "containers-apps", level: "warning", label: app.name, value: app.state === "stopped" ? "Stopped" : "Error" });
			}
		}
		return issues;
	}

	_health() {
		const issues = this._healthIssues();
		const level = issues.some((issue) => issue.level === "critical")
			? "critical"
			: issues.length
				? "warning"
				: "healthy";
		return {
			level,
			label: this._t(`card.${level}`),
			issues,
		};
	}

	_healthDetailsMarkup(health = this._health()) {
		if (!health.issues.length) return "";
		return `<div class="health-details ${safeToken(health.level, ["healthy", "warning", "critical"], "healthy")}" data-health-details${this._healthDetailsOpen ? "" : " hidden"}>${health.issues.map((issue) => `<div class="health-issue ${safeToken(issue.level, ["warning", "critical"])}"><i></i><span>${this._escape(issue.label)}</span><strong>${this._escape(issue.value)}</strong></div>`).join("")}</div>`;
	}

	_healthPanelMarkup(health = this._health()) {
		const open = this._healthDetailsOpen && health.issues.length > 0;
		return `<div class="health-panel ${safeToken(health.level, ["healthy", "warning", "critical"], "healthy")}${open ? " expanded" : ""}"><button type="button" class="health-status ${safeToken(health.level, ["healthy", "warning", "critical"], "healthy")}" data-toggle-health aria-expanded="${String(open)}"><span class="health-status-main"><i></i><strong>${this._escape(health.label)}</strong></span><span class="health-status-count">${health.issues.length ? `${health.issues.length} ${this._escape(this._t("labels.issues"))}` : this._escape(this._t("card.noIssues"))}</span>${health.issues.length ? `<ha-icon icon="mdi:chevron-down"></ha-icon>` : ""}</button>${this._healthDetailsMarkup(health)}</div>`;
	}

	_updateMiniGraphElement(element) {
		const entityId = element.dataset.metricEntity;
		let options = {};
		try { options = JSON.parse(element.dataset.metricOptions || "{}"); } catch (_error) {}
		const markup = this._miniGraphTile("mdi:blank", "", entityId, options);
		const template = document.createElement("template");
		template.innerHTML = markup;
		const fresh = template.content.firstElementChild;
		if (!fresh) return;
		for (const level of ["warning", "critical"]) element.classList.toggle(level, fresh.classList.contains(level));
		const value = element.querySelector('[data-role="metric-value"]');
		const freshValue = fresh.querySelector('[data-role="metric-value"]');
		if (value && freshValue && value.textContent !== freshValue.textContent) value.textContent = freshValue.textContent;
		const currentVariation = element.querySelector(".metric-variation");
		const freshVariation = fresh.querySelector(".metric-variation");
		if (freshVariation && !currentVariation) {
			value?.insertAdjacentElement("afterend", freshVariation.cloneNode(true));
		} else if (!freshVariation && currentVariation) {
			currentVariation.remove();
		} else if (freshVariation && currentVariation) {
			if (currentVariation.textContent !== freshVariation.textContent) currentVariation.textContent = freshVariation.textContent;
			const title = freshVariation.getAttribute("title");
			if (title) currentVariation.setAttribute("title", title); else currentVariation.removeAttribute("title");
		}
		for (const selector of [".mini-line", ".mini-area"]) {
			const currentPath = element.querySelector(selector);
			const freshPath = fresh.querySelector(selector);
			if (currentPath && freshPath) currentPath.setAttribute("d", freshPath.getAttribute("d") || "");
		}
	}

	_updateSystemInfoValues() {
		const coreUptime = this._coreUptimeEntity();
		const values = new Map([
			[this._entities.ipv4, this._formatEntity(this._entities.ipv4, { raw: true })],
			[this._entities.uptime, this._formatUptime(this._entities.uptime)],
			[coreUptime, this._formatUptime(coreUptime)],
		]);
		this.shadowRoot.querySelectorAll("[data-info-entity]").forEach((element) => {
			const next = values.get(element.dataset.infoEntity);
			const target = element.querySelector('[data-role="info-value"]');
			if (target && next != null && target.textContent !== String(next)) target.textContent = String(next);
		});
	}

	_updateLiveMetrics() {
		const timeBucket = Math.floor(Date.now() / 30000);
		const historyVersion = this._metricHistory.loadedAt;
		const recorderVersion = this._containerRecorderMetrics.loadedAt;
		const language = this._language();
		this.shadowRoot.querySelectorAll(".mini-graph[data-metric-entity]").forEach((element) => {
			const entityId = element.dataset.metricEntity;
			const state = this._state(entityId);
			const signature = JSON.stringify([
				entityId, element.dataset.metricOptions, state?.state, state?.last_updated,
				state?.attributes?.unit_of_measurement, historyVersion, recorderVersion,
				language, timeBucket,
			]);
			if (element._metricRenderSignature === signature) return;
			this._updateMiniGraphElement(element);
			element._metricRenderSignature = signature;
		});
		this._updateSystemInfoValues();
		this._refreshSectionSummaries();
	}
	_stateSignature(entityId) {
		const state = this._state(entityId);
		if (!state) return null;
		return [state.state, state.last_updated, state.attributes?.installed_version, state.attributes?.latest_version, state.attributes?.entity_picture, state.attributes?.icon];
	}

	_sectionSignature(id) {
		const e = this._entities;
		if (id === "home-assistant") return JSON.stringify([this._registryCounts, this._automationStateCounts(), this._stateSignature(this._coreUpdateEntity()), this._stateSignature(e.supervisorUpdate), this._stateSignature(e.haOsUpdate), this._stateSignature(e.backupStatus), this._coreUptimeEntity(), this._stateSignature(this._coreUptimeEntity())]);
		if (id === "system") return JSON.stringify([this._stateSignature(e.cpu), this._stateSignature(e.memory), this._stateSignature(e.disk), this._stateSignature(e.database), this._stateSignature(e.ipv4), this._stateSignature(e.uptime), this._stateSignature(e.coreCpu), this._stateSignature(e.coreMemory), this._stateSignature(e.coreUptime), this._metricHistory.loadedAt,this._containerRecorderMetrics.loadedAt]);
		if (id === "network") return JSON.stringify([
			this._stateSignature(e.networkIn), this._stateSignature(e.networkOut),
			...this._systemMonitorNetworks().flatMap(([, values]) => [this._stateSignature(values.networkIn), this._stateSignature(values.networkOut)]),
			this._metricHistory.loadedAt,
		]);
		if (id === "database") return JSON.stringify([this._stateSignature(e.database), this._databaseHistory7d.loadedAt, this._recorderInfo.loadedAt]);
		if (id === "containers-apps") return JSON.stringify([this._containersApps.loadedAt,this._containerRecorderMetrics.loadedAt,...this._availableUpdates().map((state) => this._stateSignature(state.entity_id))]);
		if (id === "storage") return JSON.stringify(Object.values(this._hass?.states || {}).filter((state) => /disk|swap/.test(state.entity_id)).map((state) => [state.entity_id, state.state, state.last_updated]));
		if (id === "updates") return JSON.stringify([this._coreUpdateEntity(), ...this._availableUpdates().map((state) => [state.entity_id, state.attributes?.installed_version, state.attributes?.latest_version, state.attributes?.entity_picture, state.attributes?.icon])]);
		if (id === "backups") return JSON.stringify([this._stateSignature(e.backupStatus), this._state(e.backupEvent)?.attributes?.event_type, this._state(e.backupEvent)?.attributes?.backup_stage, this._stateSignature(e.lastBackupSize), this._stateSignature(e.lastBackup), this._stateSignature(e.nextBackup), this._localePreferencesSignature(), this._backupManager.loadedAt, [...this._uploadingBackupAgents].join("|")]);
		return "";
	}

	_captureSectionSignatures() {
		["home-assistant", "system", "network", "storage", "database", "containers-apps", "updates", "backups"].forEach((id) => this._sectionSignatures.set(id, this._sectionSignature(id)));
	}

	_sectionMarkup(id) {
		const counts = this._instanceCounts();
		if (id === "home-assistant") return this._renderHomeAssistant(counts);
		if (id === "system") return this._renderSystem();
		if (id === "network") return this._renderNetwork();
		if (id === "storage") return this._renderStorage();
		if (id === "database") return this._renderDatabase();
		if (id === "containers-apps") return this._renderContainersApps();
		if (id === "updates") return this._renderUpdates(this._availableUpdates());
		if (id === "backups") return this._renderBackups();
		return "";
	}

	_refreshSection(id) {
		const section = this.shadowRoot.querySelector(`[data-section-id="${id}"]`);
		if (!section) return;
		const template = document.createElement("template");
		template.innerHTML = this._sectionMarkup(id).trim();
		const fresh = template.content.querySelector(".section");
		if (!fresh) return;
		const currentBody = section.querySelector(".section-body");
		const freshBody = fresh.querySelector(".section-body");
		if (currentBody && freshBody) currentBody.replaceChildren(...freshBody.childNodes);
		const currentSide = section.querySelector(".section-side");
		const freshSide = fresh.querySelector(".section-side");
		if (currentSide && freshSide) currentSide.replaceChildren(...freshSide.childNodes);
		this._bindMoreInfo(section);
		this._bindNavigation(section);
		this._bindDiagnosticTileKeyboard(section);
		this._bindContainerDiagnostics();
		this._bindBackupDetails(section);
		this._bindContainerGroups(section);
	}

	_refreshHero() {
		const health = this._health();
		const panel = this.shadowRoot.querySelector(".health-panel");
		const shouldShow = this._healthStatusVisible(health);
		if (Boolean(panel) !== shouldShow) { this._render(); return; }
		if (!panel) return;
		const template = document.createElement("template");
		template.innerHTML = this._healthPanelMarkup(health);
		const fresh = template.content.firstElementChild;
		if (!fresh) return;
		panel.replaceWith(fresh);
		this._bindHealthDetails(this.shadowRoot);
	}

	_refreshDynamicContent(forceIds = null) {
		if (!this.shadowRoot.querySelector("ha-card")) return;
		this._updateLiveMetrics();
		const ids = forceIds || ["home-assistant", "storage", "containers-apps", "updates", "backups"];
		for (const id of ids) {
			if (!forceIds && (id === "system" || id === "network")) continue;
			const signature = this._sectionSignature(id);
			if (!forceIds && signature === this._sectionSignatures.get(id)) continue;
			this._sectionSignatures.set(id, signature);
			this._refreshSection(id);
		}
		this._refreshHero();
	}

	_summaryItem(label, value, level = "") {
		return `<span class="section-summary-item ${level}"><b>${this._escape(label)}</b> ${this._escape(value)}</span>`;
	}

	_formatNetworkEntityRate(entityId, manual = false) {
		if (!manual) return this._formatNetworkRate(entityId);
		return this._formatEntity(entityId, { decimals: 2 });
	}

	_formatNetworkRate(entityId) {
		const state = this._state(entityId);
		const raw = this._numericState(entityId);
		if (!Number.isFinite(raw)) return this._t("common.notAvailable");
		const unit = String(state?.attributes?.unit_of_measurement || "").toLowerCase().replace(/\s/g, "");
		let value = raw;
		if (["mb/s", "mbyte/s", "mbps"].includes(unit)) value *= 1000;
		else if (["b/s", "byte/s"].includes(unit)) value /= 1000;
		else if (["bit/s", "bps"].includes(unit)) value /= 8000;
		else if (["kbit/s", "kbps"].includes(unit)) value /= 8;
		else if (unit === "mbit/s") value *= 125;
		return `${new Intl.NumberFormat(this._language(), { maximumFractionDigits: 1 }).format(value)} KB/s`;
	}

	_sectionSummary(id) {
		if (id === "home-assistant") {
			const coreState = this._state(this._coreUpdateEntity());
			const core = this._hass?.config?.version || coreState?.attributes?.installed_version || "--";
			const coreSummary = this._summaryItem("Core", core, coreState?.state === "on" ? "warning" : "");
			if (!this._hasSupervisor()) {
				return `<span class="section-summary" data-section-summary="${id}">${coreSummary}</span>`;
			}
			const osState = this._state(this._entities.haOsUpdate);
			const os = osState?.attributes?.installed_version || "--";
			return `<span class="section-summary" data-section-summary="${id}">${coreSummary}${this._summaryItem("OS", os, osState?.state === "on" ? "warning" : "")}</span>`;
		}
		if (id === "system") {
			return `<span class="section-summary" data-section-summary="${id}">${[["CPU", "cpu"], [this._t("labels.memory"), "memory"], [this._t("labels.disk"), "disk"]].map(([label, key]) => {
				const value = this._numericState(this._entities[key]);
				return this._summaryItem(label, Number.isFinite(value) ? `${Math.round(value)}%` : this._t("common.notAvailable"), this._metricHealthLevel(key, value));
			}).join("")}</span>`;
		}
		if (id === "network") {
			const overridden = Boolean(this._config?.network_in_entity || this._config?.network_out_entity);
			const interfaces = overridden ? [] : this._systemMonitorNetworks();
			const items = interfaces.length ? interfaces.map(([name, values]) => {
				const download = this._formatNetworkRate(values.networkIn);
				const upload = this._formatNetworkRate(values.networkOut);
				return `<span class="network-summary-interface"><b>${this._escape(name)}:</b><span class="network-summary-download"><i>↓</i><strong>${this._escape(download)}</strong></span><span class="network-summary-upload"><i>↑</i><strong>${this._escape(upload)}</strong></span></span>`;
			}).join("") : `${this._summaryItem("↓", this._formatNetworkEntityRate(this._entities.networkIn, Boolean(this._config?.network_in_entity)))}${this._summaryItem("↑", this._formatNetworkEntityRate(this._entities.networkOut, Boolean(this._config?.network_out_entity)))}`;
			return `<span class="section-summary network-section-summary" data-section-summary="${id}">${items}</span>`;
		}
		if (id === "database") {
			const bytes = this._dataSizeToBytes(this._state(this._entities.database));
			const size = Number.isFinite(bytes) ? this._formatBytes(bytes) : this._t("common.notAvailable");
			const growth = this._databaseGrowth7d();
			const growthPercent = growth && Number.isFinite(growth.percent)
				? `${growth.percent > 0 ? "+" : growth.percent < 0 ? "−" : "±"}${new Intl.NumberFormat(this._language(), { maximumFractionDigits: 1 }).format(Math.abs(growth.percent))}%`
				: this._t("common.notAvailable");
			const sizeLevel = this._metricHealthLevel("database");
			return `<span class="section-summary database-section-summary" data-section-summary="${id}">${this._summaryItem(this._t("labels.summarySize"), size, sizeLevel)}${this._summaryItem(this._t("labels.summaryGrowth"), growthPercent)}</span>`;
		}
		if (id === "storage") {
			const diskItems = Object.entries(this._systemMonitorDisks()).slice(0, 3).map(([mount, disk]) => {
				const percent = this._diskUsage(disk).percent;
				const level = this._healthLevelFor("disk", percent);
				return this._summaryItem(mount, Number.isFinite(percent) ? `${Math.round(percent)}%` : this._t("common.notAvailable"), level);
			}).join("");
			const lifetime = this._diskLifetime();
			const lifetimeItem = lifetime
				? this._summaryItem(this._t("labels.diskLifetime"), `${new Intl.NumberFormat(this._language(), { maximumFractionDigits: 1 }).format(lifetime.value)}%`, this._healthLevelFor("diskLifetime", lifetime.value))
				: "";
			return `<span class="section-summary" data-section-summary="${id}">${diskItems}${lifetimeItem}</span>`;
		}
		if (id === "backups") {
			const backupSizeBytes = this._dataSizeToBytes(this._state(this._entities.lastBackupSize));
			const size = Number.isFinite(backupSizeBytes) ? this._formatBytes(backupSizeBytes) : this._t("common.notAvailable");
			const inProgress = String(this._stateValue(this._entities.backupStatus, "") || "").trim().toLowerCase() === "create_backup";
			const eventType = this._state(this._entities.backupEvent)?.attributes?.event_type;
			const backupStage = this._state(this._entities.backupEvent)?.attributes?.backup_stage;
			const uploading = eventType === "in_progress" && backupStage === "upload_to_agents";
			const status = uploading ? "uploading" : inProgress || eventType === "in_progress" ? "in-progress" : eventType === "completed" ? "ok" : eventType === "failed" ? "failed" : "unknown";
			const statusClass = status;
			const statusLabel = this._t(status === "uploading" ? "labels.backupUploading" : status === "in-progress" ? "labels.backupInProgress" : status === "ok" ? "labels.backupOk" : status === "failed" ? "labels.backupFailed" : "common.unknown");
			const sizeLevel = this._metricHealthLevel("backupSize");
			return `<span class="section-summary backup-section-summary" data-section-summary="${id}"><span class="backup-summary-size ${sizeLevel}">${this._escape(size)}</span><span class="backup-result-pill ${statusClass}">${statusLabel}</span></span>`;
		}
		return "";
	}

	_refreshSectionSummaries() {
		for (const id of ["home-assistant", "system", "network", "storage", "database", "backups"]) {
			const current = this.shadowRoot.querySelector(`[data-section-summary="${id}"]`);
			if (!current) continue;
			const template = document.createElement("template"); template.innerHTML = this._sectionSummary(id);
			const fresh = template.content.firstElementChild;
			if (fresh && current.innerHTML !== fresh.innerHTML) current.replaceChildren(...fresh.childNodes);
		}
	}

	_healthStatusVisible(health = this._health()) {
		if (this._config?.health_analysis_enabled === false) return false;
		const mode = ["always", "problems", "never"].includes(this._config?.health_status_display) ? this._config.health_status_display : "always";
		if (mode === "never") return false;
		if (mode === "problems") return health.issues.length > 0;
		return true;
	}

	_render() {
		if (!this.shadowRoot || !this._config) {
			return;
		}
		if (!this._hass) {
			this.shadowRoot.innerHTML = `<ha-card><div class="loading">${this._escape(this._t("card.loading"))}</div></ha-card>`;
			return;
		}
		const health = this._health();
		const updates = this._availableUpdates();
		const counts = this._instanceCounts();
		const title = this._config.title || this._t("card.title");
		const subtitle = this._config.subtitle || this._t("card.subtitle");
		const showHealthStatus = this._healthStatusVisible(health);
		this.shadowRoot.innerHTML = `
			<style>${this._styles()}</style>
			<ha-card>
				<div class="shell ${this._config.show_icon === false && this._config.show_header === false && !showHealthStatus ? "no-header-content" : ""}">
					<header class="hero ${this._config.show_header === false ? "header-compact" : ""} ${this._config.show_icon === false && this._config.show_header === false ? "pill-only" : ""}">
						<div class="hero-row ${this._config.show_icon === false ? "without-icon" : ""}">
							${this._config.show_icon === false ? "" : `<div class="hero-icon"><ha-icon icon="mdi:home-assistant"></ha-icon></div>`}
							${this._config.show_header === false ? "" : `<div class="hero-copy"><h2>${this._escape(title)}</h2><span>${this._escape(subtitle)}</span></div>`}
						</div>
					</header>
					${!showHealthStatus ? "" : this._healthPanelMarkup(health)}
					${this._renderConfiguredSections(counts, updates)}
				</div>
			</ha-card>
		`;
		if (this._closeDiagnosticPortal) {
			window.removeEventListener("scroll", this._closeDiagnosticPortal, true);
			window.removeEventListener("resize", this._closeDiagnosticPortal);
		}
		this._diagnosticEventsController?.abort();
		this._containerDiagnosticsBound = false;
		this._bindEvents();
		this._captureSectionSignatures();
		this._renderedLanguage = this._language();
		this._renderedDictionary = loadedTranslations.get(this._renderedLanguage) || TRANSLATIONS.en;
	}

	_renderSection(id, icon, title, contentHtml, badgeHtml = "") {
		const sectionId = safeToken(id, ["home-assistant", "system", "network", "storage", "database", "containers-apps", "updates", "backups"]);
		if (!sectionId) return "";
		const collapsed = this._collapsed.has(sectionId);
		return `
			<section class="section ${collapsed ? "collapsed" : ""}" data-section-id="${sectionId}">
				<button type="button" class="section-head" data-toggle-section="${sectionId}" aria-expanded="${String(!collapsed)}">
					<span class="section-title"><ha-icon icon="${this._escape(icon)}"></ha-icon>${this._escape(title)}</span>
					<span class="section-side">${badgeHtml}<ha-icon icon="mdi:chevron-down"></ha-icon></span>
				</button>
				<div class="section-body">${contentHtml}</div>
			</section>
		`;
	}

	_systemMonitorNetworks() {
		const networks = this._discoverEntitiesFromRegistry().networks || {};
		const virtualInterface = /^(lo|docker\d*|hassio|veth.*|br-.*|virbr\d*|dummy\d*)$/i;
		return Object.entries(networks)
			.filter(([name, values]) => !virtualInterface.test(name) && (values.networkIn || values.networkOut))
			.sort(([left], [right]) => left.localeCompare(right));
	}

	_networkEntityInterface(entityId) {
		if (!entityId) return "";
		const discovered = this._discoverEntitiesFromRegistry().networks || {};
		for (const [name, values] of Object.entries(discovered)) {
			if (values.networkIn === entityId || values.networkOut === entityId || values.ipv4 === entityId) return name;
		}
		const objectId = entityId.split(".")[1] || "";
		for (const pattern of [/throughput_network_(?:in|out)_(.+)$/i, /network_throughput_(?:in|out)_(.+)$/i, /network_(?:in|out)_(.+)$/i, /ipv4_address_(.+)$/i]) {
			const match = objectId.match(pattern);
			if (match?.[1]) return match[1];
		}
		return "";
	}

	_networkTileLabel(label, entityId) {
		const name = this._networkEntityInterface(entityId);
		return name ? `${label} (${name})` : label;
	}

	_networkInterface() {
		const discovered = this._discoverEntitiesFromRegistry();
		const configuredIpv4 = this._config?.ipv4_entity;
		const ipv4Interface = this._networkEntityInterface(configuredIpv4 || this._entities.ipv4);
		if (ipv4Interface) return ipv4Interface;
		if (discovered.ipv4Interface) return discovered.ipv4Interface;
		if (discovered.networkInterface) return discovered.networkInterface;
		const entityIds = [this._entities.networkIn, this._entities.networkOut, this._entities.ipv4].filter(Boolean);
		for (const entityId of entityIds) {
			const objectId = entityId.split(".")[1] || "";
			for (const pattern of [/network_throughput_(?:in|out)_(.+)$/i, /ipv4_address_(.+)$/i]) {
				const match = objectId.match(pattern);
				if (match?.[1]) return match[1];
			}
		}
		return "";
	}

	_hasSupervisor() {
		return this._hass?.config?.components?.includes("hassio") === true;
	}

	_coreUptimeEntity() {
		const detected = this._entities.coreUptime || this._discoverEntitiesFromRegistry().coreUptime;
		if (detected) return detected;
		const candidates = (this._entityRegistry || []).filter((entry) => entry?.platform === "uptime" && entry?.entity_id?.startsWith("sensor."));
		return candidates.length === 1 ? candidates[0].entity_id : null;
	}

	_coreUptimeTile() {
		const entityId = this._coreUptimeEntity();
		if (!entityId || !this._stateValue(entityId)) return "";
		return this._optionalIntegrationTile(
			"mdi:clock-outline", this._t("labels.uptime"),
			this._formatUptime(entityId), entityId,
			"/config/integrations/integration/uptime",
			this._t("labels.uptimeIntegrationUnavailable"),
		);
	}

	_renderHomeAssistant(counts = this._instanceCounts()) {
		const unavailableStats = this._unavailableEntityStats(counts);
		const configurationStats = [
			[counts.devices, this._t("labels.devices"), "", "/config/devices/dashboard"],
			[counts.helpers, this._t("labels.helpers"), "", "/config/helpers"],
			[counts.apps, this._t("labels.apps"), "", "/config/apps/installed"],
			[counts.marketplace, this._t("labels.marketplace"), "", "/marketplace/browse?sort=type&group=status&status=installed"],
		].filter(([value]) => value != null);
		const automationStates = this._automationStateCounts();
		const tooltip = `${this._t("labels.activeAutomations")}: ${automationStates.active} · ${this._t("labels.inactiveAutomations")}: ${automationStates.inactive}`;
		const automationStats = [
			[counts.automations, this._t("labels.automations"), "", "/config/automation/dashboard", "", tooltip],
			[counts.scripts, this._t("labels.scripts"), "", "/config/script"],
			[counts.scenes, this._t("labels.scenes"), "", "/config/scene"],
			...(this._hass?.user?.is_admin === true
				? [[counts.blueprints, this._t("labels.blueprints"), "", "/config/blueprint/dashboard"]]
				: []),
		];
		const entityStats = [
			[counts.entities, this._t("labels.total"), "", "/config/entities"],
			[counts.enabledEntities, this._t("labels.enabledEntities"), "", "/config/entities?status=enabled"],
			[counts.disabledEntities, this._t("labels.disabledEntities"), "", "/config/entities?status=disabled"],
			[unavailableStats.unavailable, this._t("labels.unavailableEntities"), this._healthLevelFor("unavailableRatio", this._unavailableHealthValue(unavailableStats)), "/config/entities?sort=device&group=visible&status=unavailable", unavailableStats.filteredUnavailable > 0 ? this._tp("labels.filteredEntities", unavailableStats.filteredUnavailable) : ""],
		];
		const canNavigateConfiguration = this._hass?.user?.is_admin === true;
		const renderStats = (stats) => stats.map(([value, label, level, path, detail = "", tooltip = ""]) => {
			const navigation = canNavigateConfiguration && path ? ` data-navigate="${this._escape(path)}"` : "";
			if (tooltip && label === this._t("labels.automations")) {
				return `<div class="automation-stat-wrap"><button type="button" class="instance-stat ${navigation ? "is-clickable" : "is-static"}"${navigation}><strong>${this._escape(value ?? "--")}</strong><small>${this._escape(label)}</small></button>${automationStates.inactive > 0 ? `<span class="automation-diagnostic container-diagnostic-wrap"><button type="button" class="container-diagnostic-toggle" data-container-diagnostic aria-expanded="false" aria-label="${this._escape(tooltip)}"><ha-icon icon="mdi:information-outline"></ha-icon></button><span class="container-diagnostic-popup" role="tooltip"><span>${this._escape(this._t("labels.activeAutomations"))}: ${this._escape(automationStates.active)}</span><span>${this._escape(this._t("labels.inactiveAutomations"))}: ${this._escape(automationStates.inactive)}</span></span></span>` : ""}</div>`;
			}
			return `<button type="button" class="instance-stat ${safeToken(level, ["", "warning", "critical"])} ${navigation ? "is-clickable" : "is-static"}"${navigation}><strong>${this._escape(value ?? "--")}</strong><small>${this._escape(label)}</small>${detail ? `<em class="instance-stat-detail">${this._escape(detail)}</em>` : ""}</button>`;
		}).join("");
		return this._renderSection("home-assistant", "mdi:home-assistant", this._t("sections.systemVersions"), `
			<div class="version-grid">
				${this._versionTile("mdi:home-assistant", this._t("labels.haCore"), this._coreUpdateEntity(), this._hass?.config?.version)}
				${this._hasSupervisor() ? "" : this._installationTile()}
				${this._hasSupervisor() ? this._versionTile("mdi:shield-home", this._t("labels.supervisor"), this._entities.supervisorUpdate) : ""}
				${this._hasSupervisor() ? this._versionTile("mdi:harddisk", this._t("labels.haOs"), this._entities.haOsUpdate) : ""}
			</div>
			<div class="instance-group">
				<div class="instance-group-title">${this._t("labels.configuration")}</div>
				<div class="instance-summary configuration-summary" style="--configuration-columns:${Math.max(1, configurationStats.length)}">${renderStats(configurationStats)}</div>
			</div>
			<div class="instance-group">
				<div class="instance-group-title">${this._t("labels.entities")}</div>
				<div class="instance-summary entities-summary">${renderStats(entityStats)}</div>
			</div>
			<div class="instance-group">
				<div class="instance-group-title">${this._t("labels.automationGroup")}</div>
				<div class="instance-summary automation-summary" style="--automation-columns:${automationStats.length}">${renderStats(automationStats)}</div>
			</div>
		`, this._sectionSummary("home-assistant"));
	}

	_metricMissingReason(entityId, valid, keys = [], platform = "") {
		if (valid) return null;
		const entries = this._entityRegistry.length ? this._entityRegistry : Object.values(this._hass?.entities || {});
		const entry = entries.find((item) => item.entity_id === entityId);
		if (entry?.disabled_by != null || entry?.hidden) return "disabled";
		if (!entityId) {
			const matches = entries.filter((item) => keys.includes(item.translation_key) && (!platform || item.platform === platform));
			return matches.length && matches.every((item) => item.disabled_by != null || item.hidden) ? "disabled" : "missing";
		}
		const state = this._state(entityId);
		if (!state) return "missing";
		if (state.state === "unavailable") return "unavailable";
		if (state.state === "unknown") return "unknown";
		return "invalid";
	}

	_diagnosticTile(html, label, reason) {
		if (!reason) return html;
		const message = `${label}: ${this._t(`diagnostic.${reason}`)}`;
		const diagnostic = `<span class="container-diagnostic-wrap"><button type="button" class="container-diagnostic-toggle" data-container-diagnostic aria-expanded="false" aria-label="${this._escape(message)}"><ha-icon icon="mdi:information-outline"></ha-icon></button><span class="container-diagnostic-popup" role="tooltip"><b>${this._escape(this._t("diagnostic.title"))}</b><span>${this._escape(message)}</span></span></span>`;
		const markup = html.replace(/^<button\b/, '<div role="button" tabindex="0"').replace(/<\/button>$/, '</div>');
		const valueSelector = /<strong data-role="(?:metric-value|info-value)"[^>]*>[^<]*<\/strong>/;
		const storageSelector = /<span class="storage-percent">[^<]*<\/span>/;
		const inline = markup.replace(valueSelector, (value) => `<span class="diagnostic-value-line">${value}${diagnostic}</span>`);
		const result = inline === markup
			? markup.replace(storageSelector, (value) => `<span class="diagnostic-value-line storage-diagnostic-value">${value}${diagnostic}</span>`)
			: inline;
		return `<div class="metric-diagnostic-tile is-unavailable">${result}</div>`;
	}
	_diagnosticGraph(icon, label, entityId, options = {}, reason = null) {
		const value = options.recorderMetric ? this._latestRecorderMean(entityId) : this._numericState(entityId);
		const missing = Number.isFinite(value) || options.loadingMetric ? null : (reason || this._metricMissingReason(entityId, false, options.diagnosticKeys || [], options.diagnosticPlatform || ""));
		return this._diagnosticTile(this._miniGraphTile(icon, label, entityId, options), label, missing);
	}

	_diagnosticInfo(icon, label, value, entityId, path, tooltip, valid, keys = [], platform = "") {
		return this._diagnosticTile(this._optionalIntegrationTile(icon, label, value, entityId, path, tooltip), label,
			this._metricMissingReason(entityId, valid, keys, platform));
	}

	_systemDeviceId(id, name) {
		if (!this._hasSupervisor()) return null;
		const devices = this._deviceRegistry.length ? this._deviceRegistry : Object.values(this._hass?.devices || {});
		const matches = devices.map((device) => ({ device, score: this._systemMatchScore(device, id, name) }))
			.filter((match) => match.score > 0).sort((a, b) => b.score - a.score);
		if (!matches.length || matches[1]?.score === matches[0].score) return null;
		return matches[0].device.id || null;
	}

	_renderSystem() {
		const hostMetrics = [
			["cpu", "mdi:cpu-64-bit", this._t("labels.cpu"), "blue"],
			["memory", "mdi:memory", this._t("labels.memory"), "purple"],
			["disk", "mdi:harddisk", this._t("labels.disk"), "dusty-pink"],
		];
		const recorderLoading = !this._containerRecorderMetrics.loadedAt && !this._containerRecorderLoadFailed;
		const core = this._containerRecorderMetrics.core;
		const supervisor = this._containerRecorderMetrics.supervisor;
		const coreDeviceId = this._systemDeviceId("core", "Home Assistant Core");
		const supervisorDeviceId = this._systemDeviceId("supervisor", "Supervisor");
		const coreMetrics = [
			[this._entities.coreCpu || core?.cpuEntity, "mdi:cpu-64-bit", this._t("labels.cpu"), "blue", Boolean(this._entities.coreCpu)],
			[this._entities.coreMemory || core?.ramEntity, "mdi:memory", this._t("labels.memory"), "purple", Boolean(this._entities.coreMemory)],
		].filter(([entityId]) => this._hasSupervisor() || (entityId && this._state(entityId)));
		const hostGroup = `
			<div class="system-metric-group">
				<div class="instance-group-title">${this._escape(this._t("labels.host"))}</div>
				<div class="resource-grid">${hostMetrics.map(([key, icon, label, tone]) => this._diagnosticGraph(
					icon, label, this._entities[key], { unit: "%", tone, decimals: 0, healthMetric: key, missingNavigate: "/config/integrations/integration/systemmonitor", diagnosticKeys: { cpu: ["processor_use"], memory: ["memory_use_percent"], disk: ["disk_use_percent", "disk_use", "disk_free"] }[key], diagnosticPlatform: "systemmonitor" },
				)).join("")}</div>
				<div class="system-info-grid">
					${this._diagnosticInfo("mdi:ip-network", `${this._t("labels.ipv4")}${this._networkInterface() ? ` (${this._escape(this._networkInterface())})` : ""}`, this._formatEntity(this._entities.ipv4, { raw: true }), this._entities.ipv4, "/config/integrations/integration/systemmonitor", "", this._stateValue(this._entities.ipv4) != null, ["ipv4_address"], "systemmonitor")}
					${this._diagnosticInfo("mdi:clock-outline", this._t("labels.uptime"), this._formatUptime(this._entities.uptime), this._entities.uptime, "/config/integrations/integration/systemmonitor", "", this._stateValue(this._entities.uptime) != null, ["last_boot", "uptime"], "systemmonitor")}
				</div>
			</div>`;
		const showCoreUptime = this._uptimeIntegrationInstalled === true;
		const coreUptimeEntity = showCoreUptime ? this._coreUptimeEntity() : null;
		const coreGroup = this._hasSupervisor() || coreMetrics.length || showCoreUptime ? `
			<div class="system-metric-group">
				<div class="instance-group-title">${this._escape(this._t("labels.homeAssistantCore"))}</div>
				<div class="resource-grid core-resource-grid">
					${coreMetrics.map(([entityId, icon, label, tone, manual]) => this._diagnosticGraph(
						icon, label, entityId, { unit: "%", tone, decimals: 1, recorderMetric: !manual, loadingMetric: !manual && recorderLoading, deviceId: coreDeviceId, healthMetric: label === this._t("labels.cpu") ? "cpu" : "memory" }, !manual ? core?.diagnostics?.[label === this._t("labels.cpu") ? "cpu" : "ram"] : null,
					)).join("")}
					${showCoreUptime ? this._diagnosticInfo(
						"mdi:clock-outline",
						this._t("labels.uptime"),
						this._formatUptime(coreUptimeEntity),
						coreUptimeEntity,
						"/config/integrations/integration/uptime",
						"", this._stateValue(coreUptimeEntity) != null, [], "uptime",
					) : ""}
				</div>
			</div>` : "";
		const supervisorGroup = this._hasSupervisor() && supervisor ? `
			<div class="system-metric-group">
				<div class="instance-group-title">${this._escape(this._t("labels.supervisor"))}</div>
				<div class="resource-grid core-resource-grid supervisor-resource-grid">
					${[
						[supervisor.cpuEntity, "mdi:cpu-64-bit", this._t("labels.cpu"), "blue"],
						[supervisor.ramEntity, "mdi:memory", this._t("labels.memory"), "purple"],
					].map(([entityId, icon, label, tone]) => this._diagnosticGraph(
						icon, label, entityId, { unit: "%", tone, decimals: 1, recorderMetric: true, loadingMetric: recorderLoading, deviceId: supervisorDeviceId, healthMetric: label === this._t("labels.cpu") ? "cpu" : "memory" }, supervisor?.diagnostics?.[label === this._t("labels.cpu") ? "cpu" : "ram"],
					)).join("")}
				</div>
			</div>` : "";
		return this._renderSection(
			"system", "mdi:server", this._t("sections.system"),
			`${hostGroup}${coreGroup}${supervisorGroup}`, this._sectionSummary("system"),
		);
	}

	_optionalIntegrationTile(icon, label, value, entityId, path, tooltip) {
		const available = this._isValidEntityId(entityId) && this._state(entityId) && this._stateValue(entityId) != null;
		const interaction = available
			? ` data-more-info="${this._escape(entityId)}"`
			: ` data-navigate="${this._escape(path)}"${tooltip ? ` title="${this._escape(tooltip)}"` : ""} aria-label="${this._escape(`${label}: ${this._t("common.notAvailable")}${tooltip ? `. ${tooltip}` : ""}`)}"`;
		return `<button type="button" class="version-tile system-info-tile optional-integration-tile ${available ? "" : "is-missing"}" data-info-entity="${this._escape(entityId || "")}"${interaction}><ha-icon icon="${this._escape(icon)}"></ha-icon><span><small>${this._escape(label)}</small><strong data-role="info-value">${this._escape(available ? String(value) : this._t("common.notAvailable"))}</strong></span></button>`;
	}

	_installationTile() {
		return `<div class="version-tile installation-tile"><ha-icon icon="mdi:docker"></ha-icon><span><small>${this._escape(this._t("labels.installation"))}</small><strong>${this._escape(this._t("labels.container"))}</strong></span></div>`;
	}

	_versionTile(icon, label, entityId, installedFallback = null) {
		const state = this._state(entityId);
		const installed = installedFallback || state?.attributes?.installed_version || "--";
		const latest = state?.attributes?.latest_version || "";
		const updateAvailable = state?.state === "on";
		const showStatus = this._hasSupervisor() || state?.state === "on" || state?.state === "off";
		const status = updateAvailable
			? latest ? `${this._t("labels.updateAvailable")}: ${latest}` : this._t("labels.updateAvailable")
			: this._t("labels.upToDate");
		return `<button type="button" class="version-tile ${updateAvailable ? "has-update" : "is-current"}"${entityId ? ` data-more-info="${this._escape(entityId)}"` : ""}><ha-icon icon="${this._escape(icon)}"></ha-icon><span><small>${this._escape(label)}</small><strong>${this._escape(installed)}</strong>${showStatus ? `<em>${this._escape(status)}</em>` : ""}</span></button>`;
	}

	_isValidEntityId(entityId) {
		return typeof entityId === "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(entityId);
	}

	_getHistorySeries(history, entityId) {
		if (Array.isArray(history?.[entityId])) return history[entityId];
		if (!Array.isArray(history)) return [];
		const groups = history.filter(Array.isArray);
		const group = groups.find((items) => items.some((item) => item?.entity_id === entityId));
		if (group) return group.filter((item) => !item?.entity_id || item.entity_id === entityId);
		return history.filter((item) => item && !Array.isArray(item) && item.entity_id === entityId);
	}

	_normalizeMetricHistory(history, entityId) {
		const currentUnit = this._state(entityId)?.attributes?.unit_of_measurement || "";
		return this._getHistorySeries(history, entityId).map((item) => {
			const value = Number.parseFloat(item?.state ?? item?.s);
			const rawTime = item?.last_updated ?? item?.last_changed ?? item?.lu ?? item?.lc;
			const timestamp = typeof rawTime === "number" ? (rawTime < 100000000000 ? rawTime * 1000 : rawTime) : Date.parse(rawTime);
			const historicalUnit = item?.attributes?.unit_of_measurement ?? item?.a?.unit_of_measurement ?? currentUnit;
			return { timestamp, value, unit: historicalUnit };
		}).filter((point) => Number.isFinite(point.value) && Number.isFinite(point.timestamp)).sort((a, b) => a.timestamp - b.timestamp);
	}

	_groupHistory(points, start, end, duration = 5 * 60 * 1000) {
		const buckets = new Map();
		for (const point of points) {
			if (point.timestamp < start || point.timestamp > end) continue;
			const key = Math.floor(point.timestamp / duration) * duration;
			const bucket = buckets.get(key) || { sum: 0, count: 0 };
			bucket.sum += point.value; bucket.count += 1; buckets.set(key, bucket);
		}
		return [...buckets.entries()].sort(([a], [b]) => a - b).map(([timestamp, bucket]) => ({ timestamp: timestamp + duration / 2, value: bucket.sum / bucket.count }));
	}

	async _loadMetricHistory() {
		if (!this._hass?.callApi) return;
		const networkEntityIds = [...this._systemMonitorNetworks().flatMap(([, values]) => [values.networkIn, values.networkOut]), this._entities.networkIn, this._entities.networkOut];
		const entityIds = [...new Set([
			this._entities.cpu, this._entities.memory, this._entities.disk, this._entities.database,
			this._entities.coreCpu, this._entities.coreMemory, ...networkEntityIds,
		].filter((id) => this._isValidEntityId(id)))];
		if (!entityIds.length) return;
		const key = entityIds.join("|");
		if (this._metricHistory.loading || (this._metricHistory.key === key && Date.now() - this._metricHistory.loadedAt < 300000)) return;
		this._metricHistory = { ...this._metricHistory, key, loading: true };
		try {
			const end = new Date();
			const start = new Date(end.getTime() - 24 * 3600000);
			const query = new URLSearchParams({ filter_entity_id: entityIds.join(","), end_time: end.toISOString(), significant_changes_only: "0" });
			const history = await this._hass.callApi("GET", `history/period/${start.toISOString()}?${query.toString()}`);
			const series = Object.fromEntries(entityIds.map((id) => [id, this._normalizeMetricHistory(history, id)]));
			this._metricHistory = { key, loadedAt: Date.now(), loading: false, series };
		} catch (error) {
			console.error("[ha-server-health-card][history] Unable to load 24-hour entity history", error);
			this._metricHistory = { key, loadedAt: Date.now(), loading: false, series: {} };
		}
		this._updateLiveMetrics();
		this._refreshHero();
	}

	_metricVariation24h(entityId) {
		const state = this._state(entityId);
		const currentBytes = this._dataSizeToBytes(state);
		if (!state || !Number.isFinite(currentBytes)) return null;
		const end = Date.now();
		const start = end - 24 * 3600000;
		const history = (this._metricHistory.series[entityId] || []).filter((point) => point.timestamp >= start && Number.isFinite(point.value));
		const first = history[0];
		if (!first || !Number.isFinite(first.value)) return null;
		const historicalState = { state: String(first.value), attributes: { unit_of_measurement: first.unit || state.attributes?.unit_of_measurement || "B" } };
		const firstBytes = this._dataSizeToBytes(historicalState);
		if (!Number.isFinite(firstBytes)) return null;
		const deltaBytes = currentBytes - firstBytes;
		const percent = firstBytes !== 0 ? deltaBytes / firstBytes * 100 : null;
		return { deltaBytes, percent };
	}

	_formatMetricVariation24h(entityId) {
		const variation = this._metricVariation24h(entityId);
		if (!variation || !Number.isFinite(variation.deltaBytes)) return "";
		const sign = variation.deltaBytes > 0 ? "+" : variation.deltaBytes < 0 ? "−" : "±";
		return `${sign}${this._formatBytes(Math.abs(variation.deltaBytes))}`;
	}

	_metricVariation24hTooltip(entityId) {
		const variation = this._metricVariation24h(entityId);
		if (!variation || !Number.isFinite(variation.percent)) return "";
		const sign = variation.percent > 0 ? "+" : variation.percent < 0 ? "−" : "±";
		const percent = new Intl.NumberFormat(this._language(), { maximumFractionDigits: 1 }).format(Math.abs(variation.percent));
		return this._t("labels.databaseSizeChange").replace("{percent}", `${sign}${percent}`);
	}

	_miniGraphTile(icon, label, entityId, options = {}) {
		const state = this._state(entityId);
		const recorderSeries = options.recorderMetric
			? (this._containerRecorderMetrics.series?.[entityId] || [])
			: null;
		const raw = options.recorderMetric
			? (recorderSeries.at(-1)?.value ?? null)
			: this._numericState(entityId);
		const decimals = options.decimals ?? 1;
		const sourceUnit = state?.attributes?.unit_of_measurement || options.unit || "";
		let displayValue = raw;
		let unit = sourceUnit;
		if (options.kilobytesPerSecond && Number.isFinite(raw)) {
			const normalized = String(sourceUnit).toLowerCase().replace(/\s/g, "");
			if (["mb/s", "mbyte/s", "mbps"].includes(normalized)) displayValue = raw * 1000;
			else if (["b/s", "byte/s"].includes(normalized)) displayValue = raw / 1000;
			else if (["bit/s", "bps"].includes(normalized)) displayValue = raw / 8000;
			else if (["kbit/s", "kbps"].includes(normalized)) displayValue = raw / 8;
			else if (["mbit/s"].includes(normalized)) displayValue = raw * 125;
			unit = "KB/s";
		}
		const shown = Number.isFinite(displayValue)
			? new Intl.NumberFormat(this._language(), { maximumFractionDigits: decimals }).format(displayValue)
			: options.loadingMetric ? "--" : this._t("common.notAvailable");
		const variation = options.showVariation24h ? this._formatMetricVariation24h(entityId) : "";
		const variationTooltip = options.showVariation24h ? this._metricVariation24hTooltip(entityId) : "";
		const healthLevel = options.healthMetric ? this._metricHealthLevel(options.healthMetric, raw) : "";
		const end = Date.now();
		const start = end - 24 * 3600000;
		const history = options.recorderMetric
			? recorderSeries.filter((point) => point.timestamp >= start && point.timestamp <= end).map((point) => ({ ...point }))
			: this._groupHistory(this._metricHistory.series[entityId] || [], start, end);

		if (history.length) {
			const first = history[0];
			if (first.timestamp > start) history.unshift({ timestamp: start, value: first.value });
			else first.timestamp = start;
		}
		if (Number.isFinite(raw) && !options.recorderMetric) {
			const last = history[history.length - 1];
			if (!last || end - last.timestamp > 1000) history.push({ timestamp: end, value: raw });
			else {
				last.timestamp = end;
				last.value = raw;
			}
		}
		const { path, area } = buildGraphPath(history, start, end);
		const missing = !entityId || !state || (options.missingWhenInvalid && !Number.isFinite(raw));
		const devicePath = options.deviceId ? `/config/devices/device/${encodeURIComponent(options.deviceId)}` : null;
		const interaction = devicePath ? ` data-navigate="${this._escape(devicePath)}"` : !missing
			? ` data-more-info="${this._escape(entityId)}"`
			: options.missingNavigate
				? ` data-navigate="${this._escape(options.missingNavigate)}"${options.missingTooltip ? ` title="${this._escape(options.missingTooltip)}"` : ""} aria-label="${this._escape(`${label}: ${this._t("common.notAvailable")}. ${options.missingTooltip || ""}`)}"`
				: "";
		return `<button type="button" class="mini-graph ${safeToken(options.tone, ["blue", "purple", "dusty-pink", "orange", "green"], "blue")} ${safeToken(healthLevel, ["", "warning", "critical"])} ${missing && options.missingNavigate ? "is-missing" : ""}" data-metric-entity="${this._escape(entityId || "")}" data-metric-options="${this._escape(JSON.stringify(options))}"${interaction}>${path ? `<svg viewBox="0 0 120 26" preserveAspectRatio="none" aria-hidden="true"><path class="mini-area" d="${this._escape(area)}"></path><path class="mini-line" d="${this._escape(path)}"></path></svg>` : `<svg viewBox="0 0 120 26" preserveAspectRatio="none" aria-hidden="true"><path class="mini-area" d=""></path><path class="mini-line" d=""></path></svg>`}<ha-icon icon="${this._escape(icon)}"></ha-icon><span><small>${this._escape(label)}</small><strong data-role="metric-value">${shown}${Number.isFinite(raw) && unit ? ` ${this._escape(unit)}` : ""}</strong>${variation ? `<small class="metric-variation"${variationTooltip ? ` title="${this._escape(variationTooltip)}"` : ""}>${this._escape(variation)}</small>` : ""}</span></button>`;
	}

	_dataSizeToBytes(state) {
		if (!state) return null;
		const value = Number.parseFloat(state.state);
		if (!Number.isFinite(value)) return null;
		const factors = {
			bit: 1 / 8, kbit: 125, Mbit: 125e3, Gbit: 125e6,
			B: 1, kB: 1e3, KB: 1e3, MB: 1e6, GB: 1e9, TB: 1e12,
			KiB: 1024, MiB: 1024 ** 2, GiB: 1024 ** 3, TiB: 1024 ** 4,
		};
		return value * (factors[state.attributes?.unit_of_measurement || "B"] ?? 1);
	}

	_dataSizeMegabytes(entityId) {
		const bytes = this._dataSizeToBytes(this._state(entityId));
		return Number.isFinite(bytes) ? bytes / 1e6 : null;
	}

	_formatBytes(bytes) {
		if (!Number.isFinite(bytes)) return "--";
		const units = ["B", "KiB", "MiB", "GiB", "TiB"];
		let unitIndex = 0;
		let value = bytes;
		while (value >= 1024 && unitIndex < units.length - 1) {
			value /= 1024;
			unitIndex += 1;
		}
		const decimals = value >= 100 || unitIndex === 0 ? 0 : value >= 10 ? 1 : 2;
		return `${new Intl.NumberFormat(this._language(), { maximumFractionDigits: decimals }).format(value)} ${units[unitIndex]}`;
	}

	_systemMonitorDisks() {
		const discovered = this._discoverEntitiesFromRegistry();
		const disks = Object.fromEntries(
			Object.entries(discovered.disks || {}).map(([mount, values]) => [mount, { ...values }])
		);
		const entries = this._entityRegistry.length
			? this._entityRegistry
			: Object.values(this._hass?.entities || {});
		for (const entry of entries) {
			if (
				entry?.platform !== "systemmonitor" ||
				entry.hidden ||
				entry.disabled_by != null ||
				!this._hass?.states?.[entry.entity_id]
			) continue;
			const key = entry.translation_key;
			if (!["swap_free", "swap_use", "swap_use_percent"].includes(key)) continue;
			const normalizedKey = key.replace("swap_", "disk_");
			(disks.Swap ??= {})[normalizedKey] ??= entry.entity_id;
		}
		if (disks.Swap) {
			const swapUsage = this._diskUsage(disks.Swap);
			if (Number.isFinite(swapUsage.total) && swapUsage.total <= 0) delete disks.Swap;
		}
		return disks;
	}

	_diskUsage(disk) {
		const used = this._dataSizeToBytes(this._state(disk.disk_use));
		const free = this._dataSizeToBytes(this._state(disk.disk_free));
		const percentState = this._numericState(disk.disk_use_percent);
		const total = Number.isFinite(used) && Number.isFinite(free) ? used + free : null;
		const percent = Number.isFinite(percentState)
			? percentState
			: Number.isFinite(used) && Number.isFinite(total) && total > 0 ? used / total * 100 : null;
		return { used, free, total, percent };
	}

	_formatStorageDetail(usage) {
		if (Number.isFinite(usage.used) && Number.isFinite(usage.total)) {
			return this._t("labels.usedOf")
				.replace("{used}", this._formatBytes(usage.used))
				.replace("{total}", this._formatBytes(usage.total));
		}
		if (Number.isFinite(usage.free)) {
			return this._t("labels.freeSpace").replace("{free}", this._formatBytes(usage.free));
		}
		return "--";
	}

	_databaseSizeHistory7d() {
		const state = this._state(this._entities.database);
		const currentBytes = this._dataSizeToBytes(state);
		const now = Date.now();
		const start = now - 7 * 24 * 3600000;
		const points = this._databaseHistory7d.points || [];
		if (!state || !Number.isFinite(currentBytes) || !points.length) return [];
		const unit = state.attributes?.unit_of_measurement || "B";
		const series = points.map((point) => ({
			timestamp: point.timestamp,
			value: this._dataSizeToBytes({ state: String(point.value), attributes: { unit_of_measurement: point.unit || unit } }),
		})).filter((point) => Number.isFinite(point.timestamp) && Number.isFinite(point.value) && point.timestamp >= start && point.timestamp <= now);
		if (!series.length) return [];
		if (series[0].timestamp > start) series.unshift({ timestamp: start, value: series[0].value });
		const last = series[series.length - 1];
		if (!last || now - last.timestamp > 1000) series.push({ timestamp: now, value: currentBytes });
		else { last.timestamp = now; last.value = currentBytes; }
		return series;
	}

	_databaseDailyGrowthGraph() {
		const series = this._databaseSizeHistory7d();
		const end = Date.now();
		const start = end - 7 * 24 * 3600000;
		return buildGraphPath(series, start, end, { minimumRange: 1 });
	}

	_renderDatabase() {
		const state = this._state(this._entities.database);
		const bytes = this._dataSizeToBytes(state);
		const size = Number.isFinite(bytes) ? this._formatBytes(bytes) : this._t("common.notAvailable");
		const recorder = this._recorderInfo.data;
		const recorderHealthy = recorder?.recording === true && recorder?.thread_running === true;
		const recorderValue = recorder ? this._t(recorderHealthy ? "labels.running" : "labels.notRunning") : this._t("common.notAvailable");
		const backlog = Number.isFinite(Number(recorder?.backlog)) ? new Intl.NumberFormat(this._language()).format(Number(recorder.backlog)) : this._t("common.notAvailable");
		const tile = (icon, label, value, interaction = "") => `<div class="version-tile system-info-tile database-static-tile"${interaction}><ha-icon icon="${icon}"></ha-icon><span><small>${this._escape(label)}</small><strong>${this._escape(value)}</strong></span></div>`;
		const graph = this._databaseDailyGrowthGraph();
		const growthInteraction = this._entities.database ? ` role="button" tabindex="0" data-more-info="${this._escape(this._entities.database)}"` : "";
		const growthTile = `<div class="mini-graph blue database-growth-tile"${growthInteraction}>${graph.path ? `<svg viewBox="0 0 120 26" preserveAspectRatio="none" aria-hidden="true"><path class="mini-area" d="${graph.area}"></path><path class="mini-line" d="${graph.path}"></path></svg>` : `<svg viewBox="0 0 120 26" preserveAspectRatio="none" aria-hidden="true"><path class="mini-area" d=""></path><path class="mini-line" d=""></path></svg>`}<ha-icon icon="mdi:chart-line"></ha-icon><span><small>${this._t("labels.databaseGrowth7d")}</small><strong>${this._escape(this._formatDatabaseGrowth7d())}</strong></span></div>`;
		const databaseInteraction = this._entities.database ? ` role="button" tabindex="0" data-more-info="${this._escape(this._entities.database)}"` : "";
		return this._renderSection("database", "mdi:database", this._t("sections.database"), `<div class="database-grid">${tile("mdi:database-check", this._t("labels.recorder"), recorderValue)}${tile("mdi:format-list-numbered", this._t("labels.backlog"), backlog)}${tile("mdi:database", this._t("labels.databaseSize"), size, databaseInteraction)}${growthTile}</div>`, this._sectionSummary("database"));
	}

	_diskLifetime() {
		const registry = this._entityRegistry.length ? this._entityRegistry : Object.values(this._hass?.entities || {});
		const candidates = registry.filter((entry) => entry?.platform === "hassio" && entry.translation_key === "disk_life_time" && entry.entity_id?.startsWith("sensor.") && entry.disabled_by == null && !entry.hidden);
		if (candidates.length !== 1) return null;
		const entityId = candidates[0].entity_id;
		const raw = this._state(entityId)?.state;
		if (typeof raw !== "string" || !/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(raw.trim())) return null;
		const value = Number(raw);
		return Number.isFinite(value) && value >= 0 && value <= 100 ? { entityId, value } : null;
	}

	_renderStorage() {
		const disks = this._systemMonitorDisks();
		const lifetime = this._diskLifetime();
		const rows = Object.entries(disks).filter(([, disk]) => Object.values(disk).some((entityId) => {
			const entry = (this._entityRegistry.length ? this._entityRegistry : Object.values(this._hass?.entities || {})).find((item) => item.entity_id === entityId);
			return entityId && entry?.disabled_by == null && !entry?.hidden;
		})).map(([mount, disk]) => {
			const usage = this._diskUsage(disk);
			const percent = Number.isFinite(usage.percent) ? Math.max(0, Math.min(100, usage.percent)) : 0;
			const tone = this._healthLevelFor("disk", percent) || "healthy";
			const entityId = disk.disk_use || disk.disk_use_percent || disk.disk_free;
			const detail = this._formatStorageDetail(usage);
			const available = Number.isFinite(usage.percent);
			const interaction = available && this._isValidEntityId(entityId)
				? ` data-more-info="${this._escape(entityId)}"`
				: ` data-navigate="/config/integrations/integration/systemmonitor"`;
			const row = `<button type="button" class="storage-volume ${tone}"${interaction}><div class="storage-volume-head"><ha-icon icon="mdi:harddisk"></ha-icon><strong>${this._escape(mount)}</strong><span class="storage-detail">${this._escape(detail)}</span><span class="storage-percent">${Number.isFinite(usage.percent) ? `${Math.round(percent)}%` : this._t("common.notAvailable")}</span></div><div class="storage-meter"><i style="width:${percent}%"></i></div></button>`;
			return this._diagnosticTile(row, mount, this._metricMissingReason(disk.disk_use_percent || disk.disk_use || disk.disk_free, Number.isFinite(usage.percent)));
		}).join("");
		if (!rows && !lifetime && !(this._entityRegistry.length ? this._entityRegistry : Object.values(this._hass?.entities || {})).some((entry) => entry.platform === "hassio" && entry.translation_key === "disk_life_time" && entry.disabled_by == null && !entry.hidden)) return "";
		const lifetimeTone = lifetime ? this._healthLevelFor("diskLifetime", lifetime.value) || "healthy" : "";
		const lifetimeRow = lifetime ? `<button type="button" class="storage-volume storage-lifetime ${lifetimeTone}" data-more-info="${this._escape(lifetime.entityId)}" title="${this._escape(this._t("labels.diskLifetimeDescription"))}"><div class="storage-volume-head"><ha-icon icon="mdi:harddisk-plus"></ha-icon><strong>${this._escape(this._t("labels.diskLifetime"))}</strong><span class="storage-detail">${this._escape(this._t("labels.diskLifetimeDescription"))}</span><span class="storage-percent">${this._escape(new Intl.NumberFormat(this._language(), { maximumFractionDigits: 1 }).format(lifetime.value))}%</span></div><div class="storage-meter"><i style="width:${lifetime.value}%"></i></div></button>` : (() => {
			const entries = this._entityRegistry.length ? this._entityRegistry : Object.values(this._hass?.entities || {});
			const candidates = entries.filter((entry) => entry.platform === "hassio" && entry.translation_key === "disk_life_time" && entry.entity_id?.startsWith("sensor."));
			if (!candidates.length || candidates.every((entry) => entry.disabled_by != null || entry.hidden)) return "";
			const reason = candidates.length !== 1 ? "ambiguous" : this._metricMissingReason(candidates[0].entity_id, false);
			const deviceId = candidates.length === 1 ? candidates[0].device_id : null;
			const path = deviceId ? `/config/devices/device/${encodeURIComponent(deviceId)}` : "/config/integrations/integration/hassio";
			const row = `<button type="button" class="storage-volume storage-lifetime" data-navigate="${this._escape(path)}"><div class="storage-volume-head"><ha-icon icon="mdi:harddisk-plus"></ha-icon><strong>${this._escape(this._t("labels.diskLifetime"))}</strong><span class="storage-detail"></span><span class="storage-percent">${this._t("common.notAvailable")}</span></div></button>`;
			return this._diagnosticTile(row, this._t("labels.diskLifetime"), reason);
		})();
		return this._renderSection("storage", "mdi:harddisk", this._t("sections.storage"), `<div class="storage-list subsection-panel">${rows}${lifetimeRow}</div>`, this._sectionSummary("storage"));
	}

	_renderNetwork() {
		const overridden = Boolean(this._config?.network_in_entity || this._config?.network_out_entity);
		const interfaces = overridden ? [] : this._systemMonitorNetworks();
		const systemMonitorOptions = {
			decimals: 1,
			kilobytesPerSecond: true,
			missingNavigate: "/config/integrations/integration/systemmonitor",
			diagnosticPlatform: "systemmonitor",
			missingWhenInvalid: true,
		};
		const rows = interfaces.length
			? interfaces.map(([name, values]) => `
				<div class="network-interface" data-network-interface="${this._escape(name)}">
					<div class="traffic-grid">
						${this._diagnosticGraph("mdi:download", this._networkTileLabel(this._t("labels.download"), values.networkIn), values.networkIn, { ...systemMonitorOptions, tone: "green", diagnosticKeys: ["throughput_network_in", "network_throughput_in"] })}
						${this._diagnosticGraph("mdi:upload", this._networkTileLabel(this._t("labels.upload"), values.networkOut), values.networkOut, { ...systemMonitorOptions, tone: "blue", diagnosticKeys: ["throughput_network_out", "network_throughput_out"] })}
					</div>
				</div>
			`).join("")
			: `<div class="traffic-grid">
				${this._diagnosticGraph("mdi:download", this._networkTileLabel(this._t("labels.download"), this._entities.networkIn), this._entities.networkIn, { ...systemMonitorOptions, kilobytesPerSecond: !this._config?.network_in_entity, tone: "green", diagnosticKeys: ["throughput_network_in", "network_throughput_in"] })}
				${this._diagnosticGraph("mdi:upload", this._networkTileLabel(this._t("labels.upload"), this._entities.networkOut), this._entities.networkOut, { ...systemMonitorOptions, kilobytesPerSecond: !this._config?.network_out_entity, tone: "blue", diagnosticKeys: ["throughput_network_out", "network_throughput_out"] })}
			</div>`;
		return this._renderSection("network", "mdi:lan", this._t("sections.network"), `<div class="network-interfaces">${rows}</div>`, this._sectionSummary("network"));
	}
	_updateRegistryEntry(entityId) {
		return this._entityRegistry.find((entry) => entry.entity_id === entityId)
			|| this._hass?.entities?.[entityId]
			|| null;
	}

	_updateAddonMatch(state) {
		const entry = this._updateRegistryEntry(state?.entity_id);
		if (!entry || String(entry.platform || "").toLowerCase() !== "hassio" || !entry.device_id) return null;
		const device = this._deviceRegistry.find((item) => item.id === entry.device_id)
			|| this._hass?.devices?.[entry.device_id]
			|| null;
		if (!device) return null;
		const addons = this._supervisorAddons?.length ? this._supervisorAddons : (this._containersApps.apps || []);
		const matches = addons
			.map((addon) => ({ addon, score: this._addonMatchScore(device, addon) }))
			.filter((match) => match.score > 0)
			.sort((left, right) => right.score - left.score);
		if (!matches.length || (matches[1] && matches[0].score === matches[1].score)) return null;
		return matches[0].addon;
	}

	_updateMetadata(state) {
		if (state.core_version_binary) return { category: "home-assistant", icon: "mdi:home-assistant", label: this._t("labels.updateGroupHomeAssistant") };
		const deviceClass = String(state.attributes?.device_class || "").toLowerCase();
		const entityId = state.entity_id.toLowerCase();
		const name = `${state.attributes?.title || ""} ${state.attributes?.friendly_name || ""}`.toLowerCase();
		const haystack = `${entityId} ${name}`;
		if (/^update\.home_assistant_(?:core|supervisor|operating_system)(?:_|$)/.test(entityId)) return { category: "home-assistant", icon: "mdi:home-assistant", label: this._t("labels.updateGroupHomeAssistant") };
		if (deviceClass === "firmware") return { category: "firmware", icon: "mdi:chip", label: this._t("labels.updateTypeFirmware") };
		if (this._updateAddonMatch(state)) return { category: "apps", icon: "mdi:docker", label: this._t("labels.updateTypeApplication") };
		if (/addon|add_on|zigbee2mqtt|mosquitto|studio code|terminal|ssh|matter server|thread border router|esphome/.test(haystack)) return { category: "apps", icon: "mdi:docker", label: this._t("labels.updateTypeApplication") };
		if (this._marketplaceUpdateEntities.has(state.entity_id)) return { category: "marketplace", icon: "mdi:package-up", label: this._t("labels.updateTypeMarketplace") };
		return { category: "others", icon: "mdi:package-up", label: this._t("labels.updateGroupOthers") };
	}

	async _loadSignedPictureUrl(path, refreshIds = ["updates"]) {
		if (!path || this._signedPictureUrls.has(path) || this._signedPictureLoading.has(path)) return;

		let parsedUrl;
		try {
			parsedUrl = new URL(path, window.location.origin);
		} catch (_error) {
			this._signedPictureUrls.set(path, null);
			return;
		}

		const isAbsoluteUrl = /^[a-z][a-z0-9+.-]*:/i.test(path);
		if (isAbsoluteUrl) {
			const isSameOrigin = parsedUrl.origin === window.location.origin;
			const isZigbee2MqttGitHubAsset = parsedUrl.hostname === "github.com"
				&& parsedUrl.pathname.startsWith("/Koenkk/zigbee2mqtt/raw/");
			const isZigbee2MqttRawAsset = parsedUrl.hostname === "raw.githubusercontent.com"
				&& parsedUrl.pathname.startsWith("/Koenkk/zigbee2mqtt/");
			let trustedUrl = parsedUrl.href;
			if (isZigbee2MqttGitHubAsset) {
				trustedUrl = `https://raw.githubusercontent.com/Koenkk/zigbee2mqtt/${parsedUrl.pathname.slice("/Koenkk/zigbee2mqtt/raw/".length)}${parsedUrl.search}${parsedUrl.hash}`;
			}
			const trusted = parsedUrl.protocol === "https:" && (isSameOrigin || isZigbee2MqttGitHubAsset || isZigbee2MqttRawAsset);
			this._signedPictureUrls.set(path, trusted ? trustedUrl : null);
			if (trusted) this._refreshDynamicContent(refreshIds);
			return;
		}

		// Only absolute local Home Assistant paths are signed.
		if (!path.startsWith("/") || !this._hass?.callWS) {
			this._signedPictureUrls.set(path, null);
			return;
		}

		this._signedPictureLoading.add(path);
		try {
			const response = await this._hass.callWS({
				type: "auth/sign_path",
				path,
				expires: 3600,
			});
			const signedPath = typeof response === "string" ? response : response?.path;
			if (!signedPath) {
				this._signedPictureUrls.set(path, null);
				return;
			}
			const signedUrl = new URL(signedPath, window.location.origin);
			this._signedPictureUrls.set(path, signedUrl.origin === window.location.origin ? signedUrl.href : null);
		} catch (error) {
			console.debug("[ha-server-health-card][update-picture] Unable to load image", error);
			this._signedPictureUrls.set(path, null);
		} finally {
			this._signedPictureLoading.delete(path);
		}
		this._refreshDynamicContent(refreshIds);
	}

	_updateChipLabel(state) {
		const id = state.entity_id;
		const active = state.attributes?.in_progress === true;
		if (this._appBackupActive === id) return this._t("labels.updateBackingUp");
		if (!active) {
			this._updateProgressSeen.delete(id);
			return this._pendingRestartEntityIds().has(id) ? this._t("labels.pendingRestart")
				: this._recentMarketplaceUpdates.get(id) > Date.now() ? this._t("labels.updateCompleting") : this._t("labels.update");
		}
		const percent = state.attributes?.update_percentage;
		if (typeof percent === "number" && Number.isFinite(percent) && percent >= 0) {
			this._updateProgressSeen.add(id);
			return this._t("labels.updateInstallingPercent").replace("{percent}", String(Math.min(100, Math.round(percent))));
		}
		return this._updateProgressSeen.has(id) ? this._t("labels.updateCompleting") : this._t("labels.updateInstalling");
	}

	_updateChipIcon(label) {
		if (label === this._t("labels.pendingRestart")) return "mdi:restart-alert";
		if (label === this._t("labels.updateCompleting")) return "mdi:check-circle-outline";
		if (label === this._t("labels.updateBackingUp")) return "mdi:backup-restore";
		if (label.startsWith(this._t("labels.updateInstallingPercent").split("{percent}")[0]) && /\d+/.test(label)) return "mdi:progress-clock";
		if (label === this._t("labels.updateInstalling")) return "mdi:progress-download";
		return "mdi:package-down";
	}

	_updateUpdateChips() {
		const active = new Set();
		for (const state of this._availableUpdates()) {
			active.add(state.entity_id);
			const chip = [...this.shadowRoot.querySelectorAll(".update-action[data-update-entity]")]
				.find((element) => element.dataset.updateEntity === state.entity_id)?.querySelector("span");
			if (!chip || state.core_version_binary) continue;
			const label = this._updateChipLabel(state);
			if (chip.textContent !== label) chip.textContent = label;
			const button = chip.closest(".update-action");
			const pending = label === this._t("labels.pendingRestart");
			button?.classList.toggle("pending-restart", pending);
			button?.closest(".update-row")?.classList.toggle("pending-restart", pending);
			const icon = button?.querySelector("ha-icon");
			const nextIcon = this._updateChipIcon(label);
			if (icon && icon.getAttribute("icon") !== nextIcon) icon.setAttribute("icon", nextIcon);
		}
		for (const id of this._updateProgressSeen) if (!active.has(id)) this._updateProgressSeen.delete(id);
	}

	_renderUpdateRow(state) {
		const picture = state.attributes.entity_picture;
		if (picture && !this._signedPictureUrls.has(picture)) this._loadSignedPictureUrl(picture);
		const pictureUrl = picture ? this._signedPictureUrls.get(picture) : null;
		const metadata = this._updateMetadata(state);
		const icon = state.attributes.icon || (metadata.category === "marketplace" ? "mdi:view-grid" : metadata.icon) || "mdi:view-grid";
		const visual = pictureUrl ? `<img class="update-picture" src="${this._escape(pictureUrl)}" alt="">` : `<ha-icon icon="${this._escape(icon)}"></ha-icon>`;
		const name = this._escape(state.attributes.title || state.attributes.friendly_name || state.entity_id);
		const installed = this._escape(state.attributes.installed_version || "--");
		const latest = this._escape(state.attributes.latest_version || "--");
		const pendingRestart = state.attributes?.in_progress !== true && this._pendingRestartEntityIds().has(state.entity_id);
		const chipLabel = state.core_version_binary ? this._t("labels.details") : this._updateChipLabel(state);
		return `<div class="update-row${pendingRestart ? " pending-restart" : ""}"><button type="button" class="update-info" data-more-info="${this._escape(state.entity_id)}">${visual}<span><strong>${name}</strong><small class="update-meta"><span class="update-type"><ha-icon icon="${this._escape(metadata.icon)}"></ha-icon>${this._escape(metadata.label)}</span><span class="update-version"><b>${installed}</b><ha-icon icon="mdi:arrow-right"></ha-icon><b>${latest}</b></span></small></span></button><button type="button" class="update-action${pendingRestart ? " pending-restart" : ""}" data-update-entity="${this._escape(state.entity_id)}" data-more-info="${this._escape(state.entity_id)}"><ha-icon icon="${state.core_version_binary ? "mdi:information-outline" : this._updateChipIcon(chipLabel)}"></ha-icon><span>${chipLabel}</span></button></div>`;
	}

	_renderUpdates(updates) {
		const groups = [
			["home-assistant", this._t("labels.updateGroupHomeAssistant")],
			["marketplace", this._t("labels.updateGroupMarketplace")],
			["firmware", this._t("labels.updateGroupFirmware")],
			["apps", this._t("labels.updateGroupApps")],
			["others", this._t("labels.updateGroupOthers")],
		];
		const classified = new Map(groups.map(([key]) => [key, []]));
		const repairsReady = this._marketplaceRepairsConnection === this._hass?.connection && this._marketplaceRepairsLoadedAt > 0;
		const countersReady = this._registryLoadedFor === this._hass?.connection && this._registryLoadedAt > 0
			&& (this._hass?.user?.is_admin !== true || repairsReady);
		const visibleUpdates = updates.filter((state) => repairsReady || this._updateMetadata(state).category !== "marketplace");
		for (const state of visibleUpdates) {
			const category = this._updateMetadata(state).category;
			(classified.get(category) || classified.get("others")).push(state);
		}
		const rows = visibleUpdates.length ? groups.map(([key, label]) => {
			const items = classified.get(key);
			if (!items?.length) return "";
			const availableInGroup = items.filter((state) => state.state === "on").length;
			return `<section class="update-group ${key}"><div class="update-group-head"><strong>${this._escape(label)}</strong>${countersReady && availableInGroup ? `<span>${availableInGroup}</span>` : ""}</div><div class="update-group-list">${items.map((state) => this._renderUpdateRow(state)).join("")}</div></section>`;
		}).join("") : repairsReady ? `<div class="empty"><ha-icon icon="mdi:check-circle"></ha-icon>${this._t("card.updatesUpToDate")}</div>` : "";
		const availableCount = visibleUpdates.filter((state) => state.state === "on").length;
		const updateLevel = this._healthLevelFor("updates", availableCount);
		const badge = !countersReady ? "" : availableCount ? `<b class="badge update-badge ${updateLevel || "healthy"}">${availableCount} ${this._tp("labels.available", availableCount)}</b>` : visibleUpdates.length ? `<span class="backup-result-pill in-progress">${this._escape(this._t("labels.pendingRestart"))}</span>` : repairsReady ? `<span class="backup-result-pill ok">${this._escape(this._t("labels.upToDate"))}</span>` : "";
		return this._renderSection("updates", "mdi:package-up", this._t("sections.updates"), `<div class="updates subsection-panel">${rows}</div>`, badge);
	}

	_backupSizeHistoryKey(entityId) {
		const state = this._state(entityId);
		return entityId && state ? `${entityId}|${state.state}|${state.attributes?.unit_of_measurement || ""}` : "";
	}

	async _loadBackupSizeVariation(entityId) {
		if (!this._hass?.callApi || !this._isValidEntityId(entityId)) return;
		const key = this._backupSizeHistoryKey(entityId);
		if (!key || this._backupSizeHistory.loading) return;
		if (this._backupSizeHistory.key === key && Date.now() - this._backupSizeHistory.loadedAt < 3600000) return;
		this._backupSizeHistory = { key, loading: true, loadedAt: 0, previous: null, delta: null, percent: null };
		try {
			const end = new Date();
			const start = new Date(end.getTime() - 30 * 24 * 3600000);
			const query = new URLSearchParams({ filter_entity_id: entityId, end_time: end.toISOString(), significant_changes_only: "0" });
			const history = await this._hass.callApi("GET", `history/period/${start.toISOString()}?${query.toString()}`);
			const values = this._getHistorySeries(history, entityId).map((item) => Number.parseFloat(item?.state ?? item?.s)).filter(Number.isFinite);
			const current = this._numericState(entityId);
			let previous = null;
			for (let index = values.length - 1; index >= 0; index -= 1) {
				if (!Number.isFinite(current) || Math.abs(values[index] - current) > 0.000001) { previous = values[index]; break; }
			}
			const delta = Number.isFinite(current) && Number.isFinite(previous) ? current - previous : null;
			const percent = Number.isFinite(delta) && Number.isFinite(previous) && previous !== 0 ? delta / previous * 100 : null;
			this._backupSizeHistory = { key, loading: false, loadedAt: Date.now(), previous, delta, percent };
		} catch (error) {
			console.debug("[ha-server-health-card][backup-size-history] Unable to load previous backup size", error);
			this._backupSizeHistory = { key, loading: false, loadedAt: Date.now(), previous: null, delta: null, percent: null };
		}
		this._refreshDynamicContent(["backups"]);
		this._refreshHero();
	}

	_formatBackupSizeVariation(entityId) {
		const variation = this._backupSizeHistory;
		if (variation.key !== this._backupSizeHistoryKey(entityId) || !Number.isFinite(variation.delta)) return "";
		const state = this._state(entityId);
		const deltaBytes = this._dataSizeToBytes({ state: String(Math.abs(variation.delta)), attributes: { unit_of_measurement: state?.attributes?.unit_of_measurement || "B" } });
		if (!Number.isFinite(deltaBytes)) return "";
		const sign = variation.delta > 0 ? "+" : variation.delta < 0 ? "−" : "±";
		return `${sign}${this._formatBytes(deltaBytes)}`;
	}

	_backupRelativeDate(value) {
		const timestamp = Date.parse(value);
		if (!Number.isFinite(timestamp)) return this._t("common.notAvailable");
		const hours = Math.max(0, Math.round((Date.now() - timestamp) / 3600000));
		if (hours < 48) return this._t("labels.hoursAgo").replace("{hours}", new Intl.NumberFormat(this._language()).format(hours));
		return this._formatDateValue(value);
	}

	_backupDisplaySize(backup) {
		const sizes = Object.entries(backup?.agents || {}).map(([id, data]) => ({ id, size: Number(data?.size) })).filter((item) => Number.isFinite(item.size));
		const local = sizes.find((item) => item.id === "hassio.local");
		return this._formatBytes((local || sizes[0])?.size);
	}

	_backupTypeLabel(backup) {
		if (backup?.extra_metadata?.["supervisor.addon_update"]) return this._t("labels.backupAppUpdate");
		if (backup?.with_automatic_settings === true || backup?.extra_metadata?.with_automatic_settings === true) return this._t("labels.backupAutomatic");
		return "";
	}

	_backupFailureReason(backup, agentNames) {
		const reasons = [];
		for (const id of backup?.failed_agent_ids || []) {
			reasons.push(this._t("labels.backupFailedDestination").replace("{name}", agentNames.get(id) || id));
		}
		for (const addon of backup?.failed_addons || []) {
			const name = typeof addon === "string" ? addon : addon?.name || addon?.slug || String(addon);
			reasons.push(this._t("labels.backupFailedAddon").replace("{name}", name));
		}
		for (const folder of backup?.failed_folders || []) {
			const name = typeof folder === "string" ? folder : folder?.name || folder?.slug || String(folder);
			reasons.push(this._t("labels.backupFailedFolder").replace("{name}", name));
		}
		return reasons.length ? this._t("labels.backupFailureReason").replace("{reason}", reasons.join(" · ")) : "";
	}

	_renderBackupDetails() {
		const backups = [...(this._backupManager.backups || [])].sort((a, b) => Date.parse(b?.date || 0) - Date.parse(a?.date || 0));
		if (!backups.length) return "";
		const agentNames = new Map((this._backupManager.agents || []).map((agent) => [agent.agent_id, agent.name || agent.agent_id]));
		const rows = backups.map((backup) => {
			const failedIds = new Set(backup?.failed_agent_ids || []);
			const destinations = Object.keys(backup?.agents || {}).map((id) => `<span class="backup-detail-destination ${failedIds.has(id) ? "failed" : ""}">${this._escape(agentNames.get(id) || id)}</span>`).join(", ");
			const type = this._backupTypeLabel(backup);
			const metadata = [this._backupRelativeDate(backup?.date),  this._escape(type), destinations].filter(Boolean).join(" · ");
			const failed = failedIds.size || (backup?.failed_addons || []).length || (backup?.failed_folders || []).length;
			const status = failed ? "failed" : Object.keys(backup?.agents || {}).length ? "ok" : "unknown";
			const failureReason = failed ? this._backupFailureReason(backup, agentNames) : "";
			const backupId = String(backup?.backup_id || "").trim();
			const navigation = backupId ? ` data-navigate="/config/backup/details/${this._escape(encodeURIComponent(backupId))}" role="button" tabindex="0"` : "";
			return `<div class="backup-detail-row ${status}${backupId ? " is-clickable" : ""}"${navigation}><ha-icon icon="mdi:archive-outline"></ha-icon><div class="backup-detail-main"><strong>${this._escape(backup?.name || backup?.backup_id || this._t("labels.backupDetails"))}</strong><small>${metadata}</small>${failureReason ? `<small class="backup-detail-failure">${this._escape(failureReason)}</small>` : ""}</div><span class="backup-detail-size">${this._escape(this._backupDisplaySize(backup))}</span></div>`;
		}).join("");
		return `<div class="backup-details"><button type="button" class="backup-details-head" data-toggle-backup-details aria-expanded="${String(this._backupDetailsOpen)}"><span><ha-icon class="backup-details-title-icon" icon="mdi:archive"></ha-icon>${this._t("labels.backupDetails")}</span><b>${backups.length}</b><ha-icon icon="mdi:chevron-down"></ha-icon></button><div class="backup-details-list"${this._backupDetailsOpen ? "" : " hidden"}>${rows}</div></div>`;
	}

	_renderBackupLocations() {
		const agents = this._backupAgentStats();
		if (!agents.length) return "";
		const rows = agents.map((agent) => {
			const date = agent.latest?.date ? this._formatDateValue(agent.latest.date) : this._t("common.notAvailable");
			const count = this._tp("labels.backupCount", agent.count);
			const latest = this._t("labels.backupLatest").replace("{date}", date);
			const size = Number.isFinite(agent.size) ? this._formatBytes(agent.size) : this._t("common.notAvailable");
			const uploading = this._isBackupAgentUploading(agent.id);
			const inProgress = this._stateValue(this._entities.backupStatus, "") === "create_backup";
			const statusClass = uploading ? "uploading" : inProgress ? "in-progress" : agent.status;
			const status = uploading ? this._backupUploadingLabel(agent.id) : inProgress ? this._t("labels.backupInProgress") : agent.status === "failed" ? this._t("labels.backupFailed") : agent.status === "ok" ? this._t("labels.backupOk") : this._t("common.unknown");
			const icon = agent.id === "hassio.local" ? "mdi:harddisk" : "mdi:cloud-check-outline";
			return `<div class="backup-agent ${statusClass} is-clickable" data-backup-agent-id="${this._escape(agent.id)}" data-navigate="/config/backup/settings" role="button" tabindex="0"><ha-icon icon="${icon}"></ha-icon><div class="backup-agent-main"><strong>${this._escape(agent.name)}</strong><small>${this._escape(count)} · ${this._escape(latest)}</small></div><div class="backup-agent-side"><span>${this._escape(size)}</span><b class="backup-result-pill ${statusClass}">${this._escape(status)}</b></div></div>`;
		}).join("");
		return `<div class="backup-locations"><div class="instance-group-title">${this._t("labels.backupLocations")}</div><div class="backup-agent-list">${rows}</div></div>`;
	}

	_renderBackups() {
		const sizeEntity = this._entities.lastBackupSize;
		if (sizeEntity) setTimeout(() => this._loadBackupSizeVariation(sizeEntity), 0);
		const sizeBytes = this._dataSizeToBytes(this._state(sizeEntity));
		const sizeValue = Number.isFinite(sizeBytes) ? this._formatBytes(sizeBytes) : this._t("common.notAvailable");
		const delta = this._formatBackupSizeVariation(sizeEntity);
		const attributes = sizeEntity ? ` role="button" tabindex="0" data-more-info="${this._escape(sizeEntity)}"` : "";
		const sizeLevel = this._metricHealthLevel("backupSize");
		const sizeTile = `<div class="version-tile system-info-tile backup-size ${sizeLevel}"${attributes}><ha-icon icon="mdi:database-arrow-down"></ha-icon><span><small>${this._t("labels.backupSize")}</small><strong>${this._escape(sizeValue)}${delta ? ` · ${this._escape(delta)}` : ""}</strong></span></div>`;
		return this._renderSection("backups", "mdi:backup-restore", this._t("sections.backups"), `<div class="backup-grid"><div class="version-tile system-info-tile backup-state"${this._entities.backupStatus ? ` role="button" tabindex="0" data-more-info="${this._escape(this._entities.backupStatus)}"` : ""}><ha-icon icon="mdi:database-check"></ha-icon><span><small>${this._t("labels.backupStatus")}</small><strong>${this._escape(this._formatEntity(this._entities.backupStatus))}</strong></span></div>${sizeTile}${this._backupDateTile("mdi:history", this._t("labels.lastBackup"), this._entities.lastBackup, "past")}${this._backupDateTile("mdi:calendar-clock", this._t("labels.nextBackup"), this._entities.nextBackup, "future")}</div>${this._renderBackupLocations()}${this._renderBackupDetails()}`, this._sectionSummary("backups"));
	}

	_navigate(path) {
		if (typeof path !== "string" || !path.startsWith("/") || path.startsWith("//") || /[\\\u0000-\u001f\u007f]/.test(path)) return;
		history.pushState(null, "", path);
		window.dispatchEvent(new CustomEvent("location-changed"));
	}

	_navigateBackup(path) {
		if (typeof path !== "string" || !path.startsWith("/") || path.startsWith("//") || /[\\\u0000-\u001f\u007f]/.test(path)) return;
		window.location.assign(path);
	}

	_positionDiagnostic(button) {
		const source = button?.nextElementSibling;
		if (!source?.classList.contains("container-diagnostic-popup")) return;
		const metricTile = button.closest(".metric-diagnostic-tile");
		const popup = metricTile ? this._diagnosticPortal : source;
		if (!popup) return;
		if (metricTile) {
			popup.innerHTML = source.innerHTML;
			popup.hidden = false;
		}
		const anchor = button.getBoundingClientRect();
		const width = Math.min(popup.offsetWidth || 290, window.innerWidth - 16);
		const height = popup.offsetHeight || 70;
		const x = Math.max(8, Math.min(anchor.right - width, window.innerWidth - width - 8));
		const y = anchor.top - height - 6 >= 8 ? anchor.top - height - 6 : Math.min(anchor.bottom + 6, window.innerHeight - height - 8);
		popup.style.setProperty("--diagnostic-x", `${x}px`);
		popup.style.setProperty("--diagnostic-y", `${Math.max(8, y)}px`);
	}
	_bindContainerDiagnostics() {
		if (this._containerDiagnosticsBound) return;
		this._containerDiagnosticsBound = true;
		const controller = new AbortController();
		this._diagnosticEventsController = controller;
		const portal = this.shadowRoot.querySelector(".diagnostic-portal") || document.createElement("div");
		portal.className = "container-diagnostic-popup diagnostic-portal";
		portal.setAttribute("role", "tooltip");
		portal.hidden = true;
		if (!portal.isConnected) this.shadowRoot.append(portal);
		this._diagnosticPortal = portal;
		const close = (except = null) => {
			this.shadowRoot.querySelectorAll("[data-container-diagnostic]").forEach((item) => {
				if (item !== except) item.setAttribute("aria-expanded", "false");
			});
			if (!except?.closest(".metric-diagnostic-tile")) portal.hidden = true;
		};
		const open = (button) => {
			close(button);
			button.setAttribute("aria-expanded", "true");
			this._positionDiagnostic(button);
		};
		this.shadowRoot.addEventListener("click", (event) => {
			const button = event.target.closest?.("[data-container-diagnostic]");
			if (!button) { close(); return; }
			event.stopPropagation();
			if (button.getAttribute("aria-expanded") === "true") close();
			else open(button);
		}, { signal: controller.signal });
		this.shadowRoot.addEventListener("pointerover", (event) => {
			if (event.pointerType !== "mouse") return;
			const button = event.target.closest?.("[data-container-diagnostic]");
			if (button && !button.contains(event.relatedTarget)) open(button);
		}, { signal: controller.signal });
		this.shadowRoot.addEventListener("pointerout", (event) => {
			if (event.pointerType !== "mouse") return;
			const button = event.target.closest?.("[data-container-diagnostic]");
			if (button && !button.contains(event.relatedTarget)) close();
		}, { signal: controller.signal });
		this.shadowRoot.addEventListener("keydown", (event) => {
			if (event.key !== "Escape") return;
			this.shadowRoot.querySelectorAll('[data-container-diagnostic][aria-expanded="true"]').forEach((button) => {
				button.setAttribute("aria-expanded", "false"); button.focus();
			});
			portal.hidden = true;
		}, { signal: controller.signal });
		this._closeDiagnosticPortal = () => close();
		window.addEventListener("scroll", this._closeDiagnosticPortal, true);
		window.addEventListener("resize", this._closeDiagnosticPortal);
	}

	_bindDiagnosticTileKeyboard(root = this.shadowRoot) {
		root.querySelectorAll('.metric-diagnostic-tile > [role="button"]').forEach((tile) => {
			tile.addEventListener("keydown", (event) => {
				if (event.target !== tile || !["Enter", " "].includes(event.key)) return;
				event.preventDefault();
				tile.click();
			});
		});
	}

	_bindNavigation(root = this.shadowRoot) {
		root.querySelectorAll("[data-navigate]").forEach((element) => {
			element.addEventListener("click", (event) => {
				if (event.target.closest?.("[data-container-diagnostic]")) return;

				const path = element.dataset.navigate;
				if (element.classList.contains("backup-detail-row")) this._navigateBackup(path);
				else this._navigate(path);
			});
		});
	}

	_bindMoreInfo(root = this.shadowRoot) {
		root.querySelectorAll("[data-more-info]").forEach((button) => {
			button.addEventListener("click", () => {
				if (button.classList.contains("update-action") && button.classList.contains("pending-restart")) {
					this._navigate("/config/repairs");
					return;
				}
				const entityId = button.dataset.moreInfo;
				if (!this._isValidEntityId(entityId)) return;
				this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
			});
		});
	}

	_bindHealthDetails(root = this.shadowRoot) {
		root.querySelectorAll("[data-toggle-health]").forEach((button) => {
			button.addEventListener("click", () => {
				const details = this.shadowRoot.querySelector("[data-health-details]");
				if (!details) return;
				this._healthDetailsOpen = details.hidden;
				details.hidden = !this._healthDetailsOpen;
				button.closest(".health-panel")?.classList.toggle("expanded", this._healthDetailsOpen);
				button.setAttribute("aria-expanded", String(this._healthDetailsOpen));
				const chevron = button.querySelector(":scope > ha-icon");
				this._saveCollapsedSections();
			});
		});
	}

	_bindBackupDetails(root = this.shadowRoot) {
		root.querySelectorAll("[data-toggle-backup-details]").forEach((button) => {
			button.addEventListener("click", () => {
				this._backupDetailsOpen = !this._backupDetailsOpen;
				const list = this.shadowRoot.querySelector(".backup-details-list");
				if (list) list.hidden = !this._backupDetailsOpen;
				button.setAttribute("aria-expanded", String(this._backupDetailsOpen));
				const icon = button.querySelector(":scope > ha-icon");
				this._saveCollapsedSections();
			});
		});
	}

	_bindContainerGroups(root = this.shadowRoot) {
		root.querySelectorAll("[data-toggle-container-group]").forEach((button) => {
			button.addEventListener("click", () => {
				const key = button.dataset.toggleContainerGroup;
				if (this._containerGroupsCollapsed.has(key)) this._containerGroupsCollapsed.delete(key);
				else this._containerGroupsCollapsed.add(key);
				const collapsed = this._containerGroupsCollapsed.has(key);
				button.closest("[data-container-group]")?.classList.toggle("collapsed", collapsed);
				button.setAttribute("aria-expanded", String(!collapsed));
				this._saveCollapsedSections();
			});
		});
	}

	_bindEvents() {
		this.shadowRoot.querySelectorAll("[data-toggle-section]").forEach((button) => {
			button.addEventListener("click", () => this._toggleSection(button.dataset.toggleSection));
		});
		this._bindMoreInfo();
		this._bindNavigation();
		this._bindDiagnosticTileKeyboard();
		this._bindContainerDiagnostics();
		this._bindHealthDetails();
		this._bindBackupDetails();
		this._bindContainerGroups();
	}

	_applyCollapsedState() {
		this.shadowRoot.querySelectorAll("[data-section-id]").forEach((section) => {
			const id = section.dataset.sectionId;
			const collapsed = this._collapsed.has(id);
			section.classList.toggle("collapsed", collapsed);
			const button = section.querySelector("[data-toggle-section]");
			if (button) button.setAttribute("aria-expanded", String(!collapsed));
			const icon = section.querySelector(".section-side ha-icon");
		});
	}

	_applyContainerGroupsState() {
		this.shadowRoot.querySelectorAll("[data-container-group]").forEach((group) => {
			const key = group.dataset.containerGroup;
			const collapsed = this._containerGroupsCollapsed.has(key);
			group.classList.toggle("collapsed", collapsed);
			const button = group.querySelector("[data-toggle-container-group]");
			if (!button) return;
			button.setAttribute("aria-expanded", String(!collapsed));
		});
	}

	_toggleSection(sectionId) {
		if (this._collapsed.has(sectionId)) {
			this._collapsed.delete(sectionId);
		} else {
			this._collapsed.add(sectionId);
		}

		this._applyCollapsedState();
		this._saveCollapsedSections();
	}

	_storageKey() {
		const lovelace = this.closest("hui-card")?.closest("hui-view") || document.querySelector("hui-view");
		const viewPath = String(lovelace?.getAttribute?.("data-view-path") || window.location.pathname || "default")
			.toLowerCase()
			.replace(/[^a-z0-9/_-]+/g, "-")
			.replace(/^\/+|\/+$/g, "") || "default";
		const cards = [...document.querySelectorAll("ha-server-health-card")];
		const cardIndex = Math.max(0, cards.indexOf(this));
		return `ha-server-health-card:collapsed-sections:${viewPath}:${cardIndex}`;
	}

	_defaultCollapsedSections() {
		return new Set(["home-assistant", "system", "network", "storage", "database", "containers-apps", "updates", "backups"]);
	}

	_normalizeCollapsedSections(value) {
		const allowed = new Set(["home-assistant", "system", "storage", "network", "database", "containers-apps", "updates", "backups"]);
		const source = Array.isArray(value) ? value : [];
		return new Set(source.filter((sectionId) => allowed.has(sectionId)));
	}

	_normalizeUserPreferences(value) {
		// Backward compatible with the previous array-only user_data format and health_details_open key.
		if (Array.isArray(value)) return { collapsedSections: this._normalizeCollapsedSections(value), globalHealthOpen: false, backupDetailsOpen: false, containerGroupsCollapsed: new Set(["systems", "apps"]) };
		const source = value && typeof value === "object" ? value : {};
		const hasStoredSections = Array.isArray(source.collapsed_sections);
		return {
			collapsedSections: hasStoredSections
				? this._normalizeCollapsedSections(source.collapsed_sections)
				: this._defaultCollapsedSections(),
			globalHealthOpen: source.global_health_open === true || source.health_details_open === true,
			backupDetailsOpen: source.backup_details_open === true,
			containerGroupsCollapsed: new Set(Array.isArray(source.container_groups_collapsed) ? source.container_groups_collapsed.filter((key) => ["systems", "apps"].includes(key)) : ["systems", "apps"]),
		};
	}

	_applyBackupDetailsState() {
		const list = this.shadowRoot.querySelector(".backup-details-list");
		const button = this.shadowRoot.querySelector("[data-toggle-backup-details]");
		if (list) list.hidden = !this._backupDetailsOpen;
		if (button) {
			button.setAttribute("aria-expanded", String(this._backupDetailsOpen));
		}
	}

	_applyHealthDetailsState() {
		const details = this.shadowRoot.querySelector("[data-health-details]");
		const button = this.shadowRoot.querySelector("[data-toggle-health]");
		if (details) details.hidden = !this._healthDetailsOpen;
		const open = Boolean(details && this._healthDetailsOpen);
		button?.closest(".health-panel")?.classList.toggle("expanded", open);
		if (button) {
			button.setAttribute("aria-expanded", String(open));
		}
	}

	async _ensureCollapsedSectionsStorage() {
		if (!this._hass?.connection || !this._config || this._collapsedLoading) return;
		const key = this._storageKey();
		if (key === this._collapsedStorageKey && this._collapsedLoaded) return;
		this._collapsedLoading = true;
		if (typeof this._unsubscribeCollapsed === "function") this._unsubscribeCollapsed();
		this._unsubscribeCollapsed = null;
		this._collapsedStorageKey = key;
		try {
			const response = await this._hass.connection.sendMessagePromise({ type: "frontend/get_user_data", key });
			const preferences = this._normalizeUserPreferences(response?.value ?? response);
			this._collapsed = preferences.collapsedSections;
			this._healthDetailsOpen = preferences.globalHealthOpen;
			this._backupDetailsOpen = preferences.backupDetailsOpen;
			this._containerGroupsCollapsed = preferences.containerGroupsCollapsed;
			this._collapsedLoaded = true;
			this._applyCollapsedState();
			this._applyHealthDetailsState();
			this._applyBackupDetailsState();
			this._applyContainerGroupsState();
			this._unsubscribeCollapsed = await this._hass.connection.subscribeMessage((message) => {
				const next = this._normalizeUserPreferences(message?.value ?? message);
				const current = JSON.stringify({ collapsed: [...this._collapsed].sort(), health: this._healthDetailsOpen, backupDetails: this._backupDetailsOpen, containerGroups: [...this._containerGroupsCollapsed].sort() });
				const incoming = JSON.stringify({ collapsed: [...next.collapsedSections].sort(), health: next.globalHealthOpen, backupDetails: next.backupDetailsOpen, containerGroups: [...next.containerGroupsCollapsed].sort() });
				if (current === incoming) return;
				this._collapsed = next.collapsedSections;
				this._healthDetailsOpen = next.globalHealthOpen;
				this._backupDetailsOpen = next.backupDetailsOpen;
				this._containerGroupsCollapsed = next.containerGroupsCollapsed;
				this._applyCollapsedState();
				this._applyHealthDetailsState();
				this._applyBackupDetailsState();
				this._applyContainerGroupsState();
			}, { type: "frontend/subscribe_user_data", key });
		} catch (error) {
			console.warn("[ha-server-health-card] Unable to load collapsible section preferences", error);
			this._collapsedLoaded = true;
		} finally {
			this._collapsedLoading = false;
		}
	}

	async _saveCollapsedSections() {
		if (!this._hass?.connection) return;
		if (!this._collapsedStorageKey) await this._ensureCollapsedSectionsStorage();
		if (!this._collapsedStorageKey) return;
		try {
			await this._hass.connection.sendMessagePromise({
				type: "frontend/set_user_data",
				key: this._collapsedStorageKey,
				value: {
					collapsed_sections: [...this._collapsed],
					global_health_open: this._healthDetailsOpen,
					health_details_open: this._healthDetailsOpen,
					backup_details_open: this._backupDetailsOpen,
					container_groups_collapsed: [...this._containerGroupsCollapsed],
				},
			});
		} catch (error) {
			console.warn("[ha-server-health-card] Unable to save collapsible section preferences", error);
		}
	}

	connectedCallback() {
		this._syncLanguage();
		this._syncBackupUploadSubscription();
		this._syncAppBackupService();
		this._startContainersAppsRefresh();
		this._startMonitoredAppsRefresh();
		this._loadMarketplaceRestartRepairs();
		if (this._marketplaceRepairsTimer) clearInterval(this._marketplaceRepairsTimer);
		this._marketplaceRepairsTimer = setInterval(() => this._loadMarketplaceRestartRepairs(), 30000);
		if (this._diagnosticEventsController === null && this.shadowRoot.querySelector("ha-card")) {
			this._bindContainerDiagnostics();
		}
	}

	disconnectedCallback() {
		this._stopBackupUploadSubscription();
		this._stopAppBackupService();
		if (this._marketplaceRepairsTimer) clearInterval(this._marketplaceRepairsTimer);
		this._marketplaceRepairsTimer = null;
		if (this._marketplaceGraceTimer) clearTimeout(this._marketplaceGraceTimer);
		this._marketplaceGraceTimer = null;
		this._recentMarketplaceUpdates.clear();
		this._previousUpdateStates.clear();
		this._marketplaceRepairsConnection = null;
		this._marketplaceRepairsLoadedAt = 0;
		this._marketplaceRestartDomains.clear();
		if (typeof this._unsubscribeCollapsed === "function") this._unsubscribeCollapsed();
		this._unsubscribeCollapsed = null;
		if (this._containersAppsRefreshTimer) clearInterval(this._containersAppsRefreshTimer);
		this._containersAppsRefreshTimer = null;
		if (this._monitoredAppsTimer) clearInterval(this._monitoredAppsTimer);
		this._monitoredAppsTimer = null;
		if (this._closeDiagnosticPortal) {
			window.removeEventListener("scroll", this._closeDiagnosticPortal, true);
			window.removeEventListener("resize", this._closeDiagnosticPortal);
			this._closeDiagnosticPortal = null;
		}
		this._diagnosticEventsController?.abort();
		this._diagnosticEventsController = null;
		this._containerDiagnosticsBound = false;
	}

	_escape(value) { return escapeHtml(value); }

	_styles() {
		return `
			:host { overflow-anchor:none; --blue:var(--primary-color,#039be5); --purple:#7857d8; --green:var(--success-color,#23a86b); --orange:var(--warning-color,#f59b23); --red:var(--error-color,#e34d59); --ha-server-tile-background:color-mix(in srgb,var(--primary-text-color) 5%,var(--ha-card-background,var(--card-background-color,#ffffff))); --sh-font-title:20px; --sh-font-section:16px; --sh-font-body:14px; --sh-font-small:12px; --sh-weight-regular:400; --sh-weight-medium:500; display:block; font-family:var(--ha-card-header-font-family,inherit); }
			ha-card { overflow:hidden; overflow-anchor:none; } ha-card:has(.container-diagnostic-toggle[aria-expanded="true"]) { overflow:visible; }
			.shell { padding:12px; }
			.loading { padding:24px; text-align:center; }
			.hero { padding:2px 2px 10px; } .hero.pill-only { display:none; } .hero.pill-only + .health-status { margin-top:0; }
			.hero-row { display:grid; grid-template-columns:42px minmax(0,1fr); gap:10px; align-items:center; } .hero-row.without-icon { grid-template-columns:minmax(0,1fr); } .hero.header-compact .hero-row { grid-template-columns:minmax(0,1fr); } .hero.header-compact .hero-row:not(.without-icon) { grid-template-columns:42px minmax(0,1fr); }
			.hero-icon { display:grid; place-items:center; width:42px; height:42px; border-radius:12px; color:#fff; background:linear-gradient(145deg,color-mix(in srgb,var(--blue) 70%,white),var(--blue)); }
			.hero-icon ha-icon { --mdc-icon-size:27px; }
			.hero-copy { min-width:0; }
			.hero-copy h2 { margin:0; font-size:var(--sh-font-title); font-weight:var(--sh-weight-medium); line-height:1.2; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
			.hero-copy span { display:block; margin-top:2px; color:var(--secondary-text-color); font-size:var(--sh-font-small); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
			.health-panel { overflow:hidden; margin:0 0 10px; border:1px solid color-mix(in srgb,currentColor 35%,var(--divider-color)); border-radius:10px; color:inherit; background:color-mix(in srgb,currentColor 5%,transparent); transition:border-color .18s ease,background-color .18s ease; }
			.health-panel:hover { background:color-mix(in srgb,currentColor 8%,transparent); }
			.health-status { display:grid; grid-template-columns:auto minmax(0,1fr) auto; align-items:center; gap:9px; width:100%; box-sizing:border-box; margin:0; padding:8px 10px; border:0; color:inherit; background:transparent; font:inherit; text-align:left; cursor:pointer; }
			.health-status-main { display:inline-flex; align-items:center; gap:6px; min-width:0; } .health-status-main i { width:6px; height:6px; flex:0 0 auto; border-radius:50%; background:currentColor; } .health-status-main strong { font-size:var(--sh-font-body); font-weight:var(--sh-weight-medium); } .health-status-count { overflow:hidden; color:var(--secondary-text-color); font-size:var(--sh-font-small); text-overflow:ellipsis; white-space:nowrap; } .health-status > ha-icon { --mdc-icon-size:16px; }
			.healthy { color:var(--green); } .warning { color:var(--orange); } .critical { color:var(--red); } .info { color:var(--blue); }
			.health-panel.healthy { background:color-mix(in srgb,var(--green) 5%,transparent); } .health-panel.warning { background:color-mix(in srgb,var(--orange) 6%,transparent); } .health-panel.critical { background:color-mix(in srgb,var(--red) 6%,transparent); }
			.health-details { display:grid; gap:0; margin:0 10px 8px; padding:2px 0 0; border-top:1px solid color-mix(in srgb,currentColor 28%,var(--divider-color)); } .health-details[hidden] { display:none; } .health-issue { display:grid; grid-template-columns:6px minmax(0,1fr) auto; align-items:center; gap:7px; padding:7px 2px; border-bottom:1px solid var(--divider-color); font-size:var(--sh-font-body); } .health-issue:last-child { border-bottom:0; } .health-issue i { width:6px; height:6px; border-radius:50%; background:currentColor; } .health-issue span { color:var(--primary-text-color); } .health-issue strong { color:currentColor; font-size:var(--sh-font-body); font-weight:var(--sh-weight-medium); white-space:nowrap; }

			.section-head .section-side > ha-icon, .containers-group-head > ha-icon, .backup-details-head > ha-icon:last-child, .health-status > ha-icon { transition:transform 200ms ease; transform:rotate(0deg); transform-origin:center; }
			.section-head[aria-expanded="true"] .section-side > ha-icon, .containers-group-head[aria-expanded="true"] > ha-icon, .backup-details-head[aria-expanded="true"] > ha-icon:last-child, .health-status[aria-expanded="true"] > ha-icon { transform:rotate(180deg); }
			@media (prefers-reduced-motion:reduce) { .section-head .section-side > ha-icon, .containers-group-head > ha-icon, .backup-details-head > ha-icon:last-child, .health-status > ha-icon { transition:none; } }
			.section { border-top:1px solid var(--divider-color); }
			.shell.no-header-content > .section:first-of-type { border-top:0; }
			.section-head { display:flex; align-items:center; justify-content:space-between; width:100%; padding:9px 2px 7px; border:0; color:var(--primary-text-color); background:transparent; font:inherit; cursor:pointer; }
			.section-title,.section-side { display:flex; align-items:center; gap:7px; } .section-title { font-size:var(--sh-font-section); font-weight:var(--sh-weight-medium); } .section-side { min-width:0; } .section-summary { display:none; align-items:center; gap:9px; min-width:0; white-space:nowrap; } .section.collapsed .section-summary { display:flex; } .section-summary-item { display:inline-flex; align-items:baseline; gap:3px; color:var(--primary-text-color); font-size:10px; font-weight:600; } .section-summary-item:not(:last-child)::after { content:"·"; margin-left:6px; color:var(--divider-color); font-weight:400; } .section-summary-item b { color:var(--secondary-text-color); font-size:9px; font-weight:400; } .section-summary-item.warning,.section-summary-item.warning b { color:var(--orange); } .section-summary-item.critical,.section-summary-item.critical b { color:var(--red); } .backup-section-summary { gap:0; } .backup-summary-size { display:inline-flex; align-items:center; color:var(--primary-text-color); font-size:10px; font-weight:600; white-space:nowrap; } .backup-summary-size.warning { color:var(--orange); } .backup-summary-size.critical { color:var(--red); } .backup-summary-size::after { content:"·"; margin:0 7px; color:var(--divider-color); font-weight:400; } .backup-result-pill { color:inherit; } .backup-result-pill.ok { color:var(--green); background:color-mix(in srgb,var(--green) 14%,transparent); } .backup-result-pill.failed { color:var(--red); background:color-mix(in srgb,var(--red) 14%,transparent); } .backup-result-pill.in-progress { color:var(--blue); background:color-mix(in srgb,var(--blue) 14%,transparent); } .backup-result-pill.uploading { color:var(--blue); background:color-mix(in srgb,var(--blue) 14%,transparent); } .backup-result-pill.unknown { color:var(--secondary-text-color); background:color-mix(in srgb,var(--secondary-text-color) 12%,transparent); } .network-section-summary { gap:10px; overflow:hidden; } .network-summary-interface { display:inline-flex; align-items:baseline; gap:5px; min-width:0; font-size:9px; white-space:nowrap; } .network-summary-interface:not(:last-child)::after { content:"·"; margin-left:5px; color:var(--divider-color); } .network-summary-interface b { color:var(--secondary-text-color); font-size:9px; font-weight:400; } .network-summary-download,.network-summary-upload { display:inline-flex; align-items:baseline; gap:3px; min-width:0; } .network-summary-download i,.network-summary-upload i { color:var(--secondary-text-color); font-style:normal; font-size:9px; font-weight:400; } .network-summary-download strong,.network-summary-upload strong { color:var(--primary-text-color); font-size:10px; font-weight:600; } .section-title ha-icon { color:var(--primary-color); --mdc-icon-size:19px; }
			.section-body { padding:0 0 8px; } .section.collapsed .section-body { display:none; }
			.system-metric-group + .system-metric-group { margin-top:10px; } .system-metric-group > .instance-group-title { margin-bottom:6px; } .resource-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:7px; } .core-resource-grid { grid-template-columns:repeat(3,minmax(0,1fr)); } .supervisor-resource-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
			.resource { min-width:0; padding:9px; border-radius:10px; background:var(--ha-server-tile-background); }
			.resource-label { display:flex; align-items:center; gap:5px; color:var(--secondary-text-color); font-size:10px; font-weight:700; } .resource-label ha-icon { --mdc-icon-size:17px; }
			.resource-value { margin-top:6px; color:var(--primary-text-color); font-size:20px; font-weight:700; line-height:1; } .resource-value small { margin-left:2px; font-size:11px; }
			.meter { height:5px; margin-top:8px; overflow:hidden; border-radius:999px; background:var(--divider-color); } .meter span { display:block; height:100%; border-radius:inherit; background:currentColor; }
			.blue { --mini-color:var(--blue); } .purple { --mini-color:var(--purple); } .dusty-pink { --mini-color:#D8A7B1; } .orange { --mini-color:var(--orange); } .green { --mini-color:var(--green); }
			.mini-graph { position:relative; display:grid; grid-template-columns:20px minmax(0,1fr); grid-template-rows:11px 17px; align-items:start; column-gap:6px; row-gap:2px; min-width:0; min-height:58px; padding:8px 9px 7px; overflow:hidden; border:1px solid var(--divider-color); border-radius:12px; color:var(--primary-text-color); background:var(--ha-server-tile-background); font:inherit; text-align:left; cursor:pointer; }
			.mini-graph.warning { border-color:var(--orange); }
			.mini-graph.critical { border-color:var(--red); }
			.mini-graph svg { position:absolute; z-index:0; left:0; right:0; bottom:0; width:100%; height:27px; pointer-events:none; }
			.mini-area { opacity:.10; stroke:none; fill:var(--mini-color,var(--blue)); } .mini-line { fill:none; opacity:.72; stroke:var(--mini-color,var(--blue)); stroke-width:1; vector-effect:non-scaling-stroke; }
			.mini-graph > ha-icon { position:relative; z-index:1; grid-column:1; grid-row:1 / 3; align-self:start; width:20px; --mdc-icon-size:18px; color:var(--mini-color,var(--blue)); }
			.mini-graph > span:not(.diagnostic-value-line) { position:relative; z-index:1; display:contents; }
			.mini-graph small { grid-column:2; grid-row:1; align-self:start; overflow:hidden; color:var(--secondary-text-color); font-size:var(--sh-font-small); line-height:1.1; text-overflow:ellipsis; white-space:nowrap; }
			.mini-graph strong { grid-column:2; grid-row:2; align-self:start; margin-top:0; overflow:hidden; color:var(--primary-text-color); font-family:inherit; font-size:var(--sh-font-body); font-weight:var(--sh-weight-medium); line-height:1.2; text-overflow:ellipsis; white-space:nowrap; }
			.metric-variation { position:relative; z-index:1; grid-column:2; display:block; margin-top:1px; overflow:hidden; color:var(--secondary-text-color); font-size:var(--sh-font-small); font-weight:400; line-height:1.1; text-overflow:ellipsis; white-space:nowrap; cursor:inherit; } .metric-variation[title] { cursor:help; } .mini-graph:has(.metric-variation) { min-height:68px; grid-template-rows:11px 17px 11px; } .mini-graph:has(.metric-variation) .metric-variation { grid-row:3; } .version-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:7px; }
			.system-info-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:7px; margin-top:7px; }
			.version-tile { display:grid; grid-template-columns:22px minmax(0,1fr); align-items:center; gap:7px; min-width:0; padding:9px; border:1px solid var(--divider-color); border-radius:10px; color:var(--primary-text-color); background:var(--ha-server-tile-background); font:inherit; text-align:left; cursor:pointer; }
			.version-tile ha-icon { color:var(--primary-color); --mdc-icon-size:20px; } .version-tile span,.version-tile small,.version-tile strong,.version-tile em { display:block; min-width:0; }
			.version-tile small { overflow:hidden; color:var(--secondary-text-color); font-size:var(--sh-font-small); line-height:1.1; text-overflow:ellipsis; white-space:nowrap; } .version-tile strong { margin-top:2px; overflow:hidden; font-size:var(--sh-font-body); font-weight:var(--sh-weight-medium); line-height:1.15; text-overflow:ellipsis; white-space:nowrap; } .version-tile em { margin-top:3px; overflow:hidden; color:var(--green); font-size:var(--sh-font-small); font-style:normal; line-height:1.15; text-overflow:ellipsis; white-space:nowrap; }
			.version-tile.has-update { border-color:var(--orange); } .version-tile.has-update ha-icon,.version-tile.has-update em { color:var(--orange); } .installation-tile { cursor:default; }
			.instance-group { margin-top:8px; padding:9px 10px 10px; border:1px solid var(--divider-color); border-radius:9px; background:var(--ha-server-tile-background); } .instance-group-title { margin:0 0 8px; color:var(--secondary-text-color); font-size:var(--sh-font-small); font-weight:var(--sh-weight-medium); line-height:1.2; text-transform:uppercase; letter-spacing:.04em; } .instance-summary { display:grid; gap:10px 14px; } .configuration-summary { grid-template-columns:repeat(var(--configuration-columns,5),minmax(0,1fr)); } .entities-summary { grid-template-columns:repeat(4,minmax(0,1fr)); } .automation-summary { grid-template-columns:repeat(var(--automation-columns,4),minmax(0,1fr)); }
			.automation-stat-wrap { position:relative; min-width:0; } .automation-stat-wrap > .instance-stat { width:100%; } .automation-stat-wrap .automation-diagnostic { position:absolute; top:0; left:calc(2ch + 3px); margin-left:0; transform:none; } .automation-diagnostic .container-diagnostic-toggle ha-icon { --mdc-icon-size:15px; transform:translateY(-3px); } .automation-diagnostic .container-diagnostic-popup span { display:block; line-height:1.6; }
			.instance-stat { display:flex; flex-direction:column; min-width:0; padding:0; border:0; color:inherit; background:transparent; font:inherit; text-align:left; cursor:default; } .instance-stat.is-clickable { cursor:pointer; } .instance-stat.is-clickable:hover strong,.instance-stat.is-clickable:focus-visible strong { color:var(--primary-color); } .instance-stat.is-clickable:focus-visible { outline:1px solid var(--primary-color); outline-offset:3px; border-radius:4px; } .instance-stat strong { color:var(--primary-text-color); font-size:var(--sh-font-body); font-weight:var(--sh-weight-medium); line-height:1.2; } .instance-stat small { margin-top:2px; overflow:hidden; color:var(--secondary-text-color); font-size:var(--sh-font-small); line-height:1.2; text-overflow:ellipsis; white-space:nowrap; } .instance-stat-detail { margin-top:2px; color:var(--secondary-text-color); font-size:10px; font-style:normal; line-height:1.15; white-space:nowrap; } .instance-stat.warning strong,.instance-stat.warning small { color:var(--orange); }
			.system-info-tile strong { white-space:normal; overflow-wrap:anywhere; } .optional-integration-tile.is-missing ha-icon,.optional-integration-tile.is-missing strong,.mini-graph.is-missing ha-icon,.mini-graph.is-missing strong { color:var(--secondary-text-color); }
			.network-interfaces { display:grid; gap:9px; } .network-interface + .network-interface { padding-top:9px; border-top:1px solid var(--divider-color); } .info-grid,.traffic-grid,.health-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:6px; margin-top:7px; }
			.info,.traffic,.health-item { display:flex; align-items:center; gap:8px; min-width:0; padding:9px; border-radius:9px; background:var(--ha-server-tile-background); }
			.info ha-icon,.traffic ha-icon,.health-item ha-icon { flex:0 0 auto; --mdc-icon-size:21px; } .info div,.traffic div,.health-item div { min-width:0; } .info span,.traffic span,.health-item span { display:block; color:var(--secondary-text-color); font-size:9px; } .info strong,.traffic strong,.health-item strong { display:block; margin-top:2px; color:var(--primary-text-color); font-size:12px; overflow:hidden; text-overflow:ellipsis; }
			.info.ipv4 { overflow:visible; } .info.ipv4 > div { flex:1 1 0; min-width:0; overflow:visible; } .info.ipv4 strong { display:block; width:max-content; max-width:none; overflow:visible; text-overflow:clip; white-space:nowrap; font-size:12px; line-height:1.2; }
			.disk { display:grid; grid-template-columns:minmax(0,1fr) auto; gap:6px 10px; padding:10px; border-radius:10px; background:var(--ha-server-tile-background); } .disk small { display:block; margin-top:2px; color:var(--secondary-text-color); font-size:9px; overflow:hidden; text-overflow:ellipsis; } .disk .meter { grid-column:1/-1; margin-top:0; }
			.subsection-panel { overflow:hidden; padding:9px 10px; border:1px solid var(--divider-color); border-radius:10px; background:var(--ha-server-tile-background); }
			.updates { display:grid; gap:12px; padding-bottom:0; } .update-group { display:grid; gap:3px; } .update-group:not(:last-child) .update-row:last-child { margin-bottom:-12px; padding-bottom:19px; } .update-group:last-child .update-row:last-child { margin-bottom:-9px; padding-bottom:16px; } .update-group + .update-group { padding-top:10px; border-top:1px solid var(--divider-color); } .update-group-head { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:0 2px 3px; } .update-group-head strong { color:var(--secondary-text-color); font-size:9px; font-weight:700; letter-spacing:.04em; text-transform:uppercase; } .update-group-head span { display:inline-flex; align-items:center; justify-content:center; box-sizing:border-box; min-width:18px; height:18px; padding:0 5px; border-radius:999px; color:var(--secondary-text-color); background:color-mix(in srgb,var(--secondary-text-color) 11%,transparent); font-size:9px; font-weight:600; } .update-group-list { display:grid; } .update-row { display:grid; grid-template-columns:minmax(0,1fr) auto; align-items:center; gap:8px; margin-inline:-10px; padding:7px 12px; border-bottom:1px solid var(--divider-color); } .update-row:hover,.update-row:focus-within { background:color-mix(in srgb,var(--primary-color) 6%,transparent); } .update-row:last-child { border-bottom:0; } .update-info { display:grid; grid-template-columns:22px minmax(0,1fr); align-items:center; gap:8px; min-width:0; padding:0; border:0; color:var(--primary-text-color); background:transparent; font:inherit; text-align:left; cursor:pointer; } .update-info > ha-icon { color:var(--secondary-text-color); --mdc-icon-size:20px; } .update-picture { width:20px; height:20px; object-fit:contain; border-radius:4px; } .update-info strong,.update-info small { display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; } .update-info strong { font-size:11px; } .update-info small { margin-top:4px; color:var(--secondary-text-color); font-size:10px; line-height:1.4; } .update-meta { display:flex !important; align-items:center; gap:10px; min-width:0; } .update-type,.update-version { display:inline-flex; align-items:center; gap:5px; min-width:0; } .update-type { flex:0 0 auto; color:var(--secondary-text-color); font-size:10px; font-weight:500; } .update-type ha-icon { --mdc-icon-size:13px; } .update-version { overflow:hidden; color:var(--primary-text-color); font-size:11px; } .update-version b { font-weight:600; white-space:nowrap; } .update-version b:last-child { font-weight:700; } .update-version ha-icon { flex:0 0 auto; color:var(--secondary-text-color); --mdc-icon-size:16px; } .update-row.pending-restart .update-version ha-icon,.update-row.pending-restart .update-version b:last-child { display:none; } .update-action { display:inline-flex; align-items:center; justify-content:center; gap:5px; min-width:58px; padding:5px 9px; border:0; border-radius:10px; color:var(--primary-color); background:color-mix(in srgb,var(--primary-color) 14%,transparent); font:inherit; font-size:10px; font-weight:700; cursor:pointer; } .update-action ha-icon { --mdc-icon-size:16px; width:16px; height:16px; flex:0 0 16px; } .update-action:not(.pending-restart) ha-icon { transform:translateY(-1px); } .update-action:hover { background:color-mix(in srgb,var(--primary-color) 22%,transparent); } .update-action.pending-restart { color:var(--orange); background:color-mix(in srgb,var(--orange) 14%,transparent); }
			.badge,.backup-result-pill { display:inline-flex; align-items:center; justify-content:center; box-sizing:border-box; min-width:18px; min-height:18px; padding:2px 5px; border-radius:999px; font-size:10px; font-weight:400; line-height:14px; text-align:center; white-space:nowrap; } .badge { color:var(--blue); background:color-mix(in srgb,var(--blue) 12%,transparent); }
			.update-badge.healthy { color:var(--green); background:color-mix(in srgb,var(--green) 14%,transparent); } .update-badge.warning { color:var(--orange); background:color-mix(in srgb,var(--orange) 14%,transparent); } .update-badge.critical { color:var(--red); background:color-mix(in srgb,var(--red) 14%,transparent); }
			.database-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); align-items:stretch; gap:6px; } .database-grid .database-growth-tile { box-sizing:border-box; min-height:58px; height:58px; } .database-growth-tile > ha-icon { color:var(--primary-color); } .database-static-tile { cursor:default; } .database-static-tile[data-more-info] { cursor:pointer; }
			.storage-list { display:grid; gap:5px; }
			.storage-volume.storage-lifetime[title] { cursor:help; } .storage-volume.storage-lifetime { border-top:0; border-bottom:0; padding-top:8px; }
			.storage-volume.storage-lifetime .storage-meter i { background:var(--green); }
			.storage-volume.storage-lifetime.warning .storage-meter i { background:var(--orange); }
			.storage-volume.storage-lifetime.critical .storage-meter i { background:var(--red); }
			.storage-volume { display:grid; gap:7px; width:100%; padding:8px 3px 9px; border:0; border-bottom:1px solid var(--divider-color); color:var(--primary-text-color); background:transparent; font:inherit; text-align:left; cursor:pointer; } .storage-volume:last-child { border-bottom:0; }
			.storage-volume-head { display:grid; grid-template-columns:20px minmax(80px,1fr) auto auto; align-items:center; gap:8px; }
			.storage-volume-head ha-icon { color:var(--secondary-text-color); --mdc-icon-size:18px; }
			.storage-volume-head strong { overflow:hidden; color:var(--primary-text-color); font-size:var(--sh-font-body); font-weight:var(--sh-weight-medium); line-height:1.3; text-overflow:ellipsis; white-space:nowrap; }
			.storage-detail { color:var(--secondary-text-color); font-size:var(--sh-font-small); line-height:1.3; white-space:nowrap; }
			.storage-percent { min-width:32px; color:var(--primary-text-color); font-size:var(--sh-font-body); font-weight:var(--sh-weight-medium); line-height:1.3; text-align:right; white-space:nowrap; }
			.storage-meter { height:5px; overflow:hidden; border-radius:999px; background:var(--divider-color); } .storage-meter i { display:block; height:100%; border-radius:inherit; background:var(--green); }
			.storage-volume.warning .storage-meter i { background:var(--orange); } .storage-volume.warning .storage-percent { color:var(--orange); }
			.storage-volume.critical .storage-meter i { background:var(--red); } .storage-volume.critical .storage-percent { color:var(--red); }
			.empty { display:flex; justify-content:center; align-items:center; gap:6px; padding:12px; color:var(--green); font-size:11px; }
			.containers-apps { display:grid; gap:9px; } .containers-group { overflow:hidden; border:1px solid var(--divider-color); border-radius:10px; background:var(--ha-server-tile-background); } .containers-group-head { display:grid; grid-template-columns:minmax(0,1fr) auto 18px; align-items:center; gap:7px; width:100%; padding:8px 10px; border:0; border-bottom:1px solid var(--divider-color); color:var(--primary-text-color); background:transparent; font:inherit; text-align:left; cursor:pointer; } .containers-group.collapsed .containers-group-head { border-bottom:0; } .containers-group-head strong { color:var(--secondary-text-color); font-size:var(--sh-font-small); font-weight:var(--sh-weight-medium); text-transform:uppercase; letter-spacing:.04em; } .containers-group-head span,.containers-summary { color:var(--primary-text-color); font-size:10px; font-weight:600; white-space:nowrap; } .containers-group-head ha-icon { color:var(--secondary-text-color); --mdc-icon-size:17px; } .container-list { display:grid; } .containers-group.collapsed .container-list { display:none; } .container-row { display:grid; grid-template-columns:34px minmax(0,1fr) auto; grid-template-areas:"icon main status" "icon stats stats"; align-items:center; gap:4px 9px; min-width:0; padding:8px 10px; border-bottom:1px solid var(--divider-color); } .containers-group[data-container-group="apps"] .container-row.is-clickable { cursor:pointer; } .containers-group[data-container-group="apps"] .container-row.is-clickable:hover,.containers-group[data-container-group="apps"] .container-row.is-clickable:focus-visible { background:color-mix(in srgb,var(--primary-color) 6%,transparent); } .containers-group[data-container-group="apps"] .container-row.is-clickable:focus-visible { outline:1px solid var(--primary-color); outline-offset:-1px; } .container-row:last-child { border-bottom:0; } .container-icon { grid-area:icon; display:grid; place-items:center; width:30px; height:30px; overflow:hidden; border-radius:50%; color:var(--container-icon-color,var(--secondary-text-color)); background:color-mix(in srgb,var(--container-icon-color,var(--secondary-text-color)) 12%,transparent); } .container-icon ha-icon { --mdc-icon-size:17px; color:inherit; } .container-icon img { width:20px; height:20px; object-fit:contain; } .containers-group[data-container-group="apps"] .container-icon { background:transparent; border-radius:0; } .containers-group[data-container-group="apps"] .container-icon img { width:25px; height:25px; } .container-main { grid-area:main; min-width:0; } .container-name-line { display:flex; align-items:center; gap:6px; min-width:0; } .container-name-line > strong { min-width:0; flex:0 1 auto; } .container-main strong,.container-main small { display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; } .container-main strong { color:var(--primary-text-color); font-size:var(--sh-font-body); font-weight:var(--sh-weight-medium); } .container-main small { margin-top:2px; color:var(--secondary-text-color); font-size:10px; } .container-update-badge { display:inline-flex; align-items:center; gap:3px; flex:0 0 auto; color:var(--orange); background:transparent; font-size:10px; font-weight:600; white-space:nowrap; } .container-update-badge[title] { cursor:help; } .container-update-badge ha-icon { --mdc-icon-size:16px; color:inherit; transform:translateY(-1px); } .container-update-badge span { color:inherit; font-size:inherit; font-weight:inherit; } .container-status { grid-area:status; display:inline-flex; align-items:center; gap:4px; justify-self:end; margin:0; padding:2px 6px; border-radius:999px; color:var(--green); background:color-mix(in srgb,var(--green) 13%,transparent); font-size:10px; font-weight:500; white-space:nowrap; } .container-status ha-icon { flex:0 0 auto; --mdc-icon-size:12px; } .container-row.stopped .container-status { color:var(--secondary-text-color); background:color-mix(in srgb,var(--secondary-text-color) 10%,transparent); } .container-stats { grid-area:stats; min-width:0; } .container-stats strong { display:inline-block; vertical-align:middle; overflow:hidden; color:var(--primary-text-color); font-size:10px; font-weight:600; line-height:1.25; text-overflow:ellipsis; white-space:nowrap; } .container-row.warning .container-stats strong { color:var(--orange); } .container-row.critical .container-stats strong { color:var(--red); }
			[data-section-id="system"] .mini-graph.is-missing, [data-section-id="system"] .optional-integration-tile.is-missing { cursor:pointer; }
			[data-section-id="network"] .mini-graph.is-missing { cursor:pointer; }
			.metric-diagnostic-tile.is-unavailable > .mini-graph,.metric-diagnostic-tile.is-unavailable > .version-tile { border-color:var(--divider-color); }
			.metric-diagnostic-tile.is-unavailable > .mini-graph > ha-icon,.metric-diagnostic-tile.is-unavailable > .mini-graph strong,.metric-diagnostic-tile.is-unavailable > .version-tile > ha-icon,.metric-diagnostic-tile.is-unavailable > .version-tile strong { color:var(--secondary-text-color); }
			.metric-diagnostic-tile { position:relative; min-width:0; }
			.metric-diagnostic-tile.is-unavailable > .storage-volume strong,
			.metric-diagnostic-tile.is-unavailable > .storage-volume .storage-percent,
			.metric-diagnostic-tile.is-unavailable > .storage-volume .storage-volume-head > ha-icon { color:var(--secondary-text-color); }
			.diagnostic-value-line { display:inline-flex; align-items:center; gap:3px; min-width:0; max-width:100%; white-space:nowrap; }
			.diagnostic-value-line > strong { min-width:0; overflow:hidden; text-overflow:ellipsis; }
			.diagnostic-value-line > .container-diagnostic-wrap { flex:0 0 auto; margin:0; transform: translateY(-2px); }
			.diagnostic-value-line .container-diagnostic-toggle { width:16px; height:16px; }
			.diagnostic-value-line .container-diagnostic-toggle ha-icon { --mdc-icon-size:13px; }
			.mini-graph .diagnostic-value-line { grid-column:2; grid-row:2; position:relative; z-index:2; align-self:start; }
			.version-tile .diagnostic-value-line { display:inline-flex; }
			.storage-diagnostic-value { justify-self:end; }
			.storage-diagnostic-value .storage-percent { min-width:0; }
			.metric-diagnostic-tile > .mini-graph,.metric-diagnostic-tile > .version-tile,.metric-diagnostic-tile > .storage-volume { width:100%; height:100%; box-sizing:border-box; }
			.storage-list:has(.container-diagnostic-toggle) { overflow:visible; }
			.container-diagnostic-wrap { position:relative; display:inline-flex; align-items:center; margin-left:4px; vertical-align:middle; transform: translateY(-2px);}
			.container-diagnostic-toggle { display:inline-flex; align-items:center; justify-content:center; width:20px; height:20px; padding:0; border:0; background:transparent; color:var(--secondary-text-color); cursor:help; }
			.instance-stat.is-static[title], .metric-variation[title], .container-update-badge[title] { cursor:help; }
			.container-diagnostic-toggle ha-icon { --mdc-icon-size:15px; }
			.container-diagnostic-toggle:focus-visible { outline:1px solid var(--primary-color); border-radius:4px; }
			.container-diagnostic-popup { display:none; position:absolute; z-index:20; left:0; bottom:calc(100% + 5px); width:max-content; max-width:min(290px,75vw); padding:9px; border:1px solid var(--divider-color); border-radius:7px; background:var(--ha-card-background,var(--card-background-color)); color:var(--primary-text-color); box-shadow:0 3px 12px rgba(0, 0, 0, 0.25); font-size:11px; font-weight:400; line-height:1.5; white-space:normal; }
			.metric-diagnostic-tile .container-diagnostic-popup { display:none !important; }
			.diagnostic-portal { position:fixed; z-index:9999; left:var(--diagnostic-x,8px); top:var(--diagnostic-y,8px); bottom:auto; display:block; width:max-content; max-width:min(290px,calc(100vw - 16px)); box-sizing:border-box; pointer-events:none; }
			.diagnostic-portal[hidden] { display:none; }
			.container-diagnostic-popup b,.container-diagnostic-popup span,.container-diagnostic-popup small { display:block; white-space:normal; }
			.container-diagnostic-popup small { margin-top:5px; color:var(--secondary-text-color); }
			.container-diagnostic-toggle[aria-expanded="true"] + .container-diagnostic-popup { display:block; }
			.containers-group:has(.container-diagnostic-toggle) { overflow:visible; }
			.backup-grid { display:grid; grid-template-columns:1fr 1fr; gap:6px; }
			.backup-locations { margin-top:9px; padding:9px 10px 4px; border:1px solid var(--divider-color); border-radius:10px; background:var(--ha-server-tile-background); }
			.backup-agent-list { display:grid; }
			.backup-agent { display:grid; grid-template-columns:22px minmax(0,1fr) auto; align-items:center; gap:8px; min-width:0; margin-inline:-10px; padding:8px 10px; border-bottom:1px solid var(--divider-color); } .backup-agent.is-clickable { cursor:pointer; } .backup-agent.is-clickable:hover,.backup-agent.is-clickable:focus-visible { background:color-mix(in srgb,var(--primary-color) 6%,transparent); } .backup-agent.is-clickable:focus-visible { outline:1px solid var(--primary-color); outline-offset:-1px; }
			.backup-agent:last-child { border-bottom:0; margin-bottom: -4px; padding-bottom: 12px; }
			.backup-agent > ha-icon { color:var(--primary-color); --mdc-icon-size:20px; }
			.backup-agent.failed > ha-icon { color:var(--red); }
			.backup-agent-main { min-width:0; }
			.backup-agent-main strong,.backup-agent-main small { display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
			.backup-agent-main strong { color:var(--primary-text-color); font-size:var(--sh-font-body); font-weight:var(--sh-weight-medium); }
			.backup-agent-main small { margin-top:3px; color:var(--secondary-text-color); font-size:var(--sh-font-small); }
			.backup-agent-side { display:flex; align-items:center; gap:8px; white-space:nowrap; }
			.backup-agent-side > span { color:var(--primary-text-color); font-size:var(--sh-font-small); font-weight:var(--sh-weight-medium); } .backup-state { cursor:default; } .backup-state ha-icon { color:var(--primary-color); } .backup-grid .backup-size.warning { border-color:var(--orange); } .backup-grid .backup-size.critical { border-color:var(--red); } .backup-grid [data-more-info],.backup-state[role="button"] { cursor:pointer; } .backup-date-tile em { color:var(--secondary-text-color); }
			.backup-details { margin-top:9px; overflow:hidden; border:1px solid var(--divider-color); border-radius:10px; background:var(--ha-server-tile-background); }
			.backup-details-head { display:grid; grid-template-columns:minmax(0,1fr) auto 18px; align-items:center; gap:7px; width:100%; padding:9px 10px; border:0; color:var(--primary-text-color); background:transparent; font:inherit; text-align:left; cursor:pointer; }
			.backup-details-head span { display:flex; align-items:center; gap:7px; font-size:var(--sh-font-small); font-weight:var(--sh-weight-medium); text-transform:uppercase; letter-spacing:.04em; } .backup-details-head .backup-details-title-icon { color:var(--primary-color); --mdc-icon-size:19px; } .backup-details-head b { display:inline-flex; align-items:center; justify-content:center; min-width:18px; height:18px; padding:0 5px; border-radius:999px; color:var(--secondary-text-color); background:color-mix(in srgb,var(--secondary-text-color) 11%,transparent); font-size:9px; font-weight:600; } .backup-details-head ha-icon { --mdc-icon-size:17px; color:var(--secondary-text-color); }
			.backup-details-list { display:grid; border-top:1px solid var(--divider-color); } .backup-details-list[hidden] { display:none; }
			.backup-detail-row { display:grid; grid-template-columns:34px minmax(0,1fr) auto; align-items:center; gap:9px; min-width:0; padding:8px 10px; border-bottom:1px solid var(--divider-color); } .backup-detail-row.is-clickable { cursor:pointer; } .backup-detail-row.is-clickable:hover,.backup-detail-row.is-clickable:focus-visible { background:color-mix(in srgb,var(--primary-color) 6%,transparent); } .backup-detail-row.is-clickable:focus-visible { outline:1px solid var(--primary-color); outline-offset:-1px; } .backup-detail-row:last-child { border-bottom:0; } .backup-detail-row > ha-icon { display:grid; place-items:center; width:30px; height:30px; border-radius:50%; color:var(--secondary-text-color); background:color-mix(in srgb,var(--secondary-text-color) 12%,transparent); --mdc-icon-size:17px; } .backup-detail-row.ok > ha-icon { color:var(--green); background:color-mix(in srgb,var(--green) 12%,transparent); } .backup-detail-row.failed > ha-icon { color:var(--red); background:color-mix(in srgb,var(--red) 12%,transparent); }
			.backup-detail-main { min-width:0; } .backup-detail-main strong,.backup-detail-main small { display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; } .backup-detail-main strong { color:var(--primary-text-color); font-size:var(--sh-font-body); font-weight:var(--sh-weight-medium); line-height:1.2; } .backup-detail-main small { margin-top:2px; color:var(--secondary-text-color); font-size:var(--sh-font-small); line-height:1.2; } .backup-detail-main .backup-detail-failure { color:var(--red); font-weight:var(--sh-weight-medium); white-space:normal; } .backup-detail-destination.failed { color:var(--red); } .backup-detail-size { padding:2px 6px; border-radius:999px; color:var(--primary-text-color); background:color-mix(in srgb,var(--secondary-text-color) 18%,transparent); font-size:10px; font-weight:600; white-space:nowrap; }
			@media (max-width:600px) { .container-row { grid-template-columns:34px minmax(0,1fr) auto; grid-template-areas:"icon main status" "icon stats stats"; gap:4px 7px; } .container-status { align-self:start; margin-top:0; } .container-stats { margin-top:2px; text-align:left; } .container-stats strong { text-align:left; } }
			@media (max-width:420px) { .section-summary { max-width:48vw; } .update-meta { flex-wrap:wrap; gap:2px 8px; } .update-version { flex-basis:100%; } }
			@media (max-width:350px) { .hero-row { grid-template-columns:38px minmax(0,1fr); } .resource-grid,.version-grid,.system-info-grid,.info-grid,.traffic-grid,.health-grid,.backup-grid,.database-grid { grid-template-columns:1fr; } }
		`;
	}

}

/* ---------------------------------------------------------------------- */
/*  Visual editor                                                         */
/* ---------------------------------------------------------------------- */

class HaServerHealthCardEditor extends HTMLElement {
	static SECTION_ICONS = {
		general: "mdi:cog-outline",
		layout: "mdi:view-dashboard-edit-outline",
		health: "mdi:heart-pulse",
		entities: "mdi:tune-variant",
	};

	static DEFAULTS = DEFAULT_CONFIG;

	constructor() {
		super();
		this._rendered = false;
		this._fieldDrafts = new Map();
		this._unavailableExclusionsOpen = false;
		this._overrideDiscovery = { loading: false, loadedFor: null, entities: [], devices: [], statisticIds: new Set(), automatic: {} };
	}

	setConfig(config) {
		this._config = { ...config };
		this._syncLanguage();
		if (!this._rendered) {
			this._render();
			this._rendered = true;
		}
		this._updateValues();
	}

	set hass(hass) {
		const supervisor = hass?.config?.components?.includes("hassio") === true;
		if (this._rendered && this._editorSupervisor !== supervisor) {
			this._rendered = false;
		}
		this._editorSupervisor = supervisor;
		this._hass = hass;
		this._syncLanguage();
		this._loadOverrideDiscovery();
		this._loadMonitoredAppsOptions();
		if (!this._rendered && this._config) {
			this._render();
			this._rendered = true;
		}
		this._updateValues();
	}

	connectedCallback() {
		this._syncLanguage();
		if (!this._rendered && this._config) {
			this._render();
			this._rendered = true;
			this._updateValues();
		}
	}

	disconnectedCallback() {
		this._commitAllFieldDrafts();
	}

	_language() {
		return resolveLanguage(this._hass, this._config?.language || "auto");
	}

	_t(path) {
		return translate(this._language(), path);
	}

	_tp(path, count) {
		return translatePlural(this._language(), path, count);
	}

	_syncLanguage() {
		const request = (this._languageRequest = (this._languageRequest || 0) + 1);
		prepareLanguage(this._hass, this._config?.language || "auto").then(() => {
			if (request !== this._languageRequest || !this.isConnected || !this._config) return;
			const language = this._language();
			const dictionary = loadedTranslations.get(language) || TRANSLATIONS.en;
			if (this._renderedLanguage !== language || this._renderedDictionary !== dictionary) {
				const openSections = [...this.querySelectorAll("details.section")]
					.map((details, index) => details.open ? index : -1).filter((index) => index >= 0);
				this._render();
				this._rendered = true;
				this.querySelectorAll("details.section").forEach((details, index) => { details.open = openSections.includes(index); });
				this._updateValues();
			}
			this._updateLanguageSelector();
		});
	}

	_sectionSummary(icon, title) {
		return `<summary><span class="section-title"><ha-icon icon="${this._escape(icon)}"></ha-icon>${this._escape(title)}</span></summary>`;
	}

	_switchRow(key, label) {
		return `<div class="switch-row"><span class="switch-label">${this._escape(label)}</span><ha-switch data-config="${this._escape(key)}"></ha-switch></div>`;
	}

	_numberField(key, label, options = {}) {
		const defaultValue = HaServerHealthCardEditor.DEFAULTS[key];
		const minimum = Number.isFinite(Number(options.minimum)) ? Number(options.minimum) : 0;
		const maximum = Number.isFinite(Number(options.maximum)) ? Number(options.maximum) : 100;
		const step = Number.isFinite(Number(options.step)) ? Number(options.step) : 1;
		const suffixText = options.suffix || "%";
		const suffix = `<span class="field-suffix${options.suffix ? "" : " empty"}">${this._escape(suffixText)}</span>`;
		return `<label class="number-field"><span>${this._escape(label)}</span><span class="number-input-wrap"><input data-config="${this._escape(key)}" type="number" min="${minimum}" max="${maximum}" step="${step}" placeholder="${this._escape(defaultValue)}">${suffix}</span></label>`;
	}

	_getSectionDefinitions() {
		return [
			{ key: "home-assistant", label: this._t("sections.systemVersions"), icon: "mdi:home-assistant", visibility: "show_home_assistant" },
			{ key: "system", label: this._t("sections.system"), icon: "mdi:server", visibility: "show_system" },
			{ key: "network", label: this._t("sections.network"), icon: "mdi:lan", visibility: "show_network" },
			{ key: "storage", label: this._t("sections.storage"), icon: "mdi:harddisk", visibility: "show_storage" },
			{ key: "database", label: this._t("sections.database"), icon: "mdi:database", visibility: "show_database" },
			{ key: "containers-apps", label: this._t("sections.containersApps"), icon: "mdi:docker", visibility: "show_containers_apps" },
			{ key: "updates", label: this._t("sections.updates"), icon: "mdi:package-up", visibility: "show_updates" },
			{ key: "backups", label: this._t("sections.backups"), icon: "mdi:backup-restore", visibility: "show_backups" },
		];
	}

	_renderSectionOrder() {
		const definitions = this._getSectionDefinitions();
		const byKey = new Map(definitions.map((section) => [section.key, section]));
		const configured = Array.isArray(this._config?.section_order) ? this._config.section_order : [];
		const order = [...new Set([...configured, ...definitions.map((section) => section.key)])]
			.filter((key) => byKey.has(key));
		return order.map((key, index) => {
			const section = byKey.get(key);
			return `
				<div class="section-order-item" data-section-key="${this._escape(key)}">
					<div class="section-order-row">
						<ha-icon class="section-icon" icon="${this._escape(section.icon)}"></ha-icon>
						<span class="section-label">${this._escape(section.label)}</span>
						<div class="section-order-actions">
							<button type="button" class="section-move" data-section-move="up" title="${this._escape(this._t("editor.moveUp"))}" aria-label="${this._escape(this._t("editor.moveUp"))}"${index === 0 ? " disabled" : ""}><ha-icon icon="mdi:chevron-up"></ha-icon></button>
							<button type="button" class="section-move" data-section-move="down" title="${this._escape(this._t("editor.moveDown"))}" aria-label="${this._escape(this._t("editor.moveDown"))}"${index === order.length - 1 ? " disabled" : ""}><ha-icon icon="mdi:chevron-down"></ha-icon></button>
						</div>
						<ha-switch data-config="${this._escape(section.visibility)}"></ha-switch>
					</div>
				</div>
			`;
		}).join("");
	}

	_entityOverrideField(key, label, metric = "sensor") {
		return `<div class="field entity-override-field"><span data-entity-override-label="${this._escape(key)}" data-base-label="${this._escape(label)}">${this._escape(label)}</span><ha-entity-picker data-config="${this._escape(key)}" data-entity-override="true" data-metric="${this._escape(metric)}" allow-custom-entity></ha-entity-picker></div>`;
	}

	_entityOverrideGroups() {
		return [
			...(!this._hass?.config?.components?.includes("hassio") ? [{ id: "home-assistant", label: this._t("sections.systemVersions"), icon: "mdi:home-assistant", fields: [
				["core_update_entity", this._t("editor.coreUpdateBinaryEntity"), "binary_update"],
			] }] : []),
			{ id: "system", label: this._t("sections.system"), icon: "mdi:server", subgroups: [
				{ label: this._t("editor.hostEntities"), fields: [
					["cpu_entity", this._t("editor.cpuEntity"), "percent"],
					["memory_entity", this._t("editor.memoryEntity"), "percent"],
					["disk_entity", this._t("editor.diskEntity"), "percent"],
					["ipv4_entity", this._t("editor.ipv4Entity"), "text"],
					["uptime_entity", this._t("editor.uptimeEntity"), "uptime"],
				] },
				{ label: this._t("editor.coreEntities"), fields: [
					["core_cpu_entity", this._t("editor.coreCpuEntity"), "percent"],
					["core_memory_entity", this._t("editor.coreMemoryEntity"), "percent"],
					["core_uptime_entity", this._t("editor.coreUptimeEntity"), "uptime"],
				] },
			] },
			{ id: "network", label: this._t("sections.network"), icon: "mdi:lan", fields: [
				["network_in_entity", this._t("editor.networkInEntity"), "network"],
				["network_out_entity", this._t("editor.networkOutEntity"), "network"],
			] },
		];
	}
	_renderEntityOverrides() {
		return `<details class="section entity-overrides-section">${this._sectionSummary(HaServerHealthCardEditor.SECTION_ICONS.entities, this._t("editor.entityOverrides"))}<div class="section-content"><p class="entity-overrides-help">${this._escape(this._t("editor.entityOverridesHelp"))}</p><div class="entity-override-groups">${this._entityOverrideGroups().map((group) => `<details class="entity-override-group" data-override-group="${this._escape(group.id)}"><summary><span class="section-title"><ha-icon icon="${this._escape(group.icon)}"></ha-icon>${this._escape(group.label)}</span></summary><div class="entity-override-fields">${group.subgroups ? group.subgroups.map((subgroup) => `<div class="entity-override-subgroup"><div class="entity-override-subgroup-title">${this._escape(subgroup.label)}</div>${subgroup.fields.map(([key, label, metric]) => this._entityOverrideField(key, label, metric)).join("")}</div>`).join("") : group.fields.map(([key, label, metric]) => this._entityOverrideField(key, label, metric)).join("")}</div></details>`).join("")}</div></div></details>`;
	}

	_render() {
		if (!this._config) return;
		this.innerHTML=`<style>
			.editor{display:grid;gap:12px;padding:8px 0}details.section{overflow:hidden;background:var(--ha-card-background,var(--card-background-color));border:1px solid var(--divider-color);border-radius:var(--ha-card-border-radius,12px)}summary{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px;color:var(--primary-text-color);font-size:16px;font-weight:600;cursor:pointer;list-style:none;user-select:none}summary::-webkit-details-marker{display:none}summary::after{content:"";width:8px;height:8px;border-right:2px solid var(--secondary-text-color);border-bottom:2px solid var(--secondary-text-color);transform:rotate(45deg)}summary::after{transition:transform 200ms ease} @media(prefers-reduced-motion:reduce){summary::after{transition:none}}details[open] summary::after{transform:rotate(225deg)}details[open] summary{border-bottom:1px solid var(--divider-color)}.section-title{display:flex;align-items:center;gap:10px}.section-title ha-icon{--mdc-icon-size:20px;color:var(--secondary-text-color)}.section-content{display:grid;gap:14px;padding:16px}.field,label{display:grid;min-width:0;gap:6px;color:var(--secondary-text-color);font-size:12px}select,input{box-sizing:border-box;width:100%;min-height:42px;padding:8px 10px;color:var(--primary-text-color);background:var(--ha-card-background,var(--card-background-color));border:1px solid var(--divider-color);border-radius:8px;font:inherit}select{width:auto;min-height:32px;padding:4px 6px;color:var(--primary-text-color);background:var(--ha-card-background,var(--card-background-color));border:1px solid var(--divider-color);border-radius:8px;font:inherit;font-size:11px}input::placeholder{color:var(--secondary-text-color);opacity:.65}ha-selector,ha-entity-picker{display:block;width:100%;min-height:42px}.entity-override-field{min-width:0}.entity-override-field ha-entity-picker{min-width:0;max-width:100%;overflow:hidden}.entity-override-field ha-entity-picker::part(container){min-width:0;max-width:100%;overflow:hidden}.entity-override-field ha-entity-picker::part(value){min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.entity-override-field ha-entity-picker::part(clear-button),.entity-override-field ha-entity-picker::part(toggle-button){flex:0 0 auto}.layout-options{display:grid;gap:4px;padding-bottom:10px;border-bottom:1px solid var(--divider-color)}.health-analysis-content{display:grid;gap:14px}.health-analysis-separator{height:1px;background:var(--divider-color)}.health-fields{display:grid;gap:14px}.health-fields.disabled{opacity:.45;pointer-events:none}.health-thresholds{display:grid;gap:8px}.variation-thresholds{padding-top:12px;border-top:1px solid var(--divider-color)}.health-thresholds-title{color:var(--primary-text-color);font-size:13px;font-weight:600}.health-thresholds-grid{display:grid;grid-template-columns:minmax(120px,1.4fr) repeat(2,minmax(86px,1fr));gap:8px 10px;align-items:end}.health-thresholds-head{color:var(--secondary-text-color);font-size:11px;font-weight:600;text-align:center}.health-metric-label{align-self:center;color:var(--primary-text-color);font-size:13px}.unavailable-metric-label{display:flex;align-items:center;justify-content:space-between;gap:6px}.unavailable-mode-select{width:auto;max-width:105px}.number-field{gap:5px}.health-thresholds-grid .number-field>span:first-child{display:none}.number-input-wrap{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:7px}.number-input-wrap input{min-width:0}.number-field.is-threshold-disabled .number-input-wrap{opacity:.48;cursor:not-allowed}.number-field.is-threshold-disabled input{color:var(--secondary-text-color);background:color-mix(in srgb,var(--secondary-text-color) 12%,var(--ha-card-background,var(--card-background-color)));border-color:color-mix(in srgb,var(--secondary-text-color) 32%,var(--divider-color));cursor:not-allowed}.number-field.is-threshold-disabled .field-suffix{color:var(--secondary-text-color)}.health-sensor-threshold.is-unavailable .number-input-wrap{opacity:.48;cursor:not-allowed}.health-sensor-threshold.is-unavailable input{color:var(--secondary-text-color);background:color-mix(in srgb,var(--secondary-text-color) 12%,var(--ha-card-background,var(--card-background-color)));border-color:color-mix(in srgb,var(--secondary-text-color) 32%,var(--divider-color));cursor:not-allowed}.health-sensor-threshold.is-unavailable .field-suffix{color:var(--secondary-text-color)}.health-sensor-label.is-unavailable{color:var(--secondary-text-color);opacity:.45;cursor:help}.health-metric-label.is-monitoring-disabled:not(.is-unavailable){color:var(--secondary-text-color);opacity:.45}.number-field.invalid input{border-color:var(--error-color,var(--red,#e34d59))}.number-field.invalid .field-suffix{color:var(--error-color,var(--red,#e34d59))}.threshold-validation{display:none;grid-column:2/-1;margin-top:-2px;color:var(--error-color,var(--red,#e34d59));font-size:10px;line-height:1.25}.threshold-validation.visible{display:block}.field-suffix{width:20px;color:var(--secondary-text-color);font-size:12px;text-align:left}.field-suffix.empty{visibility:hidden}.field-help{color:var(--secondary-text-color);font-size:11px;line-height:1.35}.health-checks{display:grid;gap:4px;padding-top:10px;border-top:1px solid var(--divider-color)}.health-checks-title{margin-bottom:2px;color:var(--primary-text-color);font-size:13px;font-weight:600}.switch-row{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:42px}.switch-label{color:var(--primary-text-color);font-size:14px}.section-order-list{display:grid;overflow:hidden;border:1px solid var(--divider-color);border-radius:10px}.section-order-item{display:grid;background:var(--ha-card-background,var(--card-background-color));border-bottom:1px solid var(--divider-color)}.section-order-item:last-child{border-bottom:0}.section-order-row{display:grid;grid-template-columns:22px minmax(0,1fr) auto auto;align-items:center;gap:8px;min-height:42px;padding:2px 8px}.section-icon{--mdc-icon-size:18px;color:var(--secondary-text-color)}.section-label{min-width:0;overflow:hidden;color:var(--primary-text-color);font-size:14px;text-overflow:ellipsis;white-space:nowrap}.section-order-actions{display:flex;align-items:center;gap:0}.section-move{display:grid;place-items:center;width:30px;height:32px;padding:0;border:0;border-radius:8px;color:var(--secondary-text-color);background:transparent;cursor:pointer}.section-move ha-icon{--mdc-icon-size:18px}.section-move:not(:disabled):hover,.section-move:not(:disabled):focus-visible{color:var(--primary-color);background:color-mix(in srgb,var(--primary-color) 10%,transparent)}.section-move:focus-visible{outline:1px solid var(--primary-color);outline-offset:1px}.section-move:disabled{opacity:.25;cursor:default}ha-switch{flex-shrink:0}@media(max-width:480px){.health-thresholds-grid{grid-template-columns:minmax(100px,1.25fr) repeat(2,minmax(72px,1fr));gap:7px}.number-input-wrap{gap:4px}}.exclusion-panel{position:relative;overflow:hidden;margin:3px 0 8px 14px;border:1px solid color-mix(in srgb,var(--primary-color) 28%,var(--divider-color));border-radius:10px;background:color-mix(in srgb,var(--secondary-background-color,var(--secondary-background-color,#f5f5f5)) 72%,transparent)}.exclusion-context-help{margin:0;padding:0 0 2px;color:var(--secondary-text-color);font-size:11px;line-height:1.35}.exclusion-panel-head{display:grid;grid-template-columns:18px minmax(0,1fr) auto 18px;align-items:center;gap:8px;width:100%;min-height:42px;padding:8px 10px 8px 9px;border:0;color:var(--primary-text-color);background:transparent;font:inherit;text-align:left;cursor:pointer}.exclusion-panel-head .exclusion-title-icon{--mdc-icon-size:17px;color:var(--primary-color)}.exclusion-panel-head strong{overflow:hidden;font-size:12px;font-weight:600;text-overflow:ellipsis;white-space:nowrap}.exclusion-panel-head .exclusion-summary-badge{display:inline-flex;align-items:center;min-height:20px;padding:1px 7px;border-radius:999px;color:var(--secondary-text-color);background:color-mix(in srgb,var(--secondary-text-color) 12%,transparent);font-size:10px;font-weight:600;white-space:nowrap}.exclusion-panel-head .exclusion-chevron{--mdc-icon-size:17px;color:var(--secondary-text-color)}.exclusion-chevron{transform:rotate(0deg);transition:transform 200ms ease}.exclusion-panel.open .exclusion-chevron{transform:rotate(180deg)}@media(prefers-reduced-motion:reduce){.exclusion-chevron{transition:none}}.exclusion-panel-body{display:grid;gap:10px;padding:10px 10px 11px 12px;border-top:1px solid color-mix(in srgb,var(--primary-color) 18%,var(--divider-color))}.exclusion-panel:not(.open) .exclusion-panel-body{display:none}.exclusion-subsection{display:grid;gap:6px}.exclusion-subsection-title{color:var(--secondary-text-color);font-size:11px;font-weight:600}.exclusion-entity-selector{display:block;max-height:310px;overflow:auto;overscroll-behavior:contain}.exclusion-entity-selector ha-selector{display:block}.exclusion-pattern-field input{min-height:38px}.wildcard-chip-editor{display:flex;flex-wrap:wrap;align-items:center;gap:6px;max-height:140px;overflow:auto;padding:7px;border:1px solid var(--divider-color);border-radius:8px;background:var(--ha-card-background,var(--card-background-color))}.wildcard-chip-list{display:contents}.wildcard-chip{display:inline-flex;align-items:center;gap:4px;max-width:100%;min-height:26px;padding:2px 4px 2px 8px;border-radius:999px;color:var(--primary-text-color);background:color-mix(in srgb,var(--primary-color) 12%,transparent);font-size:11px}.wildcard-chip>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.wildcard-chip button{display:grid;place-items:center;width:22px;height:22px;padding:0;border:0;border-radius:50%;color:var(--secondary-text-color);background:transparent;cursor:pointer}.wildcard-chip button ha-icon{--mdc-icon-size:14px}.wildcard-chip-input{flex:1 1 145px;min-width:120px;min-height:30px!important;padding:3px 5px!important;border:0!important;outline:0;background:transparent!important}.wildcard-chip-input:focus{box-shadow:none}.wildcard-chip-editor.invalid{border-color:var(--error-color,var(--red,#e34d59))}.wildcard-pattern-error{display:none;color:var(--error-color,var(--red,#e34d59));font-size:10px;line-height:1.25}.wildcard-pattern-error.visible{display:block}.entity-overrides-help{margin:0;color:var(--secondary-text-color);font-size:11px;line-height:1.4}.entity-override-groups{display:grid;gap:8px}.entity-override-group{overflow:hidden;border:1px solid var(--divider-color);border-radius:10px;background:var(--ha-card-background,var(--card-background-color))}.entity-override-group>summary{min-height:42px;padding:8px 10px;font-size:14px}.entity-override-group>summary .section-title ha-icon{--mdc-icon-size:18px}.entity-override-fields{display:grid;gap:12px;padding:12px;border-top:1px solid var(--divider-color)}.entity-override-group:not([open]) .entity-override-fields{display:none}.entity-override-subgroup{display:grid;gap:12px}.entity-override-subgroup+.entity-override-subgroup{padding-top:12px;border-top:1px solid var(--divider-color)}.entity-override-subgroup-title{color:var(--primary-text-color);font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.04em}.entity-override-mode.forced{color:var(--primary-text-color);font-weight:700}</style>
		<div class="editor"><details class="section">${this._sectionSummary(HaServerHealthCardEditor.SECTION_ICONS.general,this._t("editor.general"))}<div class="section-content">
		<label>${this._t("editor.title")}<input data-config="title" type="text" placeholder="${this._escape(this._t("card.title"))}"></label>
		<label>${this._t("editor.subtitle")}<input data-config="subtitle" type="text" placeholder="${this._escape(this._t("card.subtitle"))}"></label>
		<div class="field"><span>${this._t("editor.language")}</span><ha-selector data-config="language"></ha-selector></div></div></details>
		<details class="section">${this._sectionSummary(HaServerHealthCardEditor.SECTION_ICONS.layout,this._t("editor.cardLayout"))}<div class="section-content"><div class="layout-options">${this._switchRow("show_icon",this._t("editor.showIcon"))}${this._switchRow("show_header",this._t("editor.showHeader"))}</div><div class="section-order-list">${this._renderSectionOrder()}</div></div></details>
		<details class="section">${this._sectionSummary(HaServerHealthCardEditor.SECTION_ICONS.health,this._t("editor.healthAnalysis"))}<div class="section-content health-analysis-content">
		${this._switchRow("health_analysis_enabled",this._t("editor.healthAnalysisEnabled"))}
		<div class="field"><span>${this._t("editor.healthStatusDisplay")}</span><ha-selector data-config="health_status_display"></ha-selector></div>
		<div class="health-analysis-separator"></div>
		<div class="health-fields">
		<div class="health-thresholds"><div class="health-thresholds-title">${this._t("editor.healthThresholds")}</div><div class="health-thresholds-grid">
		<div></div><div class="health-thresholds-head">${this._t("editor.warningThreshold")}</div><div class="health-thresholds-head">${this._t("editor.criticalThreshold")}</div>
		<div class="health-metric-label health-sensor-label" data-health-metric="cpu">${this._t("labels.cpu")}</div>${this._numberField("health_cpu_warning","",{suffix:"%"})}${this._numberField("health_cpu_critical","",{suffix:"%"})}
		<div class="health-metric-label health-sensor-label" data-health-metric="memory">${this._t("labels.memory")}</div>${this._numberField("health_memory_warning","",{suffix:"%"})}${this._numberField("health_memory_critical","",{suffix:"%"})}
		<div class="health-metric-label health-sensor-label" data-health-metric="disk">${this._t("labels.disk")}</div>${this._numberField("health_disk_warning","",{suffix:"%"})}${this._numberField("health_disk_critical","",{suffix:"%"})}
		<div class="health-metric-label health-sensor-label" data-health-metric="diskLifetime">${this._t("labels.diskLifetime")}</div>${this._numberField("health_disk_lifetime_warning","",{suffix:"%"})}${this._numberField("health_disk_lifetime_critical","",{suffix:"%"})}
		<div class="health-metric-label">${this._t("labels.database")}</div>${this._numberField("health_database_warning","",{suffix:"MB",maximum:1000000})}${this._numberField("health_database_critical","",{suffix:"MB",maximum:1000000})}
		<div class="health-metric-label">${this._t("labels.backupSizeHealth")}</div>${this._numberField("health_backup_size_warning","",{suffix:"MB",maximum:1000000})}${this._numberField("health_backup_size_critical","",{suffix:"MB",maximum:1000000})}
		<div class="health-metric-label">${this._t("labels.availableUpdates")}</div>${this._numberField("health_updates_warning","",{maximum:10000})}${this._numberField("health_updates_critical","",{maximum:10000})}
		<div class="health-metric-label">${this._t("labels.pendingRestart")}</div>${this._numberField("health_pending_restarts_warning","",{maximum:10000})}${this._numberField("health_pending_restarts_critical","",{maximum:10000})}
		<div class="health-metric-label unavailable-metric-label"><span>${this._t("labels.unavailableRatio")}</span><select class="unavailable-mode-select" data-config="health_unavailable_mode"><option value="percentage">${this._t("editor.unavailableThresholdPercentage")}</option><option value="count">${this._t("editor.unavailableThresholdCount")}</option></select></div>${this._numberField("health_unavailable_warning","",{suffix:this._config?.health_unavailable_mode === "count" ? "" : "%",step:this._config?.health_unavailable_mode === "count" ? 1 : 0.1,maximum:this._config?.health_unavailable_mode === "count" ? 1000000 : 100})}${this._numberField("health_unavailable_critical","",{suffix:this._config?.health_unavailable_mode === "count" ? "" : "%",step:this._config?.health_unavailable_mode === "count" ? 1 : 0.1,maximum:this._config?.health_unavailable_mode === "count" ? 1000000 : 100})}
		</div>

		<div class="exclusion-panel" data-exclusion-panel>
			<button type="button" class="exclusion-panel-head" data-toggle-exclusions aria-expanded="false"><ha-icon class="exclusion-title-icon" icon="mdi:filter-minus-outline"></ha-icon><strong>${this._t("editor.unavailableEntitiesExclusions")}</strong><span class="exclusion-summary-badge" data-exclusion-summary></span><ha-icon class="exclusion-chevron" icon="mdi:chevron-down"></ha-icon></button>
			<div class="exclusion-panel-body">
				<p class="exclusion-context-help">${this._t("editor.unavailableExclusionsHelp")}</p>
				<div class="exclusion-subsection"><div class="exclusion-subsection-title">${this._t("editor.specificExcludedEntities")}</div><div class="exclusion-entity-selector"><ha-selector data-config="health_unavailable_excluded_entities"></ha-selector></div></div>
				<label class="exclusion-pattern-field"><span class="exclusion-subsection-title">${this._t("editor.wildcardPatterns")}</span><div class="wildcard-chip-editor" data-wildcard-chip-editor><div class="wildcard-chip-list" data-wildcard-chips></div><input class="wildcard-chip-input" data-wildcard-input type="text" placeholder="${this._escape(this._t("editor.addWildcardPattern"))}"></div><small class="wildcard-pattern-error" data-wildcard-pattern-error></small><small class="field-help">${this._t("editor.unavailableExcludedPatternsHelp")}</small></label>
				<div class="exclusion-subsection"><div class="exclusion-subsection-title">${this._t("editor.excludedLabels")}</div><ha-selector data-config="health_unavailable_excluded_labels"></ha-selector></div>
			</div>
		</div>

		</div>
		<div class="health-thresholds variation-thresholds"><div class="health-thresholds-title">${this._t("editor.healthVariationThresholds")}</div><div class="health-thresholds-grid">
		<div></div><div class="health-thresholds-head">${this._t("editor.warningThreshold")}</div><div class="health-thresholds-head">${this._t("editor.criticalThreshold")}</div>
		<div class="health-metric-label">${this._t("labels.database")}</div>${this._numberField("health_database_variation_warning","",{suffix:"%",maximum:10000,step:0.1})}${this._numberField("health_database_variation_critical","",{suffix:"%",maximum:10000,step:0.1})}
		<div class="health-metric-label">${this._t("labels.backupSizeHealth")}</div>${this._numberField("health_backup_variation_warning","",{suffix:"%",maximum:10000,step:0.1})}${this._numberField("health_backup_variation_critical","",{suffix:"%",maximum:10000,step:0.1})}
		</div></div>
		<div class="health-checks"><div class="health-checks-title">${this._t("editor.platformChecks")}</div>${this._switchRow("health_check_core_update",this._t("editor.checkHaCoreUpdate"))}${this._switchRow("health_check_os_update",this._t("editor.checkHaOsUpdate"))}${this._switchRow("health_check_backup",this._t("editor.checkBackupFailure"))}<div class="exclusion-subsection"><div class="exclusion-subsection-title">${this._t("editor.monitorSelectedApps")}</div><ha-selector data-config="health_monitored_apps"></ha-selector></div></div>
		</div></div></details>${this._renderEntityOverrides()}</div>`;
		this._initializeSelectors();
		this._initializeInputs();
		this._initializeUnavailableExclusions();
		this._initializeWildcardChips();
		this._initializeSwitches();
		this._initializeSectionOrder();
		this._renderedLanguage = this._language();
		this._renderedDictionary = loadedTranslations.get(this._renderedLanguage) || TRANSLATIONS.en;
	}

	_entityOverrideSelector(metric) {
		if (metric === "binary_update") return { entity: { required: false, filter: [{ domain: "binary_sensor" }] } };
		if (metric === "update") return { entity: { required: false, filter: [{ domain: "update" }] } };
		if (metric === "percent") return { entity: { required: false, filter: [{ domain: "sensor", unit_of_measurement: "%" }] } };
		if (metric === "network") {
			return { entity: { required: false, filter: [
				{ domain: "sensor", device_class: "data_rate" },
				{ domain: "sensor", device_class: "data_size" },
			] } };
		}
		if (metric === "uptime") {
			return { entity: { required: false, filter: [
				{ domain: "sensor", device_class: "timestamp" },
				{ domain: "sensor", device_class: "duration" },
				{ domain: "sensor", device_class: "uptime" },
			] } };
		}
		return { entity: { required: false, filter: [{ domain: "sensor" }] } };
	}

	_initializeSelectors() {
		this.querySelectorAll("ha-entity-picker[data-entity-override]").forEach((picker) => {
			picker.hass = this._hass;
			const filter = this._entityOverrideSelector(picker.dataset.metric || "sensor").entity?.filter || [];
			const domains = [...new Set(filter.map((item) => item.domain).filter(Boolean))];
			const deviceClasses = [...new Set(filter.map((item) => item.device_class).filter(Boolean))];
			const units = [...new Set(filter.map((item) => item.unit_of_measurement).filter(Boolean))];
			if (domains.length) picker.includeDomains = domains;
			if (deviceClasses.length) picker.includeDeviceClasses = deviceClasses;
			if (units.length) picker.includeUnitOfMeasurement = units;
			picker.addEventListener("value-changed", (event) => this._valueChanged(event));
		});
		this.querySelectorAll("ha-selector[data-config]").forEach((selector) => {
			selector.hass = this._hass;
			const key = selector.dataset.config;
			if (key === "health_monitored_apps") {
				selector.selector = { select: { multiple: true, mode: "dropdown", options: (this._monitoredAppsOptions || []).map((app) => ({ value: app.slug, label: app.name || app.slug })) } };
			} else if (key === "health_unavailable_excluded_entities") selector.selector = { entity: { multiple: true } };
			else if (key === "health_unavailable_excluded_labels") selector.selector = { label: { multiple: true } };
			else {
				const options = key === "health_status_display" ? [
					{ value: "always", label: this._t("editor.healthStatusAlways") }, { value: "problems", label: this._t("editor.healthStatusProblems") }, { value: "never", label: this._t("editor.healthStatusNever") },
				] : key === "health_unavailable_mode" ? [
					{ value: "percentage", label: this._t("editor.unavailableThresholdPercentage") }, { value: "count", label: this._t("editor.unavailableThresholdCount") },
				] : [
					{ value: "auto", label: this._t("editor.auto") },
					...Object.entries(supportedLanguages).map(([code, language]) => ({
						value: code,
						label: language,
					})),
				];
				selector.selector = { select: { mode: "dropdown", options } };
			}
			selector.addEventListener("value-changed", (event) => this._valueChanged(event));
		});
	}

	_updateLanguageSelector() {
		const selector = this.querySelector('ha-selector[data-config="language"]');
		if (!selector) return;
		selector.selector = { select: { mode: "dropdown", options: [
			{ value: "auto", label: this._t("editor.auto") },
			...Object.entries(supportedLanguages).map(([value, label]) => ({ value, label })),
		] } };
		selector.value = this._config?.language || "auto";
	}

	_initializeInputs() {
		this.querySelectorAll("input[data-config],select[data-config]").forEach((element) => {
			if (element.tagName === "SELECT") {
				element.addEventListener("change", (event) => this._valueChanged(event));
				return;
			}
			const key = element.dataset.config;
			element.addEventListener("focus", () => { this._fieldDrafts.set(key, element.value); });
			element.addEventListener("input", () => { this._fieldDrafts.set(key, element.value); });
			element.addEventListener("keydown", (event) => {
				if (event.key === "Enter") element.blur();
			});
			element.addEventListener("change", (event) => this._commitFieldDraft(event.currentTarget));
		});
	}

	_commitFieldDraft(element) {
		const key = element?.dataset?.config;
		if (!key) return;
		if (this._fieldDrafts.has(key)) element.value = this._fieldDrafts.get(key);
		this._valueChanged({ currentTarget: element });
		this._fieldDrafts.delete(key);
	}

	_commitAllFieldDrafts() {
		if (!this._fieldDrafts.size) return;
		const drafts = [...this._fieldDrafts.entries()];
		this._fieldDrafts.clear();
		for (const [key, draft] of drafts) {
			const element = this.querySelector(`[data-config="${key}"]`);
			if (!element || element.tagName === "HA-SELECTOR" || element.tagName === "HA-ENTITY-PICKER" || element.tagName === "HA-SWITCH" || element.tagName === "SELECT") continue;
			element.value = draft;
			this._valueChanged({ currentTarget: element });
		}
	}

	_unavailableExclusionCounts(config = this._config) {
		const entities = Array.isArray(config?.health_unavailable_excluded_entities) ? config.health_unavailable_excluded_entities.length : 0;
		const labels = Array.isArray(config?.health_unavailable_excluded_labels) ? config.health_unavailable_excluded_labels.length : 0;
		const raw = config?.health_unavailable_excluded_patterns;
		const patterns = (Array.isArray(raw) ? raw : typeof raw === "string" ? raw.split(",") : []).map((v) => String(v || "").trim()).filter(Boolean).length;
		return { entities, labels, patterns };
	}

	_updateUnavailableExclusionsSummary() {
		const panel = this.querySelector("[data-exclusion-panel]"); if (!panel) return;
		const { entities, labels, patterns } = this._unavailableExclusionCounts();
		const summary = panel.querySelector("[data-exclusion-summary]");
		const count = entities + labels + patterns;
		if (summary) {
			summary.textContent = this._tp("editor.unavailableExclusionsCount", count);
		}
		panel.classList.toggle("open", this._unavailableExclusionsOpen);
		const button = panel.querySelector("[data-toggle-exclusions]");
		if (button) { button.setAttribute("aria-expanded", String(this._unavailableExclusionsOpen)); }
	}

	_initializeUnavailableExclusions() {
		const button = this.querySelector("[data-toggle-exclusions]"); if (!button) return;
		button.addEventListener("click", () => { this._unavailableExclusionsOpen = !this._unavailableExclusionsOpen; this._updateUnavailableExclusionsSummary(); });
		this._updateUnavailableExclusionsSummary();
	}

	_wildcardPatterns(config = this._config) {
		return normalizeUnavailablePatterns(config?.health_unavailable_excluded_patterns);
	}
	_renderWildcardChips() {
		const container = this.querySelector("[data-wildcard-chips]");
		if (!container) return;
		container.replaceChildren(...this._wildcardPatterns().map((pattern) => {
			const chip = document.createElement("span");
			chip.className = "wildcard-chip";
			const text = document.createElement("span");
			text.textContent = pattern;
			chip.append(text);
			const button = document.createElement("button");
			button.type = "button";
			button.dataset.removeWildcard = pattern;
			button.title = this._t("editor.removeWildcardPattern").replace("{pattern}", pattern);
			button.setAttribute("aria-label", button.title);
			button.innerHTML = '<ha-icon icon="mdi:close"></ha-icon>';
			chip.append(button);
			return chip;
		}));
		container.querySelectorAll("[data-remove-wildcard]").forEach((button) => {
			button.addEventListener("click", () => {
				const patterns = this._wildcardPatterns().filter((pattern) => pattern !== button.dataset.removeWildcard);
				this._emitConfig({ ...this._config, health_unavailable_excluded_patterns: patterns });
				this._renderWildcardChips();
				this._updateUnavailableExclusionsSummary();
			});
		});
	}
	_commitWildcardValue(rawValue, input = null) {
		const values = String(rawValue || "").split(",").map((pattern) => pattern.trim()).filter(Boolean);
		if (!values.length) { this._setWildcardPatternError(""); return; }
		const invalid = values.find((pattern) => !pattern.includes("*") || pattern.length > MAX_UNAVAILABLE_PATTERN_LENGTH);
		const existingPatterns = this._wildcardPatterns();
		const patterns = normalizeUnavailablePatterns([...existingPatterns, ...values]);
		if (invalid || existingPatterns.length + values.length > MAX_UNAVAILABLE_PATTERNS) {
			this._setWildcardPatternError(this._t("editor.invalidWildcardPattern"));
			input?.focus();
			return;
		}
		this._setWildcardPatternError("");
		if (input) input.value = "";
		this._emitConfig({ ...this._config, health_unavailable_excluded_patterns: patterns });
		this._renderWildcardChips();
		this._updateUnavailableExclusionsSummary();
	}

	_setWildcardPatternError(message = "") {
		const editor = this.querySelector("[data-wildcard-chip-editor]");
		const error = this.querySelector("[data-wildcard-pattern-error]");
		editor?.classList.toggle("invalid", Boolean(message));
		if (error) { error.textContent = message; error.classList.toggle("visible", Boolean(message)); }
	}

	_initializeWildcardChips() {
		const input = this.querySelector("[data-wildcard-input]");
		if (!input) return;
		input.addEventListener("keydown", (event) => {
			if (event.key !== "Enter" && event.key !== ",") return;
			event.preventDefault();
			this._commitWildcardValue(input.value, input);
		});
		input.addEventListener("blur", () => {
			const pendingValue = input.value;
			if (!pendingValue.trim()) return;
			setTimeout(() => this._commitWildcardValue(pendingValue, input.isConnected ? input : null), 0);
		});
		this._renderWildcardChips();
	}

	_initializeSwitches() {
		this.querySelectorAll("ha-switch[data-config]").forEach((element) => {
			element.addEventListener("change", (event) => {
				this._valueChanged(event);
				if (element.dataset.config === "health_analysis_enabled") this._updateHealthAnalysisState();
			});
		});
	}

	_diskLifetimeSensorAvailable() {
		const entries = this._overrideDiscovery.entities?.length
			? this._overrideDiscovery.entities
			: Object.values(this._hass?.entities || {});
		const candidates = entries.filter((entry) =>
			entry?.platform === "hassio" && entry.translation_key === "disk_life_time"
			&& entry.entity_id?.startsWith("sensor.")
			&& entry.disabled_by == null && !entry.hidden
		);
		if (candidates.length !== 1) return false;
		const raw = this._hass?.states?.[candidates[0].entity_id]?.state;
		if (typeof raw !== "string" || !/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(raw.trim())) return false;
		const value = Number(raw);
		return Number.isFinite(value) && value >= 0 && value <= 100;
	}

	_isHealthSensorAvailable(metric, automatic = null) {
		if (metric === "diskLifetime") return this._diskLifetimeSensorAvailable();
		const entityKey = { cpu: "cpu_entity", memory: "memory_entity", disk: "disk_entity" }[metric];
		if (!entityKey) return false;
		const entityId = this._config?.[entityKey] || (automatic ?? this._automaticOverrideEntities())[entityKey];
		if (!entityId) return false;
		const registry = this._overrideDiscovery.entities?.length
			? this._overrideDiscovery.entities : Object.values(this._hass?.entities || {});
		const entry = registry.find((item) => item.entity_id === entityId);
		if (entry?.disabled_by != null || entry?.hidden) return false;
		const raw = this._hass?.states?.[entityId]?.state;
		if (typeof raw !== "string" || !raw.trim()) return false;
		const value = Number(raw);
		return Number.isFinite(value) && value >= 0 && value <= 100;
	}

	_updateHealthThresholdAvailability() {
		const healthEnabled = (this._config?.health_analysis_enabled ?? HaServerHealthCardEditor.DEFAULTS.health_analysis_enabled) !== false;
		const automatic = this._automaticOverrideEntities();
		for (const metric of ["cpu", "memory", "disk", "diskLifetime"]) {
			const available = this._isHealthSensorAvailable(metric, automatic);
			const label = this.querySelector(`[data-health-metric="${metric}"]`);
			const name = this._t(`labels.${metric}`);
			const reason = this._t("editor.healthMetricUnavailable").replace("{metric}", name);
			if (label) {
				label.classList.toggle("is-unavailable", !available);
				if (available) label.removeAttribute("title");
				else label.title = reason;
			}
			const prefix = metric === "diskLifetime" ? "disk_lifetime" : metric;
			for (const key of [`health_${prefix}_warning`, `health_${prefix}_critical`]) {
				const input = this.querySelector(`[data-config="${key}"]`);
				if (!input) continue;
				input.disabled = !available || !healthEnabled;
				const field = input.closest(".number-field");
				field?.classList.toggle("health-sensor-threshold", true);
				field?.classList.toggle("is-unavailable", !available);
				if (available) input.removeAttribute("title");
				else input.title = reason;
			}
		}
	}

	_updateCriticalThresholdAvailability() {
		const enabled = (this._config?.health_analysis_enabled ?? HaServerHealthCardEditor.DEFAULTS.health_analysis_enabled) !== false;
		for (const [warningKey, criticalKey] of this._healthThresholdPairs()) {
			const input = this.querySelector(`[data-config="${criticalKey}"]`);
			if (!input) continue;
			const warning = Number(this._effectiveThresholdValue(this._config || {}, warningKey));
			const field = input.closest(".number-field");
			const unavailable = field?.classList.contains("is-unavailable") ?? false;
			const thresholdDisabled = enabled && !unavailable && warning === 0;
			input.disabled = !enabled || unavailable || thresholdDisabled;
			field?.classList.toggle("is-threshold-disabled", thresholdDisabled);
			const warningInput = this.querySelector(`[data-config="${warningKey}"]`);
			const metricLabel = warningInput?.closest(".number-field")?.previousElementSibling;
			if (metricLabel?.classList.contains("health-metric-label")) {
				metricLabel.classList.toggle("is-monitoring-disabled", enabled && warning === 0);
			}
			if (thresholdDisabled) field.title = this._t("editor.criticalThresholdDisabled");
			else if (field?.classList.contains("is-threshold-disabled") === false) field?.removeAttribute("title");
		}
	}

	_updateHealthAnalysisState() {
		const enabled = this._config?.health_analysis_enabled ?? HaServerHealthCardEditor.DEFAULTS.health_analysis_enabled;
		const fields = this.querySelector(".health-fields");
		if (fields) fields.classList.toggle("disabled", !enabled);
		fields?.querySelectorAll("input,select,ha-switch,ha-selector,ha-entity-picker").forEach((element) => { element.disabled = !enabled; });
		const statusDisplay = this.querySelector('[data-config="health_status_display"]');
		if (statusDisplay) statusDisplay.disabled = !enabled;
		this._updateHealthThresholdAvailability();
		this._updateCriticalThresholdAvailability();
	}

	_initializeSectionOrder() {
		const list = this.querySelector(".section-order-list");
		if (!list) return;
		list.querySelectorAll("[data-section-move]").forEach((button) => {
			button.addEventListener("click", () => {
				const item = button.closest(".section-order-item");
				const key = item?.dataset.sectionKey;
				const direction = button.dataset.sectionMove;
				if (!key || !["up", "down"].includes(direction)) return;
				const defaults = this._getSectionDefinitions().map((section) => section.key);
				const configured = Array.isArray(this._config?.section_order) ? this._config.section_order : [];
				const order = [...new Set([...configured, ...defaults])].filter((sectionKey) => defaults.includes(sectionKey));
				const index = order.indexOf(key);
				const nextIndex = direction === "up" ? index - 1 : index + 1;
				if (index < 0 || nextIndex < 0 || nextIndex >= order.length) return;
				[order[index], order[nextIndex]] = [order[nextIndex], order[index]];
				this._emitConfig({ ...this._config, section_order: order }, true);
			});
		});
	}

	_healthThresholdPairs() {
		return [
			["health_cpu_warning", "health_cpu_critical"],
			["health_memory_warning", "health_memory_critical"],
			["health_disk_warning", "health_disk_critical"],
			["health_disk_lifetime_warning", "health_disk_lifetime_critical"],
			["health_database_warning", "health_database_critical"],
			["health_backup_size_warning", "health_backup_size_critical"],
			["health_updates_warning", "health_updates_critical"],
			["health_pending_restarts_warning", "health_pending_restarts_critical"],
			["health_unavailable_warning", "health_unavailable_critical"],
			["health_database_variation_warning", "health_database_variation_critical"],
			["health_backup_variation_warning", "health_backup_variation_critical"],
		];
	}

	_thresholdPairFor(key) {
		return this._healthThresholdPairs().find(([warningKey, criticalKey]) => warningKey === key || criticalKey === key) || null;
	}

	_effectiveThresholdValue(config, key) {
		const value = Number(config?.[key] ?? HaServerHealthCardEditor.DEFAULTS[key]);
		return Number.isFinite(value) ? value : null;
	}

	_validateThresholdPair(config, pair, showMessage = true) {
		if (!pair) return true;
		const [warningKey, criticalKey] = pair;
		const warning = this._effectiveThresholdValue(config, warningKey);
		const critical = this._effectiveThresholdValue(config, criticalKey);
		const valid = warning == null || critical == null || warning === 0 || critical === 0 || warning < critical;
		for (const key of pair) this.querySelector(`[data-config="${key}"]`)?.closest(".number-field")?.classList.toggle("invalid", !valid);
		const criticalField = this.querySelector(`[data-config="${criticalKey}"]`)?.closest(".number-field");
		if (criticalField) {
			let message = criticalField.parentElement?.querySelector(`[data-threshold-error="${criticalKey}"]`);
			if (!message && showMessage) {
				message = document.createElement("div");
				message.className = "threshold-validation";
				message.dataset.thresholdError = criticalKey;
				message.textContent = this._t("editor.thresholdOrderError");
				criticalField.insertAdjacentElement("afterend", message);
			}
			message?.classList.toggle("visible", !valid && showMessage);
		}
		return valid;
	}

	_normalizeOverrideIdentity(value) {
		return String(value ?? "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
	}

	_overrideMetricEntity(entry, metric, statisticIds) {
		const state = this._hass?.states?.[entry?.entity_id];
		if (!state || entry?.disabled_by != null || entry?.hidden) return null;
		if (!statisticIds.has(entry.entity_id) || state.attributes?.state_class !== "measurement") return null;
		if (state.attributes?.unit_of_measurement !== "%" || !Number.isFinite(Number(state.state))) return null;
		const text = this._normalizeOverrideIdentity([entry.entity_id, entry.unique_id, entry.translation_key, entry.original_name, state.attributes?.friendly_name].join(" "));
		if (metric === "cpu") return text.includes("cpu") && !/temperature|frequency|load average/.test(text) ? entry.entity_id : null;
		return /(memory|ram)/.test(text) && !/free|available|limit|swap/.test(text) ? entry.entity_id : null;
	}

	_overrideDeviceMetrics(entries, statisticIds) {
		const candidates = (metric) => entries.map((entry) => this._overrideMetricEntity(entry, metric, statisticIds)).filter(Boolean);
		const cpu = candidates("cpu");
		const memory = candidates("memory");
		return { cpuEntity: cpu.length === 1 ? cpu[0] : null, memoryEntity: memory.length === 1 ? memory[0] : null };
	}

	_overrideSystemScore(device, id, name) {
		const identifiers = JSON.stringify(device?.identifiers || []).toLowerCase();
		const text = this._normalizeOverrideIdentity([device?.name, device?.name_by_user, device?.manufacturer, device?.model, identifiers].join(" "));
		let score = 0;
		if (identifiers.includes(`hassio_${id}`) || identifiers.includes(`hassio ${id}`)) score += 200;
		if (text.includes(this._normalizeOverrideIdentity(name))) score += 100;
		if (text.includes(this._normalizeOverrideIdentity(id))) score += 20;
		return score;
	}

	_discoverCoreOverrideMetrics(entities, devices, statisticIds) {
		const entitiesByDevice = new Map();
		for (const entry of entities) {
			if (!entry?.device_id) continue;
			if (!entitiesByDevice.has(entry.device_id)) entitiesByDevice.set(entry.device_id, []);
			entitiesByDevice.get(entry.device_id).push(entry);
		}
		const matches = devices.map((device) => ({
			device,
			metrics: this._overrideDeviceMetrics(entitiesByDevice.get(device.id) || [], statisticIds),
			score: this._overrideSystemScore(device, "core", "Home Assistant Core"),
		})).filter((match) => match.score > 0).sort((left, right) => right.score - left.score);
		if (!matches.length || (matches[1] && matches[0].score === matches[1].score)) return {};
		return {
			core_cpu_entity: matches[0].metrics.cpuEntity || null,
			core_memory_entity: matches[0].metrics.memoryEntity || null,
		};
	}

	async _loadMonitoredAppsOptions() {
		if (!this._hass?.callWS) return;
		try {
			const response = await this._hass.callWS({ type: "supervisor/api", endpoint: "/addons", method: "get" });
			const addons = response?.data?.addons ?? response?.addons ?? response?.data ?? response;
			if (!Array.isArray(addons)) return;
			this._monitoredAppsOptions = addons;
			const selector = this.querySelector('ha-selector[data-config="health_monitored_apps"]');
			if (selector) selector.selector = { select: { multiple: true, mode: "dropdown", options: addons.map((app) => ({ value: app.slug, label: app.name || app.slug })) } };
		} catch (error) { console.debug("[ha-server-health-card][editor] Apps unavailable", error); }
	}

	async _loadOverrideDiscovery() {
		if (!this._hass?.callWS || this._overrideDiscovery.loading || this._overrideDiscovery.loadedFor === this._hass.connection) return;
		this._overrideDiscovery.loading = true;
		try {
			const [entities, devices, metadata] = await Promise.all([
				this._hass.callWS({ type: "config/entity_registry/list" }),
				this._hass.callWS({ type: "config/device_registry/list" }),
				this._hass.callWS({ type: "recorder/list_statistic_ids", statistic_type: "mean" }),
			]);
			const statisticIds = new Set((metadata || []).map((item) => item.statistic_id));
			const automatic = this._discoverCoreOverrideMetrics(Array.isArray(entities) ? entities : [], Array.isArray(devices) ? devices : [], statisticIds);
			this._overrideDiscovery = { loading: false, loadedFor: this._hass.connection, entities: entities || [], devices: devices || [], statisticIds, automatic };
			this._updateEntityOverridePresentation();
			this._updateHealthThresholdAvailability();
		} catch (error) {
			console.debug("[ha-server-health-card][editor] Unable to load Core metric discovery", error);
			this._overrideDiscovery = { ...this._overrideDiscovery, loading: false, loadedFor: this._hass.connection };
		}
	}

	_automaticOverrideEntities() {
		const states = this._hass?.states || {};
		const entries = Object.values(this._hass?.entities || {});
		const result = { networks: {}, disks: {} };
		const coreCandidates = { cpu: [], memory: [] };
		const devices = this._hass?.devices || {};
		const normalizeIdentity = (value) => String(value ?? "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
		const scalarKeys = { processor_use: "cpu_entity", memory_use_percent: "memory_entity", last_boot: "uptime_entity", uptime: "uptime_entity" };
		const networkKeys = { throughput_network_in: "network_in_entity", network_throughput_in: "network_in_entity", throughput_network_out: "network_out_entity", network_throughput_out: "network_out_entity", ipv4_address: "ipv4_entity" };
		for (const entry of entries) {
			const state = states[entry?.entity_id];
			if (!entry?.entity_id || entry.hidden || entry.disabled_by != null || !state) continue;
			const key = entry.translation_key || "";
			if (entry.platform === "uptime" && entry.entity_id.startsWith("sensor.") && Number.isFinite(Date.parse(state.state))) result.core_uptime_entity ??= entry.entity_id;
			if (entry.entity_id.startsWith("sensor.") && state.attributes?.state_class === "measurement" && state.attributes?.unit_of_measurement === "%" && Number.isFinite(Number(state.state))) {
				const device = devices[entry.device_id];
				const identity = normalizeIdentity([entry.entity_id, entry.unique_id, entry.translation_key, entry.original_name, state.attributes?.friendly_name, device?.name, device?.name_by_user, device?.manufacturer, device?.model, JSON.stringify(device?.identifiers || [])].join(" "));
				const coreIdentity = /home assistant core|homeassistant core|hassio core/.test(identity) || JSON.stringify(device?.identifiers || []).toLowerCase().includes("hassio_core");
				if (coreIdentity && identity.includes("cpu") && !/temperature|frequency|load average/.test(identity)) coreCandidates.cpu.push(entry.entity_id);
				if (coreIdentity && /(memory|ram)/.test(identity) && !/free|available|limit|swap/.test(identity)) coreCandidates.memory.push(entry.entity_id);
			}
			if (entry.platform !== "systemmonitor") continue;
			const scalar = scalarKeys[key] || (!key && state.attributes?.device_class === "uptime" ? "uptime_entity" : null);
			if (scalar) result[scalar] ??= entry.entity_id;
			const id = entry.entity_id.split(".")[1] || "";
			const networkKey = networkKeys[key];
			if (networkKey) {
				const patterns = [/throughput_network_(?:in|out)_(.+)$/i, /network_throughput_(?:in|out)_(.+)$/i, /ipv[46]_address_(.+)$/i, /network_(?:in|out)_(.+)$/i];
				for (const pattern of patterns) { const match = id.match(pattern); if (match?.[1]) { (result.networks[match[1]] ??= {})[networkKey] ??= entry.entity_id; break; } }
			}
			if (["disk_free", "disk_use", "disk_use_percent"].includes(key)) {
				const name = String(state.attributes?.friendly_name || "");
				const mount = name.match(/(\/[^]*)$/)?.[1]?.trim() || "/";
				(result.disks[mount] ??= {})[key] ??= entry.entity_id;
			}
		}
		const physical = Object.keys(result.networks).filter((name) => networkInterfaceType(name) !== "virtual");
		const iface = physical.find((name) => result.networks[name].network_in_entity || result.networks[name].network_out_entity) || Object.keys(result.networks).find((name) => result.networks[name].network_in_entity || result.networks[name].network_out_entity);
		if (iface) Object.assign(result, result.networks[iface]);
		const editorNetworks = Object.fromEntries(Object.entries(result.networks).map(([name, values]) => [name, {
			ipv4: values.ipv4_entity,
			networkIn: values.network_in_entity,
			networkOut: values.network_out_entity,
		}]));
		const selectedIpv4 = selectIpv4Candidate(editorNetworks, states);
		if (selectedIpv4) result.ipv4_entity = selectedIpv4.entityId;
		const root = result.disks["/"] || Object.values(result.disks)[0];
		if (root) result.disk_entity = root.disk_use_percent || root.disk_use || root.disk_free;
		if (coreCandidates.cpu.length === 1) result.core_cpu_entity = coreCandidates.cpu[0];
		if (coreCandidates.memory.length === 1) result.core_memory_entity = coreCandidates.memory[0];
		Object.assign(result, Object.fromEntries(Object.entries(this._overrideDiscovery.automatic || {}).filter(([, entityId]) => entityId)));
		if (!this._hass?.config?.components?.includes("hassio")) {
			result.core_update_entity = discoverDockerVersionUpdate(this._hass, this._overrideDiscovery.entities);
		}
		return result;
	}

	_updateEntityOverridePresentation() {
		const detected = this._automaticOverrideEntities();
		this.querySelectorAll("ha-entity-picker[data-entity-override]").forEach((picker) => {
			const key = picker.dataset.config;
			const configured = this._config?.[key];
			const automatic = detected[key] || "";
			const effective = configured || automatic || "";
			picker.hass = this._hass;
			picker.value = effective;
			picker.dataset.automaticValue = automatic;
			picker.dataset.displayMode = configured ? "override" : "automatic";
			const label = this.querySelector(`[data-entity-override-label="${key}"]`);
			if (label) {
				const base = label.dataset.baseLabel || "";
				const mode = this._t(configured ? "editor.overrideMode" : "editor.automaticMode");
				label.replaceChildren(document.createTextNode(`${base} · `));
				const modeElement = document.createElement(configured ? "strong" : "span");
				modeElement.className = configured ? "entity-override-mode forced" : "entity-override-mode";
				modeElement.textContent = mode;
				label.append(modeElement);
			}
		});
	}
	_updateValues() {
		if (!this._rendered || !this._config) return;
		this.querySelectorAll("[data-config]").forEach((element) => {
			const key = element.dataset.config;
			const value = this._config[key];
			if (element.tagName === "HA-ENTITY-PICKER" && element.dataset.entityOverride === "true") {
				element.hass = this._hass;
				return;
			}
			if (element.tagName === "HA-SELECTOR" || element.tagName === "HA-ENTITY-PICKER") {
				element.hass = this._hass;
				element.value = value ?? HaServerHealthCardEditor.DEFAULTS[key] ?? "";
				return;
			}
			if (element.tagName === "HA-SWITCH") {
				element.checked = value ?? HaServerHealthCardEditor.DEFAULTS[key] ?? false;
				return;
			}
			if (element.tagName === "SELECT") { element.value = value ?? HaServerHealthCardEditor.DEFAULTS[key] ?? ""; return; }
			if (this._fieldDrafts.has(key)) {
				element.value = this._fieldDrafts.get(key);
				return;
			}
			if (document.activeElement !== element) element.value = Array.isArray(value) ? value.join(", ") : value ?? "";
		});
		this._updateHealthAnalysisState();
		this._updateEntityOverridePresentation();
		this._updateUnavailableExclusionsSummary();
		this._renderWildcardChips();
	}

	_valueChanged(event) {
		const target = event.currentTarget;
		const key = target?.dataset?.config;
		if (!key) return;

		let value;
		if (target.tagName === "HA-SELECTOR" || target.tagName === "HA-ENTITY-PICKER") {
			value = event.detail?.value ?? target.value ?? "";
			if (target.dataset.entityOverride === "true") {
				const automatic = target.dataset.automaticValue || "";
				const mode = target.dataset.displayMode || "automatic";
				if (value == null || value === "" || (mode === "automatic" && value === automatic)) value = undefined;
			}
		}
		else if (target.tagName === "HA-SWITCH") value = Boolean(target.checked);
		else if (target.type === "number") value = target.value === "" ? "" : Number(target.value);
		else value = target.value;
		if (key === "health_unavailable_excluded_patterns") value = String(value || "").split(",").map((pattern) => pattern.trim()).filter(Boolean);

		const config = { ...this._config, [key]: value };
		const defaultValue = HaServerHealthCardEditor.DEFAULTS[key];
		if (value === "" || value === undefined || value === defaultValue) delete config[key];
		const thresholdPair = this._thresholdPairFor(key);
		if (thresholdPair && !this._validateThresholdPair(config, thresholdPair, true)) return;
		this._emitConfig(config, key === "language" || key === "health_unavailable_mode");
		if (thresholdPair) {
			this._validateThresholdPair(config, thresholdPair, false);
			this._updateCriticalThresholdAvailability();
		}
	}

	_configValueEqualsDefault(value, defaultValue) {
		if (Array.isArray(value) || Array.isArray(defaultValue)) {
			return Array.isArray(value) && Array.isArray(defaultValue)
				&& value.length === defaultValue.length
				&& value.every((item, index) => item === defaultValue[index]);
		}
		return value === defaultValue;
	}

	_normalizeConfigForEmission(config) {
		const normalized = { ...config, type: config?.type || HaServerHealthCardEditor.DEFAULTS.type };
		for (const [key, value] of Object.entries(normalized)) {
			if (key === "type") continue;
			const emptyArray = Array.isArray(value) && value.length === 0;
			const emptyString = typeof value === "string" && value.trim() === "";
			const defaultValue = HaServerHealthCardEditor.DEFAULTS[key];
			if (emptyArray || emptyString || this._configValueEqualsDefault(value, defaultValue)) delete normalized[key];
		}
		return normalized;
	}

	_emitConfig(config, rerender = false) {
		const normalizedConfig = this._normalizeConfigForEmission(config);
		this._config = normalizedConfig;
		this._syncLanguage();
		this.dispatchEvent(new CustomEvent("config-changed", {
			detail: { config: { ...normalizedConfig } },
			bubbles: true,
			composed: true,
		}));
		if (!rerender) return;

		const openSections = [...this.querySelectorAll("details.section")]
			.map((details, index) => details.open ? index : -1)
			.filter((index) => index >= 0);
		this._rendered = false;
		this._render();
		this._rendered = true;
		this.querySelectorAll("details.section").forEach((details, index) => {
			details.open = openSections.includes(index);
		});
		this._updateValues();
	}

	_escape(value) { return escapeHtml(value); }
}

/* ---------------------------------------------------------------------- */
/*  Registration                                                          */
/* ---------------------------------------------------------------------- */
if (!customElements.get("ha-server-health-card")) {
	customElements.define("ha-server-health-card", HaServerHealthCard);
}

if (!customElements.get("ha-server-health-card-editor")) {
	customElements.define("ha-server-health-card-editor", HaServerHealthCardEditor);
}

window.customCards = window.customCards || [];
window.customCards.push({
	type: "ha-server-health-card",
	name: "HA Server Health Card",
	description: "Home Assistant server health and system monitoring: CPU, memory, RAM, disk, storage, database, network, entities, updates, backups, HAOS and Supervisor.",
	preview: true,
	documentationURL: "https://github.com/KroFR/ha-server-health-card",
});

console.info( `%c ❤️‍🩹 HA SERVER HEALTH CARD %c v${CARD_VERSION} `, "color: white; background: #039be5; font-weight: 700;", "color: #039be5; background: white; font-weight: 700;" );
