# Text input

A text field that charges up while you type. Focus lights a golden ki aura and lifts pebbles around it, every key throws sparks from the caret and counts a combo, and Enter lands a finisher.

One of twelve controls in [Aura Clash UI](../README.md). Live: https://aura-clash-ui.vercel.app/input/

## Use it

```html
<script type="module" src="input.js"></script>
<aura-input placeholder="Type a command" label="Command"></aura-input>
```

`input.js` works on its own. Put the `sounds/` folder next to its folder (`../sounds/`) for the sampled sound effects, or call `AuraClash.sounds('/path/to/sounds/')`; without them it falls back to sounds synthesized in the browser.

| attribute | what it sets | default |
|---|---|---|
| `placeholder` | like an input's | Enter command (press Enter) |
| `label` | what a screen reader calls it | Battle command |
| `value` | starting text | empty |

| property or method | what it does |
|---|---|
| `value` | the text |
| `focus()` | focus the field |
| `type(text)` | type it in, key by key, with the effects |

| event | when |
|---|---|
| `aura-submit` | on Enter; e.detail is the text |
| `input` | while typing, like any input |

Theme, motion and element are page-wide: see [the main README](../README.md#theme-motion-element-sound).

## Limits

- The effects reach past the control's box, up to about 200 pixels each side. A parent with `overflow: hidden` cuts them off.
- Each control draws with WebGL2 and a few canvases. A dozen on one page is fine; a hundred is not.
- Checked in Chrome. Not yet tried in Safari or Firefox, or with a screen reader.
