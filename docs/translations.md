# 🌍 Translations

HA Server Health Card uses JSON dictionaries in `dist/translations/` as the source of truth for UI translations. The card and visual editor load the selected language dynamically. English remains embedded in `ha-server-health-card.js` as a fallback if a translation cannot be loaded.

Currently supported and planned languages are:

| # | Language | Code | Status | Human verified | Translation file |
|---|---|---|---|---|---|
| 1 | English | `en` | ✅ Available | ✅ by [KroFR](https://github.com/KroFR) | [Download JSON](../dist/translations/en.json) |
| 2 | German | `de` | ✅ Available | ✅ by [PetziAt](https://github.com/PetziAt) | [Download JSON](../dist/translations/de.json) |
| 3 | French | `fr` | ✅ Available | ✅ by [KroFR](https://github.com/KroFR) | [Download JSON](../dist/translations/fr.json) |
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

## Adding a language

> [!IMPORTANT]
> AI-assisted translations are welcome, but contributions should only be submitted for languages you speak and understand.
> Please review and verify all translations yourself before opening a Pull Request. Automated tools are helpful, but they do not replace human verification.

There are two ways to contribute:

### Option 1: Request a new language

1. Open a [GitHub issue](https://github.com/KroFR/ha-server-health-card/issues/).
2. Select **New issue → Request a new language**.
3. Specify the language and regional variant, if relevant. Ideally, attach a file containing all the translated strings.

### Option 2: Submit a translation

1. Download an existing dictionary from the **Translation file** column above, such as [English (`en.json`)](../dist/translations/en.json), to use as a reference.
2. Create `dist/translations/<language-code>.json` using a lowercase BCP 47 tag for the filename (for example, `pt-br.json`). Set `meta.name` to the language’s display name and keep the `meta`, `common`, `diagnostic`, `card`, `sections`, `labels`, `editor` grouping.
3. Translate every value, preserving keys, placeholders (such as `{count}`), and the [plural categories](#plurals-with-intlpluralrules) required by `Intl.PluralRules`. Include `other`; do not write manual plural checks.
4. Test locally in Home Assistant. Verify translations, tooltips, diagnostics, warning messages, regional fallbacks, and mobile layouts.
5. Submit a [Pull Request](https://github.com/KroFR/ha-server-health-card/pulls) and ensure the GitHub Actions validation checks pass.

> [!NOTE]
> Translation JSON files are automatically generated after a Pull Request is merged. Contributors only need to update `TRANSLATIONS` in `ha-server-health-card.js`.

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
2. Select **New issue → Report a translation issue**.
3. Specify the language, the affected text, and your suggested correction.
4. Provide context or a screenshot if helpful.

### Option 2: Submit a correction

If you speak the language and would like to fix the translation directly:

1. Update the relevant entries in `dist/translations/<language-code>.json`.
2. Preserve translation keys, placeholders, and plural forms.
3. Verify the corrected text locally in Home Assistant.
4. Submit a [Pull Request](https://github.com/KroFR/ha-server-health-card/pulls) describing the changes.
