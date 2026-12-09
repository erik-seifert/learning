#!/usr/bin/env python3
"""Validates courses/index.json and all referenced course JSON files."""

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
COURSES_DIR = ROOT / "courses"
INDEX_FILE = COURSES_DIR / "index.json"


def fail(msg: str) -> None:
    print(f"ERROR: {msg}", file=sys.stderr)
    sys.exit(1)


def main() -> None:
    if not INDEX_FILE.exists():
        fail("courses/index.json not found")

    try:
        index_data = json.loads(INDEX_FILE.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        fail(f"courses/index.json is invalid JSON: {exc}")

    courses = index_data.get("courses")
    if not isinstance(courses, list) or not courses:
        fail("courses/index.json must contain a non-empty 'courses' array")

    seen_ids = set()
    for entry in courses:
        cid = entry.get("id")
        file_name = entry.get("file")
        if not cid or not file_name:
            fail(f"Course entry missing 'id' or 'file': {entry}")
        if cid in seen_ids:
            fail(f"Duplicate course id: {cid}")
        seen_ids.add(cid)

        course_path = COURSES_DIR / file_name
        if not course_path.exists():
            fail(f"Referenced course file not found: {course_path}")

        try:
            course_data = json.loads(course_path.read_text(encoding="utf-8"))
        except json.JSONDecodeError as exc:
            fail(f"{file_name} is invalid JSON: {exc}")

        questions = course_data.get("questions")
        if not isinstance(questions, list) or not questions:
            fail(f"{file_name} must contain a non-empty 'questions' array")

        if entry.get("questionCount") != len(questions):
            fail(
                f"{file_name}: questionCount in index.json is {entry.get('questionCount')}, "
                f"but file has {len(questions)} questions"
            )

        q_ids = set()
        for q in questions:
            qid = q.get("id")
            if not qid:
                fail(f"{file_name}: question missing 'id'")
            if qid in q_ids:
                fail(f"{file_name}: duplicate question id '{qid}'")
            q_ids.add(qid)
            if not q.get("prompt"):
                fail(f"{file_name} ({qid}): missing 'prompt'")

            q_type = q.get("type", "multiple-choice")
            if q_type == "multiple-choice":
                options = q.get("options")
                if not isinstance(options, list) or len(options) < 2:
                    fail(f"{file_name} ({qid}): multiple-choice needs at least 2 options")
                idx = q.get("answerIndex")
                if idx is None and q.get("answer") is None:
                    fail(f"{file_name} ({qid}): missing 'answerIndex' or 'answer'")
                if idx is not None and (not isinstance(idx, int) or idx < 0 or idx >= len(options)):
                    fail(f"{file_name} ({qid}): invalid 'answerIndex'")
            elif q_type == "input":
                if q.get("answer") is None and not q.get("acceptedAnswers"):
                    fail(f"{file_name} ({qid}): input question needs 'answer' or 'acceptedAnswers'")
            else:
                fail(f"{file_name} ({qid}): unknown question type '{q_type}'")

    print(f"OK: Validated {len(courses)} course(s).")


if __name__ == "__main__":
    main()
