# Checkboxes

A list of three checkboxes that fight back. The first check is a perfect parry, the second shatters a hexagonal guard into crystal shards, and the third clears the chain with an ALL CLEAR banner.

One of twelve controls in [Aura Clash UI](../README.md). Live: https://aura-clash-ui.vercel.app/checkbox/

## Use it

```html
<script type="module" src="checkbox.js"></script>
<aura-checkbox items="Lint|Test|Ship"></aura-checkbox>
```

`checkbox.js` works on its own. Put the `sounds/` folder next to its folder (`../sounds/`) for the sampled sound effects, or call `AuraClash.sounds('/path/to/sounds/')`; without them it falls back to sounds synthesized in the browser.

| attribute | what it sets | default |
|---|---|---|
| `items` | the three row labels, split by | | Deploy to production|Ship v2 release|Shipped live |

| property or method | what it does |
|---|---|
| `checked` | an array of three booleans; set it to an array to change them |
| `setRow(i, on)` | tick or untick one row |

| event | when |
|---|---|
| `change` | e.detail is { index, checked } |

Theme, motion and element are page-wide: see [the main README](../README.md#theme-motion-element-sound).

## Limits

- The effects reach past the control's box, up to about 200 pixels each side. A parent with `overflow: hidden` cuts them off.
- Each control draws with WebGL2 and a few canvases. A dozen on one page is fine; a hundred is not.
- Checked in Chrome. Not yet tried in Safari or Firefox, or with a screen reader.
