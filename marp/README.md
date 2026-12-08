# Seminarfachabend: Eres, vom Code bis zur Ausführung

Der Vortrag folgt der Leitfrage der Facharbeit: „Inwiefern erleichtert
WebAssembly den Bau eigener Compiler für Amateurentwickler?“ Der Grundlagenvortrag
liefert den Einstieg in Syntax, Ausführung und Syntaxbäume.

| Zeit | Folien | Inhalt |
|---|---|---|
| 0:00–3:55 | 1–7 | Dieselbe Ausgabe in Scratch, Python und Java. Daraus folgen die Schreibregeln, die Forschungsfrage und der Unterschied zwischen Interpretation und Übersetzung. |
| 3:55–14:10 | 8–20 | Die eigene Sprache und die Übersetzung von `print(7 + 5)`. Zwei Rechenbäume zeigen den Einfluss der Klammern. Der Stack zeigt die Rechnung Schritt für Schritt, bevor das Programm im Browser und mit Wasmtime läuft. |
| 14:10–18:10 | 21 | Im Playground erst die Addition von den Tokens bis zur Ausgabe zeigen, dann das zweite Beispiel aus dem Browser auswählen. |
| 18:10–19:55 | 22–23 | Den eigenen Beitrag benennen und die Forschungsfrage beantworten. |

Die Quellen stehen auf Folie 24. Bei einem Demoausfall kann der Screenshot in
`assets/playground-demo-12.png` separat geöffnet werden.

## Vorschau und Export

Marp for VS Code ist installiert. Öffne diesen Worktree in VS Code und nutze
`Markdown: Open Preview to the Side` für die Vorschau. Die lokale Einstellung in
`.vscode/settings.json` registriert `theme.css`.

Mit Marp CLI 4.5.1 lassen sich PDF, HTML und separate Notizen erzeugen:

```bash
./marp/build.sh
```

Die Dateien landen in `marp/dist/`, das absichtlich nicht versioniert wird.
Die PDF ist für den Vortrag gedacht. Die HTML-Version eignet sich für die
Präsentation mit Marps Presenter View; die Notizen enthalten Zeitmarken und
Sprechhinweise.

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
