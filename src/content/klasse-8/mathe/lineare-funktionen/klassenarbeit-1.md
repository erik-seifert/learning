---
layout: layouts/einheit.njk
tags: ["einheit"]
topicId: k8-mathe-lf-ka-1
klasse: klasse-8
klasseTitle: Klasse 8
fach: mathe
fachTitle: Mathematik
thema: lineare-funktionen
themaTitle: Lineare Funktionen
kind: klassenarbeit
duration: 45 Min.
durationMinutes: 45
order: 20
title: "Klassenarbeit über alle Kurse: Lineare Funktionen"
description: Realistische Übungsarbeit (10 Standardaufgaben + 2 schwierige Transferaufgaben) über alle 3 Kurse.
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
    topic: Aufgabe 3 · m und b ablesen
    prompt: "Welche Steigung m und welchen y-Achsenabschnitt b hat f(x) = -4x + 9?"
    options:
      - "m = -4, b = 9"
      - "m = 9, b = -4"
      - "m = 4, b = 9"
    answerIndex: 0
    explanation: "m = -4 (Faktor vor x), b = 9."
  - id: ka4
    type: multiple-choice
    topic: Aufgabe 4 · y-Achsenabschnitt
    prompt: "In welchem Punkt schneidet f(x) = 3x - 7 die y-Achse?"
    options:
      - "P(0 | 3)"
      - "P(-7 | 0)"
      - "P(0 | -7)"
    answerIndex: 2
    explanation: "Bei x = 0 ist f(0) = -7 ⇒ P(0 | -7)."
    visual:
      type: linear
      m: 3
      b: -7
      highlightPoint:
        x: 0
        y: -7
        label: "P(0|-7)"
      caption: "y-Achsenabschnitt P(0|-7)"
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
    topic: Aufgabe 6 · Punktprobe / Parameter
    prompt: "Für welches k liegt P(2 | 11) auf f(x) = 3x + k?"
    answer: "5"
    hint: "Setze x = 2 und y = 11 ein: 11 = 3·2 + k."
    explanation: "11 = 6 + k ⇒ k = 5."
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
    visual:
      type: linear
      m: 3
      b: -1
      slopePoints:
        - x: 1
          y: 2
          label: "A(1|2)"
        - x: 4
          y: 11
          label: "B(4|11)"
      caption: "Steigungsdreieck: Δy = 9, Δx = 3 ⇒ m = 3"
  - id: ka9
    type: input
    inputType: number
    topic: Aufgabe 9 · y-Achsenabschnitt berechnen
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
    visual:
      type: linear
      m: 4
      b: -12
      highlightPoint:
        x: 3
        y: 0
        label: "N(3|0)"
      caption: "Nullstelle N(3|0)"
  - id: ka11
    type: input
    inputType: number
    topic: Aufgabe 11 · Schwierig (Schnittpunkt)
    prompt: "Bestimme die x-Koordinate des Schnittpunkts der beiden Geraden f(x) = 2x + 1 und g(x) = -x + 10."
    answer: "3"
    hint: "Setze die beiden Funktionsterme gleich: 2x + 1 = -x + 10."
    explanation: "2x + 1 = -x + 10 ⇒ 3x = 9 ⇒ x = 3."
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
      caption: "Schnittpunkt S(3|7)"
  - id: ka12
    type: input
    inputType: number
    topic: Aufgabe 12 · Schwierig (Textaufgabe)
    prompt: "Tarif A kostet 10 € Grundgebühr und 2 € pro GB. Tarif B kostet 4 € Grundgebühr und 3 € pro GB. Ab wie vielen GB (x) sind beide Tarife gleich teuer?"
    answer: "6"
    hint: "Stelle beide Geraden auf (10 + 2x = 4 + 3x) und löse nach x auf."
    explanation: "10 + 2x = 4 + 3x ⇒ 6 = x. Bei 6 GB kosten beide 22 €."
---

Bearbeite die 12 Aufgaben (10 Grundaufgaben + 2 schwierige Transferaufgaben) über alle Kurse des Themas **Lineare Funktionen** – ein 45-Minuten-Timer läuft oben rechts als Orientierung mit.
