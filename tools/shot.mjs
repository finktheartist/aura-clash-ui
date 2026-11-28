// node tools/shot.mjs <url> <out.png> [width] [height] [wait ms]   full-page screenshot, prints any page errors
import { open } from './cdp.mjs';
const [url, out, w = 1280, h = 900, wait = 3000] = process.argv.slice(2);
const p = await open({ width: +w, height: +h });
await p.go(url, +wait);
const H = await p.ev('document.documentElement.scrollHeight');
await p.shot(out, { x: 0, y: 0, width: +w, height: Math.min(H, 9000) });
console.log(p.logs.length ? p.logs.join('\n') : 'no errors');
await p.close();
