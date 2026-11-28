# Radio group

Three options, Flame, Volt and Gale. Picking one fires twin homing ki bolts that spiral into its dot and burst into a hit-spark dome in that element's colour.

One of twelve controls in [Aura Clash UI](../README.md). Live: https://aura-clash-ui.vercel.app/radio/

## Use it

```html
<script type="module" src="radio.js"></script>
<aura-radio value="Volt"></aura-radio>
```

`radio.js` works on its own. Put the `sounds/` folder next to its folder (`../sounds/`) for the sampled sound effects, or call `AuraClash.sounds('/path/to/sounds/')`; without them it falls back to sounds synthesized in the browser.

| attribute | what it sets | default |
|---|---|---|
| `value` | which starts picked: Flame, Volt or Gale | Volt |
| `label` | the group's accessible name | Elemental affinity |

| property or method | what it does |
|---|---|
| `value` | Flame, Volt or Gale; setting it picks |
| `pick(name)` | same as setting value |

| event | when |
|---|---|
| `change` | e.detail is the picked value |

Theme, motion and element are page-wide: see [the main README](../README.md#theme-motion-element-sound).

## Limits

- The effects reach past the control's box, up to about 200 pixels each side. A parent with `overflow: hidden` cuts them off.
- Each control draws with WebGL2 and a few canvases. A dozen on one page is fine; a hundred is not.
- Checked in Chrome. Not yet tried in Safari or Firefox, or with a screen reader.
