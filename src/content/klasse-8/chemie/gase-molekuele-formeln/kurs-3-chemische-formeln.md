---
layout: layouts/einheit.njk
tags: ["einheit"]
topicId: k8-che-gmf-kurs-3
klasse: klasse-8
klasseTitle: Klasse 8
fach: chemie
fachTitle: Chemie
thema: gase-molekuele-formeln
themaTitle: "Gase, Moleküle und Formeln"
kind: kurs
levelLabel: Kurs 3 · Vertiefung
duration: 15 Min.
order: 3
title: "Chemische Formeln & Reaktionsgleichungen"
description: Indexzahlen und Koeffizienten unterscheiden sowie einfache Reaktionsgleichungen ausgleichen.
flashcards:
  - front: "Was bedeutet die Zahl VOR einer Formel (Koeffizient), z. B. 3 H₂O?"
    back: "Sie gibt die Anzahl der gesamten Moleküle an (hier 3 Wassermoleküle)."
  - front: "Was bedeutet die tiefgestellte Zahl IN einer Formel (Index), z. B. H₂O?"
    back: "Sie gibt die Anzahl der jeweiligen Atome innerhalb eines Moleküls an (darf beim Ausgleichen NIE verändert werden!)."
  - front: "Wie lautet die ausgeglichene Reaktionsgleichung der Knallgasreaktion?"
    back: "2 H₂ + O₂ → 2 H₂O"
  - front: "Warum müssen Reaktionsgleichungen ausgeglichen werden?"
    back: "Wegen des Gesetzes von der Erhaltung der Masse: Links und rechts müssen gleich viele Atome jeder Sorte stehen."
questions:
  - id: cg3-1
    type: input
    inputType: number
    topic: Koeffizient & Index
    prompt: "Wie viele Sauerstoffatome stecken insgesamt in 3 H₂O?"
    answer: "3"
    hint: "Jedes H₂O hat 1 O-Atom, und du hast 3 Moleküle."
    explanation: "3 · 1 = 3 Sauerstoffatome."
  - id: cg3-2
    type: input
    inputType: number
    topic: Koeffizient & Index
    prompt: "Wie viele Wasserstoffatome stecken insgesamt in 4 H₂O?"
    answer: "8"
    hint: "4 Moleküle × 2 H-Atome pro Molekül."
    explanation: "4 · 2 = 8 Wasserstoffatome."
  - id: cg3-3
    type: input
    inputType: number
    topic: Koeffizient & Index
    prompt: "Wie viele Sauerstoffatome stecken insgesamt in 2 CO₂?"
    answer: "4"
    explanation: "2 · 2 = 4 Sauerstoffatome."
  - id: cg3-4
    type: multiple-choice
    topic: Ausgleichen (Regel)
    prompt: "Was darfst du beim Ausgleichen einer Reaktionsgleichung verändern?"
    options:
      - "Nur die Koeffizienten vor den Formeln."
      - "Nur die tiefgestellten Indexzahlen."
      - "Beides beliebig."
    answerIndex: 0
    explanation: "Veränderst du Indexzahlen, veränderst du den Stoff selbst (z. B. H₂O wird zu H₂O₂)."
  - id: cg3-5
    type: input
    inputType: number
    topic: Gleichung ausgleichen
    prompt: "Gleiche aus: __ H₂ + O₂ → 2 H₂O. Welche Zahl gehört vor H₂?"
    answer: "2"
    hint: "Rechts stehen 2·2 = 4 H-Atome."
    explanation: "2 H₂ + O₂ → 2 H₂O (4 H und 2 O auf beiden Seiten)."
  - id: cg3-6
    type: input
    inputType: number
    topic: Gleichung ausgleichen
    prompt: "Gleiche aus: 2 Mg + O₂ → __ MgO. Welche Zahl gehört vor MgO?"
    answer: "2"
    explanation: "2 Mg + O₂ → 2 MgO."
  - id: cg3-7
    type: input
    inputType: number
    topic: Gleichung ausgleichen
    prompt: "Gleiche aus: N₂ + __ H₂ → 2 NH₃. Welche Zahl gehört vor H₂?"
    answer: "3"
    hint: "Rechts stehen 2·3 = 6 H-Atome."
    explanation: "N₂ + 3 H₂ → 2 NH₃."
  - id: cg3-8
    type: multiple-choice
    topic: Massenerhaltung
    prompt: "Welche Aussage gilt bei jeder chemischen Reaktion in einem geschlossenen Gefäß?"
    options:
      - "Die Gesamtmasse der Produkte ist gleich der Gesamtmasse der Edukte."
      - "Gase wiegen nichts."
      - "Die Masse nimmt immer ab."
    answerIndex: 0
    explanation: "Gesetz von der Erhaltung der Masse (Lavoisier)."
  - id: cg3-9
    type: input
    inputType: number
    topic: Gleichung ausgleichen
    prompt: "Gleiche aus: __ Na + Cl₂ → 2 NaCl. Welche Zahl gehört vor Na?"
    answer: "2"
    explanation: "2 Na + Cl₂ → 2 NaCl."
  - id: cg3-10
    type: input
    inputType: number
    topic: Atome zählen
    prompt: "Wie viele Atome stehen insgesamt auf der linken Seite von: 2 H₂ + O₂ → 2 H₂O?"
    answer: "6"
    hint: "4 H-Atome + 2 O-Atome."
    explanation: "2·2 + 2 = 6 Atome."
  - id: cg3-11
    type: input
    inputType: number
    topic: Optional · Schwierig (Eisenoxid)
    prompt: "Gleiche aus: __ Fe + 3 O₂ → 2 Fe₂O₃. Welche Zahl gehört vor Fe?"
    answer: "4"
    hint: "Rechts stehen 2·2 = 4 Fe-Atome."
    explanation: "4 Fe + 3 O₂ → 2 Fe₂O₃."
  - id: cg3-12
    type: input
    inputType: number
    topic: Optional · Schwierig (Methan-Verbrennung)
    prompt: "Gleiche aus: CH₄ + __ O₂ → CO₂ + 2 H₂O. Welche Zahl gehört vor O₂?"
    answer: "2"
    hint: "Zähle alle O-Atome rechts: 2 (in CO₂) + 2·1 (in 2 H₂O)."
    explanation: "Rechts sind 4 O-Atome ⇒ links braucht man 2 O₂."
  - id: cg3-13
    type: drag
    topic: Zuordnung · Formeln lesen
    prompt: "Ordne jede Schreibweise der richtigen Bedeutung zu (ziehen oder antippen):"
    pairs:
      - left: "2 H₂O"
        right: "2 Wassermoleküle (4 H, 2 O)"
      - left: "3 O₂"
        right: "3 Sauerstoffmoleküle (6 O)"
      - left: "2 NH₃"
        right: "2 Ammoniakmoleküle (2 N, 6 H)"
    explanation: "Der Koeffizient zählt die Moleküle, die Indexzahl die Atome im Molekül."
---

<div class="step-block">
<h3>1. Indexzahl vs. Koeffizient</h3>
<p>Bei <code>3 H₂O</code> haben beide Zahlen eine völlig unterschiedliche Bedeutung:</p>
<ul>
  <li><strong>Koeffizient <code>3</code> (vorne):</strong> Es sind 3 ganze Wassermoleküle vorhanden.</li>
  <li><strong>Indexzahl <code>2</code> (tiefgestellt):</strong> In <em>einem</em> Wassermolekül stecken 2 H-Atome (und 1 O-Atom).</li>
</ul>
<p>Insgesamt enthält <code>3 H₂O</code> also <code>3 · 2 = 6</code> H-Atome und <code>3 · 1 = 3</code> O-Atome.</p>
</div>

<div class="step-block">
<h3>2. Reaktionsgleichungen ausgleichen</h3>
<p>Bei einer Reaktion verschwinden keine Atome – sie werden nur neu sortiert. Deshalb müssen links (Edukte) und rechts (Produkte) gleich viele Atome jeder Sorte stehen.</p>
<div class="note-box">
  <strong>Goldene Regel:</strong> Beim Ausgleichen darfst du <strong>nur Koeffizienten vor den Formeln</strong> ändern – niemals die tiefgestellten Indexzahlen!
</div>
<p><strong>Beispiel Knallgasreaktion:</strong></p>
<ol>
  <li>Wortgleichung → Formelansatz: <code>H₂ + O₂ → H₂O</code> (rechts fehlt 1 O-Atom)</li>
  <li>O ausgleichen: <code>H₂ + O₂ → 2 H₂O</code> (jetzt stehen rechts 4 H-Atome)</li>
  <li>H ausgleichen: <code>2 H₂ + O₂ → 2 H₂O</code> (fertig: 4 H und 2 O auf beiden Seiten)</li>
</ol>
</div>
