---
layout: layouts/thema.njk
tags: ["thema"]
topicId: k8-mathe-lineare-funktionen
klasse: klasse-8
klasseTitle: Klasse 8
fach: mathe
fachTitle: Mathematik
kind: lektion
duration: 15 Min.
order: 1
title: Lineare Funktionen
description: Steigung m, y-Achsenabschnitt b und Geradengleichung y = m·x + b sicher bestimmen.
flashcards:
  - front: "Wie lautet die allgemeine Geradengleichung?"
    back: "f(x) = m·x + b (m = Steigung, b = y-Achsenabschnitt)"
  - front: "Was gibt der Parameter b an?"
    back: "Den Schnittpunkt der Geraden mit der y-Achse: P(0 | b)."
  - front: "Wann fällt eine Gerade?"
    back: "Wenn die Steigung m negativ ist (m < 0)."
  - front: "Wie berechnet man die Steigung m aus zwei Punkten P(x₁|y₁) und Q(x₂|y₂)?"
    back: "m = (y₂ - y₁) / (x₂ - x₁)"
questions:
  - id: lf-1
    type: multiple-choice
    topic: Geradengleichung
    prompt: "Welche Steigung m und welchen y-Achsenabschnitt b hat f(x) = -2x + 5?"
    options:
      - "m = -2, b = 5"
      - "m = 5, b = -2"
      - "m = 2, b = 5"
      - "m = -2, b = -5"
    answerIndex: 0
    hint: "Vergleiche mit f(x) = m·x + b."
    explanation: "Der Faktor vor x ist m = -2, die Konstante ist b = 5."
  - id: lf-2
    type: input
    inputType: number
    topic: Funktionswert
    prompt: "Berechne f(3) für f(x) = 2x - 1."
    answer: "5"
    hint: "Setze x = 3 ein: 2·3 - 1."
    explanation: "f(3) = 2·3 - 1 = 5."
  - id: lf-3
    type: multiple-choice
    topic: Nullstelle
    prompt: "Wo schneidet f(x) = 3x - 6 die x-Achse?"
    options:
      - "x = -2"
      - "x = 2"
      - "x = 6"
      - "x = 3"
    answerIndex: 1
    hint: "Setze f(x) = 0: 3x - 6 = 0."
    explanation: "3x - 6 = 0 ⇒ 3x = 6 ⇒ x = 2."
---

Eine **lineare Funktion** beschreibt eine Gerade im Koordinatensystem:

`f(x) = m · x + b`

- **`m` (Steigung):** Gibt an, um wie viel sich `y` ändert, wenn `x` um `1` wächst.
- **`b` (y-Achsenabschnitt):** Gibt die Höhe an, auf der die Gerade die y-Achse schneidet (`P(0 | b)`).

<div class="visual-box">
  <svg viewBox="0 0 320 200" width="100%" style="max-width: 420px; display: block; margin: 0 auto;" aria-label="Graph von f(x) = x + 1">
    <line x1="20" y1="140" x2="300" y2="140" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="120" y1="15" x2="120" y2="185" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="40" y1="180" x2="260" y2="30" stroke="#1d4ed8" stroke-width="3"/>
    <circle cx="120" cy="125" r="4.5" fill="#dc2626"/>
    <text x="128" y="128" font-size="12" fill="#dc2626" font-weight="bold">b = 1</text>
    <polyline points="165,94 210,94 210,64" fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="4 3"/>
    <text x="180" y="110" font-size="11" fill="#15803d">+1</text>
    <text x="216" y="83" font-size="11" fill="#15803d">+m</text>
    <text x="275" y="155" font-size="11" fill="#475569">x</text>
    <text x="126" y="25" font-size="11" fill="#475569">y</text>
  </svg>
</div>

### Steigung aus zwei Punkten
Sind zwei Punkte `P(x₁ | y₁)` und `Q(x₂ | y₂)` gegeben, gilt:

`m = (y₂ - y₁) / (x₂ - x₁)`
