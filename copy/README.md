# Copy button

A code line with a copy button. Hover the button and lightning grounds into a ring under the bar; click and a Z-shaped lightning cleave cuts across it, the text goes to the clipboard and the button glows COPIED.

One of twelve controls in [Aura Clash UI](../README.md). Live: https://aura-clash-ui.vercel.app/copy/

## Use it

```html
<script type="module" src="copy.js"></script>
<aura-copy text="gh repo clone finktheartist/aura-clash-ui"></aura-copy>
```

`copy.js` works on its own. Put the `sounds/` folder next to its folder (`../sounds/`) for the sampled sound effects, or call `AuraClash.sounds('/path/to/sounds/')`; without them it falls back to sounds synthesized in the browser.

| attribute | what it sets | default |
|---|---|---|
| `text` | what is shown and copied (or put it inside the element) | gh repo clone finktheartist/aura-clash-ui |

| property or method | what it does |
|---|---|
| `text` | change what is shown and copied |
| `reset()` | back to ready |

| event | when |
|---|---|
| `aura-copy` | after copying; e.detail is the text |

Theme, motion and element are page-wide: see [the main README](../README.md#theme-motion-element-sound).

## Limits

- The effects reach past the control's box, up to about 200 pixels each side. A parent with `overflow: hidden` cuts them off.
- Each control draws with WebGL2 and a few canvases. A dozen on one page is fine; a hundred is not.
- Checked in Chrome. Not yet tried in Safari or Firefox, or with a screen reader.
