#!/usr/bin/env python3
"""Structural learning-quality gate for the Reverse Engineering Masterclass.

Not a human pedagogical review: this checker enforces inspectable prerequisites.
Keep external-review status separate and NEVER infer accreditation from PASS.
"""
import json
import re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FOLDER = ROOT / "lessons" / "reverse-engineering"
DATA = json.loads((ROOT / "docs" / "reverse-engineering-expansion.json").read_text(encoding="utf-8"))
EXPECTED_ORIGINAL = [4, 5, 4, 6, 5, 6, 5]
failures = []
warnings = []
word_counts = []
seen = set()
all_chunks = Counter()
file_count = 0


def check(ok, label):
    if not ok:
        failures.append(label)


for module_id in range(19):
    expected = EXPECTED_ORIGINAL[module_id] if module_id < 7 else (7 if module_id == 18 else 6)
    module_files = sorted(FOLDER.glob(f"m{module_id}-l*.md"))
    check(len(module_files) == expected, f"m{module_id}: {len(module_files)} != {expected} files")
    for unit_id in range(expected):
        path = FOLDER / f"m{module_id}-l{unit_id}.md"
        if not path.is_file():
            failures.append("missing: " + str(path.relative_to(ROOT)))
            continue
        file_count += 1
        data = path.read_text(encoding="utf-8")
        check("\ufffd" not in data, f"invalid replacement character: {path.name}")
        check(len(data) > 250, f"too little material: m{module_id}-l{unit_id}")
        count = len(re.findall(r"\w+", data, flags=re.UNICODE))
        word_counts.append(count)
        check(count >= 55, f"under 55 words: m{module_id}-l{unit_id}")
        title = next((ln for ln in data.splitlines() if ln.startswith("# ")), None)
        if title:
            check(title not in seen, f"duplicate H1: {title}")
            seen.add(title)
        if module_id >= 7 and unit_id < 5:
            check(count >= 250, f"new practice lesson has under 250 words: m{module_id}-l{unit_id}")
            for heading in ("## Теория и механизъм", "## Практическа лаборатория",
                            "## Приемателни критерии", "## Самопроверка"):
                check(heading in data, f"missing {heading} in m{module_id}-l{unit_id}")
            check("невалиден" in data.lower() or "граничен" in data.lower(),
                  f"missing boundary/invalid-case training: m{module_id}-l{unit_id}")
            chunks = [re.sub(r"\s+", " ", c).strip() for c in data.split("\n\n") if len(c.strip()) > 60]
            all_chunks.update(chunks)
        if module_id == 18 and unit_id == 6:
            check("## Рубрика: 100 точки" in data, "missing final assessment rubric")
            check("регресионни теста" in data, "missing final project's test evidence")

check(file_count == 108, f"total material count is {file_count}, expected 108")
check(len(DATA["modules"]) == 12, "invalid expansion module count")
check(sum(m["units"] for m in DATA["modules"]) == 73, "missing added units")
check(sum(m["minutes"] for m in DATA["modules"]) == 4020, "time estimate changed")
check(DATA["new_quizzes"] == 12 and DATA["new_questions"] == 36, "quiz coverage changed")
check((ROOT / "labs" / "reverse-engineering" / "safe_headers.py").is_file(), "missing safe binary parser")
check((ROOT / "labs" / "reverse-engineering" / "test_cross_toolchain.py").is_file(), "missing real compiler oracle")

# Diagnose rather than reject intentional common formatting/boilerplate.
duplicated = [(count, phrase[:90]) for phrase, count in all_chunks.items() if count >= 8]
if duplicated:
    warnings.append(f"{len(duplicated)} repeated teaching paragraphs, "
                    "including shared generic diagnostic/checklist sections")
warnings.append("Automated structure checks cannot determine factual or pedagogical quality")
warnings.append("Answer distractor plausibility and learner accessibility require human review")
warnings.append("Ghidra/Android/embedded physical QA must be signed off on real hardware")
print("REVIEW-COVERAGE",json.dumps({
    "status": "automated-structure-check-only",
    "units": file_count,
    "new_practice_lessons": 60,
    "median_words": sorted(word_counts)[len(word_counts)//2] if word_counts else 0,
    "repeated_paragraph_clusters": len(duplicated),
    "failure_count": len(failures),
    "warnings": warnings,
}, ensure_ascii=False))
for problem in failures:
    print("FAIL:",problem)
if failures:
    raise SystemExit(1)
print("PASS: structure, workload, new practical lessons and safety requirements; EXTERNAL REVIEW PENDING")
