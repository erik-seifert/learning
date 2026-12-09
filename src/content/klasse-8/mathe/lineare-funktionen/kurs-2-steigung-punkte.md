---
layout: layouts/einheit.njk
tags: ["einheit"]
topicId: k8-mathe-lf-kurs-2
klasse: klasse-8
klasseTitle: Klasse 8
fach: mathe
fachTitle: Mathematik
thema: lineare-funktionen
themaTitle: Lineare Funktionen
kind: kurs
levelLabel: Kurs 2 · Aufbau
duration: 15 Min.
order: 2
title: "Steigung berechnen & Punktprobe"
description: Steigung m aus zwei Punkten bestimmen, Gleichung aufstellen und prüfen, ob ein Punkt auf der Geraden liegt.
flashcards:
  - front: "Wie berechnet man die Steigung m aus P(x₁|y₁) und Q(x₂|y₂)?"
    back: "m = (y₂ - y₁) / (x₂ - x₁)"
  - front: "Wie funktioniert die Punktprobe für P(x₀ | y₀)?"
    back: "x₀ in f(x) einsetzen und prüfen, ob das Ergebnis gleich y₀ ist."
  - front: "Wie findet man b, wenn m und ein Punkt P(x|y) bekannt sind?"
    back: "m, x und y in y = m·x + b einsetzen und nach b auflösen."
questions:
  - id: k2-1
    type: multiple-choice
    topic: Punktprobe
    prompt: "Liegt der Punkt P(2 | 5) auf der Geraden f(x) = 3x - 1?"
    options:
      - "Ja, weil 3·2 - 1 = 5"
      - "Nein, weil 3·2 - 1 = 6"
      - "Nein, weil 3·5 - 1 = 14"
    answerIndex: 0
    hint: "Setze x = 2 in f(x) ein."
    explanation: "f(2) = 3·2 - 1 = 5. Der Punkt liegt auf der Geraden."
    visual:
      type: linear
      m: 3
      b: -1
      highlightPoint:
        x: 2
        y: 5
        label: "P(2|5)"
      caption: "P(2|5) liegt direkt auf f(x) = 3x - 1"
  - id: k2-2
    type: multiple-choice
    topic: Punktprobe (negativ)
    prompt: "Liegt Q(-1 | 4) auf g(x) = -2x + 2?"
    options:
      - "Ja, weil -2·(-1) + 2 = 4"
      - "Nein, weil -2·(-1) + 2 = 0"
      - "Nein, weil -2·4 + 2 = -6"
    answerIndex: 0
    hint: "Minus mal Minus ergibt Plus."
    explanation: "g(-1) = 2 + 2 = 4 ⇒ Q liegt auf der Geraden."
  - id: k2-3
    type: input
    inputType: number
    topic: Steigung aus 2 Punkten
    prompt: "Eine Gerade geht durch P(1 | 2) und Q(4 | 8). Wie groß ist die Steigung m?"
    answer: "2"
    hint: "m = (8 - 2) / (4 - 1)."
    explanation: "m = 6 / 3 = 2."
    visual:
      type: linear
      m: 2
      b: 0
      slopePoints:
        - x: 1
          y: 2
          label: "P(1|2)"
        - x: 4
          y: 8
          label: "Q(4|8)"
      caption: "Steigungsdreieck: Δy = 6, Δx = 3 ⇒ m = 2"
  - id: k2-4
    type: input
    inputType: number
    topic: Negative Steigung
    prompt: "Eine Gerade geht durch A(0 | 5) und B(2 | 1). Wie groß ist die Steigung m?"
    answer: "-2"
    hint: "m = (1 - 5) / (2 - 0)."
    explanation: "m = -4 / 2 = -2."
  - id: k2-5
    type: input
    inputType: number
    topic: Steigung mit negativen Koordinaten
    prompt: "Berechne die Steigung m durch P(-2 | -1) und Q(2 | 7)."
    answer: "2"
    hint: "m = (7 - (-1)) / (2 - (-2))."
    explanation: "m = 8 / 4 = 2."
  - id: k2-6
    type: input
    inputType: number
    topic: Gleichung bestimmen (b)
    prompt: "Eine Gerade hat m = 2 und geht durch P(3 | 7). Wie lautet b?"
    answer: "1"
    hint: "Setze in y = m·x + b ein: 7 = 2·3 + b."
    explanation: "7 = 6 + b ⇒ b = 1."
  - id: k2-7
    type: input
    inputType: number
    topic: Gleichung bestimmen (b negativ)
    prompt: "Eine Gerade hat m = -3 und geht durch P(2 | -2). Wie lautet b?"
    answer: "4"
    hint: "-2 = -3·2 + b."
    explanation: "-2 = -6 + b ⇒ b = 4."
  - id: k2-8
    type: input
    inputType: number
    topic: Fehlende y-Koordinate
    prompt: "Der Punkt P(5 | y) liegt auf f(x) = -x + 9. Welchen Wert hat y?"
    answer: "4"
    hint: "Setze x = 5 ein."
    explanation: "f(5) = -5 + 9 = 4."
  - id: k2-9
    type: input
    inputType: number
    topic: Fehlende x-Koordinate
    prompt: "Der Punkt Q(x | 11) liegt auf f(x) = 3x - 4. Welchen Wert hat x?"
    answer: "5"
    hint: "Löse 11 = 3x - 4."
    explanation: "15 = 3x ⇒ x = 5."
  - id: k2-10
    type: multiple-choice
    topic: Geradengleichung erkennen
    prompt: "Welche Gerade geht durch P(0 | -3) und Q(2 | 3)?"
    options:
      - "f(x) = 3x - 3"
      - "f(x) = 2x - 3"
      - "f(x) = 3x + 3"
    answerIndex: 0
    hint: "P(0 | -3) liefert sofort b = -3."
    explanation: "m = (3 - (-3)) / (2 - 0) = 6 / 2 = 3, b = -3."
  - id: k2-11
    type: input
    inputType: number
    topic: Optional · Schwierig (2 Punkte → b)
    prompt: "Eine Gerade geht durch A(2 | 5) und B(5 | 14). Welchen y-Achsenabschnitt b hat sie?"
    answer: "-1"
    hint: "Berechne erst m = (14 - 5) / (5 - 2) und setze dann Punkt A ein."
    explanation: "m = 9 / 3 = 3; 5 = 3·2 + b ⇒ b = -1."
  - id: k2-12
    type: input
    inputType: number
    topic: Optional · Schwierig (Parameter k)
    prompt: "Für welches k liegt P(3 | 10) auf der Geraden f(x) = k·x + 1?"
    answer: "3"
    hint: "Setze x = 3 und y = 10 ein: 10 = 3k + 1."
    explanation: "3k = 9 ⇒ k = 3."
---

<div class="step-block">
<h3>1. Steigung aus zwei Punkten berechnen</h3>
<p>Sind zwei Punkte <code>P(x₁ | y₁)</code> und <code>Q(x₂ | y₂)</code> gegeben, gilt:</p>
<p><code>m = (y₂ - y₁) / (x₂ - x₁)</code></p>
<p><strong>Beispiel:</strong> <code>P(1 | 2)</code> und <code>Q(4 | 8)</code> → <code>m = (8 - 2) / (4 - 1) = 6 / 3 = 2</code>.</p>
<div class="note-box">
  <strong>Merke:</strong> Immer <strong>y-Differenz durch x-Differenz</strong> teilen (nie umgekehrt!).
</div>
</div>

<div class="step-block">
<h3>2. Punktprobe</h3>
<p>Um zu prüfen, ob <code>P(2 | 5)</code> auf <code>f(x) = 3x - 1</code> liegt, setzt du <code>x = 2</code> ein: <code>f(2) = 3·2 - 1 = 5</code>. Stimmt das Ergebnis mit dem y-Wert überein, liegt der Punkt auf der Geraden.</p>
</div>
