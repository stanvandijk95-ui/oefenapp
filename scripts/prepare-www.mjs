// Zet src/index.html om naar www/ voor de app: lettertype en iconen worden lokaal meegeleverd,
// zodat de app ook zonder internet werkt.
import { mkdirSync, copyFileSync, readFileSync, writeFileSync, rmSync, readdirSync } from 'node:fs';

rmSync('www', { recursive: true, force: true });
mkdirSync('www/fonts', { recursive: true });
mkdirSync('www/icons/fonts', { recursive: true });

copyFileSync('node_modules/@tabler/icons-webfont/dist/tabler-icons.min.css', 'www/icons/tabler-icons.min.css');
for (const f of readdirSync('node_modules/@tabler/icons-webfont/dist/fonts')) {
  if (f.startsWith('tabler-icons.')) copyFileSync(`node_modules/@tabler/icons-webfont/dist/fonts/${f}`, `www/icons/fonts/${f}`);
}
const weights = [400, 600, 700, 800];
for (const w of weights) {
  copyFileSync(`node_modules/@fontsource/nunito/files/nunito-latin-${w}-normal.woff2`, `www/fonts/nunito-${w}.woff2`);
}
const faces = weights.map(w => `@font-face{font-family:Nunito;font-style:normal;font-weight:${w};font-display:swap;src:url(fonts/nunito-${w}.woff2) format("woff2")}`).join('\n');

let html = readFileSync('src/index.html', 'utf8');
const before = html.length;
html = html
  .replace(/<link rel="preconnect"[^>]*>/g, '')
  .replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>/, `<style>${faces}</style>`)
  .replace(/<link rel="stylesheet" href="https:\/\/cdn\.jsdelivr\.net\/npm\/@tabler\/icons-webfont[^>]*>/, '<link rel="stylesheet" href="icons/tabler-icons.min.css">');
if (html.includes('fonts.googleapis.com') || html.includes('cdn.jsdelivr.net/npm/@tabler')) {
  throw new Error('Externe lettertype- of icoonlinks niet vervangen');
}
// App-modus: echte datum, geen testbalk. Plus alles voor 'Zet op beginscherm' (iPhone) en installeren (Android-browser).
const head = [
  '<meta name="app-mode" content="1">',
  '<meta name="theme-color" content="#3B1F4A">',
  '<meta name="apple-mobile-web-app-capable" content="yes">',
  '<meta name="mobile-web-app-capable" content="yes">',
  '<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">',
  '<meta name="apple-mobile-web-app-title" content="Herstel">',
  '<link rel="manifest" href="manifest.webmanifest">',
  '<link rel="apple-touch-icon" href="icon-180.png">',
  '<link rel="icon" type="image/png" href="icon-192.png">'
].join('\n');
if (!html.includes('<meta charset="utf-8">')) throw new Error('charset-meta niet gevonden');
html = html.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n' + head);
for (const f of readdirSync('native/web')) copyFileSync(`native/web/${f}`, `www/${f}`);

writeFileSync('www/index.html', html);
console.log(`www/index.html klaar (${before} -> ${html.length} tekens)`);
