# Notification

A notification that interrupts like a super move: the area dims, a slanted eye-glint cut-in strip slams across, and the message lands with a live fire border. Closing it slices it cleanly in half.

One of twelve controls in [Aura Clash UI](../README.md). Live: https://aura-clash-ui.vercel.app/toast/

## Use it

```html
<script type="module" src="toast.js"></script>
<aura-toast heading="Saved"></aura-toast>
```

`toast.js` works on its own. Put the `sounds/` folder next to its folder (`../sounds/`) for the sampled sound effects, or call `AuraClash.sounds('/path/to/sounds/')`; without them it falls back to sounds synthesized in the browser.

| attribute | what it sets | default |
|---|---|---|
| `heading` | the bold line | NEW MESSAGE |
| `message` | the text when arrive() has none | a rotating set |

| property or method | what it does |
|---|---|
| `arrive(text)` | show it with this text |
| `dismiss()` | slice it away |
| `open` | true while it is showing |

| event | when |
|---|---|
| `aura-dismiss` | when it is closed |

Theme, motion and element are page-wide: see [the main README](../README.md#theme-motion-element-sound).

## Limits

- The effects reach past the control's box, up to about 200 pixels each side. A parent with `overflow: hidden` cuts them off.
- Each control draws with WebGL2 and a few canvases. A dozen on one page is fine; a hundred is not.
- Checked in Chrome. Not yet tried in Safari or Firefox, or with a screen reader.
