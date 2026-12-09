---
layout: layouts/einheit.njk
tags: ["einheit"]
topicId: k8-mathe-lf-kurs-3
klasse: klasse-8
klasseTitle: Klasse 8
fach: mathe
fachTitle: Mathematik
thema: lineare-funktionen
themaTitle: Lineare Funktionen
kind: kurs
levelLabel: Kurs 3 · Vertiefung
duration: 15 Min.
order: 3
title: "Nullstellen & Schnittpunkte zweier Geraden"
description: Schnittpunkt mit der x-Achse berechnen und zwei lineare Funktionen gleichsetzen.
flashcards:
  - front: "Wie berechnet man die Nullstelle von f(x)?"
    back: "f(x) = 0 setzen (m·x + b = 0) und nach x auflösen."
  - front: "Wie berechnet man den Schnittpunkt zweier Geraden f(x) und g(x)?"
    back: "1. f(x) = g(x) setzen und nach x auflösen. 2. x in eine der Gleichungen einsetzen, um y zu erhalten."
questions:
  - id: k3-1
    type: input
    inputType: number
    topic: Nullstelle
    prompt: "Berechne die Nullstelle von f(x) = 3x - 6 (nur x-Wert)."
    answer: "2"
    hint: "3x - 6 = 0."
    explanation: "3x = 6 ⇒ x = 2."
    visual:
      type: linear
      m: 3
      b: -6
      highlightPoint:
        x: 2
        y: 0
        label: "N(2|0)"
      caption: "Nullstelle N(2|0): Schnittpunkt mit der x-Achse"
  - id: k3-2
    type: input
    inputType: number
    topic: Nullstelle (fallend)
    prompt: "Wo schneidet f(x) = -2x + 10 die x-Achse? (x-Wert)"
    answer: "5"
    hint: "-2x + 10 = 0."
    explanation: "10 = 2x ⇒ x = 5."
  - id: k3-3
    type: input
    inputType: number
    topic: Nullstelle (negativer x-Wert)
    prompt: "Berechne die Nullstelle von f(x) = 4x + 12 (x-Wert)."
    answer: "-3"
    hint: "4x + 12 = 0 ⇒ 4x = -12."
    explanation: "x = -12 / 4 = -3."
  - id: k3-4
    type: multiple-choice
    topic: Keine Nullstelle
    prompt: "Welche Gerade hat KEINE Nullstelle?"
    options:
      - "f(x) = 2x"
      - "f(x) = 5"
      - "f(x) = -x + 3"
    answerIndex: 1
    hint: "Eine waagerechte Gerade parallel zur x-Achse (mit b ≠ 0) schneidet sie nie."
    explanation: "f(x) = 5 liegt konstant auf Höhe 5 und schneidet die x-Achse nicht."
  - id: k3-5
    type: input
    inputType: number
    topic: Schnittpunkt (x-Wert)
    prompt: "Bestimme die x-Koordinate des Schnittpunkts von f(x) = 2x + 1 und g(x) = -x + 10."
    answer: "3"
    hint: "Setze gleich: 2x + 1 = -x + 10."
    explanation: "3x = 9 ⇒ x = 3."
    visual:
      type: linear
      m: 2
      b: 1
      secondLine:
        m: -1
        b: 10
      intersection:
        x: 3
        y: 7
        label: "S(3|7)"
      caption: "Schnittpunkt S(3|7) von f(x) und g(x)"
  - id: k3-6
    type: input
    inputType: number
    topic: Schnittpunkt (y-Wert)
    prompt: "Wie lautet die y-Koordinate des Schnittpunkts aus Aufgabe 5 (bei x = 3)?"
    answer: "7"
    hint: "Setze x = 3 in f(x) = 2x + 1 ein."
    explanation: "f(3) = 2·3 + 1 = 7. Der Schnittpunkt ist S(3 | 7)."
  - id: k3-7
    type: input
    inputType: number
    topic: Schnittpunkt (x-Wert)
    prompt: "Bestimme die x-Koordinate des Schnittpunkts von f(x) = 4x - 5 und g(x) = x + 4."
    answer: "3"
    hint: "4x - 5 = x + 4."
    explanation: "3x = 9 ⇒ x = 3."
  - id: k3-8
    type: multiple-choice
    topic: Kein Schnittpunkt
    prompt: "Wann haben zwei Geraden f(x) und g(x) KEINEN Schnittpunkt?"
    options:
      - "Wenn sie dieselbe Steigung m, aber verschiedene b haben."
      - "Wenn eine steigt und eine fällt."
      - "Wenn beide durch den Ursprung gehen."
    answerIndex: 0
    hint: "Parallele, nicht identische Geraden treffen sich nie."
    explanation: "Gleiche Steigung m und verschiedenes b ⇒ echt parallel."
  - id: k3-9
    type: input
    inputType: number
    topic: Schnittpunkt mit negativen Zahlen
    prompt: "Bestimme die x-Koordinate des Schnittpunkts von f(x) = 2x + 6 und g(x) = -x - 3."
    answer: "-3"
    hint: "2x + 6 = -x - 3 ⇒ 3x = -9."
    explanation: "x = -3."
  - id: k3-10
    type: input
    inputType: number
    topic: Nullstelle einer Geraden durch 2 Punkte
    prompt: "f(x) = 0,5x - 3. Bei welchem x-Wert schneidet die Gerade die x-Achse?"
    answer: "6"
    hint: "0,5x - 3 = 0 ⇒ 0,5x = 3."
    explanation: "x = 3 / 0,5 = 6."
  - id: k3-11
    type: input
    inputType: number
    topic: Optional · Schwierig (Tarifvergleich)
    prompt: "Tarif A: 12 € Grundgebühr + 2 €/Monat. Tarif B: 0 € Grundgebühr + 5 €/Monat. Nach wie vielen Monaten sind beide gleich teuer?"
    answer: "4"
    hint: "12 + 2x = 5x."
    explanation: "12 = 3x ⇒ x = 4 Monate."
  - id: k3-12
    type: input
    inputType: number
    topic: Optional · Schwierig (Parameter b gesucht)
    prompt: "f(x) = 2x + b soll seine Nullstelle bei x = 4 haben. Welchen Wert muss b haben?"
    answer: "-8"
    hint: "Setze x = 4 und f(4) = 0 ein: 2·4 + b = 0."
    explanation: "8 + b = 0 ⇒ b = -8."
---

<div class="step-block">
<h3>1. Nullstelle berechnen</h3>
<p>Auf der x-Achse gilt immer <code>y = 0</code>. Deshalb setzt du <code>f(x) = 0</code>:</p>
<p><strong>Beispiel:</strong> <code>3x - 6 = 0</code> ⇒ <code>3x = 6</code> ⇒ <code>x = 2</code>. Nullstelle: <code>N(2 | 0)</code>.</p>
</div>

<div class="step-block">
<h3>2. Schnittpunkt zweier Geraden</h3>
<p>Am Schnittpunkt <code>S(x | y)</code> haben beide Geraden denselben x- und y-Wert. Daher setzt du <code>f(x) = g(x)</code>:</p>
<ol>
  <li>Gleichsetzen: <code>2x + 1 = -x + 10</code></li>
  <li>Nach <code>x</code> auflösen: <code>3x = 9</code> ⇒ <code>x = 3</code></li>
  <li>In eine Gleichung einsetzen: <code>f(3) = 2·3 + 1 = 7</code> ⇒ <code>S(3 | 7)</code></li>
</ol>
</div>
