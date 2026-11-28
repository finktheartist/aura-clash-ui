// node tools/smoke.mjs [url]   calls every control's methods and presses every demo chip, then reports any page error.
import { open, sleep } from './cdp.mjs';
const url = process.argv[2] || 'http://127.0.0.1:8231/gallery/';
const p = await open({ width: 1280, height: 900 });
await p.go(url, 3500);
const steps = [
  ['aura-button', 'fire(1)'], ['aura-button', 'fire(1.5)'],
  ['aura-slider', 'set(84)'], ['aura-slider', 'set(100)'], ['aura-slider', 'set(0)'], ['aura-slider', 'set(50)'], ['aura-slider', 'demo()'],
  ['aura-meter', 'setLevel(1)'], ['aura-meter', 'setLevel(2)'], ['aura-meter', 'setLevel(3)'], ['aura-meter', 'replay()'],
  ['aura-checkbox', 'set(true)'], ['aura-checkbox', 'demo()'], ['aura-checkbox', 'reset()'],
  ['aura-toggle', 'set(true)'], ['aura-toggle', 'set(false)'], ['aura-toggle', 'demo()'], ['aura-toggle', 'reset()'],
  ['aura-tabs', 'select(1)'], ['aura-tabs', 'select(2)'], ['aura-tabs', 'select(0)'],
  ['aura-input', 'focus()'], ['aura-input', 'type("finisher")'], ['aura-input', 'execute()'], ['aura-input', 'blur()'],
  ['aura-radio', 'pick("Flame")'], ['aura-radio', 'pick("Gale")'],
  ['aura-hold', 'setProgress(0.5)'], ['aura-hold', 'detonate()'], ['aura-hold', 'reset()'], ['aura-hold', 'demo()'],
  ['aura-toast', 'arrive()'], ['aura-toast', 'dismiss()'],
  ['aura-dropzone', 'hover()'], ['aura-dropzone', 'lock()'], ['aura-dropzone', 'impact()'], ['aura-dropzone', 'verify()'], ['aura-dropzone', 'reset()'], ['aura-dropzone', 'demo()'],
  ['aura-copy', 'stance()'], ['aura-copy', 'cleave()'], ['aura-copy', 'copied()'], ['aura-copy', 'reset()'], ['aura-copy', 'demo()'],
];
for (const [tag, call] of steps) {
  const before = p.logs.length;
  try { await p.ev(`(async () => { const e = document.querySelector('${tag}'); e.scrollIntoView({ block: 'center' }); await e.${call}; })()`); }
  catch (err) { p.logs.push(`CALL ${tag}.${call}: ${err.message.split('\n')[0]}`); }
  await sleep(call.startsWith('demo') || call.startsWith('replay') ? 2500 : 700);
  if (p.logs.length > before) console.log(`${tag}.${call}\n  ` + p.logs.slice(before).join('\n  '));
}
// every demo chip, then theme, motion and element changes
const chips = await p.ev(`[...document.querySelectorAll('main section > *:nth-child(2)')].flatMap((el) => [...el.shadowRoot.querySelectorAll('.chip, [class$="-chips"] button')].map((b, i) => el.localName + '|' + i))`);
for (const c of chips) {
  const [tag, i] = c.split('|'); const before = p.logs.length;
  await p.ev(`(() => { const e = document.querySelector('${tag}'); const b = [...e.shadowRoot.querySelectorAll('.chip, [class$="-chips"] button')][${i}]; e.scrollIntoView({ block: 'center' }); b.click(); })()`);
  await sleep(1200);
  if (p.logs.length > before) console.log(`chip ${c}\n  ` + p.logs.slice(before).join('\n  '));
}
for (const call of ['setTheme("dark")', 'setMotion("twos")', 'setElement("thunder", { wave: true })', 'setElement("solar")', 'setTheme("paper")', 'setMotion("smooth")', 'setElement("arcane")']) {
  const before = p.logs.length; await p.ev(`AuraClash.${call}`); await sleep(900);
  if (p.logs.length > before) console.log(`AuraClash.${call}\n  ` + p.logs.slice(before).join('\n  '));
}
const real = p.logs.filter((l) => !l.includes('favicon'));
console.log(`${steps.length} calls, ${chips.length} chips: ${real.length ? real.length + ' problems' : 'no errors'}`);
await p.close(); process.exit(real.length ? 1 : 0);
