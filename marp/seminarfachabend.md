---
marp: true
theme: eres-material-dracula
size: 16:9
paginate: true
lang: de
title: Eigene Programmiersprache? WebAssembly macht’s möglich!
author: Erik Tschöpe
---

<!-- _class: title -->

# Eigene Programmiersprache?

## WebAssembly macht’s möglich!

Erik Tschöpe · Seminarfachabend

<!--
Zeit: 0:25
- Frage: Schon mal programmiert? Scratch zählt!
- Leitidee: Wie versteht der Computer unsere Anweisungen?
- Start: eine Aufgabe in drei Sprachen
-->

---

## Scratch

<img class="scratch-screenshot" src="assets/scratch-verdoppeln.png" alt="Scratch-Blöcke: Der Block verdoppeln sagt das Doppelte seiner Eingabe. Ein Klick auf die grüne Flagge ruft ihn mit 6 auf." />

<!--
Zeit: 0:30
- Frage: Was passiert beim Klick auf die Flagge?
- „Meine Blöcke“ → eigener Block verdoppeln
- Eingabe 6 → mal 2 → sage 12
-->

---

## Python

~~~python
def verdoppeln(zahl):
    print(zahl * 2)

verdoppeln(6)
~~~

<!--
Zeit: 0:30
- def → Funktion definieren
- zahl = Platzhalter · 6 = konkrete Eingabe
- print → 12
- Rückfrage: Was bei verdoppeln(9)?
-->

---

## Rust

~~~rust
fn verdoppeln(zahl: i32) {
    println!("{}", zahl * 2);
}

fn main() {
    verdoppeln(6);
}
~~~

<!--
Zeit: 0:35
- fn → Funktion · i32 → Ganzzahltyp
- main → Start · println! → Ausgabe 12
- Rust = meine Wahl für den Compiler
- Rückfrage: Was wiederholt sich aus Python?
-->

---

## Jede Sprache hat Schreibregeln

Drei Schreibweisen, dieselbe Aufgabe.

**Eine Zahl eingeben → verdoppeln → Ergebnis anzeigen**

<!--
Zeit: 0:25
- Gleiche Aufgabe · andere Schreibregeln = Syntax
- Wiederverwendbare Funktion · anderer Wert möglich
- Rückfrage: Was ist überall gleich?
- Übergang: eigene Regeln → eigener Compiler
-->

---

<!-- _class: close -->

## Meine Forschungsfrage

**Inwiefern erleichtert WebAssembly den Bau eigener Compiler für Amateurentwickler?**

<!--
Zeit: 0:40
- Leitfrage kurz vorlesen
- Selbstversuch: eigene Sprache + Mini-Compiler
- Rückfrage: Was übernimmt dabei WebAssembly?
-->

---

## Was ist WebAssembly?

**Ein kompaktes Format für Programme.**

<div class="flow" aria-label="Quellcode wird zu WebAssembly übersetzt und kann im Browser oder lokal ausgeführt werden">
  <div><strong>Quellcode</strong><span>für uns lesbar</span></div>
  <div><strong>WebAssembly</strong><span>übersetzte Befehle</span></div>
  <div><strong>Laufzeit</strong><span>im Browser oder lokal</span></div>
</div>

<!--
Zeit: 0:40
- WASM = übersetzte Befehle in kompakter Form
- Laufzeit = Programm, das die Befehle ausführt
- Browser oder lokal · dasselbe Zielformat
- Rückfrage: Welche Teile muss mein Compiler selbst erledigen?
-->

---

## Wie kommt Code zur Ausführung?

**Ein Interpreter** verarbeitet Anweisungen beim Ausführen.

**Ein Compiler** übersetzt Code vorher in ein anderes Format.

<!--
Zeit: 0:30
- Zwei Arten, ein Programm zu verarbeiten
- Python → Laufzeit
- Mein Compiler → zuerst übersetzen, danach ausführen
- Rückfrage: Wo entsteht bei mir das WASM-Modul?
-->

---

## Die drei Teile meines Compilers

<div class="flow" aria-label="Lexer, dann Parser, dann Codegenerator">
  <div><strong>Lexer</strong><span>Teile erkennen</span></div>
  <div><strong>Parser</strong><span>Teile zuordnen</span></div>
  <div><strong>Codegenerator</strong><span>Befehle erzeugen</span></div>
</div>

<!--
Zeit: 0:25
- Lexer → Teile erkennen
- Parser → Beziehungen erkennen
- Codegenerator → Befehle erzeugen
- Eigenleistung: diese drei Teile in Rust
-->

---

## Was meine Sprache kann

- Ganze Zahlen speichern, berechnen und vergleichen
- Eigene Funktionen schreiben und mit `main` starten
- Mit `if` entscheiden und mit `while` wiederholen
- Mit `print` eine Zahl ausgeben

<!--
Zeit: 0:35
- Int → ganze Zahlen
- Funktionen · Variablen · Rechnen · Vergleiche
- if → Entscheidung · while → Wiederholung
- main → Einstieg · print → Ausgabe
-->

---

## Das Programm, das wir übersetzen

~~~rust
fn main() {
    print(7 + 5);
    return;
}
~~~

<!--
Zeit: 0:45
- Zeigen: Zeile mit print
- Rückfrage: Welche Zahl kommt raus?
- 12 klar für uns · Weg dorthin für den Compiler?
- main → Einstieg · return → Ende
-->

---

## Der Lexer erkennt einzelne Teile

~~~rust
print(7 + 5);
~~~

<div class="token-row" aria-label="Tokens print, öffnende Klammer, 7, Plus, 5, schließende Klammer, Semikolon">
  <span class="tok-name">print</span><span>(</span><span class="tok-int">7</span><span class="tok-op">+</span><span class="tok-int">5</span><span>)</span><span>;</span>
</div>

<!--
Zeit: 0:45
- Ein Block = ein Token
- print → Name · 7 und 5 → Zahlen · + → Operator
- Klammern und Semikolon → eigene Tokens
- Rückfrage: Wo sind die Leerzeichen?
-->

---

## Wie viele Zeichen gehören zu einem Token?

<div class="token-rules">
  <p><code class="hljs-title function_">print</code><span>Die Buchstaben ergeben einen Namen.</span></p>
  <p><code class="hljs-number">42</code><span>Die Ziffern ergeben eine Zahl.</span></p>
  <p><code class="hljs-keyword">&lt;=</code><span>Zwei Zeichen ergeben einen Vergleich.</span></p>
</div>

<!--
Zeit: 0:55
- Von links nach rechts
- print → Buchstaben als Name
- 42 → Ziffern als Zahl
- < → Blick aufs nächste Zeichen
- Rückfrage: <= ein oder zwei Tokens? → eins
-->

---

## Was gehört zum Plus?

<div class="parser-sequence"><span><code>print(</code></span><strong><code>7 + 5</code></strong><span><code>);</code></span></div>

<!--
Zeit: 0:45
- print + öffnende Klammer → Aufruf
- Inhalt bis zur schließenden Klammer → Argument
- Rückfrage: Welche beiden Zahlen gehören zum Plus?
-->

---

## Der Parser speichert die Beziehungen

<div class="talk-tree" aria-label="Aufruf print hat als Argument eine Addition mit den Operanden 7 und 5">
  <div class="tree-call"><small>Aufruf</small><code>print</code></div>
  <div class="tree-edge">Argument</div>
  <div class="tree-op"><small>Addition</small><code>+</code></div>
  <div class="tree-fork"></div>
  <div class="tree-leaves"><div><code>7</code></div><div><code>5</code></div></div>
</div>

<!--
Zeit: 1:05
- Ausschnitt aus dem Syntaxbaum · AST
- Oben print → darunter ein Argument
- Plus → links 7 · rechts 5
- Rückfrage: Wo steckt die Klammer? → in der Struktur
-->

---

## Was wird zuerst gerechnet?

<div class="precedence-pair precedence-question">
  <div><code>7 + 5 * 2</code></div>
  <div><code>(7 + 5) * 2</code></div>
</div>

<!--
Zeit: 0:35
- Links: 7 + 5 × 2
- Rechts: (7 + 5) × 2
- Rückfrage: Was kommt jeweils zuerst dran?
- Kurz warten · Ergebnisse erst nächste Folie
-->

---

## Die Klammern verändern den Baum

<div class="precedence-pair precedence-answer">
  <div>
    <code>7 + <strong>5 * 2</strong></code>
    <svg viewBox="0 0 360 224" role="img" aria-label="Addition aus 7 und dem Produkt aus 5 und 2">
      <path d="M180 58 V75 H110 V92 M180 75 H250 V92 M250 132 V149 H208 V166 M250 149 H292 V166" />
      <rect x="150" y="18" width="60" height="40" rx="7" />
      <rect x="80" y="92" width="60" height="40" rx="7" />
      <rect class="first-step" x="220" y="92" width="60" height="40" rx="7" />
      <rect x="178" y="166" width="60" height="40" rx="7" />
      <rect x="262" y="166" width="60" height="40" rx="7" />
      <text x="180" y="38">+</text><text x="110" y="112">7</text><text x="250" y="112">×</text>
      <text x="208" y="186">5</text><text x="292" y="186">2</text>
    </svg>
    <p>Erst 5 mal 2. Ergebnis <strong>17</strong></p>
  </div>
  <div>
    <code><strong>(7 + 5)</strong> * 2</code>
    <svg viewBox="0 0 360 224" role="img" aria-label="Multiplikation aus der Summe aus 7 und 5 und der Zahl 2">
      <path d="M180 58 V75 H110 V92 M180 75 H250 V92 M110 132 V149 H68 V166 M110 149 H152 V166" />
      <rect x="150" y="18" width="60" height="40" rx="7" />
      <rect class="first-step" x="80" y="92" width="60" height="40" rx="7" />
      <rect x="220" y="92" width="60" height="40" rx="7" />
      <rect x="38" y="166" width="60" height="40" rx="7" />
      <rect x="122" y="166" width="60" height="40" rx="7" />
      <text x="180" y="38">×</text><text x="110" y="112">+</text><text x="250" y="112">2</text>
      <text x="68" y="186">7</text><text x="152" y="186">5</text>
    </svg>
    <p>Erst 7 plus 5. Ergebnis <strong>24</strong></p>
  </div>
</div>

<!--
Zeit: 0:50
- Links: × unter + → 10, dann 17
- Rechts: + unter × → 12, dann 24
- Rückfrage: Welches Zeichen sitzt jeweils unten?
- Zurück zum Hauptbeispiel 7 + 5
-->

---

## Vom Baum zur Rechnung auf dem Stack

Der Stack ist ein Stapel für Zwischenwerte. Alles kommt oben drauf und wird oben weggenommen.

<div class="flow stack-flow" aria-label="Stack nach jedem Befehl für 7 plus 5">
  <div>
    <strong>7 ablegen</strong>
    <div class="value-stack" aria-label="7 liegt auf dem Stapel"><span>7</span></div>
  </div>
  <div>
    <strong>5 dazulegen</strong>
    <div class="value-stack" aria-label="5 liegt oben, 7 darunter"><span>5</span><span>7</span></div>
  </div>
  <div>
    <strong>Beide addieren</strong>
    <div class="value-stack" aria-label="12 liegt auf dem Stapel"><span>12</span></div>
  </div>
  <div>
    <strong>12 ausgeben</strong>
    <div class="value-stack" aria-label="Der Stapel ist leer"><span class="stack-empty">leer</span></div>
  </div>
</div>

<!--
Zeit: 0:50
- Codegenerator → 7, 5, dann Addition
- IR → interne Liste dieser Schritte
- Stack wie Tellerstapel: 5 auf 7
- Rückfrage: Was liegt nach der Addition oben? → 12
- print → 12 runter vom Stack
-->

---

## So sehen die Befehle in WAT aus

~~~wasm
i64.const 7
i64.const 5
i64.add
call 0
~~~

WebAssembly rechnet auf dem Stack. Darauf läuft auch das übersetzte Programm aus meiner Sprache.

<!--
Zeit: 0:55
- WAT → lesbare Textform von WASM
- i64.const → Zahl auf den Stack
- i64.add → beide runter, Summe drauf
- call 0 → Ausgabe · i64 → 64-Bit-Ganzzahl
- Rückfrage: Welcher Befehl gehört zum Plus?
-->

---

## Der Browser führt WebAssembly aus

<div class="flow" aria-label="Compiler erzeugt eine WebAssembly-Datei, die der Browser ausführt">
  <div><strong>Mein Compiler</strong><span>erzeugt das Modul</span></div>
  <div><strong>WebAssembly</strong><span>kompakte Binärform</span></div>
  <div><strong>Browser</strong><span>startet das Programm</span></div>
</div>

<!--
Zeit: 0:35
- Compiler → binäres WASM-Modul
- Browser → Modul starten
- Browser stellt Ausgabe bereit · Playground zeigt WAT
- Rückfrage: Brauchen wir zwingend einen Browser?
-->

---

## WebAssembly läuft auch ohne Browser

<div class="flow" aria-label="WebAssembly-Modul wird mit Wasmtime ausgeführt">
  <div><strong>Mein Compiler</strong><span>erzeugt WebAssembly</span></div>
  <div><strong>Wasmtime</strong><span>übersetzt per JIT</span></div>
  <div><strong>Prozessor</strong><span>führt Maschinencode aus</span></div>
</div>

Je nach Programm kann die Ausführung fast so schnell sein wie mit direkt erzeugtem Maschinencode.

<!--
Zeit: 0:45
- Selbstversuch: lokal mit Wasmtime
- Wasmtime → JIT → Maschinencode
- Je nach Aufgabe nahe an nativer Geschwindigkeit
- Gezeigt im Versuch: Ausführung · Übergang zur Demo
-->

---

<!-- _class: title -->

# Live-Beispiel

(Demo: [Playground](https://justeres.github.io/facharbeit))

<!--
Zeit: 4:00
- Browser-Tab → Addition → 7 + 5
- Tokens: + · AST: + mit 7 und 5 · WAT: i64.add
- Rückfrage: Was erwarten wir? → Run → 12
- Klassenfahrt: 30 → 31 Personen · Budget 30 €
- Preis 21 → 33 € · Budgetcheck 1 → 0
- Optional: AST-Vollbild · Ersatz: Screenshot
-->

---

## Was habe ich selbst gebaut?

- Die Regeln für meine Sprache
- Die Übersetzung vom Quelltext zum WebAssembly-Modul
- Den Playground, der die Zwischenschritte zeigt

<!--
Zeit: 0:50
- Eigenleistung: Sprachregeln + Compiler + Playground
- Parser: Aufrufe und Rechenreihenfolge
- Rückfrage: Was musste ich beim Parser entscheiden?
-->

---

<!-- _class: close -->

## Was hat WebAssembly erleichtert?

**Ich konnte für ein gemeinsames Zielformat übersetzen.**

Sprachregeln und Syntaxbaum blieben meine Aufgabe.

<!--
Zeit: 0:55
- Antwort: ein gemeinsames Zielformat
- Browser oder Wasmtime → vorhandene Laufzeiten
- Eigene Arbeit: Sprachregeln, Parser, Übersetzung
- Rückfrage zum Schluss: Was nehmt ihr mit?
- Fragen aus dem Publikum
-->

---

<!-- _class: sources -->

## Quellen

- Eigene Facharbeit und Facharbeitsvortrag
- Eigener Grundlagenvortrag zu Programmiersprachen
- [MDN · WebAssembly](https://developer.mozilla.org/en-US/docs/WebAssembly/Guides/Concepts)
- [MDN · WebAssembly-Textformat](https://developer.mozilla.org/en-US/docs/WebAssembly/Guides/Understanding_the_text_format)
- [Wasmtime · Ausführung außerhalb des Browsers](https://docs.wasmtime.dev/introduction.html)
- [Wasmtime · JIT und Maschinencode](https://docs.wasmtime.dev/api/wasmtime/)
- [CCGrid 2024 · WebAssembly im Vergleich zu nativem Code](https://orbilu.uni.lu/bitstream/10993/62285/1/A%20Cross-Architecture%20Evaluation%20of%20WebAssembly.pdf)

<!--
Zeit: 0:00
- Reserve bei Quellenfragen
- Facharbeit + Grundlagenvortrag
- MDN: WASM und WAT · Wasmtime · CCGrid 2024
-->
