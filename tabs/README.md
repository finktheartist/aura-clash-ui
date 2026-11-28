# Tabs

Three tabs where switching throws a curved energy slash from the old tab to the new one, and the tab you land on burns with a stance-coloured aura: flame, volt or void.

One of twelve controls in [Aura Clash UI](../README.md). Live: https://aura-clash-ui.vercel.app/tabs/

## Use it

```html
<script type="module" src="tabs.js"></script>
<aura-tabs tabs="Overview|Specs|Reviews" panels="First panel text|Second|Third"></aura-tabs>
```

`tabs.js` works on its own. Put the `sounds/` folder next to its folder (`../sounds/`) for the sampled sound effects, or call `AuraClash.sounds('/path/to/sounds/')`; without them it falls back to sounds synthesized in the browser.

| attribute | what it sets | default |
|---|---|---|
| `tabs` | the three tab names, split by | | Form 1|Form 2|Form 3 |
| `panels` | the text under each tab, split by | | the three stance lines |

| property or method | what it does |
|---|---|
| `selected` | index of the open tab, 0 to 2; setting it switches |
| `select(i)` | same as setting selected |

| event | when |
|---|---|
| `change` | e.detail is the new index |

Theme, motion and element are page-wide: see [the main README](../README.md#theme-motion-element-sound).

## Limits

- The effects reach past the control's box, up to about 200 pixels each side. A parent with `overflow: hidden` cuts them off.
- Each control draws with WebGL2 and a few canvases. A dozen on one page is fine; a hundred is not.
- Checked in Chrome. Not yet tried in Safari or Firefox, or with a screen reader.
