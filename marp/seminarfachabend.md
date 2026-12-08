---
marp: true
theme: eres-material-dracula
size: 16:9
paginate: true
lang: de
title: Wie ich eine Programmiersprache gebaut habe
author: Erik Tschöpe
---

<!-- _class: title -->

# Meine eigene Programmiersprache

## Wie ich den Compiler dafür gebaut habe

Erik Tschöpe · Seminarfachabend

<!--
Zeit: 0:25
Wer hat schon einmal etwas programmiert, zum Beispiel mit Scratch? Auch ohne
Vorkenntnisse kann man die erste Aufgabe mitlesen: Hallo ausgeben.
-->

---

## Scratch

<img class="scratch-screenshot" src="assets/scratch-transparent.png" alt="Scratch-Blöcke: Beim Klick auf die grüne Flagge sage Hallo!" />

<!--
Zeit: 0:30
Oben steht, wann das Programm losgeht. Darunter
steht, was passieren soll. In Scratch setzt man solche Anweisungen zusammen.
-->

---

## Python

~~~python
print("Hallo!")
~~~

<!--
Zeit: 0:25
Hier tippen wir die Anweisung. print bedeutet ausgeben, der Text steht in
Anführungszeichen. Auf dem Bildschirm sehen wir wieder Hallo.
-->

---

## Java

~~~java
System.out.println("Hallo!");
~~~

<!--
Zeit: 0:30
Das ist die Ausgabezeile aus einem Java-Programm. Dieselbe Absicht, aber ein
anderer Name und ein Semikolon. Frage kurz: Was ist in allen drei Beispielen
gleich geblieben?
-->

---

## Jede Sprache hat Schreibregeln

~~~python
print("Hallo!")
~~~

Woher weiß das Programm, was Anweisung ist und was ausgegeben werden soll?

<!--
Zeit: 0:35
Die Klammern umschließen die Eingabe für print. Die Anführungszeichen markieren
den Text. Die Regeln dafür heißen Syntax. Wer seine eigene Sprache entwirft,
muss diese Regeln festlegen und in einem Programm umsetzen.
-->

---

<!-- _class: close -->

## Meine Forschungsfrage

**Inwiefern erleichtert WebAssembly den Bau eigener Compiler für Amateurentwickler?**

<!--
Zeit: 0:50
Für die Facharbeit habe ich das selbst ausprobiert. Mein Versuch bestand darin,
eine kleine Sprache zu entwerfen und einen Compiler dafür zu bauen. Am Ende
zeige ich, welchen Teil mir WebAssembly erleichtert hat.
-->

---

## Wie kommt Code zur Ausführung?

**Ein Interpreter** verarbeitet Anweisungen beim Ausführen.

**Ein Compiler** übersetzt Code vorher in ein anderes Format.

<!--
Zeit: 0:40
Das sind zwei Arten, ein Programm zu verarbeiten. Bei Python übernimmt eine
Laufzeit die Ausführung. Java zeigt, dass sich die Wege kombinieren lassen:
Der Java-Compiler erzeugt Bytecode, und die JVM führt ihn aus. In meinem
Projekt schauen wir auf die Übersetzung vor dem Start.
-->

---

## Die drei Teile meines Compilers

<div class="flow" aria-label="Lexer, dann Parser, dann Codegenerator">
  <div><strong>Lexer</strong><span>Teile erkennen</span></div>
  <div><strong>Parser</strong><span>Teile zuordnen</span></div>
  <div><strong>Codegenerator</strong><span>Befehle erzeugen</span></div>
</div>

<!--
Zeit: 0:30
Das sind die drei Aufgaben, die ich in Rust umgesetzt habe. Man kann den
Unterschied am besten sehen, wenn durch alle drei dasselbe Beispiel wandert.
-->

---

## Was meine Sprache kann

- Ganze Zahlen speichern, berechnen und vergleichen
- Eigene Funktionen schreiben und mit `main` starten
- Mit `if` entscheiden und mit `while` wiederholen
- Mit `print` eine Zahl ausgeben

<!--
Zeit: 0:40
Ich habe den Umfang bewusst klein gehalten. Int steht für ganze Zahlen.
Eine Funktion bündelt Anweisungen. main ist die Funktion, die zum Start
aufgerufen wird. Als einzige eingebaute Ausgabe reicht hier print.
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
Zeit: 0:50
Zeige die Zeile in der Mitte. Man kann schon erahnen, dass dort 12 herauskommt.
Unsere Frage ist, wie ein selbst gebauter Compiler aus genau dieser Zeile
etwas macht, das der Browser ausführen kann. return beendet main.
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
Zeit: 0:50
Jeder Block ist ein Token. Zeige den Namen, eine Zahl und das Plus. Klammern
und Semikolon bleiben ebenfalls erhalten. Das Leerzeichen neben dem Plus
ist hier kein eigener Block.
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
Der Lexer liest von links nach rechts. Bei einem Namen läuft er weiter,
solange passende Zeichen folgen. Bei 42 liest er so lange Ziffern, bis
eine andere Sorte Zeichen kommt. Bei kleiner als schaut er nach, ob danach
ein Gleichheitszeichen folgt. Solche Regeln habe ich im Lexer festgelegt.
-->

---

## Was gehört zum Plus?

<div class="parser-sequence"><span><code>print(</code></span><strong><code>7 + 5</code></strong><span><code>);</code></span></div>

<!--
Zeit: 0:50
Aus Sicht des Parsers eröffnet die Klammer nach print einen Funktionsaufruf.
Bis zur schließenden Klammer verarbeitet er den Ausdruck, der an print geht.
Innerhalb dieses Ausdrucks trennt das Plus die linke und rechte Zahl.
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
Das ist der Ausschnitt für die Ausgabezeile. Von oben lesen: print bekommt
ein Argument. Dieses Argument ist eine Addition. Zum Plus gehören links die
7 und rechts die 5. Der Name für diese Darstellung ist Syntaxbaum, kurz AST.
Die Klammern sind schon in den Beziehungen aufgegangen.
-->

---

## Was wird zuerst gerechnet?

<div class="precedence-pair precedence-question">
  <div><code>7 + 5 * 2</code></div>
  <div><code>(7 + 5) * 2</code></div>
</div>

<!--
Zeit: 0:35
Frag zuerst nach der linken, dann nach der rechten Rechnung. Gib dem
Publikum einen Moment, beide Ergebnisse selbst auszurechnen.
Welche beiden Zahlen gehören jeweils zum ersten Rechenschritt?
Erst auf der nächsten Folie auflösen.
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
Zeig links den lila Mal-Knoten unter dem Plus. Erst ergibt 5 mal 2 die 10,
dann kommt die 7 dazu. Rechts machen die Klammern aus 7 plus 5 einen
eigenen Teil. Deshalb sitzt das Plus unter dem Mal-Knoten. Erst ergibt
7 plus 5 die 12, dann wird verdoppelt. Mein Parser kennt beide Regeln.
Für die Übersetzung gehen wir jetzt zurück zum Hauptbeispiel 7 plus 5.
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
Der Codegenerator besucht im Baum zuerst die beiden Zahlen und erzeugt
danach den Additionsbefehl. Intern sammelt er diese Schritte in einer
Anweisungsliste, kurz IR. Bei der Ausführung verhält sich der Stack wie
ein Tellerstapel: Die 5 liegt über der 7. Der Additionsbefehl nimmt beide
Werte weg und legt die 12 darauf. Die Ausgabe verbraucht diesen Wert.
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
Dieser Ausschnitt gehört zu main. Zeig i64.const für das Ablegen und i64.add
für die Addition. Den Stack kann man im Quelltext meiner Sprache nicht
sehen. Der Compiler erzeugt die Befehle dafür. i64 steht für eine Ganzzahl
mit 64 Bit. Der Aufruf
mit der Nummer 0 steht hier für die Ausgabefunktion. WAT ist die lesbare
Textdarstellung der WebAssembly-Befehle.
-->

---

## Der Browser führt WebAssembly aus

<div class="flow" aria-label="Compiler erzeugt eine WebAssembly-Datei, die der Browser ausführt">
  <div><strong>Mein Compiler</strong><span>erzeugt das Modul</span></div>
  <div><strong>WebAssembly</strong><span>kompakte Binärform</span></div>
  <div><strong>Browser</strong><span>startet das Programm</span></div>
</div>

<!--
Zeit: 0:40
Der Compiler erzeugt das binäre Modul. Der Playground zeigt uns das
zusätzlich als WAT an. Beim Start führt der Browser das Modul aus und
stellt die Funktion bereit, die das Ergebnis im Ausgabefeld anzeigt.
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
In der Facharbeit habe ich den erzeugten Code lokal mit Wasmtime ausgeführt.
WebAssembly ist das Zielformat meines Compilers. Den passenden Maschinencode
erzeugt Wasmtime per JIT. Wie nah die Geschwindigkeit an einem direkt für den
Prozessor kompilierten Programm liegt, hängt von der Aufgabe und der Laufzeit
ab. Für diesen Selbstversuch habe ich gezeigt, dass der Code läuft. Für die
Demo zeige ich jetzt die Ausführung im Browser.
-->

---

<!-- _class: title -->

# Live-Beispiel

<!--
Zeit: 4:00
In den vorbereiteten Browser-Tab wechseln. Zuerst 7 + 5 kompilieren. Im
Inspektor je eine Stelle zeigen: die Plusmarke in Tokens, den Plusknoten mit
zwei Kindern im AST und i64.add in WAT. Dann Run und Ausgabe 12 zeigen.
Anschließend dein zweites Beispiel wählen und daran eine neue Stelle im
AST und die passende Stelle in WAT zeigen. Bei einem Ausfall den vorbereiteten Screenshot separat öffnen.
-->

---

## Was habe ich selbst gebaut?

- Die Regeln für meine Sprache
- Die Übersetzung vom Quelltext zum WebAssembly-Modul
- Den Playground, der die Zwischenschritte zeigt

<!--
Zeit: 0:50
Beim Parser musste ich zum Beispiel entscheiden, wie ein Funktionsaufruf
aufgebaut ist und wie Rechenzeichen gruppiert werden. Diese Regeln habe ich im Parser selbst umgesetzt.
-->

---

<!-- _class: close -->

## Was hat WebAssembly erleichtert?

**Ich konnte für ein gemeinsames Zielformat übersetzen.**

Sprachregeln und Syntaxbaum blieben meine Aufgabe.

<!--
Zeit: 0:55
Die Erleichterung lag vor allem bei der Zielausgabe. Für meinen Prototyp
konnte ich WebAssembly erzeugen und die vorhandene Laufzeit für die Ausführung
nutzen. Die schwierigste eigene Aufgabe war der Parser. Die beiden
Rechnungen zeigen, wie die Reihenfolge der Operatoren den Baum bestimmt.
Auch die Ausgabe brauchte eine Funktion, die die Laufzeit bereitstellt.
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
