// Alltagsfall: Google Ads ruft https://a.l8street.com/heilbronn/?gclid=x#angebot auf -> Seite da (200) und leitet mit Klick-Angabe und Sprungmarke weiter.
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { existsSync, readFileSync } from 'node:fs';
import { baueSeite, liesPfade } from './seiten_erzeugen.mjs';

function folge(html, search, hash) {
  let ziel = '';
  const skript = html.match(/<script>(.*?)<\/script>/s)[1];
  vm.runInNewContext(skript, { location: { search, hash, replace: u => { ziel = u; } } });
  return ziel;
}

test('Stadtseite: Klick-Angabe und Sprungmarke bleiben', () => {
  assert.equal(folge(baueSeite('/heilbronn/'), '?gclid=x', '#angebot'), 'https://www.l8street.com/heilbronn/?gclid=x#angebot');
});
test('Wohnungsseite ohne Zusatz; ohne Skript geht es auf dieselbe Seite, nicht auf die Startseite', () => {
  const html = baueSeite('/a/zs49/');
  assert.equal(folge(html, '', ''), 'https://www.l8street.com/a/zs49/');
  assert.match(html, /<noscript><meta http-equiv="refresh" content="0; url=https:\/\/www\.l8street\.com\/a\/zs49\/">/);
});
test('Liste: nur saubere Pfade, Startseite und Fremdadressen bleiben draußen', () => {
  assert.deepEqual(liesPfade('/heilbronn/\n/\n//evil.example/\n/a/zs49/\n/heilbronn/\nhttps://x.y/\n'), ['/heilbronn/', '/a/zs49/']);
});
test('Für jeden Pfad der Liste liegt die Seite im Repo und passt zum Erzeuger', () => {
  const pfade = liesPfade(readFileSync(new URL('./pfade.txt', import.meta.url), 'utf8'));
  assert.ok(pfade.length > 150);
  pfade.forEach(p => {
    const datei = new URL('.' + p.replace(/\/$/, '') + '/index.html', import.meta.url);
    assert.ok(existsSync(datei), p);
    assert.equal(readFileSync(datei, 'utf8'), baueSeite(p), p);
  });
});
