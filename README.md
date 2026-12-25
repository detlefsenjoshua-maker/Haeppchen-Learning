# Haeppchen-Learning

Schlichte, responsive Web-App für Networking-Optionen in Liechtenstein und Umgebung. Die App verwendet nur HTML, CSS und JavaScript und benötigt keinen Build-Schritt.

## Lokal ansehen

Im Repository-Verzeichnis:

```bash
python3 -m http.server 8080 --bind 127.0.0.1
```

Anschliessend `http://127.0.0.1:8080` öffnen.

## Inhalte pflegen

Kategorien und Einträge werden zentral in `data/networking.js` gepflegt. Die App bietet Suche sowie Filter nach Kategorie.

Die ersten Einträge stammen aus bereitgestellten Arbeitslisten. Jobportal- und weitere Organisationsdaten wurden zusätzlich anhand öffentlicher Webinformationen ergänzt; übrige Angaben sind nicht unabhängig verifiziert. Personenbezogene Kontakt-, Rollen- und Verwandtschaftszuordnungen sowie private Chatinhalte werden nicht veröffentlicht.

Vorhandene Kategorien:

- `events`: Events
- `continuous`: Indirektes und kontinuierliches Networking
- `jobs`: Jobs und Karriere
- `finance`: Finanzierung und Gründung
- `foundations`: Stiftungen
- `companies`: Unternehmen
- `education`: Bildung, Universität und Forschung
- `associations`: Vereine und Verbände
- `other`: Weitere Möglichkeiten

Jeder Eintrag in `entries` unterstützt folgende Felder:

| Feld | Pflicht | Inhalt |
| --- | --- | --- |
| `id` | Ja | Eindeutige Kennung |
| `name` | Ja | Name des Events, Angebots oder der Organisation |
| `category` | Ja | Eine der vorhandenen Kategorie-IDs |
| `description` | Nein | Kurzbeschreibung |
| `location` | Nein | Ort oder Region |
| `date` | Nein | Datum oder Zeitraum, besonders für Events |
| `schedule` | Nein | Rhythmus bei kontinuierlichen Formaten |
| `price` | Nein | Preis oder Kostenhinweis |
| `focus` | Nein | Thematischer Schwerpunkt |
| `tags` | Nein | Array mit Stichworten |
| `website` | Nein | Öffentliche HTTP- oder HTTPS-Adresse |

## Prüfungen

```bash
node --check app.js
node --check data/networking.js
node --test tests/app.test.js
```
