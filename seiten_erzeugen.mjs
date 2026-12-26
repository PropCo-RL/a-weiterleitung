// Legt je alter Adresse aus pfade.txt eine echte Seite <pfad>/index.html an (Status 200 statt 404),
// die auf dieselbe Adresse unter www.l8street.com weiterleitet – Klick-Angaben (?gclid=…) und Sprungmarke (#…) bleiben.
// Aufruf: node seiten_erzeugen.mjs   (schreibt nur in diesen Ordner; 404.html bleibt das Auffangnetz für alles andere)
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const KONFIG = { ZIEL: 'https://www.l8street.com', LISTE: 'pfade.txt', PFAD: /^\/[a-z0-9/_-]*$/ };
const ORDNER = dirname(fileURLToPath(import.meta.url));

export function baueSeite(pfad) {
  const ziel = KONFIG.ZIEL + pfad;
  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="robots" content="noindex">
  <title>L8 Street – weiter zu www.l8street.com</title>
  <link rel="canonical" href="${ziel}">
  <script>location.replace(${JSON.stringify(ziel)} + location.search + location.hash);</script>
  <noscript><meta http-equiv="refresh" content="0; url=${ziel}"></noscript>
</head>
<body>
  <p>Unsere Website ist umgezogen: <a href="${ziel}">${ziel.replace('https://', '')}</a></p>
</body>
</html>
`;
}

export function liesPfade(text) {
  return [...new Set(String(text).split('\n').map(z => z.trim()).filter(z => z && z !== '/' && KONFIG.PFAD.test(z) && !z.includes('//')))];
}

function schreibeSeiten() {
  const pfade = liesPfade(readFileSync(join(ORDNER, KONFIG.LISTE), 'utf8'));
  pfade.forEach(pfad => {
    const datei = join(ORDNER, pfad.replace(/^\/|\/$/g, ''), 'index.html');
    mkdirSync(dirname(datei), { recursive: true });
    writeFileSync(datei, baueSeite(pfad));
  });
  console.log(`${pfade.length} Weiterleitungsseiten geschrieben.`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) schreibeSeiten();
