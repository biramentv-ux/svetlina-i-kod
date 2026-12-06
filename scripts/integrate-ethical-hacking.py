#!/usr/bin/env python3
"""Wire the new additive cyber curriculum without touching existing course IDs."""
from pathlib import Path
import json

root=Path(__file__).resolve().parents[1]
plan=json.loads((root/"docs"/"ethical-hacking-curriculum.json").read_text(encoding="utf-8"))
assert plan["modules"]==18 and plan["units"]==128
slug="etichno-hakerstvo-kibersigurnost"

course=root/"src"/"courses.ts"
s=course.read_text(encoding="utf-8")
needle='import { reverseEngineeringExpansionModules } from "./courses/reverseEngineeringExpansion";'
assert s.count(needle)==1 and "import { ethicalHacking }" not in s
s=s.replace(needle,needle+'\nimport { ethicalHacking } from "./courses/ethicalHacking";')
needle="  ragEvaluation,\n];"
assert s.count(needle)==1
s=s.replace(needle,"  ragEvaluation,\n  ethicalHacking,\n];")
course.write_text(s,encoding="utf-8",newline="\n")

index=root/"src"/"content"/"index.ts"
s=index.read_text(encoding="utf-8")
needle='import { ragEvaluationContent } from "./ragEvaluation";'
assert s.count(needle)==1
s=s.replace(needle,needle+'\nimport { ethicalHackingContent } from "./ethicalHacking";')
needle='  "rag-agent-evaluation": ragEvaluationContent,\n};'
assert s.count(needle)==1
s=s.replace(needle,'  "rag-agent-evaluation": ragEvaluationContent,\n  "'+slug+'": ethicalHackingContent,\n};')
index.write_text(s,encoding="utf-8",newline="\n")

app=root/"src"/"App.tsx"
s=app.read_text(encoding="utf-8")
needle="];\n\nconst faqs = ["
assert s.count(needle)==1
replacement="""  {
    n: "G",
    title: "Етично хакерство и киберсигурност",
    text: "От разрешена лаборатория, Linux и мрежи до Wireshark, Nmap, Burp, ZAP, SOC, DFIR, cloud security и собствен финален одит.",
    slugs: ["etichno-hakerstvo-kibersigurnost", "web-application-security", "kompyutarni-mrezhi", "reverse-engineering"],
  },
"""
s=s.replace(needle,replacement+needle)
app.write_text(s,encoding="utf-8",newline="\n")

readme=root/"README.md"
s=readme.read_text(encoding="utf-8")
assert "842 пълни Markdown урока" in s and "41 реални курса" in s
s=s.replace("41 реални курса","42 реални курса")
s=s.replace("842 пълни Markdown урока","970 пълни Markdown урока")
s=s.replace("41_КУРСА","42_КУРСА")
marker="**Reverse Engineering Masterclass:**"
assert s.count(marker)==1
s=s.replace(marker,
"""**Ethical Hacking & Cybersecurity Masterclass:** нова отделна учебна пътека с **18 модула, 128 единици (108 практически урока, 18 теста с 54 въпроса, два проекта), 150 часа планирано обучение**, обширен каталог с официални инструменти и изолирани учебни лаборатории. Само върху собствени или изрично разрешени ресурси. [Учебен план](docs/ethical-hacking-masterclass.md) · [Инструменти](docs/ethical-hacking-toolbox.md) · [Референтни лаборатории](labs/ethical-hacking/README.md).\n\n""" +marker)
readme.write_text(s,encoding="utf-8",newline="\n")

workflow=root/".github"/"workflows"/"check-language-packs.yml"
s=workflow.read_text(encoding="utf-8")
needle="      - name: Build standalone offline school"
assert s.count(needle)==1
s=s.replace(needle,"""      - name: Validate ethical hacking curriculum and references
        run: node scripts/check-ethical-hacking.mjs
      - name: Execute isolated defensive cybersecurity laboratories
        run: python3 -m unittest discover -s labs/ethical-hacking -p 'test_*.py' -v
""" +needle)
workflow.write_text(s,encoding="utf-8",newline="\n")
print("INTEGRATED:",slug,"into catalog, content, new G pathway, README and CI")
