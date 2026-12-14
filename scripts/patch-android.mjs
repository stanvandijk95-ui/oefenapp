// Past het door Capacitor gemaakte Android-project aan: eigen icoon, splash en spraak.
import { readFileSync, writeFileSync, readdirSync, statSync, rmSync, cpSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const res = 'android/app/src/main/res';
if (!existsSync(res)) throw new Error('Eerst "npx cap add android" draaien');

// Standaard Capacitor-splash weghalen, onze eigen splash.xml komt ervoor in de plaats
function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (f === 'splash.png') rmSync(p);
  }
}
walk(res);

// Iconen, meldingsicoon, splash en kleuren kopiëren
cpSync('native/android/res', res, { recursive: true });

// Achtergrondkleur van het adaptieve icoon
const bg = join(res, 'values/ic_launcher_background.xml');
if (existsSync(bg)) {
  writeFileSync(bg, readFileSync(bg, 'utf8').replace(/#[0-9A-Fa-f]{6}/, '#3B1F4A'));
}

// Spraak (text-to-speech) moet op Android 11+ gevonden kunnen worden
const manPath = 'android/app/src/main/AndroidManifest.xml';
let man = readFileSync(manPath, 'utf8');
if (!man.includes('android.intent.action.TTS_SERVICE')) {
  man = man.replace('<application', '<queries>\n        <intent>\n            <action android:name="android.intent.action.TTS_SERVICE" />\n        </intent>\n    </queries>\n\n    <application');
}
writeFileSync(manPath, man);
console.log('Android-project aangepast');
