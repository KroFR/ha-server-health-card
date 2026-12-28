# 🌍 Translations

Help translate **HA Server Health Card** into your language. You do not need to know JavaScript. Each language has its own JSON file, and GitHub Actions handles the generated files after your pull request is merged.

Please contribute only to languages you understand well. AI tools are welcome for a first draft, but review every translation yourself.

## Available languages

| Language | Code | Reviewed by | JSON file |
| --- | --- | --- | --- |
| English | `en` | [KroFR](https://github.com/KroFR) | [en.json](../dist/translations/en.json) |
| German | `de` | [PetziAt](https://github.com/PetziAt) | [de.json](../dist/translations/de.json) |
| French | `fr` | [KroFR](https://github.com/KroFR) | [fr.json](../dist/translations/fr.json) |

> [!IMPORTANT]
> AI-assisted translations are welcome, but contributions should only be submitted for languages you speak and understand.
> Please review and verify all translations yourself before opening a Pull Request. Automated tools are helpful, but they do not replace human verification.

## Add a new language

1. Open [en.json](../dist/translations/en.json) and use it as your template. On GitHub, select **Raw** to download it, or use **Edit** in your fork.
2. Create a file in `dist/translations/` named after your language code, such as `it.json` for Italian or `pt-br.json` for Brazilian Portuguese. Use lowercase language codes.
3. Change `meta.name` to the name of your language, then translate the text values. **Keep all JSON keys, section names, braces and placeholders unchanged.** For example, translate `"{count} backups"`, but keep `{count}` exactly as written.
4. Check that the JSON is valid. Keep commas and quotation marks in place. If possible, test the language in Home Assistant, including the visual editor and mobile view.
5. Open a [pull request](https://github.com/KroFR/ha-server-health-card/pulls) with your new JSON file. Check that **Translation Tests** passes. If it fails, open the failed check to see which key needs attention.

**You do not need to edit** `ha-server-health-card.js`, `manifest.json`, or any workflow. After the pull request is merged, GitHub Actions generates and publishes the required updates automatically.

### Example

Keep the key on the left and translate only the text on the right:

```json
{
  "unavailable": "Non disponibile"
}
```

This is an example of a single entry, not a complete language file. Copy the full `en.json` template for your contribution.

## Plural forms and placeholders

Some messages change depending on a number. You will see entries such as:

```json
"backupCount": {
  "one": "{count} backup",
  "other": "{count} backups"
}
```

- Keep `{count}` unchanged. The card inserts the number automatically.
- Translate each form naturally into your language.
- Always keep `other`. Some languages also need `zero`, `two`, `few`, or `many`.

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

If you are unsure, consult the [Unicode plural rules](https://cldr.unicode.org/index/cldr-spec/plural-rules) or ask in your pull request.

## Improve an existing translation

1. Open the language's JSON file in the table above.
2. Correct the text while keeping its key and any placeholders unchanged.
3. Submit a [pull request](https://github.com/KroFR/ha-server-health-card/pulls) explaining what you changed.

Prefer to report an issue? Open a [translation issue](https://github.com/KroFR/ha-server-health-card/issues) and include the language, the current text, your suggested wording, and a screenshot if useful.

## Need help?

You can [request a new language or ask a question](https://github.com/KroFR/ha-server-health-card/issues) without editing any code. Mention the language and regional variant you want to contribute.

### For maintainers

The JSON files in `dist/translations/` are the source of truth. The English fallback is embedded in the card for offline availability. `Translation Sync` regenerates the manifest and embedded English fallback after merges to `main`. Contributors should edit JSON dictionaries only.
