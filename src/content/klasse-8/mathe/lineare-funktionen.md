---
layout: layouts/thema.njk
tags: ["thema"]
topicId: k8-mathe-lineare-funktionen
klasse: klasse-8
klasseTitle: Klasse 8
fach: mathe
fachTitle: Mathematik
kind: lektion
duration: 15 Min.
order: 1
title: Lineare Funktionen
description: Vom Alltagsbeispiel über Steigung m und y-Achsenabschnitt b bis zur Nullstelle – Schritt für Schritt erklärt.
flashcards:
  - front: "Wie lautet die allgemeine Funktionsgleichung einer linearen Funktion?"
    back: "f(x) = m·x + b (m = Steigung, b = y-Achsenabschnitt)"
  - front: "Was bedeutet b im Koordinatensystem?"
    back: "Der y-Achsenabschnitt b gibt an, wo die Gerade die y-Achse schneidet: P(0 | b)."
  - front: "Woran erkennt man, ob eine Gerade steigt, fällt oder waagerecht verläuft?"
    back: "m > 0: Gerade steigt · m < 0: Gerade fällt · m = 0: waagerechte Gerade"
  - front: "Wie berechnet man die Steigung m aus zwei Punkten P(x₁|y₁) und Q(x₂|y₂)?"
    back: "m = (y₂ - y₁) / (x₂ - x₁)"
  - front: "Wie berechnet man die Nullstelle einer linearen Funktion?"
    back: "Man setzt f(x) = 0 (also m·x + b = 0) und löst die Gleichung nach x auf."
questions:
  - id: lf-1
    type: multiple-choice
    topic: Stufe 1 · Alltagsmodell (leicht)
    prompt: "Ein Roller-Verleih kostet 2 € Grundgebühr plus 0,50 € pro Minute (x). Welche Gleichung beschreibt die Gesamtkosten f(x)?"
    options:
      - "f(x) = 0,5x + 2"
      - "f(x) = 2x + 0,5"
      - "f(x) = 2,5x"
    answerIndex: 0
    hint: "Die Grundgebühr ist einmalig (b), der Minutenpreis wird mit x multipliziert (m)."
    explanation: "Pro Minute kommen 0,50 € dazu (m = 0,5), gestartet wird bei 2 € (b = 2)."
  - id: lf-2
    type: multiple-choice
    topic: Stufe 1 · Alltagsmodell (Abnahme)
    prompt: "Eine 20 cm lange Kerze brennt pro Stunde um 2 cm ab. Welche Gleichung gibt die Höhe f(x) nach x Stunden an?"
    options:
      - "f(x) = 2x + 20"
      - "f(x) = -2x + 20"
      - "f(x) = 20x - 2"
    answerIndex: 1
    hint: "Weil die Kerze kürzer wird, ist die Steigung m negativ."
    explanation: "Startwert b = 20, jede Stunde -2 cm ⇒ m = -2."
  - id: lf-3
    type: input
    inputType: number
    topic: Stufe 1 · Wert berechnen
    prompt: "Berechne den Funktionswert f(4) für f(x) = 3x + 1."
    answer: "13"
    hint: "Setze x = 4 in die Gleichung ein: 3·4 + 1."
    explanation: "f(4) = 3·4 + 1 = 13."
  - id: lf-4
    type: multiple-choice
    topic: Stufe 2 · m und b ablesen
    prompt: "Welche Steigung m und welchen y-Achsenabschnitt b hat f(x) = -2x + 5?"
    options:
      - "m = -2, b = 5"
      - "m = 5, b = -2"
      - "m = 2, b = 5"
      - "m = -2, b = -5"
    answerIndex: 0
    hint: "Vergleiche mit f(x) = m·x + b."
    explanation: "Der Faktor vor x ist m = -2, die Konstante ist b = 5."
  - id: lf-5
    type: multiple-choice
    topic: Stufe 2 · Verlauf erkennen
    prompt: "Wie verläuft die Gerade f(x) = -0,5x + 3 im Koordinatensystem?"
    options:
      - "Sie steigt von links nach rechts."
      - "Sie fällt von links nach rechts."
      - "Sie verläuft waagerecht."
    answerIndex: 1
    hint: "Achte auf das Vorzeichen der Steigung m = -0,5."
    explanation: "Da m < 0 ist, fällt die Gerade."
  - id: lf-6
    type: multiple-choice
    topic: Stufe 2 · y-Achsenabschnitt
    prompt: "In welchem Punkt schneidet f(x) = 4x - 7 die y-Achse?"
    options:
      - "P(0 | 4)"
      - "P(-7 | 0)"
      - "P(0 | -7)"
      - "P(4 | -7)"
    answerIndex: 2
    hint: "Auf der y-Achse ist immer x = 0."
    explanation: "f(0) = 4·0 - 7 = -7 ⇒ P(0 | -7)."
  - id: lf-7
    type: multiple-choice
    topic: Stufe 3 · Punktprobe
    prompt: "Liegt der Punkt P(2 | 5) auf der Geraden f(x) = 3x - 1?"
    options:
      - "Ja, weil 3·2 - 1 = 5"
      - "Nein, weil 3·2 - 1 = 6"
      - "Nein, weil 3·5 - 1 = 14"
    answerIndex: 0
    hint: "Setze x = 2 in f(x) ein und prüfe, ob y = 5 herauskommt."
    explanation: "f(2) = 3·2 - 1 = 5. Der Punkt liegt auf der Geraden."
  - id: lf-8
    type: input
    inputType: number
    topic: Stufe 3 · Steigung aus 2 Punkten
    prompt: "Eine Gerade geht durch P(1 | 2) und Q(4 | 8). Wie groß ist die Steigung m?"
    answer: "2"
    hint: "Nutze m = (y₂ - y₁) / (x₂ - x₁)."
    explanation: "m = (8 - 2) / (4 - 1) = 6 / 3 = 2."
  - id: lf-9
    type: input
    inputType: number
    topic: Stufe 3 · Negative Steigung berechnen
    prompt: "Eine Gerade geht durch A(0 | 5) und B(2 | 1). Wie groß ist die Steigung m?"
    answer: "-2"
    hint: "m = (1 - 5) / (2 - 0)."
    explanation: "m = -4 / 2 = -2."
  - id: lf-10
    type: input
    inputType: number
    topic: Stufe 4 · Nullstelle
    prompt: "Berechne die Nullstelle von f(x) = 3x - 6 (nur die x-Koordinate)."
    answer: "2"
    hint: "Setze f(x) = 0: 3x - 6 = 0."
    explanation: "3x - 6 = 0 ⇒ 3x = 6 ⇒ x = 2."
  - id: lf-11
    type: input
    inputType: number
    topic: Stufe 4 · Nullstelle (negative Steigung)
    prompt: "Wo schneidet f(x) = -2x + 10 die x-Achse? (x-Wert eingeben)"
    answer: "5"
    hint: "Löse -2x + 10 = 0."
    explanation: "-2x + 10 = 0 ⇒ 10 = 2x ⇒ x = 5."
  - id: lf-12
    type: input
    inputType: number
    topic: Stufe 4 · Gleichung bestimmen (Profi)
    prompt: "Eine Gerade hat die Steigung m = 2 und geht durch P(3 | 7). Wie lautet ihr y-Achsenabschnitt b?"
    answer: "1"
    hint: "Setze m = 2, x = 3 und y = 7 in y = m·x + b ein."
    explanation: "7 = 2·3 + b ⇒ 7 = 6 + b ⇒ b = 1."
---

<div class="step-block">
<h3>Stufe 1: Worum geht es? (Alltagsbeispiel)</h3>
<p>Stell dir einen Handy- oder Roller-Tarif vor: Du zahlst <strong>2 € Grundgebühr</strong> (einmalig) und zusätzlich <strong>1 € pro Kilometer</strong>.</p>
<p>Je weiter du fährst, desto höher wird der Preis – und zwar immer gleichmäßig:</p>

<table>
  <thead>
    <tr><th>Kilometer (x)</th><th>0 km</th><th>1 km</th><th>2 km</th><th>3 km</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>Preis f(x)</strong></td><td>2 €</td><td>3 €</td><td>4 €</td><td>5 €</td></tr>
  </tbody>
</table>

<p>Als Formel geschrieben lautet das: <code>f(x) = 1·x + 2</code>. Immer wenn pro Schritt derselbe Wert dazukommt (oder abgezogen wird), entsteht im Koordinatensystem eine <strong>Gerade</strong> – eine <strong>lineare Funktion</strong>.</p>
</div>

<div class="step-block">
<h3>Stufe 2: Die Bausteine <code>m</code> und <code>b</code></h3>
<p>Jede lineare Funktion hat die Form:</p>
<p><code>f(x) = m · x + b</code></p>
<ul>
  <li><strong><code>b</code> (y-Achsenabschnitt):</strong> Der Startwert bei <code>x = 0</code>. Hier schneidet die Gerade die y-Achse im Punkt <code>P(0 | b)</code>.</li>
  <li><strong><code>m</code> (Steigung):</strong> Gibt an, wie sich <code>y</code> verändert, wenn <code>x</code> um <code>1</code> nach rechts geht.</li>
</ul>

<div class="visual-box">
  <svg viewBox="0 0 340 210" width="100%" style="max-width: 440px; display: block; margin: 0 auto;" aria-label="Steigungsdreieck und y-Achsenabschnitt">
    <line x1="20" y1="150" x2="320" y2="150" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="110" y1="15" x2="110" y2="195" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="35" y1="185" x2="285" y2="35" stroke="#1d4ed8" stroke-width="3"/>
    <circle cx="110" cy="140" r="4.5" fill="#dc2626"/>
    <text x="118" y="143" font-size="12" fill="#dc2626" font-weight="bold">b (Start bei x=0)</text>
    <polyline points="160,110 210,110 210,80" fill="none" stroke="#15803d" stroke-width="2" stroke-dasharray="4 3"/>
    <text x="176" y="126" font-size="11" fill="#15803d">+1 nach rechts</text>
    <text x="216" y="99" font-size="11" fill="#15803d">+m nach oben</text>
    <text x="305" y="165" font-size="11" fill="#475569">x</text>
    <text x="116" y="25" font-size="11" fill="#475569">y</text>
  </svg>
</div>

<p><strong>Selbst ausprobieren:</strong> Verändere <code>m</code> und <code>b</code> mit den Reglern und beobachte, wie sich die Gerade bewegt:</p>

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
    const y1 = m * x1 + b;
    const y2 = m * x2 + b;
    line.setAttribute("x1", x1 * scale);
    line.setAttribute("y1", -y1 * scale);
    line.setAttribute("x2", x2 * scale);
    line.setAttribute("y2", -y2 * scale);
    dot.setAttribute("cy", -b * scale);
  }
  mIn.addEventListener("input", update);
  bIn.addEventListener("input", update);
  update();
})();
</script>
</div>

<div class="step-block">
<h3>Stufe 3: Steigung aus zwei Punkten berechnen</h3>
<p>Hast du zwei Punkte <code>P(x₁ | y₁)</code> und <code>Q(x₂ | y₂)</code> gegeben, berechnest du die Steigung mit:</p>
<p><code>m = (y₂ - y₁) / (x₂ - x₁)</code></p>
<p><strong>Beispiel:</strong> <code>P(1 | 2)</code> und <code>Q(4 | 8)</code></p>
<ol>
  <li>Differenz der y-Werte: <code>8 - 2 = 6</code></li>
  <li>Differenz der x-Werte: <code>4 - 1 = 3</code></li>
  <li>Teilen: <code>m = 6 / 3 = 2</code></li>
</ol>
<div class="note-box">
  <strong>Häufiger Fehler:</strong> Immer <strong>y-Differenz durch x-Differenz</strong> teilen (nicht umgekehrt!).
</div>
</div>

<div class="step-block">
<h3>Stufe 4: Nullstelle berechnen (Schnittpunkt mit der x-Achse)</h3>
<p>Auf der x-Achse ist die Höhe immer <code>y = 0</code>. Deshalb setzt du <code>f(x) = 0</code>:</p>
<p><strong>Beispiel:</strong> <code>f(x) = 3x - 6</code></p>
<ol>
  <li>Gleichung aufstellen: <code>3x - 6 = 0</code></li>
  <li><code>+ 6</code> auf beiden Seiten: <code>3x = 6</code></li>
  <li>Durch <code>3</code> teilen: <code>x = 2</code></li>
</ol>
<p>Die Nullstelle liegt also bei <code>N(2 | 0)</code>.</p>
</div>
