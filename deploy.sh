#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

echo "1/3 Kurse validieren..."
python3 scripts/validate_courses.py

if ! git remote get-url origin >/dev/null 2>&1; then
  echo "FEHLER: Kein Git-Remote 'origin' konfiguriert."
  echo "Bitte zuerst setzen mit:"
  echo "  git remote add origin <DEINE_GITHUB_REPO_URL>"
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

echo "3/3 Zu GitHub pushen (löst GitHub Actions Deploy auf Cloudflare Pages aus)..."
git push -u origin main
echo "Fertig! Den Deploy-Status siehst du auf GitHub unter 'Actions'."
