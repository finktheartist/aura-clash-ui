import examples from './examples.js';

const site = 'https://aura-clash-ui.vercel.app';
const repo = 'finktheartist/aura-clash-ui';

async function componentSource(name) {
  const response = await fetch(new URL(`../${name}/${name}.js`, import.meta.url));
  if (!response.ok) throw new Error('Component file unavailable');
  return response.text();
}

async function copyValue(load, feedback, label) {
  const value = Promise.resolve().then(load);
  // Safari requires clipboard.write during the click, even when the source is still downloading.
  try {
    if (navigator.clipboard?.write && typeof ClipboardItem !== 'undefined') {
      const blob = value.then((text) => new Blob([text], { type: 'text/plain' }));
      await navigator.clipboard.write([new ClipboardItem({ 'text/plain': blob })]);
    } else {
      await navigator.clipboard.writeText(await value);
    }
  } catch {
    let text;
    try { text = await value; } catch {
      feedback.textContent = 'Could not load the component file. Try again.';
      return;
    }
    const field = document.createElement('textarea');
    field.readOnly = true;
    field.className = 'manual-copy';
    field.setAttribute('aria-label', label);
    field.value = text;
    feedback.replaceChildren(field);
    field.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch {}
    if (!copied) {
      feedback.prepend('Select and copy the text below.');
      return;
    }
  }
  feedback.textContent = `${label} copied.`;
}

export function addCopyActions(section, name) {
  const file = `${name}/${name}.js`;
  const install = `npx shadcn add ${repo}/${name}`;
  const html = examples[name];
  const prompt = [
    `Add the Aura Clash <aura-${name}> component to my app.`,
    `Install it with ${install} and load /aura-clash-ui/${file} with a module script tag.`,
    `Use this markup: ${html}`,
    `Wire it to my app using the properties and events documented at https://github.com/${repo}/blob/main/${name}/README.md.`,
    `The standalone JavaScript is at ${site}/${file}. Show me where you added the element and how to try it.`,
  ].join('\n');
  const actions = [
    ['HTML', () => `<script type="module" src="${site}/${file}"></script>\n${html}`],
    ['JavaScript', () => componentSource(name)],
    ['install command', () => install],
    ['agent prompt', () => prompt],
  ];
  const group = document.createElement('div');
  group.className = 'actions';
  group.setAttribute('role', 'group');
  group.setAttribute('aria-label', `Copy aura-${name}`);
  const feedback = document.createElement('div');
  feedback.className = 'copy-feedback';
  feedback.setAttribute('role', 'status');
  for (const [label, load] of actions) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = `Copy ${label}`;
    button.addEventListener('click', () => copyValue(load, feedback, label[0].toUpperCase() + label.slice(1)));
    group.append(button);
  }
  section.append(group, feedback);
}
