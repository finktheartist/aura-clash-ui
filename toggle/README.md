# Toggle

A switch that flash-steps. Turning it on leaves five afterimages and speed blades behind the knob, then a sonic boom, then it locks into overdrive with a ring orbiting it. Turning it off snuffs it out in smoke.

One of twelve controls in [Aura Clash UI](../README.md). Live: https://aura-clash-ui.vercel.app/toggle/

## Use it

```html
<script type="module" src="toggle.js"></script>
<aura-toggle label="Turbo"></aura-toggle>
```

`toggle.js` works on its own. Put the `sounds/` folder next to its folder (`../sounds/`) for the sampled sound effects, or call `AuraClash.sounds('/path/to/sounds/')`; without them it falls back to sounds synthesized in the browser.

| attribute | what it sets | default |
|---|---|---|
| `label` | the caption above it, also its accessible name | TURBO |
| `checked` | start on | off |

| property or method | what it does |
|---|---|
| `checked` | true or false; setting it plays the change |
| `set(on)` | same as setting checked |

| event | when |
|---|---|
| `change` | e.detail is the new checked |

Theme, motion and element are page-wide: see [the main README](../README.md#theme-motion-element-sound).

## Limits

- The effects reach past the control's box, up to about 200 pixels each side. A parent with `overflow: hidden` cuts them off.
- Each control draws with WebGL2 and a few canvases. A dozen on one page is fine; a hundred is not.
- Checked in Chrome. Not yet tried in Safari or Firefox, or with a screen reader.
