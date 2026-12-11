---
layout: layouts/einheit.njk
tags: ["einheit"]
topicId: k8-mathe-lf-ka-2
klasse: klasse-8
klasseTitle: Klasse 8
fach: mathe
fachTitle: Mathematik
thema: lineare-funktionen
themaTitle: Lineare Funktionen
kind: klassenarbeit
duration: 45 Min.
durationMinutes: 45
order: 21
title: "Klassenarbeit 2: Proportionale lineare Funktionen (y = m·x)"
description: "Gezielte Übungsarbeit zum Kompetenz-Check Kapitel 2 (11 Standardaufgaben + 3 Transferaufgaben + 3 Sachaufgaben): direkte Proportionalität, Wertetabellen, y = m·x und Steigungsdreieck."
questions:
  - id: mka2-1
    type: multiple-choice
    topic: Aufgabe 1 · Kompetenz 1 (Bedingungen direkter Proportionalität)
    prompt: "Wann ist eine Zuordnung x → y direkt proportional (y = m · x)?"
    options:
      - "Immer dann, wenn zu 0 der Wert 0 gehört, der Quotient y / x für alle Wertepaare (x ≠ 0) konstant ist und sich y bei Vervielfachung von x um denselben Faktor vervielfacht."
      - "Immer dann, wenn y bei jedem Schritt um +1 größer wird, egal bei welchem Startwert b man beginnt."
      - "Immer dann, wenn das Produkt x · y konstant bleibt."
      - "Immer dann, wenn der Graph die y-Achse oberhalb von 0 schneidet."
    answerIndex: 0
    hint: "Überlege, was für (0 | 0), den Quotienten y / x und die Vervielfachung von x gilt."
    explanation: "Direkte Proportionalität bedeutet y = m·x: Ursprungsgerade durch (0 | 0), Quotient y / x = m konstant und Vervielfachungsregel (Produktgleichheit x·y = const. wäre indirekte Proportionalität!)."

  - id: mka2-2
    type: multiple-choice
    topic: Aufgabe 2 · Kompetenz 1 (Vereinfachende Modellannahme)
    prompt: "Herr Müller fährt auf der Autobahn: Nach 1 Stunde hat er 115 km zurückgelegt, nach 2 Stunden 230 km. Welche vereinfachende Annahme wird getroffen, wenn man die Zuordnung Fahrzeit → Fahrstrecke als direkt proportional (y = 115·x) modelliert?"
    options:
      - "Herr Müller fährt dauerhaft mit genau konstanter Geschwindigkeit (115 km/h) ohne Pausen, Staus, Ampeln oder Tempowechsel und startet bei 0 km."
      - "Herr Müller wird in jeder Stunde schneller und fährt in der 3. Stunde doppelt so schnell."
      - "Herr Müller hat zu Beginn der Messung bereits 115 km Vorsprung."
      - "Die Autobahn ist genau 230 km lang."
    answerIndex: 0
    hint: "In der Realität ändert sich das Tempo durch Baustellen, Überholen oder Pausen. Was muss man vereinfachend annehmen, damit immer Strecke = 115 · Zeit gilt?"
    explanation: "Für eine direkt proportionale Modellierung nimmt man eine vollkommen konstante Durchschnittsgeschwindigkeit (115 km/h) ohne Pausen/Tempowechsel und Start bei (0 h | 0 km) an."

  - id: mka2-3
    type: input
    normalize: decimal
    placeholder: "Betrag in € eingeben (z. B. 1,25)"
    topic: Aufgabe 3 · Kompetenz 2a (Wertetabelle aus Situation – Einzelwert)
    prompt: "Im Supermarkt ist Wassermelone im Angebot: 100 g kosten 0,79 €. Berechne den Preis (in €) für 300 g Wassermelone."
    answer: "2,37"
    acceptedAnswers:
      - "2,37"
      - "2.37"
    hint: "Überlege, wie oft 100 g in 300 g passen, und multipliziere den Preis für 100 g mit diesem Faktor."
    explanation: "3 · 0,79 € = 2,37 €."

  - id: mka2-4
    type: drag
    topic: Aufgabe 4 · Kompetenz 2a (Wertetabelle vollständig aufstellen)
    prompt: "Wassermelone kostet 0,79 € pro 100 g. Ordne jeder Menge den passenden Preis aus der Wertetabelle zu (ziehen oder antippen):"
    pairs:
      - left: "150 g Melone"
        right: "1,185 € (gerundet 1,19 €)"
      - left: "200 g Melone"
        right: "1,58 €"
      - left: "300 g Melone"
        right: "2,37 €"
      - left: "500 g Melone"
        right: "3,95 €"
    hint: "Bestimme jeweils das Verhältnis zur Grundmenge 100 g (z. B. 200 g = doppelt so viel)."
    explanation: "150 g: 1,5·0,79 = 1,185 €; 200 g: 2·0,79 = 1,58 €; 300 g: 3·0,79 = 2,37 €; 500 g: 5·0,79 = 3,95 €."

  - id: mka2-5
    type: multiple-choice
    topic: Aufgabe 5 · Kompetenz 2b (Graph anhand Wertetabelle zeichnen)
    prompt: "Gegeben ist die Wertetabelle für Kräutertee: 50 g → 1,75 €; 100 g → 3,50 €; 150 g → 5,25 €; 250 g → 8,75 €; 500 g → 17,50 €. Welche Beschreibung trifft genau auf den zugehörigen Funktionsgraphen zu?"
    options:
      - "Eine steigende Gerade durch den Ursprung (0 | 0), die z. B. genau durch (100 | 3,50) und (200 | 7,00) verläuft."
      - "Eine waagerechte Gerade auf Höhe y = 3,50."
      - "Eine Gerade, die die y-Achse bei (0 | 1,75) schneidet."
      - "Eine fallende Kurve, die bei 500 g die x-Achse schneidet."
    answerIndex: 0
    hint: "Prüfe zuerst den Punkt bei x = 0 und ob die Punkte eine gerade Linie bilden."
    explanation: "0 g kosten 0 €, pro 100 g steigt der Preis gleichmäßig um 3,50 €. Der Graph ist eine steigende Ursprungsgerade durch (0 | 0), (100 | 3,50) und (200 | 7,00)."
    visual:
      type: linear
      m: 3.5
      b: 0
      slopePoints:
        - x: 0
          y: 0
          label: "O(0|0)"
        - x: 2
          y: 7
          label: "200g → 7,00€"
      caption: "Graph Kräutertee (x-Achse in 100-g-Schritten: 1 = 100 g, 2 = 200 g)"

  - id: mka2-6
    type: multiple-choice
    topic: Aufgabe 6 · Kompetenz 3a (Wertetabelle prüfen – Fall 1)
    prompt: "Prüfe die Wertetabelle: (1 | 2), (2 | 3), (3 | 4), (4 | 5), (5 | 6). Liegt eine lineare Funktion mit der Gleichung y = m · x vor?"
    options:
      - "Ja, denn y nimmt immer gleichmäßig um 1 zu."
      - "Nein, denn der Quotient y / x ist nicht konstant (2/1 = 2, aber 3/2 = 1,5) – es liegt y = x + 1 mit b = 1 ≠ 0 vor."
      - "Ja, mit m = 2 (y = 2x)."
      - "Nein, weil die Werte positiv sind."
    answerIndex: 1
    hint: "Berechne y / x für das erste und zweite Wertepaar und vergleiche beide Quotienten!"
    explanation: "2/1 = 2 ≠ 3/2 = 1,5. Die Tabelle gehört zu y = x + 1 (nicht durch den Ursprung), also NICHT zu y = m·x."

  - id: mka2-7
    type: multiple-choice
    topic: Aufgabe 7 · Kompetenz 3a (Wertetabelle prüfen – Fall 2)
    prompt: "Prüfe die Wertetabelle: (0,5 | -0,25), (1 | -0,5), (2 | -1), (2,5 | -1,25), (5 | -2,5). Liegt eine lineare Funktion mit y = m · x vor?"
    options:
      - "Nein, weil alle y-Werte negativ sind."
      - "Ja, denn der Quotient y / x ist für jedes Wertepaar gleich -0,5 → y = -0,5x."
      - "Ja, denn der Quotient y / x ist überall gleich -2 → y = -2x."
      - "Nein, weil x = 0,5 keine ganze Zahl ist."
    answerIndex: 1
    hint: "Teile jedes y durch das zugehörige x: -0,25 / 0,5 = ?; -0,5 / 1 = ?; -1 / 2 = ?; -2,5 / 5 = ?"
    explanation: "Überall gilt y / x = -0,5. Deshalb liegt die direkt proportionale lineare Funktion y = -0,5x vor."
    visual:
      type: linear
      m: -0.5
      b: 0
      slopePoints:
        - x: 0
          y: 0
          label: "O(0|0)"
        - x: 2
          y: -1
          label: "P(2|-1)"
      caption: "Ursprungsgerade y = -0,5x"

  - id: mka2-8
    type: input
    normalize: math-eq
    placeholder: "Gleichung eingeben (z. B. y = 2x)"
    topic: Aufgabe 8 · Kompetenz 3b (Funktionsgleichung aus Wertetabelle – Kräutertee)
    prompt: "Bestimme die Funktionsgleichung y = m · x zur Kräutertee-Tabelle (x = Menge in g, y = Preis in €): 50 g → 1,75 €; 100 g → 3,50 €; 500 g → 17,50 €."
    answer: "y = 0,035x"
    acceptedAnswers:
      - "y = 0,035x"
      - "y = 0.035x"
      - "y = 0,035·x"
      - "y = 0.035*x"
      - "f(x) = 0,035x"
      - "y = 7/200x"
    hint: "Wähle ein einfaches Wertepaar aus der Tabelle (z. B. für 100 g) und berechne m = y / x."
    explanation: "m = 3,50 / 100 = 1,75 / 50 = 0,035 ⇒ y = 0,035 · x."

  - id: mka2-9
    type: input
    normalize: math-eq
    placeholder: "Gleichung eingeben (z. B. y = -2x)"
    topic: Aufgabe 9 · Kompetenz 3b (Funktionsgleichung mit negativem m)
    prompt: "Bestimme die Funktionsgleichung y = m · x zu dieser Wertetabelle: (-2 | 3), (2 | -3), (4 | -6), (6 | -9)."
    answer: "y = -1,5x"
    acceptedAnswers:
      - "y = -1,5x"
      - "y = -1.5x"
      - "y = -3/2x"
      - "f(x) = -1,5x"
      - "f(x) = -3/2x"
    hint: "Nutze ein Wertepaar (x | y) aus der Tabelle und berechne den Quotienten m = y / x."
    explanation: "m = -3 / 2 = -6 / 4 = -1,5 ⇒ y = -1,5x (oder y = -3/2 x)."

  - id: mka2-10
    type: multiple-choice
    topic: Aufgabe 10 · Kompetenz 4a (Graph zeichnen mit Steigungsdreieck – positiv)
    prompt: "Du sollst den Graphen von y = 0,8x mithilfe eines geeigneten ganzzahligen Steigungsdreiecks ab dem Ursprung (0 | 0) zeichnen. Wie gehst du vor?"
    options:
      - "0,8 = 4/5 → Vom Ursprung (0 | 0) 5 Einheiten nach rechts und 4 Einheiten nach oben zum Punkt P(5 | 4) gehen und verbinden."
      - "0,8 = 4/5 → Vom Ursprung (0 | 0) 4 Einheiten nach rechts und 5 Einheiten nach oben zum Punkt P(4 | 5) gehen und verbinden."
      - "Vom Punkt (0 | 0,8) eine waagerechte Linie ziehen."
      - "Vom Ursprung (0 | 0) 5 Einheiten nach rechts und 4 Einheiten nach unten zum Punkt P(5 | -4) gehen."
    answerIndex: 0
    hint: "Schreibe die Dezimalzahl als vollständig gekürzten Bruch Δy / Δx: Nenner nach rechts, Zähler nach oben."
    explanation: "Da m = 0,8 = 4/5 ist, geht man Δx = 5 nach rechts und Δy = 4 nach oben zu P(5 | 4)."
    visual:
      type: linear
      m: 0.8
      b: 0
      slopePoints:
        - x: 0
          y: 0
          label: "O(0|0)"
        - x: 5
          y: 4
          label: "P(5|4)"
      caption: "y = 0,8x: Steigungsdreieck 5 nach rechts, 4 nach oben"

  - id: mka2-11
    type: multiple-choice
    topic: Aufgabe 11 · Kompetenz 4a (Graph zeichnen mit Steigungsdreieck – negativ)
    prompt: "Du sollst den Graphen von y = -1,5x mithilfe eines geeigneten ganzzahligen Steigungsdreiecks ab dem Ursprung (0 | 0) zeichnen. Welcher Punkt liegt exakt auf der Geraden?"
    options:
      - "P(2 | 3) → 2 nach rechts, 3 nach oben"
      - "P(2 | -3) → 2 nach rechts, 3 nach unten"
      - "P(3 | -2) → 3 nach rechts, 2 nach unten"
      - "P(1,5 | -1) → 1,5 nach rechts, 1 nach unten"
    answerIndex: 1
    hint: "Schreibe die Steigung als Bruch Δy / Δx und achte genau auf das Vorzeichen (nach oben oder nach unten?)."
    explanation: "m = -1,5 = -3/2 → vom Ursprung 2 nach rechts und 3 nach unten zu P(2 | -3)."
    visual:
      type: linear
      m: -1.5
      b: 0
      slopePoints:
        - x: 0
          y: 0
          label: "O(0|0)"
        - x: 2
          y: -3
          label: "P(2|-3)"
      caption: "y = -1,5x: Steigungsdreieck 2 nach rechts, 3 nach unten"

  - id: mka2-12
    type: input
    normalize: math-eq
    placeholder: "Gleichung eingeben (z. B. y = -2x)"
    topic: Aufgabe 12 · Schwierig · Transfer (Graph mit Steigungsdreieck ablesen)
    prompt: "Lies die Funktionsgleichung y = m · x aus dem abgebildeten Graphen mit Steigungsdreieck ab:"
    promptVisual:
      type: linear
      m: -0.75
      b: 0
      slopePoints:
        - x: 0
          y: 0
          label: "O(0|0)"
        - x: 4
          y: -3
          label: "P(4|-3)"
      caption: "Ursprungsgerade mit Steigungsdreieck von O(0|0) nach P(4|-3)"
    answer: "y = -0,75x"
    acceptedAnswers:
      - "y = -0,75x"
      - "y = -0.75x"
      - "y = -3/4x"
      - "f(x) = -0,75x"
      - "f(x) = -3/4x"
    hint: "Lies am Steigungsdreieck ab, wie weit es nach rechts (Δx) und nach unten (Δy) geht, und berechne m = Δy / Δx."
    explanation: "m = Δy / Δx = -3 / 4 = -0,75 ⇒ y = -0,75x (oder y = -3/4 x)."

  - id: mka2-13
    type: input
    normalize: decimal
    placeholder: "Zahl eingeben..."
    topic: Aufgabe 13 · Schwierig · Transfer (Fehler in Wertetabelle korrigieren)
    prompt: "In dieser Wertetabelle einer direkt proportionalen Funktion y = m · x hat sich bei x = 10 ein Rechenfehler eingeschlichen: (2 | 3,6), (5 | 9), (8 | 14,4), (10 | 17). Welcher y-Wert gehört richtig zu x = 10?"
    answer: "18"
    hint: "Bestimme zuerst m = y / x aus den ersten drei Wertepaaren (z. B. 9 / 5) und berechne dann m · 10."
    explanation: "Aus 3,6/2 = 9/5 = 14,4/8 = 1,8 folgt y = 1,8x. Für x = 10 gilt y = 1,8 · 10 = 18 (nicht 17!)."

  - id: mka2-14
    type: input
    normalize: decimal
    placeholder: "Menge in Gramm (nur Zahl)..."
    topic: Aufgabe 14 · Schwierig · Transfer (Rückwärtsrechnen mit y = m·x)
    prompt: "Beim Kräutertee gilt y = 0,035 · x (x in Gramm, y in Euro; 100 g kosten 3,50 €). Lara bezahlt an der Kasse genau 14,00 €. Wie viel Gramm Kräutertee hat sie gekauft? (nur Zahl)"
    answer: "400"
    hint: "Setze den Preis für y in die Funktionsgleichung ein und löse nach x auf (oder teile durch den 100-g-Preis)."
    explanation: "14 / 0,035 = 400 g (bzw. 14 € / 3,50 € = 4 ⇒ 4 · 100 g = 400 g)."

  - id: mka2-15
    type: input
    normalize: decimal
    placeholder: "Liter eingeben (z. B. 12,5)"
    topic: Aufgabe 15 · Sachaufgabe (Kraftstoffverbrauch)
    prompt: "Ein PKW verbraucht auf der Landstraße gleichmäßig 6,4 Liter Benzin pro 100 km (direkt proportional zur Strecke). Wie viel Liter Benzin werden für eine Fahrt von 350 km benötigt? (nur Zahl)"
    answer: "22,4"
    acceptedAnswers:
      - "22,4"
      - "22.4"
    hint: "Berechne zuerst den Verbrauch pro 1 km (m = y / x) oder nutze das Vielfache von 100 km."
    explanation: "m = 0,064 L/km ⇒ y = 0,064 · 350 = 22,4 Liter (bzw. 3,5 · 6,4 = 22,4)."

  - id: mka2-16
    type: input
    normalize: decimal
    placeholder: "Minuten eingeben (nur Zahl)..."
    topic: Aufgabe 16 · Sachaufgabe (Planschbecken befüllen)
    prompt: "Ein leeres Planschbecken wird mit einem Gartenschlauch gleichmäßig befüllt: In 4 Minuten fließen 60 Liter Wasser hinein. Nach wie vielen Minuten sind genau 225 Liter im Becken? (nur Zahl)"
    answer: "15"
    hint: "Berechne zuerst die Füllrate m (Liter pro Minute) und stelle dann y = m · x nach x um."
    explanation: "m = 60 / 4 = 15 L/min ⇒ y = 15 · x. Für y = 225 gilt x = 225 / 15 = 15 Minuten."

  - id: mka2-17
    type: multiple-choice
    topic: Aufgabe 17 · Schwierige Sachaufgabe (Angebote vergleichen)
    prompt: "Zwei Hofläden verkaufen Äpfel direkt proportional zum Gewicht: Bei Hofladen A kosten 2,5 kg genau 6,00 €; bei Hofladen B kosten 4 kg genau 9,00 €. Welcher Hofladen ist günstiger und wie viel spart man beim Kauf von 6 kg?"
    options:
      - "Hofladen B ist günstiger (2,25 €/kg statt 2,40 €/kg); bei 6 kg spart man 0,90 €."
      - "Hofladen A ist günstiger (2,40 €/kg statt 2,60 €/kg); bei 6 kg spart man 1,20 €."
      - "Hofladen B ist günstiger (2,25 €/kg statt 2,40 €/kg); bei 6 kg spart man 1,50 €."
      - "Beide Hofläden sind exakt gleich teuer (2,40 €/kg)."
    answerIndex: 0
    hint: "Berechne für beide Hofläden den Kilopreis m = Preis / Gewicht (y = m · x) und setze dann x = 6 kg ein."
    explanation: "Hofladen A: m = 6,00 / 2,5 = 2,40 €/kg ⇒ 6 kg kosten 14,40 €. Hofladen B: m = 9,00 / 4 = 2,25 €/kg ⇒ 6 kg kosten 13,50 €. Ersparnis: 14,40 € − 13,50 € = 0,90 €."
---

<div class="step-block">
  <h3>Kompetenz-Check · Kapitel 2: Lineare Funktionen mit <code>y = m · x</code></h3>
  <p>Diese 2. Klassenarbeit trainiert gezielt alle Kompetenzen rund um <strong>direkt proportionale lineare Funktionen</strong> (Ursprungsgeraden):</p>
  <ol>
    <li><strong>Nr. 1:</strong> Bedingungen für direkte Proportionalität und vereinfachende Modellannahmen benennen.</li>
    <li><strong>Nr. 2a &amp; 2b:</strong> Aus einer Situation Wertetabellen aufstellen und zugehörige Graphen erkennen/zeichnen.</li>
    <li><strong>Nr. 3a &amp; 3b:</strong> Wertetabellen per Quotientengleichheit (<code>m = y / x</code>) auf <code>y = m · x</code> prüfen und die Funktionsgleichung aufstellen.</li>
    <li><strong>Nr. 4a:</strong> Ursprungsgeraden mit einem geeigneten ganzzahligen Steigungsdreieck zeichnen (auch bei Dezimalsteigungen wie <code>0,8</code> oder <code>-1,5</code>).</li>
  </ol>
</div>

<div class="note-box">
  <strong>Hinweise zur Bearbeitung (45 Minuten · 17 Aufgaben):</strong>
  <ul>
    <li>Bei Dezimalzahlen kannst du Komma oder Punkt verwenden (z. B. <code>2,37</code> oder <code>2.37</code>).</li>
    <li>Bei Funktionsgleichungen werden Schreibweisen wie <code>y = 0,035x</code>, <code>y = 0,035 · x</code> oder Brüche wie <code>y = -3/4x</code> gleichermaßen anerkannt.</li>
    <li><strong>Zeichen-Tipp für Papier:</strong> Skizziere dir bei Aufgabe 5, 10 und 11 das Koordinatensystem kurz auf Karopapier und vergleiche danach mit der Lösungszeichnung!</li>
  </ul>
</div>
