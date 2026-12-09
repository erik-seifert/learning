# Lernwelt

Eine wachsende, statische Lernplattform (ab 8. Klasse) – gehostet auf **Cloudflare Pages** und automatisch gebaut & deployt über **GitHub Actions**.

---

## Scope & Pädagogisches Konzept

Ziel des Projekts ist eine ruhige, motivierende Lernumgebung ohne Ablenkung oder Benutzerkonten-Zwang. Alle Inhalte orientieren sich an einer klaren Struktur:

```text
Klasse → Fach → Thema
```

### Design & Lernprinzipien
- **Klar strukturiertes Design (ab 8. Klasse):**
  Sachliches, modernes und übersichtliches Layout – bewusst ohne verspielte oder kindliche Optik. Fokus auf Lesbarkeit, Struktur und schnelles Zurechtfinden.
- **Einfache, gut verdaubare Lektionen (max. 15 Min.):**
  Jede Lektion behandelt ein klar abgegrenztes Thema in überschaubaren Schritten, sodass sie problemlos in einer kurzen Lerneinheit geschafft werden kann.
- **Einfache, sinnvolle & visuell unterstützte Erklärungen:**
  Vor oder zu den Aufgaben gibt es verständliche Erklärungen – unterstützt durch Grafiken, SVG-Skizzen, Zahlengeraden oder anschauliche Alltagsbeispiele statt langer Textwände.
- **Lernkarten (digital & zum Ausdrucken):**
  Zu jedem Thema lassen sich kompakte Merk- und Lernkarten ablegen – sowohl zum schnellen Durchklicken am Bildschirm als auch mit einer sauberen Druckansicht (`@media print`) für das Üben auf Papier.
- **Wiederholungstests:**
  Kurze, gemischte Tests über bereits bearbeitete Themen (z. B. nach mehreren Lektionen oder gezielt für Themen mit Fehlern), damit Wissen langfristig hängen bleibt.
- **Lern-Klassenarbeiten (Probe-Klassenarbeiten):**
  Realistische Übungsarbeiten zu einem Themenblock (mit typischen Aufgabenformaten, optionalem Zeitrahmen und klarer Auswertung am Ende) – ideal zum stressfreien Üben vor echten Klassenarbeiten.

---

## Technischer Aufbau & Roadmap

### Aktueller Stand
- **Statisches Frontend:** Reines HTML, CSS und Vanilla JS (`index.html`, `styles.css`, `app.js`).
- **Fortschritt & Punkte:**
  - Gesamtpunkte, Name und gelöste Aufgaben im Cookie `learnings_progress` (mit `localStorage`-Backup).
  - Aktive Sitzungspunkte und Serie in `sessionStorage` (`learnings_session`).
- **Kurse:** Modular im Ordner `courses/` abgelegt und per `scripts/validate_courses.py` geprüft.

### Geplante Erweiterung (11ty + H5P Hybrid)
- **Static Site Generator (Eleventy / 11ty):** Automatische Generierung der Navigation und Seiten aus der Ordnerstruktur `Klasse / Fach / Thema` im GitHub-Build.
- **H5P-Unterstützung (`h5p-standalone`):** Optionale Einbettung entpackter `.h5p`-Pakete (z. B. für Drag & Drop auf Bildern, Memory, Audio-Diktate oder interaktive Videos) mit Anbindung der xAPI-Punkte an Cookie & Session.
- **Druckansicht & Lernkarten-Templates:** Eigene Layouts für druckbare Lernkarten und Probe-Klassenarbeiten.

---

## Neuen Kurs hinzufügen (aktuell)
1. Neue JSON-Datei unter `courses/<kursname>.json` anlegen (siehe `courses/mathe-rechnen.json` als Vorlage).
2. Kurs in `courses/index.json` eintragen (`questionCount` muss der Anzahl der Fragen entsprechen).
3. `./deploy.sh "Neuer Kurs: ..."` ausführen.

---

## GitHub & Cloudflare Deployment
- **Workflow:** [.github/workflows/deploy.yml](.github/workflows/deploy.yml) validiert alle Kurse bei jedem Push auf `main` und deployt per `cloudflare/wrangler-action@v3` auf Cloudflare Pages.
- **Benötigte Repository Secrets in GitHub** (*Settings → Secrets and variables → Actions*):
  - `CLOUDFLARE_API_TOKEN` (Berechtigung: *Account → Cloudflare Pages: Edit*)
  - `CLOUDFLARE_ACCOUNT_ID`
- **Optional:** Repository Variable `CF_PAGES_PROJECT` (Standard: `learnings`).
- **Manueller Deploy-Helfer:** `./deploy.sh "Commit-Nachricht"` validiert lokal, committet und pusht zu `origin main`.
