---
layout: layouts/einheit.njk
tags: ["einheit"]
topicId: k8-che-gmf-kurs-2
klasse: klasse-8
klasseTitle: Klasse 8
fach: chemie
fachTitle: Chemie
thema: gase-molekuele-formeln
themaTitle: "Gase, Moleküle und Formeln"
kind: kurs
levelLabel: Kurs 2 · Aufbau
duration: 15 Min.
order: 2
title: "Atome, Moleküle & Elementsymbole"
description: Vom Dalton-Atommodell über Elementsymbole bis zu zweiatomigen Molekülen.
flashcards:
  - front: "Was unterscheidet ein Atom von einem Molekül?"
    back: "Ein Atom ist das kleinste Baustein-Teilchen eines Elements. Ein Molekül besteht aus mindestens zwei fest verbundenen Atomen."
  - front: "Welche sieben Elemente kommen in der Natur als zweiatomige Moleküle vor?"
    back: "Wasserstoff (H₂), Sauerstoff (O₂), Stickstoff (N₂), Fluor (F₂), Chlor (Cl₂), Brom (Br₂), Iod (I₂) – Merkwort: HOFBrINCl."
  - front: "Wie lauten die Symbole für Eisen, Kupfer, Natrium und Kohlenstoff?"
    back: "Eisen = Fe, Kupfer = Cu, Natrium = Na, Kohlenstoff = C."
  - front: "Aus welchen Atomen besteht ein Wassermolekül (H₂O)?"
    back: "Aus 2 Wasserstoffatomen und 1 Sauerstoffatom."
memory:
  title: "Elementsymbole-Memory"
  pairs:
    - a: "Fe"
      b: "Eisen"
    - a: "Cu"
      b: "Kupfer"
    - a: "Na"
      b: "Natrium"
    - a: "C"
      b: "Kohlenstoff"
    - a: "H"
      b: "Wasserstoff"
    - a: "O"
      b: "Sauerstoff"
    - a: "N"
      b: "Stickstoff"
    - a: "Cl"
      b: "Chlor"
questions:
  - id: cg2-1
    type: multiple-choice
    topic: Elementsymbole
    prompt: "Welches Elementsymbol gehört zu Kohlenstoff?"
    options:
      - "K"
      - "C"
      - "Co"
      - "Ca"
    answerIndex: 1
    hint: "Vom lateinischen 'Carbo'."
    explanation: "C steht für Kohlenstoff (K = Kalium, Co = Cobalt, Ca = Calcium)."
  - id: cg2-2
    type: multiple-choice
    topic: Elementsymbole
    prompt: "Wofür steht das Elementsymbol Fe?"
    options:
      - "Fluor"
      - "Eisen"
      - "Fermium"
    answerIndex: 1
    hint: "Lateinisch: Ferrum."
    explanation: "Fe steht für Eisen (Fluor hat das Symbol F)."
  - id: cg2-3
    type: multiple-choice
    topic: Elementsymbole
    prompt: "Welches Symbol gehört zu Wasserstoff?"
    options:
      - "W"
      - "H"
      - "He"
    answerIndex: 1
    explanation: "H (Hydrogenium) = Wasserstoff, He = Helium, W = Wolfram."
  - id: cg2-4
    type: multiple-choice
    topic: Zweiatomige Moleküle
    prompt: "Welches Gas liegt in der Natur als zweiatomiges Molekül vor?"
    options:
      - "Helium (He)"
      - "Argon (Ar)"
      - "Sauerstoff (O₂)"
    answerIndex: 2
    hint: "Edelgase sind einatomig. Denk an HOFBrINCl."
    explanation: "Sauerstoff bildet O₂-Moleküle, Edelgase bleiben einzelne Atome."
  - id: cg2-5
    type: input
    inputType: number
    topic: Moleküle zählen
    prompt: "Wie viele Atome bilden insgesamt ein einziges Molekül Kohlenstoffdioxid (CO₂)?"
    answer: "3"
    hint: "1 C-Atom + 2 O-Atome."
    explanation: "CO₂ besteht aus 1 + 2 = 3 Atomen."
    visual:
      type: molecule
      formula: CO2
      caption: "1 C-Atom (grau) + 2 O-Atome (rot) = 3 Atome"
  - id: cg2-6
    type: input
    inputType: number
    topic: Moleküle zählen
    prompt: "Wie viele Wasserstoffatome stecken in einem Ammoniak-Molekül (NH₃)?"
    answer: "3"
    explanation: "Die tiefgestellte 3 gehört zum H: 3 Wasserstoffatome."
    visual:
      type: molecule
      formula: NH3
      caption: "1 N-Atom (blau) + 3 H-Atome (hellgrau)"
  - id: cg2-7
    type: multiple-choice
    topic: Element vs. Verbindung
    prompt: "Welcher Stoff ist ein Element (kein Verbindungsmolekül)?"
    options:
      - "H₂O"
      - "O₂"
      - "CO₂"
      - "CH₄"
    answerIndex: 1
    hint: "Ein Element besteht nur aus einer einzigen Atomsorte."
    explanation: "O₂ besteht ausschließlich aus Sauerstoffatomen."
  - id: cg2-8
    type: multiple-choice
    topic: Schreibweise
    prompt: "Wie schreibt man Elementsymbole mit zwei Buchstaben richtig?"
    options:
      - "Beide groß (NA)"
      - "Erster groß, zweiter klein (Na)"
      - "Beide klein (na)"
    answerIndex: 1
    explanation: "Zweibuchstabige Symbole haben immer einen Groß- und einen Kleinbuchstaben (z. B. Na, Cl, Cu)."
  - id: cg2-9
    type: multiple-choice
    topic: Teilchenmodell
    prompt: "Was passiert bei einer chemischen Reaktion auf Teilchenebene (nach Dalton)?"
    options:
      - "Neue Atome entstehen aus dem Nichts."
      - "Atome werden neu miteinander verknüpft."
      - "Atome verschwinden."
    answerIndex: 1
    explanation: "Atome bleiben erhalten und ordnen sich zu neuen Teilchenverbänden um."
  - id: cg2-10
    type: input
    inputType: number
    topic: Moleküle zählen
    prompt: "Wie viele Atome enthält ein Methan-Molekül (CH₄) insgesamt?"
    answer: "5"
    hint: "1 C + 4 H."
    explanation: "1 + 4 = 5 Atome."
  - id: cg2-11
    type: multiple-choice
    topic: Optional · Schwierig (Unterscheidung)
    prompt: "Was ist der Unterschied zwischen 'Co' und 'CO'?"
    options:
      - "Kein Unterschied, beides ist Cobalt."
      - "Co ist das Element Cobalt, CO ist die Verbindung Kohlenstoffmonoxid."
      - "CO ist Cobalt, Co ist Kupfer."
    answerIndex: 1
    explanation: "Groß-/Kleinschreibung entscheidet: Co = ein Element, CO = 1 C-Atom + 1 O-Atom."
  - id: cg2-12
    type: input
    inputType: number
    topic: Optional · Schwierig (Schwefelsäure)
    prompt: "Wie viele Atome insgesamt hat ein Molekül Schwefelsäure (H₂SO₄)?"
    answer: "7"
    hint: "Addiere die Atome von H, S und O."
    explanation: "2 (H) + 1 (S) + 4 (O) = 7 Atome."
---

<div class="step-block">
<h3>1. Atome und das Dalton-Modell</h3>
<p>Alle Stoffe bestehen aus winzigen, kugelförmigen Teilchen – den <strong>Atomen</strong>. Jedes Element hat eine eigene Atomsorte mit eigener Masse und eigenem <strong>Elementsymbol</strong> (z. B. <code>H</code> = Wasserstoff, <code>O</code> = Sauerstoff, <code>C</code> = Kohlenstoff, <code>Fe</code> = Eisen, <code>Cu</code> = Kupfer, <code>Na</code> = Natrium).</p>
<div class="note-box">
  <strong>Schreibregel:</strong> Der erste Buchstabe ist immer groß, ein möglicher zweiter immer klein (z. B. <code>Cl</code> = Chlor, <code>Co</code> = Cobalt, aber <code>CO</code> = Kohlenstoffmonoxid!).
</div>
</div>

<div class="step-block">
<h3>2. Vom Atom zum Molekül</h3>
<p>Verbinden sich zwei oder mehr Atome fest miteinander, entsteht ein <strong>Molekül</strong>:</p>
<div class="visual-box">
  <svg viewBox="0 0 420 110" width="100%" style="max-width: 480px; display: block; margin: 0 auto;" aria-label="Molekülmodelle">
    <circle cx="45" cy="45" r="14" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
    <circle cx="71" cy="45" r="14" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
    <text x="47" y="88" font-size="12" fill="#0f172a" font-weight="bold">H₂</text>

    <circle cx="160" cy="45" r="18" fill="#ef4444"/>
    <circle cx="137" cy="58" r="11" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
    <circle cx="183" cy="58" r="11" fill="#e2e8f0" stroke="#475569" stroke-width="1.5"/>
    <text x="148" y="88" font-size="12" fill="#0f172a" font-weight="bold">H₂O</text>

    <circle cx="320" cy="45" r="18" fill="#334155"/>
    <circle cx="288" cy="45" r="16" fill="#ef4444"/>
    <circle cx="352" cy="45" r="16" fill="#ef4444"/>
    <text x="308" y="88" font-size="12" fill="#0f172a" font-weight="bold">CO₂</text>
  </svg>
</div>
<p>Sieben Elemente treten in der Natur fast immer paarweise als <strong>zweiatomige Moleküle</strong> auf (Merkwort <strong>HOFBrINCl</strong>): <code>H₂</code>, <code>O₂</code>, <code>F₂</code>, <code>Br₂</code>, <code>I₂</code>, <code>N₂</code>, <code>Cl₂</code>.</p>
</div>
