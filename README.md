# Lernwelt

Statische Lernplattform für Kinder (HTML + CSS + Vanilla JS), gehostet auf Cloudflare Pages via GitHub Actions.

## Features
- **Keine Abhängigkeiten:** Reines HTML, CSS und JavaScript.
- **Fortschritt & Punkte:** Gespeichert im Cookie (`learnings_progress`, inkl. `localStorage`-Backup) und Sitzungs-Stats in `sessionStorage` (`learnings_session`).
- **Modular erweiterbar:** Neue Kurse werden einfach als JSON-Dateien im Ordner `courses/` hinzugefügt.

## Neuen Kurs hinzufügen
1. Neue JSON-Datei unter `courses/<kursname>.json` anlegen (siehe `courses/mathe-rechnen.json` als Vorlage).
2. Kurs in `courses/index.json` eintragen (`questionCount` muss der Anzahl der Fragen entsprechen).
3. `./deploy.sh "Neuer Kurs: ..."` ausführen.

## Einmaliges GitHub & Cloudflare Setup
1. Leeres GitHub-Repository anlegen und hier verknüpfen:
   ```bash
   git remote add origin <DEINE_GITHUB_REPO_URL>
   ```
2. In Cloudflare unter **Workers & Pages → Create → Pages** ein Projekt anlegen (Standardname: `learnings`).
3. In GitHub unter **Settings → Secrets and variables → Actions** folgende **Secrets** hinterlegen:
   - `CLOUDFLARE_API_TOKEN` (API Token mit Berechtigung *Account → Cloudflare Pages: Edit*)
   - `CLOUDFLARE_ACCOUNT_ID` (deine Cloudflare Account ID)
4. *(Optional)* Wenn dein Cloudflare-Pages-Projekt nicht `learnings` heißt, lege unter **Variables** `CF_PAGES_PROJECT` mit dem gewünschten Projektnamen an.
5. `./deploy.sh` ausführen.
