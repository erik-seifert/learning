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
  - id: k2-2
    type: input
    inputType: number
    topic: Steigung aus 2 Punkten
    prompt: "Eine Gerade geht durch P(1 | 2) und Q(4 | 8). Wie groß ist die Steigung m?"
    answer: "2"
    hint: "m = (8 - 2) / (4 - 1)."
    explanation: "m = 6 / 3 = 2."
  - id: k2-3
    type: input
    inputType: number
    topic: Negative Steigung
    prompt: "Eine Gerade geht durch A(0 | 5) und B(2 | 1). Wie groß ist die Steigung m?"
    answer: "-2"
    hint: "m = (1 - 5) / (2 - 0)."
    explanation: "m = -4 / 2 = -2."
  - id: k2-4
    type: input
    inputType: number
    topic: Gleichung bestimmen
    prompt: "Eine Gerade hat m = 2 und geht durch P(3 | 7). Wie lautet b?"
    answer: "1"
    hint: "Setze in y = m·x + b ein: 7 = 2·3 + b."
    explanation: "7 = 6 + b ⇒ b = 1."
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
