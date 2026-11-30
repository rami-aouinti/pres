# Yadore – Interview Trainer

Persönliche Lernanwendung für die Vorbereitung auf ein Senior-PHP-Entwickler-Gespräch.

## Start

```bash
docker compose up --build -d
```

Öffnen: http://localhost:5173

Stoppen: `docker compose down`.

Die Gesprächsnotizen liegen in `src/topics.js`. Berufserfahrung und persönliche Übungsprojekte werden getrennt dargestellt.

## Antworten bearbeiten

Über **Bearbeiten** kann jede Antwort und jeder Einführungsschritt mit Tiptap formatiert werden. **Speichern** speichert lokal im Browser (localStorage, Schlüssel `pres.answers.v1`). Die Änderungen bleiben nach Neuladen und Docker-Neustart erhalten, solange Browserprofil und Adresse gleich bleiben. Sie werden nicht automatisch nach GitHub übertragen. Beim Bearbeiten sind Themenwechsel und Auslagern gesperrt. Wird das native PiP-Fenster geschlossen, werden nicht gespeicherte Änderungen verworfen.

Die Yadore-Motivation und die neuen Erfahrungsabschnitte nutzen eigene Speicherschlüssel, damit alte DEVK-Notizen nicht die neuen Inhalte überschreiben.
