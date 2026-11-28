# Button

A button that hits like a finishing blow. Hold it and pressure rings close in and it crackles; let go and the frame goes black and white for two frames, a ki flare blows out behind it, debris cubes fly and ドゴォン! lands.

One of twelve controls in [Aura Clash UI](../README.md). Live: https://aura-clash-ui.vercel.app/button/

## Use it

```html
<script type="module" src="button.js"></script>
<aura-button label="Unleash"></aura-button>
```

`button.js` works on its own. Put the `sounds/` folder next to its folder (`../sounds/`) for the sampled sound effects, or call `AuraClash.sounds('/path/to/sounds/')`; without them it falls back to sounds synthesized in the browser.

| attribute | what it sets | default |
|---|---|---|
| `label` | the text on it (or put the text inside the element) | Unleash |
| `disabled` | like a button's | off |

| property or method | what it does |
|---|---|
| `fire(power)` | play the release without a press; power 1 to 1.5 |
| `disabled` | true or false |

| event | when |
|---|---|
| `click` | on release, like any button |

Theme, motion and element are page-wide: see [the main README](../README.md#theme-motion-element-sound).

## Limits

- The effects reach past the control's box, up to about 200 pixels each side. A parent with `overflow: hidden` cuts them off.
- Each control draws with WebGL2 and a few canvases. A dozen on one page is fine; a hundred is not.
- Checked in Chrome. Not yet tried in Safari or Firefox, or with a screen reader.
