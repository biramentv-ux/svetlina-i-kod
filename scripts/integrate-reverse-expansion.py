#!/usr/bin/env python3
"""Wire the additive reverse engineering modules into existing DYRAXIUM course."""
from pathlib import Path
import json

root = Path(__file__).resolve().parents[1]
plan = json.loads((root / "docs/reverse-engineering-expansion.json").read_text(encoding="utf-8"))
assert plan["existing_modules"] == 7 and plan["existing_lessons"] == 35
assert plan["new_modules"] == 12 and plan["new_units"] == 73

course = root / "src/courses.ts"
s = course.read_text(encoding="utf-8")
needle = 'import { ragEvaluation } from "./courses/ragEvaluation";'
assert s.count(needle) == 1
s = s.replace(needle, needle + '\nimport { reverseEngineeringExpansionModules } from "./courses/reverseEngineeringExpansion";')
start = s.index('slug: "reverse-engineering",')
end = s.index('/* ───────────────────────── ПРОГРАМИРАНЕ', start)
section = s[start:end]
assert section.count('modules: [') == 1 and 'reverseEngineeringExpansionModules' not in section
position = section.rfind("    ],\n  },")
assert position > 0
section = section[:position] + "      ...reverseEngineeringExpansionModules,\n" + section[position:]
s = s[:start] + section + s[end:]
course.write_text(s, encoding="utf-8", newline="\n")

index = root / "src/content/index.ts"
s = index.read_text(encoding="utf-8")
needle = 'import { c15 } from "./c15";'
assert s.count(needle) == 1
s = s.replace(needle, needle + '\nimport { reverseEngineeringExpansionContent } from "./reverseEngineeringExpansion";')
needle = '"reverse-engineering": c15,'
assert s.count(needle) == 1
s = s.replace(needle, '"reverse-engineering": [...c15, ...reverseEngineeringExpansionContent],')
index.write_text(s, encoding="utf-8", newline="\n")

workflow = root / ".github/workflows/check-language-packs.yml"
s = workflow.read_text(encoding="utf-8")
needle = "      - name: Build standalone offline school"
assert s.count(needle) == 1
s = s.replace(needle, """      - name: Validate expanded reverse engineering course
        run: node scripts/check-reverse-expansion.mjs
      - name: Execute safe binary parsing laboratories
        run: python3 -m unittest discover -s labs/reverse-engineering -p 'test_*.py' -v
""" + needle)
workflow.write_text(s, encoding="utf-8", newline="\n")

readme = root / "README.md"
s = readme.read_text(encoding="utf-8")
assert s.count("769 пълни Markdown урока") == 1
s = s.replace("769 пълни Markdown урока", "842 пълни Markdown урока")
needle = "## 🌍 Академия без езикови бариери пред интерфейса"
assert s.count(needle) == 1
s = s.replace(needle,
"""**Reverse Engineering Masterclass:** съществуващият курс е разширен **без преместване на старите 35 учебни единици** с 12 нови модула и 73 нови единици, общо 19 модула и 108 единици (90 ч 50 мин с практика). Новите лаборатории са за собствени или разрешени бинарни файлове и минават проверка за валидни/повредени хедъри. [Учебна карта](docs/reverse-engineering-masterclass.md) · [Референтни тестове](labs/reverse-engineering/README.md).\n\n""" + needle)
readme.write_text(s, encoding="utf-8", newline="\n")
print("INTEGRATED: reverse-engineering additive modules; old module 0..6 untouched")
