# Interaktiver Adventskalender für GitHub Pages

Ein responsiver Adventskalender ohne Frameworks oder externe Abhängigkeiten. Die Türchen öffnen sich automatisch am jeweiligen Dezembertag. Bereits geöffnete Türchen werden im Browser gespeichert.

## Schnellstart auf GitHub Pages

1. Erstelle auf GitHub ein neues Repository, z. B. `adventskalender`.
2. Lade `index.html`, `style.css`, `script.js` und den kompletten Ordner `images` in das Repository hoch.
3. Öffne **Settings → Pages**.
4. Wähle unter **Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main`
   - **Folder:** `/ (root)`
5. Klicke auf **Save**. Nach kurzer Zeit steht die Seite unter `https://DEIN-NAME.github.io/adventskalender/` bereit.

## Inhalte anpassen

Öffne `script.js` und bearbeite oben das Objekt `CONFIG`:

```js
const CONFIG = {
  title: "Mein Adventskalender",
  subtitle: "Jeden Tag wartet eine neue Überraschung auf dich.",
  year: null,
  allowPreview: true,
  surprises: [
    {
      image: "images/tuer-01.jpg",
      imageAlt: "Kerze im Schnee",
      title: "Ein Licht für dich",
      text: "Dein Text",
      url: ""
    },
    // ... insgesamt genau 24 Einträge
  ]
};
```

- `year: null` verwendet automatisch das passende Adventsjahr. Alternativ z. B. `year: 2026` setzen.
- `image` ist der Pfad zum Bild, das nach dem Öffnen das ganze Türchen ausfüllt.
- `imageAlt` beschreibt das Bild für Menschen, die einen Screenreader verwenden.
- `url` kann leer sein oder auf ein Video, Bild, Rezept, Quiz usw. verweisen.
- Der Text erscheint nach dem Öffnen weiterhin im Dialogfenster. HTML im Text wird absichtlich nicht ausgeführt.

## Eigene Bilder einsetzen

Im Ordner `images` liegen 24 Platzhalter. Ersetze sie durch deine eigenen Bilder und passe in `script.js` die Dateinamen an, zum Beispiel:

```js
image: "images/mein-foto-01.jpg"
```

Geeignete Formate sind JPG, PNG, WebP und SVG. Verwende möglichst Bilder im Hochformat. Sie werden mit `object-fit: cover` automatisch so zugeschnitten, dass sie das komplette Türchen ohne freie Ränder füllen. Der wichtige Bildinhalt sollte deshalb eher in der Mitte liegen.

## Testmodus

Hänge `?preview=1` an die URL, um vor dem 1. Dezember alle Türchen testen zu können:

`https://DEIN-NAME.github.io/adventskalender/?preview=1`

Wenn der Testmodus nicht öffentlich verfügbar sein soll, setze `allowPreview: false`.

## Eigenschaften

- 24 zufällig angeordnete Türchen (Anordnung bleibt pro Jahr gleich)
- Datumsabhängige Sperre
- Vorschau-Modus
- Speicherung via `localStorage`
- Dialogfenster und Konfetti
- Eigene, vollflächige Bilder für jedes Türchen
- Tastaturbedienung und reduzierte Animationen bei entsprechender Systemeinstellung
- Responsive Darstellung für Smartphone, Tablet und Desktop
- Keine Cookies, Tracker oder externen Bibliotheken
