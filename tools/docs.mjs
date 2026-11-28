// node tools/docs.mjs   writes each control's demo page and README, registry.json and llms.txt from the table below.
// Edit the table, not the generated files.
import { writeFileSync, mkdirSync, readdirSync } from 'node:fs';

const SITE = 'https://aura-clash-ui.vercel.app';
const REPO = 'https://github.com/finktheartist/aura-clash-ui';

const C = [
  { n: 'button', title: 'Button', tag: 'aura-button',
    say: 'A button that hits like a finishing blow. Hold it and pressure rings close in and it crackles; let go and the frame goes black and white for two frames, a ki flare blows out behind it, debris cubes fly and ドゴォン! lands.',
    html: '<aura-button label="Unleash"></aura-button>',
    attrs: [['label', 'the text on it (or put the text inside the element)', 'Unleash'], ['disabled', 'like a button\'s', 'off']],
    props: [['fire(power)', 'play the release without a press; power 1 to 1.5'], ['disabled', 'true or false']],
    events: [['click', 'on release, like any button']],
    try: 'Hold the button for a second, then let go.' },
  { n: 'slider', title: 'Slider', tag: 'aura-slider',
    say: 'A range slider drawn as two energy beams pushing against each other. At 50 they deadlock; drag either way and one side overpowers the other until, at 0 or 100, the losing beam breaks.',
    html: '<aura-slider value="50" label="Balance"></aura-slider>',
    attrs: [['value', 'starting value, 0 to 100', '50'], ['label', 'what a screen reader calls it', 'Beam clash power balance']],
    props: [['value', '0 to 100; setting it animates there'], ['set(n)', 'same as setting value']],
    events: [['change', 'when the user lets go (e.detail is the value)'], ['input', 'while dragging, like a range input']],
    try: 'Drag it all the way to one end.' },
  { n: 'meter', title: 'Progress', tag: 'aura-meter',
    say: 'A progress bar that powers up in three levels. Each third it crosses flares up: LV.1, LV.2 with ground cracks and ribbons, LV.3 MAX with a full overdrive aura, a lightning storm and shockwaves.',
    html: '<aura-meter value="0" label="Upload"></aura-meter>',
    attrs: [['value', 'starting progress, 0 to 100', '0'], ['label', 'what a screen reader calls it', 'Super meter']],
    props: [['value', '0 to 100; setting it eases there'], ['set(fraction)', 'progress from 0 to 1'], ['level', 'the power level reached, 0 to 3'], ['replay()', 'run the whole charge from empty']],
    events: [],
    try: 'Watch it charge, or press LV.1, LV.2, LV.3 or Replay.' },
  { n: 'checkbox', title: 'Checkboxes', tag: 'aura-checkbox',
    say: 'A list of three checkboxes that fight back. The first check is a perfect parry, the second shatters a hexagonal guard into crystal shards, and the third clears the chain with an ALL CLEAR banner.',
    html: '<aura-checkbox items="Lint|Test|Ship"></aura-checkbox>',
    attrs: [['items', 'the three row labels, split by |', 'Deploy to production|Ship v2 release|Shipped live']],
    props: [['checked', 'an array of three booleans; set it to an array to change them'], ['setRow(i, on)', 'tick or untick one row']],
    events: [['change', 'e.detail is { index, checked }']],
    try: 'Tick all three, top to bottom.' },
  { n: 'toggle', title: 'Toggle', tag: 'aura-toggle',
    say: 'A switch that flash-steps. Turning it on leaves five afterimages and speed blades behind the knob, then a sonic boom, then it locks into overdrive with a ring orbiting it. Turning it off snuffs it out in smoke.',
    html: '<aura-toggle label="Turbo"></aura-toggle>',
    attrs: [['label', 'the caption above it, also its accessible name', 'TURBO'], ['checked', 'start on', 'off']],
    props: [['checked', 'true or false; setting it plays the change'], ['set(on)', 'same as setting checked']],
    events: [['change', 'e.detail is the new checked']],
    try: 'Flip it on, wait for the boom, flip it off.' },
  { n: 'tabs', title: 'Tabs', tag: 'aura-tabs',
    say: 'Three tabs where switching throws a curved energy slash from the old tab to the new one, and the tab you land on burns with a stance-coloured aura: flame, volt or void.',
    html: '<aura-tabs tabs="Overview|Specs|Reviews" panels="First panel text|Second|Third"></aura-tabs>',
    attrs: [['tabs', 'the three tab names, split by |', 'Form 1|Form 2|Form 3'], ['panels', 'the text under each tab, split by |', 'the three stance lines']],
    props: [['selected', 'index of the open tab, 0 to 2; setting it switches'], ['select(i)', 'same as setting selected']],
    events: [['change', 'e.detail is the new index']],
    try: 'Click Form 3, then use the arrow keys.' },
  { n: 'input', title: 'Text input', tag: 'aura-input',
    say: 'A text field that charges up while you type. Focus lights a golden ki aura and lifts pebbles around it, every key throws sparks from the caret and counts a combo, and Enter lands a finisher.',
    html: '<aura-input placeholder="Type a command" label="Command"></aura-input>',
    attrs: [['placeholder', 'like an input\'s', 'Enter command (press Enter)'], ['label', 'what a screen reader calls it', 'Battle command'], ['value', 'starting text', 'empty']],
    props: [['value', 'the text'], ['focus()', 'focus the field'], ['type(text)', 'type it in, key by key, with the effects']],
    events: [['aura-submit', 'on Enter; e.detail is the text'], ['input', 'while typing, like any input']],
    try: 'Click in, type a word, press Enter.' },
  { n: 'radio', title: 'Radio group', tag: 'aura-radio',
    say: 'Three options, Flame, Volt and Gale. Picking one fires twin homing ki bolts that spiral into its dot and burst into a hit-spark dome in that element\'s colour.',
    html: '<aura-radio value="Volt"></aura-radio>',
    attrs: [['value', 'which starts picked: Flame, Volt or Gale', 'Volt'], ['label', 'the group\'s accessible name', 'Elemental affinity']],
    props: [['value', 'Flame, Volt or Gale; setting it picks'], ['pick(name)', 'same as setting value']],
    events: [['change', 'e.detail is the picked value']],
    try: 'Pick each one in turn.' },
  { n: 'hold', title: 'Hold to confirm', tag: 'aura-hold',
    say: 'A button you hold to confirm something you cannot undo. A violet vortex and a rune seal draw themselves as you hold, gravity implodes toward the middle, and at 100% it detonates into a crater with DONE / 完了!. Let go early and it drains away.',
    html: '<aura-hold label="Hold to delete"></aura-hold>',
    attrs: [['label', 'the text on it, also its accessible name', 'HOLD TO CONFIRM']],
    props: [['progress', 'how far the hold has got, 0 to 1'], ['state', 'what it is doing now'], ['reset()', 'back to rest']],
    events: [['aura-confirm', 'when the hold completes, before the detonation plays']],
    try: 'Press and hold for about three seconds.' },
  { n: 'toast', title: 'Notification', tag: 'aura-toast',
    say: 'A notification that interrupts like a super move: the area dims, a slanted eye-glint cut-in strip slams across, and the message lands with a live fire border. Closing it slices it cleanly in half.',
    html: '<aura-toast heading="Saved"></aura-toast>',
    attrs: [['heading', 'the bold line', 'NEW MESSAGE'], ['message', 'the text when arrive() has none', 'a rotating set']],
    props: [['arrive(text)', 'show it with this text'], ['dismiss()', 'slice it away'], ['open', 'true while it is showing']],
    events: [['aura-dismiss', 'when it is closed']],
    try: 'Press Send cut-in alert, then click ×.' },
  { n: 'dropzone', title: 'File dropzone', tag: 'aura-dropzone',
    say: 'A drop target that forges whatever you drop. Drag a file over it and pentagon glyphs light up around it in ink flames; drop it and five lasers lock on, an energy pillar fires, and the file comes back as a verified crystal.',
    html: '<aura-dropzone label="Drop your build" accept=".zip"></aura-dropzone>',
    attrs: [['label', 'the text in the zone', 'Drop file to deploy'], ['accept', 'like a file input\'s', 'anything'], ['multiple', 'allow several files', 'off']],
    props: [['files', 'the last FileList dropped or picked'], ['reset()', 'back to empty']],
    events: [['aura-files', 'e.detail is the FileList; clicking the zone opens a file picker']],
    try: 'Drag the build-v2.zip card onto the zone, or drop a file from your desktop.' },
  { n: 'copy', title: 'Copy button', tag: 'aura-copy',
    say: 'A code line with a copy button. Hover the button and lightning grounds into a ring under the bar; click and a Z-shaped lightning cleave cuts across it, the text goes to the clipboard and the button glows COPIED.',
    html: '<aura-copy text="gh repo clone finktheartist/aura-clash-ui"></aura-copy>',
    attrs: [['text', 'what is shown and copied (or put it inside the element)', 'gh repo clone finktheartist/aura-clash-ui']],
    props: [['text', 'change what is shown and copied'], ['reset()', 'back to ready']],
    events: [['aura-copy', 'after copying; e.detail is the text']],
    try: 'Hover COPY, then click it.' },
];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const table = (head, rows) => rows.length ? `| ${head.join(' | ')} |\n|${head.map(() => '---').join('|')}|\n${rows.map((r) => `| ${r.map((c, i) => (i === 0 ? '`' + c + '`' : c)).join(' | ')} |`).join('\n')}\n` : '';

for (const c of C) {
  mkdirSync(c.n, { recursive: true });
  writeFileSync(`${c.n}/README.md`, `# ${c.title}

${c.say}

One of twelve controls in [Aura Clash UI](../README.md). Live: ${SITE}/${c.n}/

## Use it

\`\`\`html
<script type="module" src="${c.n}.js"></script>
${c.html}
\`\`\`

\`${c.n}.js\` works on its own. Put the \`sounds/\` folder next to its folder (\`../sounds/\`) for the sampled sound effects, or call \`AuraClash.sounds('/path/to/sounds/')\`; without them it falls back to sounds synthesized in the browser.

${table(['attribute', 'what it sets', 'default'], c.attrs)}
${table(['property or method', 'what it does'], c.props)}
${c.events.length ? table(['event', 'when'], c.events) : 'It fires no events of its own.\n'}
Theme, motion and element are page-wide: see [the main README](../README.md#theme-motion-element-sound).

## Limits

- The effects reach past the control's box, up to about 200 pixels each side. A parent with \`overflow: hidden\` cuts them off.
- Each control draws with WebGL2 and a few canvases. A dozen on one page is fine; a hundred is not.
- Checked in Chrome. Not yet tried in Safari or Firefox, or with a screen reader.
`);

  writeFileSync(`${c.n}/index.html`, `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Aura Clash ${c.title}</title>
<meta name="description" content="${esc(c.say)}">
<style>
  :root { --page: #f6f1e7; --text: #17121f; --mute: #686074; }
  :root[data-aura-theme="dark"] { --page: #0b0d17; --text: #eef1ff; --mute: #9aa3c4; }
  html { background: var(--page); }
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; color: var(--text); font: 15px/1.45 ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif; }
  main { width: min(640px, 100vw - 32px); padding: 40px 0 60px; }
  h1 { margin: 0; font: italic 900 26px/1.1 ui-sans-serif, system-ui, sans-serif; letter-spacing: .02em; }
  .sub { margin: 6px 0 0; color: var(--mute); }
  .sub a { color: inherit; }
  .stage { padding: 56px 0 24px; min-height: 300px; display: flex; flex-direction: column; }
  .stage > * { flex: 1; }
  .hint, .said { margin: 0; color: var(--mute); text-align: center; } .said { min-height: 2.9em; font-size: 13px; margin-top: 6px; }
  .embed body { place-items: start center; min-height: 0; } .embed h1, .embed .sub, .embed .hint { display: none; } .embed main { padding: 0; } .embed .stage { padding-top: 24px; }
</style>
<script>
  // ?theme=dark  ?motion=twos  ?el=thunder|solar  ?embed=1
  const q = new URLSearchParams(location.search), h = document.documentElement;
  if (q.get('theme') === 'dark') h.dataset.auraTheme = 'dark';
  if (q.get('motion') === 'twos') h.dataset.auraMotion = 'twos';
  if (q.get('el')) h.dataset.auraElement = q.get('el');
  if (q.get('embed') === '1') h.classList.add('embed');
</script>
<script type="module" src="${c.n}.js"></script>
</head>
<body>
<main>
  <h1>${c.title}</h1>
  <p class="sub">${esc(c.say)} <a href="../gallery/">All twelve</a> · <a href="${REPO}/tree/main/${c.n}">Docs</a></p>
  <div class="stage">${c.html.replace(/><\//, ' demo status></')}</div>
  <p class="hint">${esc(c.try)}</p>
  <p class="said" aria-live="polite"></p>
</main>
<script type="module">
  // This page's own wiring. The control is all in ${c.n}.js.
  await customElements.whenDefined('${c.tag}');
  const el = document.querySelector('${c.tag}'), said = document.querySelector('.said');
  for (const t of ${JSON.stringify(c.events.map((e) => e[0]).filter((t) => t !== 'input'))}) el.addEventListener(t, (e) => { said.textContent = t + (e.detail !== undefined && e.detail !== null ? ': ' + JSON.stringify(e.detail instanceof FileList ? [...e.detail].map((f) => f.name) : e.detail) : ''); });
</script>
</body>
</html>
`);
}

// The gallery's copy buttons use the same examples as the component READMEs.
const examples = Object.fromEntries(C.map((c) => [c.n, c.html]));
writeFileSync('gallery/examples.js', `export default ${JSON.stringify(examples, null, 2)};\n`);

// shadcn registry: each control, plus the sounds, plus everything in one file
const files = (dir) => readdirSync(dir).filter((f) => f.endsWith('.wav')).sort();
const registry = {
  $schema: 'https://ui.shadcn.com/schema/registry.json',
  name: 'aura-clash-ui',
  homepage: SITE,
  items: [
    ...C.map((c) => ({
      name: c.n, type: 'registry:file', title: `Aura Clash ${c.title}`,
      description: `${c.say} Defines <${c.tag}>. One ES module, no dependencies.`,
      author: 'Justin Finkelman <https://github.com/finktheartist>',
      categories: [c.n, 'anime', 'animation', 'webgl'],
      files: [{ path: `${c.n}/${c.n}.js`, type: 'registry:file', target: `~/public/aura-clash-ui/${c.n}/${c.n}.js` }],
      docs: `Load /aura-clash-ui/${c.n}/${c.n}.js with <script type="module">, then use ${c.html}. Add the "sounds" item for sampled sound effects. More: ${SITE}/${c.n}/`,
    })),
    { name: 'all', type: 'registry:file', title: 'Aura Clash UI (all twelve)', description: 'Every Aura Clash control in one ES module.', author: 'Justin Finkelman <https://github.com/finktheartist>', categories: ['anime', 'animation', 'webgl'],
      files: [{ path: 'aura-clash.js', type: 'registry:file', target: '~/public/aura-clash-ui/aura-clash.js' }] },
    { name: 'sounds', type: 'registry:file', title: 'Aura Clash sounds', description: 'The 30 sampled sound effects (about 9 MB of WAV). Without them the controls synthesize their sounds.', author: 'Justin Finkelman <https://github.com/finktheartist>', categories: ['audio'],
      files: files('sounds').map((f) => ({ path: `sounds/${f}`, type: 'registry:file', target: `~/public/aura-clash-ui/sounds/${f}` })) },
  ],
};
writeFileSync('registry.json', JSON.stringify(registry, null, 2) + '\n');

writeFileSync('llms.txt', `# Aura Clash UI

> Twelve ordinary web controls (button, slider, progress, checkboxes, toggle, tabs, text input, radio group, hold to confirm, notification, file dropzone, copy button) with real-time anime fighting-game effects: WebGL2 shader auras, Canvas2D sakuga lines and debris, inked katakana sound-effect lettering, and sampled or synthesized sound. Each is a custom element in one ES module with no dependencies. MIT licensed.

Live gallery: ${SITE}/gallery/
Source: ${REPO}

## Drop-in components

Load each with <script type="module">. Each file carries the whole runtime; the first one loaded sets window.AuraClash and the rest reuse it, so any mix shares one theme, element and sound engine. Or load aura-clash.js for all twelve.

${C.map((c) => `- [${c.title}](${SITE}/${c.n}/${c.n}.js): ${c.say} \`<${c.tag}>\`: ${c.html}. ${c.props.map((p) => p[0]).join(', ')}${c.events.length ? '; events: ' + c.events.map((e) => e[0]).join(', ') : ''}. [Docs](${REPO}/blob/main/${c.n}/README.md)`).join('\n')}
- [All twelve](${SITE}/aura-clash.js): every control in one module.

Install any one with the shadcn CLI: \`npx shadcn add finktheartist/aura-clash-ui/NAME\`, where NAME is ${C.map((c) => c.n).join(', ')}, all or sounds.

## Page-wide settings

- Theme: AuraClash.setTheme('dark' | 'paper'), or <html data-aura-theme="dark"> before the script loads.
- Motion: AuraClash.setMotion('twos' | 'smooth'). On twos steps every effect at 12 fps like hand-drawn animation.
- Element: AuraClash.setElement('arcane' | 'thunder' | 'solar') recolours every control.
- Sound: AuraClash.muted = true. AuraClash.sounds(url) points at your copy of the sounds folder.
- Backdrop: AuraClash.field(true) adds the WebGL glass field behind the page that the controls' glass refracts.
- The runtime sets :where(html, body) { overflow-x: clip } so effects never make the page scroll sideways.
`);

console.log('wrote', C.length, 'control pages and READMEs, registry.json, llms.txt');
