#!/usr/bin/env python3
"""Generate first-edition P2 specialization content from UTF-8 specifications.

Source format matches P1:
 META|slug|name|category|level|summary
 PREREQ|a; b
 TOOLS|a; b
 OUTCOMES|a; b; c
 MODULE|title|measurable goal
 LESSON|title|substantive explanation|concrete lab|observable acceptance|example
 QUIZ|question|correct|distractor|distractor|distractor
 PROJECT|name|scope|deliverables and acceptance|example

P2 first editions are not independent pedagogical certification.
"""
import json
from pathlib import Path

root = Path(__file__).resolve().parents[1]
source = root / "curriculum" / "p2"
specs = {
    "mobilni-prilozheniya-offline": ("mobileApps", "Уеб и игри", 32, 45, 90, 480),
    "distributed-systems-praktika": ("distributedSystems", "Програмиране", 35, 50, 110, 540),
    "computer-vision-praktika": ("computerVision", "ИИ и анализ", 40, 55, 120, 600),
}
files = sorted(source.glob("*.txt"))
assert len(files) == len(specs), (len(files), len(specs))
catalog = []
for path in files:
    info = {"modules": [], "prereq": [], "tools": [], "outcomes": []}
    mod = None
    for line_no, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        row = [s.strip() for s in line.split("|", 5)]
        tag = row[0]
        if tag == "META":
            assert len(row) == 6, (path, line_no, tag)
            _, slug, name, cat, level, summary = row
            assert slug == path.stem and slug in specs
            info.update(slug=slug, name=name, cat=cat, level=level, summary=summary)
        elif tag in ("PREREQ", "TOOLS", "OUTCOMES"):
            assert len(row) == 2, (path, line_no, tag)
            info[tag.lower()] = [v.strip() for v in row[1].split(";") if v.strip()]
        elif tag == "MODULE":
            assert len(row) == 3, (path, line_no, tag)
            mod = {"t": row[1], "goal": row[2], "lessons": [], "quiz": []}
            info["modules"].append(mod)
        elif tag == "LESSON":
            assert mod is not None and len(row) == 6, (path, line_no, tag, len(row), line[:80])
            title, concept, lab, verify, example = row[1:]
            assert len(title) >= 8 and len(concept) >= 95 and len(lab) >= 60 and len(verify) >= 55 and len(example) >= 10, (
                path, line_no, "too terse", len(title), len(concept), len(lab), len(verify), len(example)
            )
            mod["lessons"].append({"title": title, "concept": concept, "lab": lab, "verify": verify, "example": example})
        elif tag == "QUIZ":
            assert mod is not None and len(row) == 6, (path, line_no, tag, len(row))
            assert len(set(row[2:])) == 4, (path, line_no, "duplicate options")
            mod["quiz"].append({"question": row[1], "answers": row[2:]})
        elif tag == "PROJECT":
            assert len(row) == 5, (path, line_no, tag, len(row))
            info["project"] = {"title": row[1], "description": row[2], "acceptance": row[3], "example": row[4]}
        else:
            raise ValueError((path, line_no, tag))
    slug = info["slug"]
    variable, cat, hmin, hmax, minutes, proj_minutes = specs[slug]
    assert cat == info["cat"], slug
    assert len(info["modules"]) == 6, (slug, len(info["modules"]))
    assert all(len(m["lessons"]) == 3 for m in info["modules"]), (slug, [len(m["lessons"]) for m in info["modules"]])
    assert [len(m["quiz"]) for m in info["modules"]] == [0, 3, 0, 3, 0, 3], slug
    assert len(info["outcomes"]) >= 3 and len(info["tools"]) >= 2 and len(info["prereq"]) >= 1 and "project" in info
    titles = [l["title"] for m in info["modules"] for l in m["lessons"]]
    assert len(set(titles)) == len(titles), slug
    cmods = []
    content = []
    count = 0
    duration = 0
    outdir = root / "lessons" / slug
    outdir.mkdir(parents=True, exist_ok=True)
    for mi, module in enumerate(info["modules"]):
        outlines = []
        detail = []
        for li, lesson in enumerate(module["lessons"]):
            title = lesson["title"]
            outlines.append([title, minutes, "l"])
            detail.append({"s": lesson["concept"], "k": [module["goal"], lesson["verify"]], "t": lesson["lab"]})
            duration += minutes
            count += 1
            md = (
                f"# {title}\n\n"
                f"## Цел и критерий за усвояване\n\n{module['goal']}\n\n"
                f"**Самостоятелен урок:** {minutes} минути, включващи експеримент, проверка и аргументация. "
                f"Преди да започнеш, провери дали имаш нужните основни знания, описани в страницата на курса.\n\n"
                f"## Теория и механизъм\n\n{lesson['concept']}\n\n"
                f"## Изходна хипотеза\n\nОбясни с едно-две изречения какво очакваш да стане в примера. "
                f"Посочи условие, при което очакваният резултат би се променил. "
                f"Не приемай успешно стартиране на програма за доказателство, че е коректна.\n\n"
                f"## Учебен пример\n\n"
                f"~~~text\n{lesson['example']}\n~~~\n\n"
                f"Примерът илюстрира интерфейс или техника; част от примерите са фрагменти, "
                f"които трябва да бъдат поставени в собствен изолиран учебен проект. "
                f"Не изпълнявай произволни команди срещу чужди системи или production данни.\n\n"
                f"## Практическа лаборатория\n\n{lesson['lab']}\n\n"
                f"## Приемателни критерии и тестови случаи\n\n{lesson['verify']}\n\n"
                f"**Минимална матрица за тест:** нормален вход, граничен случай, очакван отказ. "
                f"Запиши точните входни данни, версията на инструментите и действителния резултат. "
                f"Ако програмата изисква външен пакет, отдели този dependency в тестова среда.\n\n"
                f"## Отладка и проверка на знанията\n\n"
                f"1. Изпълни упражнението, без да използваш реални акаунти и чувствителни данни.\n"
                f"2. Промени едно предположение и обясни разликата между предвиждане и наблюдение.\n"
                f"3. Посочи поне една алтернатива и каква цена има тя.\n"
                f"4. Представи артефакт: тест, схема, измерване, програма или отчет.\n\n"
                f"**Самооценка:** можеш ли да обясниш *защо* решението работи, "
                f"кой вход го нарушава и как би проверил regression след промяна?\n"
            )
            md += (
                "\n> **Практическо ограничение:** работи само с локални synthetic данни. "
                "Не използвай реални акаунти, лични снимки, чужди устройства или production системи.\n"
            )
            (outdir / f"m{mi}-l{li}.md").write_text(md, encoding="utf-8", newline="\n")
        if module["quiz"]:
            li = len(outlines)
            q = []
            for qi, item in enumerate(module["quiz"]):
                correct = (mi + qi + 1) % 4
                opt = item["answers"].copy()
                opt.insert(correct, opt.pop(0))
                q.append([item["question"], opt, correct])
            outlines.append([f"Тест: {module['t']}", 40, "q"])
            detail.append({"s": "Интерактивен контрол на понятията и разграничаване на коректни от подвеждащи решения.", "k": [module["goal"]], "z": q})
            md = f"# Тест: {module['t']}\n\n## Цел и критерий за усвояване\n\n{module['goal']}\n\n"
            md += "Отговори на въпросите без подсказки. След това за всеки неверен вариант напиши защо не е валиден при условията на задачата. Повтори теста след практиката.\n"
            (outdir / f"m{mi}-l{li}.md").write_text(md, encoding="utf-8", newline="\n")
            count += 1
            duration += 40
        if mi == 5:
            p = info["project"]
            li = len(outlines)
            outlines.append([p["title"], proj_minutes, "p"])
            detail.append({"s": p["description"], "k": [p["acceptance"], "Финален проект със самостоятелна защита"], "t": p["acceptance"]})
            duration += proj_minutes
            count += 1
            md = (
                f"# {p['title']}\n\n## Цел и критерий за усвояване\n\n"
                f"Създай завършен учебен артефакт, който може да бъде стартиран, проверен и защитен. "
                f"Време за самостоятелна работа: {proj_minutes} минути.\n\n"
                f"## Задание\n\n{p['description']}\n\n"
                f"## Приемателни критерии и тестове\n\n{p['acceptance']}\n\n"
                f"## Примерен вход и демонстрация\n\n~~~text\n{p['example']}\n~~~\n\n"
                f"## Рубрика: 100 точки\n\n"
                f"- **Функционална коректност: 30 т.** Измерими резултати и възпроизводимост.\n"
                f"- **Тестове и гранични случаи: 25 т.** Положителни, отрицателни и регресионни случаи.\n"
                f"- **Методология, безопасност и данни: 20 т.** Прозрачен произход и ограничени разрешения.\n"
                f"- **Документация: 15 т.** Инструкции, версии, известни ограничения и rollback.\n"
                f"- **Защита на решенията: 10 т.** Алтернативи, компромиси и измервания.\n\n"
                f"**Ориентировъчен праг:** 80/100 и всички критични тестове. "
                f"Това не е независимо оценен изпит или държавно признат сертификат.\n"
            )
            (outdir / f"m{mi}-l{li}.md").write_text(md, encoding="utf-8", newline="\n")
        cmods.append({"t": module["t"], "goal": module["goal"], "l": outlines})
        content.append(detail)
    assert hmin * 60 <= duration <= hmax * 60, (slug, duration, (hmin, hmax))
    assert count == 22, (slug, count)
    course = {
        "slug": slug,
        "name": info["name"],
        "cat": info["cat"],
        "level": info["level"],
        "summary": info["summary"],
        "outcomes": info["outcomes"],
        "prereq": info["prereq"],
        "tools": info["tools"],
        "modules": cmods,
    }
    (root / "src" / "courses" / f"{variable}.ts").write_text(
        f'import type {{ Course }} from "../courses";\nexport const {variable}: Course = '
        + json.dumps(course, ensure_ascii=False, indent=2)
        + ";\n",
        encoding="utf-8",
        newline="\n",
    )
    (root / "src" / "content" / f"{variable}.ts").write_text(
        f'import type {{ Content }} from "./types";\nexport const {variable}Content: Content[][] = '
        + json.dumps(content, ensure_ascii=False, indent=2)
        + ";\n",
        encoding="utf-8",
        newline="\n",
    )
    catalog.append({
        "slug": slug,
        "variable": variable,
        "title": info["name"],
        "modules": 6,
        "units": count,
        "quizzes": 3,
        "questions": 9,
        "project": 1,
        "minutes": duration,
        "category": cat,
        "prereq": info["prereq"],
    })
out = root / "docs" / "p2-learning-evidence.json"
out.write_text(json.dumps(catalog, ensure_ascii=False, indent=2) + "\n", encoding="utf-8", newline="\n")
print("CREATED", len(catalog), "P2 COURSES;", sum(c["units"] for c in catalog), "LEARNING UNITS;",
      sum(c["minutes"] for c in catalog), "MINUTES")
for c in catalog:
    print(c["slug"], c["minutes"], "min", c["units"], "units")
