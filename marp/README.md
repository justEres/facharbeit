# Seminarfachabend: Eres, vom Code bis zur Ausführung

Der Vortrag folgt der Leitfrage der Facharbeit: „Inwiefern erleichtert
WebAssembly den Bau eigener Compiler für Amateurentwickler?“ Der Grundlagenvortrag
liefert den Einstieg in Syntax, Ausführung und Syntaxbäume.

| Zeit | Folien | Inhalt |
|---|---|---|
| 0:00–4:15 | 1–8 | Dieselbe Verdopplungsfunktion in Scratch, Python und Rust. Danach die Forschungsfrage, eine Einführung zu WebAssembly und der Unterschied zwischen Interpretation und Übersetzung. |
| 4:15–14:00 | 9–21 | Die eigene Sprache und die Übersetzung von `print(7 + 5)`. Zwei Rechenbäume zeigen den Einfluss der Klammern. Der Stack zeigt die Rechnung Schritt für Schritt, bevor das Programm im Browser und mit Wasmtime läuft. |
| 14:00–18:00 | 22 | Im Playground zuerst die Addition zeigen. Danach bei der Klassenfahrt von 30 auf 31 Personen wechseln. |
| 18:00–19:45 | 23–24 | Den eigenen Beitrag benennen und die Forschungsfrage beantworten. |

Die Quellen stehen auf Folie 25. Bei einem Demoausfall kann der Screenshot in
`assets/playground-demo-12.png` separat geöffnet werden.

## Vorschau und Export

Marp for VS Code ist installiert. Öffne diesen Worktree in VS Code und nutze
`Markdown: Open Preview to the Side` für die Vorschau. Die lokale Einstellung in
`.vscode/settings.json` registriert `theme.css`.

Marp CLI 4.5.1 erzeugt Folien und Notizen. Typst setzt daraus die druckbaren
Karteikarten und die iPad-Ansicht:

```bash
./marp/build.sh
```

Die Dateien landen in `marp/dist/`, das absichtlich nicht versioniert wird.
Die PDF ist für den Vortrag gedacht. Die HTML-Version eignet sich für die
Präsentation mit Marps Presenter View. Die Notizen enthalten Folienzeiten,
Stichpunkte und Rückfragen. `seminarfachabend-karteikarten.pdf` setzt dieselben
Stichpunkte als vier ausschneidbare Karten pro A4-Seite. Die Quellenfolie hat
keine Sprechzeit und bleibt in den Textnotizen. Änderungen am Text direkt in
den Marp-Notizen vornehmen.

`seminarfachabend-ipad.pdf` ist für die Anzeige im Hochformat ausgelegt.
Zwei Karten stehen untereinander. Jede Karte zeigt die Marp-Folie und darunter
ihre Stichpunkte. Foliennummer und Sprechzeit stehen oben. Für die Projektion
ist `seminarfachabend.pdf` vorgesehen.

## Bilder, Code und Plugins

Normale Bilder werden wie in Markdown eingebunden: `![Beschreibung](assets/datei.png)`.
Marp kann Bilder außerdem mit der Bild-Syntax als Folienhintergrund platzieren.
Für lokale Bilder beim PDF-Export ist `--allow-local-files` gesetzt. Die
Live-Folie ist der Umschaltpunkt zum Browser.

Codeblöcke werden mit einem Sprachkürzel wie `rust` oder `java` markiert. Der
installierte stabile Marp CLI 4.5.1 nutzt Marp Core 4.4.0 und
bringt Highlight.js für diese Blöcke mit. `theme.css` färbt dessen Tokenklassen
mit dem lokalen Material-Dark-Farbschema. Für WAT-Codeblöcke wird das Kürzel
`wasm` verwendet; so hebt Highlight.js Befehle, Zahlen, Kommentare und Klammern
direkt hervor. In Tabellen werden Inline-Code-Tokens mit denselben
`hljs-*`-Klassen ausgezeichnet, weil Highlight.js Markdown-Inline-Code dort
nicht automatisch zerlegt. Ein zusätzlicher Highlighter ist nicht nötig.

Für die Vorschau in VS Code wurde die offizielle Erweiterung **Marp for VS Code**
installiert. Marp kann auch Markdown-it-Plugins über eine eigene Engine laden;
für diesen Vortrag ist das nicht nötig. Die Kernpipeline und ASTs bleiben als
gewöhnliche Markdown- und Codebeispiele editierbar. Mermaid-Unterstützung ist
Teil der Marp-Core-5-Vorschau, aber für den stabilen Marp-Stand dieser
Präsentation nicht erforderlich.

## Theme

`theme.css` kombiniert den dunklen, kontrastreichen Aufbau des Dracula-Themes
mit den Farben des installierten VS-Code-Themes **Material Dark Theme**:

* Hintergrund `#212121`, Text `#EEFFFF`
* Schlüsselwörter `#C992EA`, Funktionen `#82AAFF`
* Zeichenketten `#C3E88D`, Zahlen `#F78C6C`
* Akzent `#80D8FF`

Die Schriftgrößen und Abstände sind auf 16:9-Projektion ausgelegt. Kommentare
sind heller gesetzt als im Editor, damit sie im Raum lesbar bleiben.

## Quellen

* [Marp: eigene Themes](https://marpit.marp.app/theme-css)
* [Marp: Bild-Syntax](https://marpit.marp.app/image-syntax)
* [Marp Core: Code-Highlighting](https://github.com/marp-team/marp/blob/main/website/docs/guide/how-to-write-slides.md)
* [Marp for VS Code: Vorschau und Theme-Registrierung](https://github.com/marp-team/marp-vscode#use-custom-theme-css-)
* [Marp CLI: Export und lokale Bilder](https://github.com/marp-team/marp-cli#convert-to-pdf---pdf)
* [Marp Core 5: Status und Änderungen](https://github.com/marp-team/marp-core/releases)
