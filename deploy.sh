#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

echo "1/3 Inhalte validieren..."
python3 scripts/validate_content.py

if ! git remote get-url origin >/dev/null 2>&1; then
  echo "FEHLER: Kein Git-Remote 'origin' konfiguriert."
  exit 1
fi

if [[ -z "$(git status --porcelain)" ]]; then
  echo "Keine lokalen Änderungen zum Committen."
else
  COMMIT_MSG="${1:-Update Lerninhalte ($(date '+%Y-%m-%d %H:%M'))}"
  echo "2/3 Änderungen committen: $COMMIT_MSG"
  git add -A
  git commit -m "$COMMIT_MSG"
fi

echo "3/3 Zu GitHub pushen (löst Eleventy-Build & Cloudflare-Deploy aus)..."
git push -u origin main
echo "Fertig! Den Build- & Deploy-Status siehst du auf GitHub unter 'Actions'."
