---
layout: layouts/einheit.njk
tags: ["einheit"]
topicId: k8-mathe-lf-kurs-1
klasse: klasse-8
klasseTitle: Klasse 8
fach: mathe
fachTitle: Mathematik
thema: lineare-funktionen
themaTitle: Lineare Funktionen
kind: kurs
levelLabel: Kurs 1 · Basics
duration: 15 Min.
order: 1
title: "Grundlagen: f(x) = m·x + b verstehen"
description: Alltagsmodelle, Startwert b, Steigung m und interaktiver Geraden-Explorer.
flashcards:
  - front: "Wie lautet die allgemeine Funktionsgleichung einer linearen Funktion?"
    back: "f(x) = m·x + b (m = Steigung, b = y-Achsenabschnitt)"
  - front: "Was bedeutet b im Koordinatensystem?"
    back: "Der y-Achsenabschnitt b gibt den Startwert bei x = 0 an: P(0 | b)."
  - front: "Woran erkennt man, ob eine Gerade steigt, fällt oder waagerecht verläuft?"
    back: "m > 0: steigt · m < 0: fällt · m = 0: waagerecht"
questions:
  - id: k1-1
    type: multiple-choice
    topic: Basics · Alltagsmodell
    prompt: "Ein Roller-Verleih kostet 2 € Grundgebühr plus 0,50 € pro Minute (x). Welche Gleichung beschreibt die Gesamtkosten f(x)?"
    options:
      - "f(x) = 0,5x + 2"
      - "f(x) = 2x + 0,5"
      - "f(x) = 2,5x"
    answerIndex: 0
    hint: "Die Grundgebühr ist einmalig (b), der Minutenpreis wird mit x multipliziert (m)."
    explanation: "Pro Minute kommen 0,50 € dazu (m = 0,5), gestartet wird bei 2 € (b = 2)."
  - id: k1-2
    type: multiple-choice
    topic: Basics · Abnahme
    prompt: "Eine 20 cm lange Kerze brennt pro Stunde um 2 cm ab. Welche Gleichung gibt die Höhe f(x) nach x Stunden an?"
    options:
      - "f(x) = 2x + 20"
      - "f(x) = -2x + 20"
      - "f(x) = 20x - 2"
    answerIndex: 1
    hint: "Weil die Kerze kürzer wird, ist die Steigung m negativ."
    explanation: "Startwert b = 20, jede Stunde -2 cm ⇒ m = -2."
  - id: k1-3
    type: multiple-choice
    topic: Basics · m und b ablesen
    prompt: "Welche Steigung m und welchen y-Achsenabschnitt b hat f(x) = -2x + 5?"
    options:
      - "m = -2, b = 5"
      - "m = 5, b = -2"
      - "m = 2, b = 5"
      - "m = -2, b = -5"
    answerIndex: 0
    hint: "Vergleiche mit f(x) = m·x + b."
    explanation: "Der Faktor vor x ist m = -2, die Konstante ist b = 5."
  - id: k1-4
    type: input
    inputType: number
    topic: Basics · Funktionswert
    prompt: "Berechne den Funktionswert f(4) für f(x) = 3x + 1."
    answer: "13"
    hint: "Setze x = 4 ein: 3·4 + 1."
    explanation: "f(4) = 3·4 + 1 = 13."
  - id: k1-5
    type: input
    inputType: number
    topic: Basics · Negativer x-Wert
    prompt: "Berechne f(-2) für f(x) = 4x + 3."
    answer: "-5"
    hint: "4·(-2) + 3 = -8 + 3."
    explanation: "f(-2) = -8 + 3 = -5."
  - id: k1-6
    type: multiple-choice
    topic: Basics · Verlauf erkennen
    prompt: "Wie verläuft die Gerade f(x) = -0,5x + 3 im Koordinatensystem?"
    options:
      - "Sie steigt von links nach rechts."
      - "Sie fällt von links nach rechts."
      - "Sie verläuft waagerecht."
    answerIndex: 1
    hint: "Achte auf das Vorzeichen der Steigung m = -0,5."
    explanation: "Da m < 0 ist, fällt die Gerade."
    visual:
      type: linear
      m: -0.5
      b: 3
      caption: "f(x) = -0,5x + 3 fällt von links nach rechts."
  - id: k1-7
    type: multiple-choice
    topic: Basics · Waagerechte Gerade
    prompt: "Welche Gleichung beschreibt eine waagerechte Gerade auf Höhe y = 4?"
    options:
      - "f(x) = 4x"
      - "f(x) = x + 4"
      - "f(x) = 4"
    answerIndex: 2
    hint: "Bei einer waagerechten Geraden ist die Steigung m = 0."
    explanation: "f(x) = 0·x + 4 = 4."
  - id: k1-8
    type: multiple-choice
    topic: Basics · y-Achsenabschnitt
    prompt: "In welchem Punkt schneidet f(x) = 4x - 7 die y-Achse?"
    options:
      - "P(0 | 4)"
      - "P(-7 | 0)"
      - "P(0 | -7)"
      - "P(4 | -7)"
    answerIndex: 2
    hint: "Auf der y-Achse ist immer x = 0."
    explanation: "f(0) = 4·0 - 7 = -7 ⇒ P(0 | -7)."
    visual:
      type: linear
      m: 4
      b: -7
      highlightPoint:
        x: 0
        y: -7
        label: "P(0|-7)"
      caption: "Schnittpunkt mit der y-Achse bei x = 0"
  - id: k1-9
    type: input
    inputType: number
    topic: Basics · Ursprungsgerade
    prompt: "Eine Ursprungsgerade (b = 0) hat die Steigung m = 2,5. Berechne f(6)."
    answer: "15"
    hint: "f(x) = 2,5·x."
    explanation: "f(6) = 2,5·6 = 15."
  - id: k1-10
    type: multiple-choice
    topic: Basics · Parallele Geraden
    prompt: "Welche Gerade verläuft parallel zu f(x) = 3x - 2?"
    options:
      - "g(x) = -3x - 2"
      - "g(x) = 3x + 5"
      - "g(x) = 2x - 2"
    answerIndex: 1
    hint: "Parallele Geraden haben dieselbe Steigung m."
    explanation: "Beide haben die Steigung m = 3."
  - id: k1-11
    type: input
    inputType: number
    topic: Optional · Schwierig (Rückwärts rechnen)
    prompt: "Für f(x) = 2x - 5 gilt f(x) = 9. Welchen Wert hat x?"
    answer: "7"
    hint: "Löse 2x - 5 = 9 nach x auf."
    explanation: "2x = 14 ⇒ x = 7."
  - id: k1-12
    type: input
    inputType: number
    topic: Optional · Schwierig (Alltagsproblem)
    prompt: "Ein Wassertank enthält 120 Liter und verliert pro Minute 4 Liter. Nach wie vielen Minuten sind noch 48 Liter im Tank?"
    answer: "18"
    hint: "Löse 120 - 4x = 48."
    explanation: "4x = 72 ⇒ x = 18 Minuten."
  - id: k1-13
    type: drag
    topic: Zuordnung · Verlauf erkennen
    prompt: "Ordne jede Funktionsgleichung ihrem Verlauf im Koordinatensystem zu (ziehen oder antippen):"
    pairs:
      - left: "f(x) = 3x - 2"
        right: "Steigende Gerade"
      - left: "f(x) = -2x + 4"
        right: "Fallende Gerade"
      - left: "f(x) = 5"
        right: "Waagerechte Gerade"
    explanation: "m > 0 steigt, m < 0 fällt, m = 0 ist waagerecht."
---

<div class="step-block">
<h3>1. Worum geht es? (Alltagsbeispiel)</h3>
<p>Stell dir einen Roller-Tarif vor: Du zahlst <strong>2 € Grundgebühr</strong> (einmalig) und zusätzlich <strong>1 € pro Kilometer</strong>.</p>
<table>
  <thead>
    <tr><th>Kilometer (x)</th><th>0 km</th><th>1 km</th><th>2 km</th><th>3 km</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Preis f(x)</strong></td><td>2 €</td><td>3 €</td><td>4 €</td><td>5 €</td></tr>
  </tbody>
</table>
<p>Als Formel: <code>f(x) = 1·x + 2</code>. Immer wenn pro Schritt derselbe Wert dazukommt (oder abgezogen wird), entsteht eine <strong>Gerade</strong>.</p>
</div>

<div class="step-block">
<h3>2. Die Bausteine <code>m</code> und <code>b</code> ausprobieren</h3>
<p>Jede lineare Funktion hat die Form <code>f(x) = m · x + b</code>:</p>
<ul>
  <li><strong><code>b</code> (y-Achsenabschnitt):</strong> Startwert bei <code>x = 0</code> (Schnittpunkt mit der y-Achse).</li>
  <li><strong><code>m</code> (Steigung):</strong> Änderung von <code>y</code>, wenn <code>x</code> um <code>1</code> nach rechts geht.</li>
</ul>

<div class="visual-box" id="linear-explorer">
  <div style="display:flex; gap:18px; flex-wrap:wrap; margin-bottom:12px; align-items:center;">
    <label style="font-size:0.9rem; font-weight:600;">
      Steigung m: <span id="exp-m-val">1</span>
      <input type="range" id="exp-m" min="-3" max="3" step="0.5" value="1" style="vertical-align:middle; margin-left:6px;">
    </label>
    <label style="font-size:0.9rem; font-weight:600;">
      y-Achsenabschnitt b: <span id="exp-b-val">1</span>
      <input type="range" id="exp-b" min="-3" max="3" step="0.5" value="1" style="vertical-align:middle; margin-left:6px;">
    </label>
    <code id="exp-eq" style="font-weight:700;">f(x) = 1x + 1</code>
  </div>
  <svg id="exp-svg" viewBox="-120 -120 240 240" width="100%" style="max-width: 300px; display:block; margin:0 auto; background:#fff; border:1px solid #cbd5e1; border-radius:8px;">
    <line x1="-120" y1="0" x2="120" y2="0" stroke="#cbd5e1" stroke-width="1"/>
    <line x1="0" y1="-120" x2="0" y2="120" stroke="#cbd5e1" stroke-width="1"/>
    <line id="exp-line" x1="-120" y1="96" x2="120" y2="-144" stroke="#1d4ed8" stroke-width="2.5"/>
    <circle id="exp-b-dot" cx="0" cy="-24" r="4" fill="#dc2626"/>
  </svg>
</div>
<script>
(() => {
  const mIn = document.getElementById("exp-m");
  const bIn = document.getElementById("exp-b");
  const mVal = document.getElementById("exp-m-val");
  const bVal = document.getElementById("exp-b-val");
  const eq = document.getElementById("exp-eq");
  const line = document.getElementById("exp-line");
  const dot = document.getElementById("exp-b-dot");
  if (!mIn || !bIn) return;
  const scale = 24;
  function update() {
    const m = Number(mIn.value);
    const b = Number(bIn.value);
    mVal.textContent = m;
    bVal.textContent = b;
    const bSign = b >= 0 ? `+ ${b}` : `- ${Math.abs(b)}`;
    eq.textContent = `f(x) = ${m}x ${bSign}`;
    const x1 = -5, x2 = 5;
    line.setAttribute("x1", x1 * scale);
    line.setAttribute("y1", -(m * x1 + b) * scale);
    line.setAttribute("x2", x2 * scale);
    line.setAttribute("y2", -(m * x2 + b) * scale);
    dot.setAttribute("cy", -b * scale);
  }
  mIn.addEventListener("input", update);
  bIn.addEventListener("input", update);
  update();
})();
</script>
</div>
