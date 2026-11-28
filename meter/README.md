# Progress

A progress bar that powers up in three levels. Each third it crosses flares up: LV.1, LV.2 with ground cracks and ribbons, LV.3 MAX with a full overdrive aura, a lightning storm and shockwaves.

One of twelve controls in [Aura Clash UI](../README.md). Live: https://aura-clash-ui.vercel.app/meter/

## Use it

```html
<script type="module" src="meter.js"></script>
<aura-meter value="0" label="Upload"></aura-meter>
```

`meter.js` works on its own. Put the `sounds/` folder next to its folder (`../sounds/`) for the sampled sound effects, or call `AuraClash.sounds('/path/to/sounds/')`; without them it falls back to sounds synthesized in the browser.

| attribute | what it sets | default |
|---|---|---|
| `value` | starting progress, 0 to 100 | 0 |
| `label` | what a screen reader calls it | Super meter |

| property or method | what it does |
|---|---|
| `value` | 0 to 100; setting it eases there |
| `set(fraction)` | progress from 0 to 1 |
| `level` | the power level reached, 0 to 3 |
| `replay()` | run the whole charge from empty |

It fires no events of its own.

Theme, motion and element are page-wide: see [the main README](../README.md#theme-motion-element-sound).

## Limits

- The effects reach past the control's box, up to about 200 pixels each side. A parent with `overflow: hidden` cuts them off.
- Each control draws with WebGL2 and a few canvases. A dozen on one page is fine; a hundred is not.
- Checked in Chrome. Not yet tried in Safari or Firefox, or with a screen reader.
