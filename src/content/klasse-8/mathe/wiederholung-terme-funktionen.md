---
layout: layouts/thema.njk
tags: ["thema"]
topicId: k8-mathe-wiederholung-1
klasse: klasse-8
klasseTitle: Klasse 8
fach: mathe
fachTitle: Mathematik
kind: wiederholung
duration: 10 Min.
order: 2
generator: linear-functions-terme
title: "Wiederholungstest: Terme & Lineare Funktionen"
description: Zufallsgestützter Wiederholungstest – bei jedem Durchlauf neue Zahlen zu Termen, Gleichungen und linearen Funktionen.
questions:
  - id: w1
    type: input
    inputType: number
    topic: Terme vereinfachen
    prompt: "Berechne den Wert des Terms 3x + 2y für x = 4 und y = -1."
    answer: "10"
    hint: "3·4 + 2·(-1) = 12 - 2."
    explanation: "12 - 2 = 10."
  - id: w2
    type: multiple-choice
    topic: Binomische Formeln
    prompt: "Was ergibt (x + 3)²?"
    options:
      - "x² + 9"
      - "x² + 6x + 9"
      - "x² + 3x + 9"
      - "2x + 6"
    answerIndex: 1
    hint: "1. Binomische Formel: (a + b)² = a² + 2ab + b²."
    explanation: "x² + 2·x·3 + 3² = x² + 6x + 9."
  - id: w3
    type: multiple-choice
    topic: Punktprobe
    prompt: "Liegt der Punkt P(2 | 7) auf der Geraden f(x) = 3x + 1?"
    options:
      - "Ja, weil 3·2 + 1 = 7"
      - "Nein, weil 3·2 + 1 = 6"
      - "Nein, weil 2 + 7 = 9"
    answerIndex: 0
    explanation: "f(2) = 3·2 + 1 = 7, der Punkt liegt auf der Geraden."
---
