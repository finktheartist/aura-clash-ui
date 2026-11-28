# File dropzone

A drop target that forges whatever you drop. Drag a file over it and pentagon glyphs light up around it in ink flames; drop it and five lasers lock on, an energy pillar fires, and the file comes back as a verified crystal.

One of twelve controls in [Aura Clash UI](../README.md). Live: https://aura-clash-ui.vercel.app/dropzone/

## Use it

```html
<script type="module" src="dropzone.js"></script>
<aura-dropzone label="Drop your build" accept=".zip"></aura-dropzone>
```

`dropzone.js` works on its own. Put the `sounds/` folder next to its folder (`../sounds/`) for the sampled sound effects, or call `AuraClash.sounds('/path/to/sounds/')`; without them it falls back to sounds synthesized in the browser.

| attribute | what it sets | default |
|---|---|---|
| `label` | the text in the zone | Drop file to deploy |
| `accept` | like a file input's | anything |
| `multiple` | allow several files | off |

| property or method | what it does |
|---|---|
| `files` | the last FileList dropped or picked |
| `reset()` | back to empty |

| event | when |
|---|---|
| `aura-files` | e.detail is the FileList; clicking the zone opens a file picker |

Theme, motion and element are page-wide: see [the main README](../README.md#theme-motion-element-sound).

## Limits

- The effects reach past the control's box, up to about 200 pixels each side. A parent with `overflow: hidden` cuts them off.
- Each control draws with WebGL2 and a few canvases. A dozen on one page is fine; a hundred is not.
- Checked in Chrome. Not yet tried in Safari or Firefox, or with a screen reader.
