# Hold to confirm

A button you hold to confirm something you cannot undo. A violet vortex and a rune seal draw themselves as you hold, gravity implodes toward the middle, and at 100% it detonates into a crater with DONE / 完了!. Let go early and it drains away.

One of twelve controls in [Aura Clash UI](../README.md). Live: https://aura-clash-ui.vercel.app/hold/

## Use it

```html
<script type="module" src="hold.js"></script>
<aura-hold label="Hold to delete"></aura-hold>
```

`hold.js` works on its own. Put the `sounds/` folder next to its folder (`../sounds/`) for the sampled sound effects, or call `AuraClash.sounds('/path/to/sounds/')`; without them it falls back to sounds synthesized in the browser.

| attribute | what it sets | default |
|---|---|---|
| `label` | the text on it, also its accessible name | HOLD TO CONFIRM |

| property or method | what it does |
|---|---|
| `progress` | how far the hold has got, 0 to 1 |
| `state` | what it is doing now |
| `reset()` | back to rest |

| event | when |
|---|---|
| `aura-confirm` | when the hold completes, before the detonation plays |

Theme, motion and element are page-wide: see [the main README](../README.md#theme-motion-element-sound).

## Limits

- The effects reach past the control's box, up to about 200 pixels each side. A parent with `overflow: hidden` cuts them off.
- Each control draws with WebGL2 and a few canvases. A dozen on one page is fine; a hundred is not.
- Checked in Chrome. Not yet tried in Safari or Firefox, or with a screen reader.
