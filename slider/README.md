# Slider

A range slider drawn as two energy beams pushing against each other. At 50 they deadlock; drag either way and one side overpowers the other until, at 0 or 100, the losing beam breaks.

One of twelve controls in [Aura Clash UI](../README.md). Live: https://aura-clash-ui.vercel.app/slider/

## Use it

```html
<script type="module" src="slider.js"></script>
<aura-slider value="50" label="Balance"></aura-slider>
```

`slider.js` works on its own. Put the `sounds/` folder next to its folder (`../sounds/`) for the sampled sound effects, or call `AuraClash.sounds('/path/to/sounds/')`; without them it falls back to sounds synthesized in the browser.

| attribute | what it sets | default |
|---|---|---|
| `value` | starting value, 0 to 100 | 50 |
| `label` | what a screen reader calls it | Beam clash power balance |

| property or method | what it does |
|---|---|
| `value` | 0 to 100; setting it animates there |
| `set(n)` | same as setting value |

| event | when |
|---|---|
| `change` | when the user lets go (e.detail is the value) |
| `input` | while dragging, like a range input |

Theme, motion and element are page-wide: see [the main README](../README.md#theme-motion-element-sound).

## Limits

- The effects reach past the control's box, up to about 200 pixels each side. A parent with `overflow: hidden` cuts them off.
- Each control draws with WebGL2 and a few canvases. A dozen on one page is fine; a hundred is not.
- Checked in Chrome. Not yet tried in Safari or Firefox, or with a screen reader.
