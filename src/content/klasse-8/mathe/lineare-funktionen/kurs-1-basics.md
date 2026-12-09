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
