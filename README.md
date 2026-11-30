# Die gefallene Königin – Webspecial

Aktuelle Fassung des multimedialen Webspecials zu Anne Sterns *Die weiße Nacht*, übernommen am 30. November 2026 von https://diegefallenekoenigin.lovable.app/webspecial.html.

Website: https://die-gefallene-koenigin-webspecial.patrickoliverfischer.chatgpt.site

GitHub: https://github.com/PatrickFischerKSA/die-gefallene-koenigin-webspecial (privates Repository).

## Bearbeiten

- Inhalte: `dist/index.html`
- Gestaltung: `dist/styles.css`
- Bildvergleich, Lesemoment und Navigation: `dist/app.js`
- Fünf Bilder und zwei Klangbeispiele: `dist/assets/`

Die Inhalte, Romanstellen, Quellen und Credits der Vorlage wurden beibehalten. Ergänzt wurden lesbare Beschriftungen, ein Tastatur-Sprunglink und eine aktive Kapitelnavigation. Nicht mehr verwendete Uploadfunktionen sind entfernt. Der rbb-Videobeitrag wird weiterhin von der Originalquelle geladen; alternativ ist der Beitragslink vorhanden. Die Medienherkunft steht in `asset-sources.json`.

## Lokal starten

Voraussetzungen: Python 3 und Node.js. Keine Paketinstallation erforderlich.

```sh
npm run dev
npm run check
```

Vorschau: http://127.0.0.1:4317

## GitHub und Veröffentlichung

Das Repository versioniert den gesamten Quellcode und die übernommenen Medien. GitHub Actions prüft bei Pushes und Pull Requests die JavaScript-Syntax, lokale Mediendateien, Sprungziele, IDs und Bildbeschreibungen und stellt das vollständige Webspecial als Download-Artefakt bereit.

Die veröffentlichte Website wird über Sites gehostet. GitHub-Pushes veröffentlichen nicht automatisch auf Sites. Für Änderungen die GitHub-Fassung bearbeiten und anschliessend in Codex die Aktualisierung dieses Sites-Projekts beauftragen. `.openai/hosting.json` enthält dessen feste Zuordnung; Git-Remote `origin` zeigt auf GitHub, `sites` auf das Hosting-Quellrepository. Lovable und diese Fassung synchronisieren sich nicht automatisch.

## Urheberschaft und Medien

Original: Emmy Johansson und Julia Kälin, mit Fobizz AI und Lovable AI. Eigene Aufnahme des Brandenburger Tors: Julia Kälin. Quellen, einzelne Medienlizenzen und die Hinweise zu Bildrechten bleiben auf der Website erhalten. Es wird keine pauschale Lizenz für Buchzitate oder Medien erteilt.
