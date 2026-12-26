# a-weiterleitung

Leitet alte Links von a.l8street.com mit Unterseite, Klick-Angaben und Sprungmarke auf www.l8street.com weiter (Umzug 25.12.2026). Kein Bau, keine Secrets.

- `pfade.txt`: alle bekannten Seiten der Website. Für jede liegt eine echte Seite `<pfad>/index.html` im Repo (Status 200), die auf dieselbe Adresse unter www weiterleitet. Grund: Google Ads lehnt Ziele ab, die mit Status 404 antworten (Meldung 26.12.2026).
- `404.html`: Auffangnetz für alle anderen Adressen (leitet auch weiter, antwortet aber mit 404).
- Neue Seite auf der Website: Pfad in `pfade.txt` ergänzen, `node seiten_erzeugen.mjs` ausführen, `node --test seiten_erzeugen.test.mjs`, per PR einreichen.
- Rückweg: die Ordner der Seiten löschen; dann greift wieder nur `404.html`.
