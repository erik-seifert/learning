#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

TAG_NAME=""
COMMIT_MSG=""

while [[ $# -gt 0 ]]; do
  case "$1" in
    --tag|-t)
      TAG_NAME="${2:-}"
      if [[ -z "$TAG_NAME" ]]; then
        echo "FEHLER: Bitte einen Tag-Namen nach --tag angeben (z. B. --tag v1.0.0)."
        exit 1
      fi
      shift 2
      ;;
    *)
      COMMIT_MSG="$1"
      shift
      ;;
  esac
done

echo "1/3 Inhalte validieren..."
python3 scripts/validate_content.py

if ! git remote get-url origin >/dev/null 2>&1; then
  echo "FEHLER: Kein Git-Remote 'origin' konfiguriert."
  exit 1
fi

if [[ -z "$(git status --porcelain)" ]]; then
  echo "Keine lokalen Änderungen zum Committen."
else
  COMMIT_MSG="${COMMIT_MSG:-Update Lerninhalte ($(date '+%Y-%m-%d %H:%M'))}"
  echo "2/3 Änderungen committen: $COMMIT_MSG"
  git add -A
  git commit -m "$COMMIT_MSG"
fi

echo "3/3 Zu GitHub pushen..."
git push -u origin main

if [[ -n "$TAG_NAME" ]]; then
  echo "Tag '$TAG_NAME' erstellen und pushen (löst Cloudflare-Deploy aus)..."
  git tag "$TAG_NAME"
  git push origin "$TAG_NAME"
else
  echo "Hinweis: Deploy läuft nur bei Tags. Zum Deployen z. B.:"
  echo "  ./deploy.sh --tag v$(date '+%Y.%m.%d-%H%M')"
fi
