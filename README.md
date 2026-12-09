# Lernplattform (ab Klasse 8 · Gymnasium)

Eine wachsende, statische Lernplattform im sachlichen Gymnasium-Stil – gebaut mit **Eleventy (11ty)**, gehostet auf **Cloudflare Pages** und automatisch deployt über **GitHub Actions**.

---

## Scope & Pädagogisches Konzept

Ziel des Projekts ist eine ruhige, klar strukturierte Lernumgebung ohne Ablenkung oder Benutzerkonten-Zwang. Alle Inhalte folgen einer festen Ordner- und Navigationshierarchie:

```text
Klasse → Fach → Thema
                 ├── Kurs 1 (Basics)
                 ├── Kurs 2 (Aufbau)
                 ├── Kurs 3 (Vertiefung)
                 ├── Übungsaufgaben über alle Kurse (Zufallstrainer)
                 └── Klassenarbeiten über alle Kurse (mind. 10 + 2 Aufgaben)
```

### Design & Lernprinzipien
- **Klar strukturiertes Gymnasium-Design (ab 8. Klasse):**
  Sachliches, modernes Layout mit Fokus auf Lesbarkeit, Struktur und schneller Orientierung – bewusst ohne kindliche oder verspielte Optik.
- **Eigene Themen-Navigation (Tabs):**
  Jede Themenseite trennt **Erklärung**, **Lernkarten**, **Übungen / Test / Klassenarbeit** und optional **H5P-Übung** in eigene Navigationspunkte (`#erklaerung`, `#lernkarten`, `#test`, `#h5p`) mit geführtem Lernfluss.
- **Einfache, gut verdaubare Lektionen (max. 15 Min.) mit Steigerung:**
  Kompakte Kurse, die klein beginnen (Alltagsbeispiele, Grundbegriffe) und den Schwierigkeitsgrad schrittweise steigern. Jeder Kurs enthält mindestens **10 Übungsaufgaben + 2 optional schwierige Aufgaben** (mind. 10 Aufgaben automatisch geprüft durch `scripts/validate_content.py`).
- **Visuell unterstützte Erklärungen & Lösungsdarstellungen:**
  Verständliche Erklärungen ergänzt durch Tabellen, SVG-Diagramme und interaktive Mini-Explorer (z. B. Steigungs- und y-Achsen-Regler bei linearen Funktionen). Bei Übungsaufgaben, bei denen eine Grafik direkt beim Verstehen hilft (z. B. y-Achsenabschnitt, Steigungsdreieck, Nullstelle, Schnittpunkt zweier Geraden oder Molekülmodell), zeigt die Lösung automatisch eine passende SVG-Darstellung – bewusst nur dort, wo es didaktisch sinnvoll ist.
- **Lernkarten (digital & zum Ausdrucken):**
  Interaktive Umdreh-Karten pro Thema sowie eine optimierte Druckansicht (`@media print`) für das Üben auf Papier.
- **Wiederholungstests mit Zufallstrainer:**
  Gemischte Tests mit clientseitigem Aufgaben-Generator (`generator: ...` im Frontmatter), sodass bei jedem Durchlauf neue Aufgaben mit frischen Zahlen und Lösungswegen entstehen.
- **Lern-Klassenarbeiten (Probe-Klassenarbeiten):**
  Realistische Übungsarbeiten mit Restzeit-Timer und direkter Auswertung. Jede Klassenarbeit umfasst mindestens **10 Standardaufgaben + 2 schwierige Transferaufgaben** (mind. 12 Aufgaben gesamt; automatisch geprüft durch `scripts/validate_content.py`).

---

## Technischer Aufbau

- **Static Site Generator:** Eleventy (`@11ty/eleventy` v3, Konfiguration in `eleventy.config.js`), Eingabe in `src/`, Ausgabe in `_site/`.
- **Fortschritt, Punkte & Belohnungssystem (ohne Backend):**
  - Gesamtpunkte, Name, Avatar, ausgegebene Goldstücke und gelöste Aufgaben im Cookie `learnings_progress` (mit `localStorage`-Backup).
  - Tagespunkte, aktuelle Serie, Avatar und Goldstücke in `sessionStorage` (`learnings_session`).
  - **10 Punkte = 1 Goldstück (`🪙`):** Unter `/spiele/` lassen sich mobile-optimierte Open-Source-Kurzspiele (**Snake**, **Breakout**, **Hextris**) für je 1 Goldstück pro Runde freischalten.
- **H5P-Hybrid-Integration:**
  - Für komplexe interaktive Formate (z. B. `H5P.DragText`, `H5P.ArithmeticQuiz`, `H5P.Column` + GeoGebra) können entpackte `.h5p`-Pakete unter `src/h5p/<name>/` abgelegt und über `h5p: /h5p/<name>` eingebunden werden.
  - `h5p-standalone` wird nur auf Seiten mit H5P geladen; xAPI-Events werden an Cookie & Session angebunden.
- **Validierung:** `scripts/validate_content.py` prüft Frontmatter, eindeutige `topicId`s und die Mindestanzahl an Aufgaben für Klassenarbeiten.

---

## Neue Inhalte hinzufügen

1. **Neue Lektion / Test / Klassenarbeit:**
   Eine Markdown-Datei unter `src/content/<klasse>/<fach>/<thema>.md` mit Frontmatter (`tags: ["thema"]`, `kind: lektion | wiederholung | klassenarbeit`, `flashcards`, `questions`, optional `generator` oder `h5p`) anlegen.
2. **Neues Fach / Neue Klasse:**
   `index.md` mit `tags: ["fach"]` bzw. `tags: ["klasse"]` im entsprechenden Ordner anlegen.
3. **Lokal testen (optional):**
   `npm run dev` (erfordert Node 22+; startet lokalen Server auf `http://localhost:8080` bzw. `8081`).
4. **Deployen:**
   `./deploy.sh "Kurze Beschreibung"` validiert, committet und pusht zu `origin main`.

---

## GitHub Actions & Cloudflare Pages

- **Workflow:** [.github/workflows/deploy.yml](.github/workflows/deploy.yml) nutzt `actions/checkout@v5`, `actions/setup-node@v5` (Node 24), validiert mit `python3 scripts/validate_content.py`, baut mit `npm run build` und deployt `_site/` per `npx --yes wrangler@latest pages deploy`.
- **Deploy-Trigger:** Das Deployment startet **nur bei Git-Tags** (z. B. `./deploy.sh --tag v1.0.0` oder `git tag v1.0.0 && git push origin v1.0.0`) sowie manuell über `workflow_dispatch`. Normale Pushes auf `main` lösen keinen Deploy aus.
- **Benötigte Repository Secrets in GitHub** (*Settings → Secrets and variables → Actions*):
  - `CLOUDFLARE_API_TOKEN` (*Account → Cloudflare Pages: Edit*)
  - `CLOUDFLARE_ACCOUNT_ID`
- **Optional:** Repository Variable `CF_PAGES_PROJECT` (Standard: `learnings`).
- **Globale Highscores (optional, ohne neues Projekt):**
  - [functions/api/highscore.js](functions/api/highscore.js) stellt auf Cloudflare Pages automatisch `/api/highscore` bereit.
  - Für geräteübergreifende Highscores im Cloudflare Dashboard einmalig unter **Storage & Databases → KV** einen Namespace (z. B. `learnings-highscores`) anlegen und im bestehenden Pages-Projekt unter **Settings → Bindings → Add → KV Namespace** als Variable **`HIGHSCORE_KV`** verknüpfen (Production & Preview). Ohne Binding nutzt die Seite automatisch eine lokale Bestenliste.
- **Feedback-Formular mit Spam-Schutz (`/feedback/`):**
  - [functions/api/feedback.js](functions/api/feedback.js) schützt Einsendungen per **Honeypot**, **Mindest-Ausfüllzeit (2 s)**, **Rechen-Prüfaufgabe** und **IP-Rate-Limit** (max. 5/Stunde) und speichert in `FEEDBACK_KV` bzw. `HIGHSCORE_KV`.
