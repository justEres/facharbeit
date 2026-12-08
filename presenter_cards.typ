#let bg = rgb("#151515")
#let panel = rgb("#1f1f1f")
#let text-main = white
#let text-muted = rgb("#9a9a9a")
#let line = rgb("#303030")
#let accent = rgb("#d0d0d0")

#set page(
  width: 29.7cm,
  height: 21cm,
  fill: bg,
  margin: (x: 1.45cm, y: 1.2cm),
)

#set text(
  font: "Noto Sans CJK JP",
  fill: text-main,
  size: 18pt,
)

#set par(justify: false, leading: 1.38em)

#let card-title(section, title) = [
  #text(size: 12pt, fill: text-muted, tracking: 0.07em, weight: "medium")[#section]
  #v(0.15em)
  #text(size: 31pt, weight: "bold")[#title]
  #rect(width: 100%, height: 0.04cm, fill: line)
]

#let white-list(items) = {
  let rendered = ()
  for item in items {
    rendered.push([
      #grid(
        columns: (0.45cm, 1fr),
        gutter: 0.34cm,
        align(start + horizon)[#text(fill: text-main)[•]],
        [#item],
      )
    ])
  }
  stack(spacing: 0.76em, ..rendered)
}

#let gray-notes(title, items) = rect(
  fill: panel,
  stroke: 0.6pt + line,
  radius: 10pt,
  inset: 14pt,
  width: 100%,
)[
  #text(size: 11pt, fill: accent, weight: "bold", tracking: 0.05em)[#title]
  #v(-0.18em)
  #for item in items [
    #grid(
      columns: (0.42cm, 1fr),
      gutter: 0.3cm,
      align(start + horizon)[#text(size: 12pt, fill: text-muted)[-]],
      text(size: 13pt, fill: text-muted)[#item],
    )

  ]
]

#let speaker-card(section, title, points, notes: (), extras: (), break-after: true) = [
  #block(breakable: false)[
    #card-title(section, title)
    #v(0.7em)
    #white-list(points)
    #if notes.len() > 0 [
      #v(0.15em)
      #gray-notes([Präsentationsnotizen], notes)
    ]
    #if extras.len() > 0 [
      #v(0.65em)
      #gray-notes([Optional / kürzbar], extras)
    ]
  ]
  #if break-after [
    #pagebreak()
  ]
]

#speaker-card(
  [PRÄSENTATION],
  [Titel],
  (
    [Facharbeit als Vortrag jetzt deutlich alltagsnäher],
    [Nicht nur schriftliche Ausarbeitung wiederholen],
    [Fokus heute: Idee, Bau des Projekts, Bewertung],
    [Leitfrage wird Schritt für Schritt beantwortet],
  ),
  notes: (
    [Ruhiger Start, Thema sofort klar, nicht zu viel Text],
    [Mögliche Formulierung: Ich zeige nicht die ganze Facharbeit, sondern den roten Faden.],
    [Mögliche Formulierung: Ziel ist, dass man auch ohne Vorwissen versteht, was ich gebaut habe.],
  ),
  extras: (
    [Unterzeile notfalls weglassen],
  ),
)

#speaker-card(
  [EINSTIEG],
  [Gliederung],
  (
    [Gesamtüberblick: Einstieg, Grundlagen, Selbstversuch, Bewertung],
    [Einstieg: Publikumsfrage, Motivation, Leitfrage],
    [Grundlagen: Compiler, Interpreter, WebAssembly],
    [Selbstversuch: Sprachdesign bis Ausführung],
    [Bewertung: Playground, Werkzeuge, Fazit],
  ),
  notes: (
    [Publikum aktiv reinholen, persönlicher Einstieg statt Fachbegriff-Einstieg],
    [Gesprächsatmosphäre aufbauen],
    [Mögliche Formulierung: Man kennt das, das Programm macht nicht ganz das, was man im Kopf hatte.],
    [Mögliche Formulierung: Oft liegt das nicht nur an einem selbst, sondern auch an der Sprache.],
  ),
  extras: (
    [Zweite Nachfrage zu Scratch notfalls kürzen],
  ),
)

#speaker-card(
  [EINSTIEG],
  [Wer von euch hat schon mal programmiert?],
  (
    [Frage in den Raum: Wer hat schon mal programmiert?],
    [Noch konkreter: mit textbasierter Sprache],
    [Viele kennen das Gefühl trotzdem auch indirekt],
    [Computer versteht nur sehr genaue Anweisungen],
    [Kleine Unterschiede in der Sprache machen großen Unterschied],
  ),
  notes: (
    [Publikum einbinden, Problem alltagsnah aufmachen, noch keine Fachbegriffe],
    [Mögliche Formulierung: Nicht Scratch, sondern eher Python, Java, JavaScript, so etwas.],
    [Mögliche Formulierung: Heute reicht schon, wenn man das Grundgefühl kennt.],
  ),
  extras: (
    [Beispiele einzelner Sprachen notfalls weglassen],
  ),
)

#speaker-card(
  [EINSTIEG],
  [Warum denkt man über eigene Sprachen nach?],
  (
    [Syntax kann sich künstlich oder unpraktisch anfühlen],
    [Manchmal will man etwas Einfaches tun und kämpft mit der Sprache],
    [Daraus entsteht die große Frage],
    [Gibt es überhaupt die beste Sprache für alle?],
    [Übergang: wahrscheinlich nicht],
  ),
  notes: (
    [Frust an Syntax oder Sprache benennen],
    [Direkt zur Kernfrage führen],
    [Mögliche Formulierung: Zu viele Sonderregeln.],
    [Mögliche Formulierung: Sprache passt nicht zum eigenen Denken oder zum Anwendungsfall.],
  ),
  extras: (
    [Persönliches Beispiel nur wenn Zeit ist],
  ),
)

#speaker-card(
  [EINSTIEG],
  [Die Leitfrage],
  (
    [Es gibt nicht die universell beste Sprache],
    [Unterschiedliche Aufgaben, unterschiedliche Vorlieben],
    [Eigene Sprache wäre eigentlich attraktiv],
    [Aber: eigene Sprache heißt meistens auch eigener Compiler],
    [Darum die Facharbeitsfrage mit WebAssembly],
  ),
  notes: (
    [Leitfrage sauber setzen, Facharbeit klar verankern, roten Faden aufbauen],
    [Mögliche Formulierung: Nicht jede Sprache ist schlecht, sondern für etwas anderes gebaut.],
    [Mögliche Formulierung: Spannend wird es, wenn der technische Aufwand sinkt.],
  ),
  extras: (
    [Teil mit persönlichen Präferenzen notfalls kürzen],
  ),
)

#speaker-card(
  [GRUNDLAGEN],
  [Was habe ich gebaut?],
  (
    [Keine komplette neue Allzwecksprache gebaut],
    [Bewusst kleine, abgespeckte Variante],
    [Dazu einen Compiler],
    [Ergebnis: eigener Code wird in WebAssembly übersetzt],
    [Dadurch bleibt das Projekt praktisch und überschaubar],
  ),
  notes: (
    [Direkt sagen, was gebaut wurde],
    [Projekt verständlich und klein wirken lassen],
    [Mögliche Formulierung: Nicht wie Rust oder Java in voller Größe.],
    [Mögliche Formulierung: Eher Prototyp, aber funktionierend.],
  ),
  extras: (
    [Betonung auf reduziertem Funktionsumfang notfalls kürzen],
  ),
)

#speaker-card(
  [GRUNDLAGEN],
  [Was ist ein Compiler?],
  (
    [Compiler ist ein Übersetzer für Code],
    [Vorne kommt Quellcode rein],
    [Hinten kommt eine ausführbare Form raus],
    [Das kann nativer Code sein oder etwas wie WebAssembly],
    [Wichtig ist nur: Code wird vorher umgewandelt],
  ),
  notes: (
    [Compilerbegriff einfach machen, keine Toolchain-Debatte],
    [Mögliche Formulierung: Wie ein Übersetzer zwischen zwei Sprachen.],
    [Mögliche Formulierung: Nur eben zwischen Programmiersprache und maschinennaher Form.],
  ),
  extras: (
    [Unterschiedliche Zielarten nur bei Bedarf erwähnen],
  ),
)

#speaker-card(
  [GRUNDLAGEN],
  [Compiler oder Interpreter?],
  (
    [Interpreter führt Code eher direkt Schritt für Schritt aus],
    [Compiler übersetzt zuerst],
    [Das ist stark vereinfacht, reicht hier aber],
    [Bekannte Beispiele helfen],
    [Nicht zu tief, nur Grundidee],
  ),
  notes: (
    [Unterschied einfach und merkbar erklären],
    [Mögliche Formulierung: Python und JavaScript eher interpretiert wahrgenommen.],
    [Mögliche Formulierung: C und Rust eher kompiliert.],
  ),
  extras: (
    [Mit "eher" formulieren, nicht als absolute Lehrbuchtrennung],
  ),
)

#speaker-card(
  [GRUNDLAGEN],
  [Was ist WebAssembly?],
  (
    [WebAssembly ist ein standardisiertes Format],
    [Ursprünglich stark mit Browsern verbunden],
    [Inzwischen auch außerhalb nutzbar],
    [Für mein Projekt wichtig: gemeinsames Ziel statt eigener CPU-Ausgabe],
    [Damit wird das Backend einfacher],
  ),
  notes: (
    [WebAssembly ohne Fachjargon einführen],
    [Rolle als Zielplattform betonen],
    [Mögliche Formulierung: Browser können das ausführen.],
    [Mögliche Formulierung: Aber auch eine Laufzeit wie Wasmtime.],
  ),
  extras: (
    [Geschichte von WebAssembly weglassen wenn knapp],
  ),
)

#speaker-card(
  [GRUNDLAGEN],
  [Mein Projekt in einem Satz],
  (
    [Jetzt alles noch einmal extrem einfach],
    [Ich habe ein Programm geschrieben, das meinen Code nimmt],
    [Und daraus WebAssembly macht],
    [Danach kann dieser Code ausgeführt werden],
    [Das ist der Kern des ganzen Projekts],
  ),
  notes: (
    [Gesamtidee des Projekts auf einen Satz verdichten],
    [Brücke zum Selbstversuch],
    [Mögliche Formulierung: Eigener Code rein, WebAssembly raus.],
    [Mögliche Formulierung: Danach startet eine Laufzeit das Ergebnis.],
  ),
  extras: (
    [Letzten Satz notfalls kurz halten],
  ),
)

#speaker-card(
  [SELBSTVERSUCH],
  [Sprachdesign],
  (
    [Sprache ist absichtlich klein gehalten],
    [Nur ein Datentyp: Int],
    [Syntax lehnt sich an Rust an],
    [Funktionen, Variablen, if und while reichen für die Pipeline],
    [Ziel war Nachvollziehbarkeit, nicht Vollständigkeit],
  ),
  notes: (
    [Sprachumfang klar und knapp machen],
    [Bewusst kleine Sprache nicht als Schwäche verkaufen],
    [Mögliche Formulierung: Klein genug zum Bauen, groß genug zum Zeigen.],
  ),
  extras: (
    [Rust-Nähe notfalls kürzen],
  ),
)

#speaker-card(
  [SELBSTVERSUCH],
  [Beispielprogramm],
  (
    [Dieses kleine Beispiel kann man gut durch alle Schritte verfolgen],
    [Addieren, ausgeben, fertig],
    [Nicht vom Code erschlagen, nur die Grundidee sehen],
    [Danach immer fragen: Was wird daraus im nächsten Schritt?],
  ),
  notes: (
    [Ein Beispiel setzen, das danach wieder aufgegriffen wird],
    [Möglichst wenig, aber lesbarer Code],
    [Mögliche Formulierung: Das ist mein Ausgangsmaterial für die Pipeline.],
  ),
  extras: (
    [Einzelne Syntaxteile nicht zu lange erklären],
  ),
)

#speaker-card(
  [SELBSTVERSUCH],
  [Lexer],
  (
    [Lexer schaut erst einmal nur auf Zeichen],
    [Daraus werden sinnvolle Stücke],
    [Zum Beispiel Schlüsselwörter, Namen, Zahlen, Operatoren],
    [Noch kein tiefes Verständnis, eher Sortieren],
    [Aber unverzichtbar für alles Weitere],
  ),
  notes: (
    [Ersten Verarbeitungsschritt sehr einfach erklären],
    [Mögliche Formulierung: Aus `print(7 + 5)` werden einzelne Bausteine.],
    [Mögliche Formulierung: Ähnlich wie Wörter und Satzzeichen auseinandernehmen.],
  ),
  extras: (
    [Aufzählung einzelner Token-Arten notfalls weglassen],
  ),
)

#speaker-card(
  [SELBSTVERSUCH],
  [Parser],
  (
    [Parser nimmt diese Bausteine und ordnet sie sinnvoll],
    [Jetzt wird erkannt, was zusammengehört],
    [Daraus entsteht eine Baumstruktur],
    [Programm wird jetzt nicht mehr nur gelesen, sondern verstanden],
    [Begriff AST einmal nennen, dann einfach bleiben],
  ),
  notes: (
    [Aus Token eine Struktur machen],
    [AST erklären, ohne den Begriff zu überladen],
    [Mögliche Formulierung: `7 + 5` ist ein Ausdruck.],
    [Mögliche Formulierung: `print(...)` ist ein Funktionsaufruf.],
  ),
  extras: (
    [Fachbegriff AST nur kurz verwenden],
  ),
)

#speaker-card(
  [SELBSTVERSUCH],
  [Codegen Teil 1],
  (
    [Aus der Baumstruktur geht es noch nicht direkt nach WebAssembly],
    [Dazwischen steht eine interne Zwischenform],
    [Grund: Übersetzung wird übersichtlicher],
    [Sprachlogik und Zielausgabe werden etwas sauberer getrennt],
    [Das ist in Compilern ein üblicher Gedanke],
  ),
  notes: (
    [Zwischenschritt IR verständlich machen],
    [Nicht technisch, sondern organisatorisch erklären],
    [Mögliche Formulierung: Wie ein Zwischennotizzettel für den Compiler.],
  ),
  extras: (
    [Hinweis auf große Compiler notfalls weglassen],
  ),
)

#speaker-card(
  [SELBSTVERSUCH],
  [Codegen Teil 2],
  (
    [Jetzt wird aus der Zwischenform wirklich WebAssembly],
    [Genau hier hilft das Zielformat],
    [Ich muss keinen nativen Code für konkrete Prozessoren schreiben],
    [Stattdessen ein einheitliches, standardisiertes Ziel],
    [Das senkt den Aufwand vor allem im Backend],
  ),
  notes: (
    [Eigentlichen WebAssembly-Schritt klar machen],
    [Nutzen für Leitfrage direkt betonen],
    [Mögliche Formulierung: Nicht Windows hier, Linux dort, CPU hier, CPU dort.],
  ),
  extras: (
    [Begriff Backend nur bei Bedarf aussprechen],
  ),
)

#speaker-card(
  [SELBSTVERSUCH],
  [Ausführung mit Wasmtime],
  (
    [Erzeugter Code wurde wirklich ausgeführt],
    [Dafür habe ich Wasmtime verwendet],
    [Wasmtime ist eine Laufzeit für WebAssembly],
    [Über eine Host-Funktion konnte mein Programm auch etwas ausgeben],
    [Theoretisch wäre Browser-Ausführung ebenfalls möglich],
  ),
  notes: (
    [Zeigen, dass es nicht nur Theorie blieb],
    [Wasmtime knapp und verständlich einordnen],
    [Mögliche Formulierung: Also nicht nur übersetzt, sondern tatsächlich gestartet.],
  ),
  extras: (
    [Host-Funktion technisch nicht vertiefen],
  ),
)

#speaker-card(
  [BEWERTUNG],
  [Browser-Playground],
  (
    [Nicht nur lokal mit Wasmtime getestet],
    [Es gibt auch einen Browser-Playground für das Projekt],
    [Dort kann man Code eingeben und direkt kompilieren],
    [Zusätzlich sieht man Tokens, AST und WAT],
    [Das macht den Compiler greifbarer und vorführbar],
  ),
  notes: (
    [Praktisches Ergebnis zeigen],
    [Übergang von Compiler-Theorie zu benutzbarem Demo-Werkzeug],
    [Mögliche Formulierung: Damit kann man die Pipeline live ansehen, ohne lokal etwas zu installieren.],
    [Mögliche Formulierung: Der Playground ist eher Demo- und Lernwerkzeug als vollwertige IDE.],
  ),
  extras: (
    [IDE-Abgrenzung bei Zeitmangel weglassen],
  ),
)

#speaker-card(
  [BEWERTUNG],
  [Entscheidungen und Werkzeuge],
  (
    [Warum gerade Rust?],
    [Persönliche Stärke: Sprache liegt mir],
    [Technisch: performant, kompiliert, flexibel],
    [Wichtig für dieses Projekt: starkes WebAssembly-Ökosystem],
    [Werkzeugwahl erleichtert den Selbstversuch deutlich],
  ),
  notes: (
    [Werkzeugentscheidung begründen],
    [Rust nicht zu groß machen, aber sinnvoll verankern],
    [Mögliche Formulierung: Mit Rust kommt man vom Systemnahen bis zu WebAssembly.],
    [Mögliche Formulierung: Viele Tools rund um WASM sind dort stark.],
  ),
  extras: (
    [Persönlichen Teil notfalls knapp halten],
  ),
)

#speaker-card(
  [BEWERTUNG],
  [Bewertung der Leitfrage],
  (
    [WebAssembly nimmt viel Plattformarbeit ab],
    [Man muss nicht jedes Zielsystem selbst bedienen],
    [Dadurch wird der Backend-Teil realistischer],
    [Aber die Denkarbeit verschwindet nicht],
    [Lexer, Parser, Fehlerbehandlung und Sprachdesign bleiben anspruchsvoll],
  ),
  notes: (
    [Leitfrage differenziert beantworten],
    [Weder übertreiben noch kleinreden],
    [Mögliche Formulierung: Einfacher heißt nicht einfach.],
    [Mögliche Formulierung: Realistischer für Einzelpersonen, aber kein Wochenendprojekt.],
  ),
  extras: (
    [Einzelne schwere Stellen nur nennen, nicht ausbreiten],
  ),
)

#speaker-card(
  [BEWERTUNG],
  [Fazit und Fragen],
  (
    [Ja, man kann als Einzelperson so ein Projekt bauen],
    [Mein Projekt ist klein, aber funktionsfähig],
    [WebAssembly war dabei ein echter Vorteil],
    [Gleichzeitig sieht man, wo die Grenzen bleiben],
    [Dann offen in Fragen übergehen],
  ),
  notes: (
    [Sauber abschließen und Raum für Fragen lassen],
    [Mögliche Formulierung: Eigene Sprache bauen: ja.],
    [Mögliche Formulierung: Perfekte Allzwecksprache bauen: natürlich nicht.],
  ),
  extras: (
    [Letzten Vergleich notfalls weglassen],
  ),
)

#speaker-card(
  [ABSCHLUSS],
  [Quellen],
  (
    [Am Ende nenne ich die Quellen aus der tatsächlichen Facharbeit],
    [Die Folie fasst die wichtigsten verwendeten Fachquellen zusammen],
    [Ansonsten bezieht sich die Präsentation auf meinen Selbstversuch],
    [Damit ist klar: Vortrag und praktische Umsetzung greifen ineinander],
  ),
  notes: (
    [Kurz halten, nicht jede Quelle einzeln vorlesen],
    [Mögliche Formulierung: Die genauen Quellen stammen aus der Facharbeit und sind hier noch einmal gesammelt.],
    [Mögliche Formulierung: Darüber hinaus habe ich mich in der Präsentation auf meinen praktischen Selbstversuch bezogen.],
  ),
  extras: (
    [Nur bei Bedarf einzelne Quellenbeispiele nennen],
  ),
)

#speaker-card(
  [ABSCHLUSS],
  [Danke fürs Zuhören],
  (
    [Zum Schluss einfach klar und ruhig bedanken],
    [Danach ist der Vortrag beendet],
  ),
  notes: (
    [Kurz, zentriert, ohne neuen Inhalt abschließen],
    [Mögliche Formulierung: Danke fürs Zuhören.],
  ),
  extras: (
    [Falls noch nicht passiert: erst danken, dann mögliche Fragen annehmen],
  ),
  break-after: false,
)
