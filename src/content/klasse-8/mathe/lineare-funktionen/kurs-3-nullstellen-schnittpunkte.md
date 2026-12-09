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
    topic: Schnittpunkt
    prompt: "Bestimme die x-Koordinate des Schnittpunkts von f(x) = 2x + 1 und g(x) = -x + 10."
    answer: "3"
    hint: "Setze gleich: 2x + 1 = -x + 10."
    explanation: "3x = 9 ⇒ x = 3."
  - id: k3-4
    type: input
    inputType: number
    topic: Schnittpunkt (y-Wert)
    prompt: "Wie lautet die y-Koordinate des Schnittpunkts aus der vorherigen Aufgabe (bei x = 3)?"
    answer: "7"
    hint: "Setze x = 3 in f(x) = 2x + 1 ein."
    explanation: "f(3) = 2·3 + 1 = 7. Der Schnittpunkt ist S(3 | 7)."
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
