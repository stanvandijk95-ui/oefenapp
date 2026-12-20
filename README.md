# Herstel na bevalling – oefenapp

Oefenapp voor herstel na de bevalling: startcheck, nulmeting, één herstelroute van bekkenbodem naar sport,
begeleid oefenen met een stem die meetelt, klachtencheck, kalender met weekdoel en herinneringen.

## APK downloaden

Bij elke wijziging op `main` bouwt GitHub automatisch een nieuwe APK.

1. Open op je Android-telefoon de pagina **Releases** van deze repository.
2. Tik bij de bovenste testversie op `herstel-na-bevalling.apk`.
3. Sta installeren uit deze bron toe als je telefoon daarom vraagt, en installeer.

Een nieuwe versie installeer je gewoon over de oude heen; je voortgang blijft bewaard.

## iPhone (en elke andere telefoon): web-app

De app staat ook online: **https://stanvandijk95-ui.github.io/oefenapp/**

1. Open de link in **Safari** op je iPhone.
2. Tik op de deelknop (vierkantje met pijl omhoog) en kies **Zet op beginscherm**.
3. Open de app voortaan via het icoon op je beginscherm.

Alles werkt, ook zonder internet, behalve de herinneringen op vaste tijden: die kan een web-app op de iPhone niet inplannen.
Je voortgang wordt op de telefoon bewaard.

## Hoe het in elkaar zit

- `src/index.html` – de hele app (één bestand). Wijzigingen doe je hier.
- `scripts/prepare-www.mjs` – zet de app klaar in `www/` met lettertype en iconen lokaal.
- `scripts/patch-android.mjs` – eigen icoon, splash en spraakinstelling in het Android-project.
- `native/android/res` – app-icoon in alle formaten en meldingsicoon.
- `.github/workflows/build-apk.yml` – bouwt de APK op GitHub.
- `.github/workflows/pages.yml` – zet de web-app online via GitHub Pages.
- `native/web` – icoon, manifest en offline-ondersteuning voor de web-app.

## Zelf bouwen (optioneel)

Nodig: Node 24, Java 21 en Android Studio.

```
npm ci
node scripts/prepare-www.mjs
npx cap add android
node scripts/patch-android.mjs
npx cap sync android
npx cap open android
```

Let op: dit is een testversie. Laat de oefeningen en de opbouw controleren door een bekkenfysiotherapeut
voordat je de app aan anderen geeft.
