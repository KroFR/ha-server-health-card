# 🌍 Translations

HA Server Health Card keeps its UI translations in the `TRANSLATIONS` object in `ha-server-health-card.js`. The card and visual editor share this dictionary.

Currently supported and planned languages are:

| # | Language | Code | Status | Human verified | Translation file |
|---|---|---|---|---|---|
| 1 | English | `en` | ✅ Available | ✅ by [KroFR](https://github.com/KroFR) | [Download JSON](../translations/en.json) |
| 2 | German | `de` | ✅ Available | ✅ by [PetziAt](https://github.com/PetziAt) | [Download JSON](../translations/de.json) |
| 3 | French | `fr` | ✅ Available | ✅ by [KroFR](https://github.com/KroFR) | [Download JSON](../translations/fr.json) |
| 4 | Dutch | `nl` | Planned | N/A | N/A |
| 5 | Chinese (Simplified) | `zh-hans` | Planned | N/A | N/A |
| 6 | Italian | `it` | Planned | N/A | N/A |
| 7 | Spanish | `es` | Planned | N/A | N/A |
| 8 | Polish | `pl` | Planned | N/A | N/A |
| 9 | Portuguese | `pt` / `pt-br` | Planned | N/A | N/A |
| 10 | Swedish | `sv` | Planned | N/A | N/A |
| 11 | Russian | `ru` | Planned | N/A | N/A |
| 12 | Czech | `cs` | Planned | N/A | N/A |
| 13 | Danish | `da` | Planned | N/A | N/A |
| 14 | Norwegian Bokmål | `nb` | Planned | N/A | N/A |
| 15 | Romanian | `ro` | Planned | N/A | N/A |
| 16 | Ukrainian | `uk` | Planned | N/A | N/A |
| 17 | Hungarian | `hu` | Planned | N/A | N/A |
| 18 | Finnish | `fi` | Planned | N/A | N/A |
| 19 | Japanese | `ja` | Planned | N/A | N/A |
| 20 | Slovak | `sk` | Planned | N/A | N/A |

## Translation reference files

The **Translation file** column above provides downloadable JSON dictionaries for the languages currently supported by HA Server Health Card. Use one as a reference when preparing a new translation.

1. Download an existing JSON file, such as [English (`en.json`)](../translations/en.json).
2. Translate the values while preserving every key, interpolation placeholder (such as `{count}`), and plural category structure. Follow the [`Intl.PluralRules` guidelines](#plurals-with-intlpluralrules) below.
3. Add your translated dictionary to `TRANSLATIONS` in `ha-server-health-card.js`, using the appropriate lowercase BCP 47 language tag. Ensure the language is available in the visual editor.
4. Submit your Pull Request. GitHub Actions validates the translation, and the reference JSON files are automatically generated after merging.

> [!NOTE]
> JSON files are generated references, not the card's translation source. Do not submit changes to `translations/*.json` alone. The source of truth remains `TRANSLATIONS` in `ha-server-health-card.js`.

## Adding a language

> [!IMPORTANT]
> AI-assisted translations are welcome, but contributions should only be submitted for languages you speak and understand.
> Please review and verify all translations yourself before opening a Pull Request. Automated tools are helpful, but they do not replace human verification.

There are two ways to contribute a new language to HA Server Health Card.

### Option 1: Request a new language

If you would like to see your language supported:

1. Open a new [GitHub issue](https://github.com/KroFR/ha-server-health-card/issues/).
2. Select **New issue → Translation → Request a new language**.
3. Provide the requested language and any relevant regional variant.
4. Ideally, attach a file containing all the translated strings.

### Option 2: Submit a translation

If you would like to contribute a translation directly, open a [Pull Request](https://github.com/KroFR/ha-server-health-card/pulls) following these guidelines:

1. Add a language dictionary to `TRANSLATIONS` using a lowercase BCP 47 tag with hyphens, such as `pt-br`. Follow the existing `meta`, `common`, `diagnostic`, `card`, `sections`, `labels`, `editor` grouping.
2. Translate every key, preserving interpolation placeholders and plural objects.
3. Follow the `Intl.PluralRules` conventions described below. Include `other` and any additional plural forms required by the language's CLDR rules. Do not implement manual singular/plural checks.
4. Test locally in Home Assistant. Verify translations, tooltips, diagnostics, warning messages, regional fallbacks, and mobile layouts.
5. Ensure the new language is selectable in the visual editor. Automatic locale resolution already uses the available dictionary keys.
6. GitHub Actions automatically validates the Pull Request. Ensure all checks pass before requesting a review.

Once your translation is ready, submit your Pull Request for review.

## Plurals with `Intl.PluralRules`

Different languages have different rules for singular and plural forms.

`Intl.PluralRules` is a built-in JavaScript API that automatically determines the correct plural category based on the selected language and a number.

Instead of manually checking whether a number equals `1`, HA Server Health Card uses `Intl.PluralRules` to select the appropriate translation.

### How it works

For example, English and French use different plural rules:

| Count | English | French |
|---|---|---|
| 0 | 0 backups | 0 sauvegarde |
| 1 | 1 backup | 1 sauvegarde |
| 2 | 2 backups | 2 sauvegardes |
| 5 | 5 backups | 5 sauvegardes |

The correct form is automatically selected according to the language.

### Defining plural translations

Plural translations use an object containing the appropriate forms.

For example:

**English**
```javascript
backupCount: {
    one: "{count} backup",
    other: "{count} backups"
}
```

**French**
```javascript
backupCount: {
    one: "{count} sauvegarde",
    other: "{count} sauvegardes"
}
```

**Polish**
```javascript
backupCount: {
    one: "{count} kopia zapasowa",
    few: "{count} kopie zapasowe",
    many: "{count} kopii zapasowych",
    other: "{count} kopii zapasowej"
}
```

The `{count}` placeholder is automatically replaced with the formatted number.

### Plural categories

`Intl.PluralRules` supports six possible categories:

| Category | Description |
|---|---|
| `zero` | Special form for zero, when required |
| `one` | Singular-like form |
| `two` | Dual form, used by some languages |
| `few` | Form used for certain small-number patterns |
| `many` | Form used for certain larger-number patterns |
| `other` | Default form and required fallback |

Not every language uses all six categories.

For example:
- English, French, and German generally use `one` and `other`.
- Russian uses `one`, `few`, `many`, and `other`.
- Arabic uses all six categories.

**Important:** Plural categories are language-specific. A category such as `one` does not necessarily mean the number is exactly `1`.

When adding a language:
- Always provide the `other` form.
- Include the additional categories required by the language.
- Preserve the `{count}` placeholder where present.
- Do not manually implement plural rules.

HA Server Health Card automatically selects the correct form using `Intl.PluralRules` and formats the number using `Intl.NumberFormat`.

### Further information

For more details, refer to the official documentation:

- [MDN Web Docs: Intl.PluralRules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules)
- [Unicode CLDR: Language Plural Rules](https://cldr.unicode.org/index/cldr-spec/plural-rules)

## Reviewing or correcting a translation

If you notice an incorrect, unclear, or unnatural translation, your feedback is welcome.

There are two ways to suggest improvements:

### Option 1: Report a translation issue

1. Open a new [GitHub issue](https://github.com/KroFR/ha-server-health-card/issues).
2. Select **New issue → Translation → Report an incorect translation**.
3. Specify the language, the affected text, and your suggested correction.
4. Provide context or a screenshot if helpful.

### Option 2: Submit a correction

If you speak the language and would like to fix the translation directly:

1. Update the relevant entries in `TRANSLATIONS`.
2. Preserve translation keys, placeholders, and plural forms.
3. Verify the corrected text in Home Assistant.
4. Submit a [Pull Request](https://github.com/KroFR/ha-server-health-card/pulls) describing the changes.
