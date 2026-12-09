#!/usr/bin/env python3
"""Validates Markdown content structure under src/content/."""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT_DIR = ROOT / "src" / "content"


def fail(msg: str) -> None:
    print(f"ERROR: {msg}", file=sys.stderr)
    sys.exit(1)


def extract_frontmatter(text: str, path: Path) -> str:
    match = re.match(r"^---\s*\n(.*?)\n---(?:\s*\n|$)", text, re.DOTALL)
    if not match:
        fail(f"{path}: missing valid YAML frontmatter (--- ... ---)")
    return match.group(1)


def main() -> None:
    if not CONTENT_DIR.exists():
        fail("src/content directory not found")

    md_files = sorted(CONTENT_DIR.rglob("*.md"))
    if not md_files:
        fail("No markdown files found in src/content")

    topic_ids = set()
    for path in md_files:
        fm = extract_frontmatter(path.read_text(encoding="utf-8"), path)
        if not re.search(r"^layout:\s*\S+", fm, re.MULTILINE):
            fail(f"{path}: missing 'layout' in frontmatter")
        if not re.search(r"^title:\s*\S+", fm, re.MULTILINE):
            fail(f"{path}: missing 'title' in frontmatter")

        topic_match = re.search(r"^topicId:\s*(\S+)", fm, re.MULTILINE)
        if topic_match:
            tid = topic_match.group(1).strip('"\'')
            if tid in topic_ids:
                fail(f"{path}: duplicate topicId '{tid}'")
            topic_ids.add(tid)

        kind_match = re.search(r"^kind:\s*(\S+)", fm, re.MULTILINE)
        if kind_match:
            kind_val = kind_match.group(1).strip('"\'')
            q_count = len(re.findall(r"^\s*-\s+id:\s*\S+", fm, re.MULTILINE))
            if kind_val == "klassenarbeit" and q_count < 12:
                fail(
                    f"{path}: kind 'klassenarbeit' must have at least 12 questions "
                    f"(10 standard + 2 difficult), found {q_count}"
                )
            if kind_val == "kurs" and q_count < 10:
                fail(
                    f"{path}: kind 'kurs' must have at least 10 questions "
                    f"(+ optional difficult ones), found {q_count}"
                )

    print(f"OK: Validated {len(md_files)} content file(s) ({len(topic_ids)} topic(s)).")


if __name__ == "__main__":
    main()
