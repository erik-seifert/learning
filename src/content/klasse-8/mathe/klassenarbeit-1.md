---
layout: layouts/thema.njk
tags: ["thema"]
topicId: k8-mathe-ka-1
klasse: klasse-8
klasseTitle: Klasse 8
fach: mathe
fachTitle: Mathematik
kind: klassenarbeit
duration: 45 Min.
durationMinutes: 45
order: 3
title: "Lern-Klassenarbeit 1: Lineare Funktionen & Terme"
description: Realistische Übungsarbeit (10 Standardaufgaben + 2 schwierige Transferaufgaben) mit Zeitvorgabe und direkter Auswertung.
questions:
  - id: ka1
    type: input
    inputType: number
    topic: Aufgabe 1 · Termwert
    prompt: "Berechne den Wert des Terms 5x - 3y für x = 4 und y = -2."
    answer: "26"
    hint: "5·4 - 3·(-2) = 20 + 6."
    explanation: "5·4 - 3·(-2) = 20 + 6 = 26."
  - id: ka2
    type: multiple-choice
    topic: Aufgabe 2 · Terme zusammenfassen
    prompt: "Fasse zusammen: 4a + 3b - 2a + 5b"
    options:
      - "2a + 8b"
      - "6a + 8b"
      - "2a - 2b"
      - "10ab"
    answerIndex: 0
    explanation: "4a - 2a = 2a und 3b + 5b = 8b."
  - id: ka3
    type: multiple-choice
    topic: Aufgabe 3 · Binomische Formeln
    prompt: "Multipliziere aus: (x - 5)²"
    options:
      - "x² - 25"
      - "x² - 10x + 25"
      - "x² + 10x + 25"
      - "x² - 5x + 25"
    answerIndex: 1
    hint: "2. Binomische Formel: (a - b)² = a² - 2ab + b²."
    explanation: "x² - 2·x·5 + 5² = x² - 10x + 25."
  - id: ka4
    type: multiple-choice
    topic: Aufgabe 4 · Faktorisieren
    prompt: "Faktorisiere den Term x² - 16."
    options:
      - "(x - 4)²"
      - "(x - 4)(x + 4)"
      - "(x - 8)(x + 2)"
    answerIndex: 1
    explanation: "3. Binomische Formel: a² - b² = (a - b)(a + b)."
  - id: ka5
    type: input
    inputType: number
    topic: Aufgabe 5 · Gleichung lösen
    prompt: "Löse nach x auf: 4x - 7 = 2x + 5."
    answer: "6"
    hint: "Bringe 2x nach links und -7 nach rechts."
    explanation: "2x = 12 ⇒ x = 6."
  - id: ka6
    type: input
    inputType: number
    topic: Aufgabe 6 · Klammergleichung
    prompt: "Löse nach x auf: 3·(x + 2) = 21."
    answer: "5"
    hint: "Teile zuerst durch 3 oder multipliziere die Klammer aus."
    explanation: "x + 2 = 7 ⇒ x = 5."
  - id: ka7
    type: input
    inputType: number
    topic: Aufgabe 7 · Funktionswert
    prompt: "Gegeben ist f(x) = -3x + 8. Berechne f(4)."
    answer: "-4"
    hint: "Setze x = 4 ein: -3·4 + 8."
    explanation: "f(4) = -12 + 8 = -4."
  - id: ka8
    type: input
    inputType: number
    topic: Aufgabe 8 · Steigung aus 2 Punkten
    prompt: "Eine Gerade verläuft durch A(1 | 2) und B(4 | 11). Wie groß ist die Steigung m?"
    answer: "3"
    hint: "m = (11 - 2) / (4 - 1)."
    explanation: "m = 9 / 3 = 3."
  - id: ka9
    type: input
    inputType: number
    topic: Aufgabe 9 · y-Achsenabschnitt
    prompt: "Die Gerade aus Aufgabe 8 hat m = 3 und geht durch A(1 | 2). Wie lautet b?"
    answer: "-1"
    hint: "Setze A in y = 3x + b ein: 2 = 3·1 + b."
    explanation: "2 = 3 + b ⇒ b = -1."
  - id: ka10
    type: input
    inputType: number
    topic: Aufgabe 10 · Nullstelle
    prompt: "Berechne die Nullstelle von f(x) = 4x - 12 (x-Wert)."
    answer: "3"
    hint: "Setze 4x - 12 = 0."
    explanation: "4x = 12 ⇒ x = 3."
  - id: ka11
    type: input
    inputType: number
    topic: Aufgabe 11 · Schwierig (Schnittpunkt)
    prompt: "Bestimme die x-Koordinate des Schnittpunkts der beiden Geraden f(x) = 2x + 1 und g(x) = -x + 10."
    answer: "3"
    hint: "Setze die beiden Funktionsterme gleich: 2x + 1 = -x + 10."
    explanation: "2x + 1 = -x + 10 ⇒ 3x = 9 ⇒ x = 3."
  - id: ka12
    type: input
    inputType: number
    topic: Aufgabe 12 · Schwierig (Textaufgabe)
    prompt: "Tarif A kostet 10 € Grundgebühr und 2 € pro GB. Tarif B kostet 4 € Grundgebühr und 3 € pro GB. Ab wie vielen GB (x) sind beide Tarife gleich teuer?"
    answer: "6"
    hint: "Stelle beide Geraden auf (10 + 2x = 4 + 3x) und löse nach x auf."
    explanation: "10 + 2x = 4 + 3x ⇒ 6 = x. Bei 6 GB kosten beide 22 €."
---

Bearbeite die 12 Aufgaben (10 Grundaufgaben + 2 schwierige Transferaufgaben) wie in einer echten Klassenarbeit – ein 45-Minuten-Timer läuft oben rechts als Orientierung mit.
