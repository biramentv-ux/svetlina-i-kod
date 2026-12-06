#!/usr/bin/env python3
"""Append 12 academic modules to Reverse Engineering without moving existing lessons."""
from pathlib import Path
import json

root = Path(__file__).resolve().parents[1]
folder = root / "curriculum" / "reverse-engineering"
files = sorted(folder.glob("units-*.txt"))
assert len(files) == 3, files
modules = []
current = None
titles = set()

for file in files:
    for line_no, line in enumerate(file.read_text(encoding="utf-8").splitlines(), 1):
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        row = [part.strip() for part in line.split("|")]
        if row[0] == "MODULE":
            assert len(row) == 3 and len(row[2]) >= 50, (file, line_no)
            current = {"title": row[1], "goal": row[2], "lessons": [], "questions": []}
            modules.append(current)
        elif row[0] == "LESSON":
            assert current is not None and len(row) == 6, (file, line_no, len(row))
            title, explanation, lab, evidence, example = row[1:]
            assert title not in titles, title
            titles.add(title)
            assert all(len(s) >= threshold for s, threshold in zip(
                [title, explanation, lab, evidence, example], [10, 110, 110, 75, 12]
            )), (file, line_no, title, list(map(len, row[1:])))
            current["lessons"].append({"title": title, "explanation": explanation,
                                       "lab": lab, "evidence": evidence, "example": example})
        elif row[0] == "QUIZ":
            assert current is not None and len(row) == 6, (file, line_no)
            assert len(set(row[2:])) == 4, (file, line_no)
            current["questions"].append((row[1], row[2:]))
        else:
            raise ValueError(f"{file}:{line_no}: {row[0]}")
assert len(modules) == 12 and len(titles) == 60
assert all(len(m["lessons"]) == 5 and len(m["questions"]) == 3 for m in modules)

course, content, summary = [], [], []
out = root / "lessons" / "reverse-engineering"
assert len(list(out.glob("m[0-6]-l*.md"))) == 35, "Original files must remain untouched"
for module_idx, module in enumerate(modules, 7):
    units, details = [], []
    for lesson_idx, lesson in enumerate(module["lessons"]):
        duration = 55 if lesson_idx in (1, 3) else 50
        title = lesson["title"]
        md = f"""# {title}

> **Цел на урока:** {module['goal']} Работи единствено с изходен код, двоични файлове и услуги, за които имаш изрично право на анализ.

## Теория и механизъм

{lesson['explanation']}

Добрият reverse engineering отделя три категории: **наблюдение** (кои байтове, адреси или системни операции са видени), **хипотеза** (какво предполага човекът или инструментът) и **валидиране** (кои независими факти потвърждават извод). Влияние имат компилаторът, оптимизацията, архитектурата и ABI. Не наричай декомпилирания псевдокод оригинален изходен код.

## Контролиран учебен пример

~~~text
{lesson['example']}
~~~

Този пример се изпълнява само в собствена временна лаборатория. Проверявай синтаксиса и версията на инструментите. Не използвай непознати файлове, външни сървъри, реални акаунти или production данни.

## Практическа лаборатория

{lesson['lab']}

### Стъпки за изпълнение

1. Подготви фиктивен безопасен вход и фиксирай версията на инструмента.
2. Запиши очакваното поведение и поне една алтернативна хипотеза.
3. Изпълни локално упражнението, като записваш командите и грешките.
4. Повтори с граничен случай и с контролирано повреден вход.
5. Сравни резултата с изходния код, спецификация или независим parser.

## Приемателни критерии

{lesson['evidence']}

Предай таблица с минимум **три случая** (валиден, граничен, отхвърлен), SHA256 на собствената учебна програма, точни аргументи, очакван и реален резултат. Ако инструментът се провали, това също е наблюдение с причина, а не повод да измислиш успешен резултат.

## Типични грешки

- **File offset и виртуален адрес не са едно и също.** Ако сравняваш адреси, отчети базов адрес и ASLR.
- **Низ или импорт не доказва извършено действие.** За динамично твърдение се изисква trace или изпълнен тест.
- **Оптимизирана функция може да няма същите граници и имена.** Проверявай CFG и calling convention.
- **Не разширявай обхвата без разрешение.** Не заобикаляй чужд DRM, лицензни проверки, античийт или защитни механизми.

## Самопроверка и мини отчет

Отговори писмено: Какво беше първоначалното предположение? Кое доказателство го подкрепи или опроверга? Има ли второ независимо потвърждение? Кой тест би се провалил, ако предположението е грешно?

**Ориентировъчно време:** {duration} минути с включена лабораторна работа, измерване, документация и самопроверка.
"""
        (out / f"m{module_idx}-l{lesson_idx}.md").write_text(md, encoding="utf-8", newline="\n")
        units.append([title, duration, "l"])
        details.append({"s": lesson["explanation"],
                        "k": [module["goal"], lesson["evidence"], "Анализирай само разрешени учебни образци."],
                        "t": lesson["lab"]})
    questions = []
    for qi, (question, answers) in enumerate(module["questions"]):
        correct_index = (module_idx + qi) % 4
        options = answers.copy()
        options.insert(correct_index, options.pop(0))
        questions.append([question, options, correct_index])
    quiz_name = "Тест: " + module["title"]
    units.append([quiz_name, 25, "q"])
    details.append({"s": "Провери разбирането на теорията и способността да доказваш изводи.",
                    "k": [module["goal"]], "z": questions})
    (out / f"m{module_idx}-l5.md").write_text(
        f"# {quiz_name}\n\n## Цел\n\n{module['goal']}\n\n"
        "Отговори на трите въпроса в интерактивната част на урока. "
        "Обясни защо останалите възможности са неправилни и посочи собствен тест.\n"
        "\n## Практическа самопроверка\n\n"
        "Представи едно грешно предположение и данни, които го опровергават. "
        "Посочи версия на инструментите и границите на достоверността.\n",
        encoding="utf-8", newline="\n")
    if module_idx == 18:
        title = "Финален проект II: независим сравнителен анализ на собствени бинарни файлове"
        units.append([title, 600, "p"])
        details.append({"s": "Разшири първия финален проект с два build варианта, независими проверки и възстановяване на собствен формат.",
                        "k": ["Без чужди търговски образци, DRM или заобикаляне на защити.",
                              "Предай 20 регресионни теста, версия на компилатора и анализ на собствен C/Rust код."],
                        "t": "Сравни optimized и debug builds и защити изводите срещу изходния код."})
        (out / "m18-l6.md").write_text(
            "# " + title + "\n\n"
            "## Задание\n\nНапиши собствена малка програма с три или повече функции, "
            "собствен мини файлов формат и обработка на гранични входове. Компилирай я "
            "в debug и optimized варианти и запази сборките с SHA256. Ако имаш cross compiler, "
            "добави още една архитектура, но не е задължително. Не използвай чужди лицензни "
            "или защитени бинарни файлове.\n\n"
            "## Етапи и доказателства\n\n"
            "1. Измери версия, флагове, ABI и checksum за двете компилации.\n"
            "2. Опиши ELF/PE/Mach-O/WASM хедърите само когато съответният формат е наличен.\n"
            "3. Документирай поне четири функции, CFG, xrefs и всички предположения за типове.\n"
            "4. Сравни псевдокода с изходния код и посочи поне две грешни догадки.\n"
            "5. Напиши независим parser за собствения бинарен формат, с проверка на границите.\n"
            "6. Изпълни нормален, граничен и повреден вход в изолирана среда.\n"
            "7. Добави поне двадесет регресионни теста и кратък доклад за ограниченията.\n\n"
            "## Рубрика: 100 точки\n\n"
            "| Критерий | Точки |\n|---|---:|\n"
            "| Легитимен произход и безопасност | 10 |\n"
            "| Формати, адреси и ABI | 20 |\n"
            "| Възстановени функции и доказателства | 20 |\n"
            "| Динамична проверка | 15 |\n"
            "| Регресионни тестове | 15 |\n"
            "| Възпроизводима документация | 15 |\n"
            "| Защита на решенията | 5 |\n\n"
            "**Праг:** 80/100 и всички критични тестове. "
            "Резултатът не е независимо призната квалификация или сертификат.\n",
            encoding="utf-8", newline="\n")
    course.append({"t": module["title"], "goal": module["goal"], "l": units})
    content.append(details)
    summary.append({"index": module_idx, "name": module["title"], "units": len(units),
                    "minutes": sum(unit[1] for unit in units)})

assert sum(len(m["l"]) for m in course) == 73
(root / "src/courses/reverseEngineeringExpansion.ts").write_text(
    'import type { Module } from "../courses";\n'
    'export const reverseEngineeringExpansionModules: Module[] = ' +
    json.dumps(course, ensure_ascii=False, indent=2) + ';\n',
    encoding="utf-8", newline="\n")
(root / "src/content/reverseEngineeringExpansion.ts").write_text(
    'import type { Content } from "./types";\n'
    'export const reverseEngineeringExpansionContent: Content[][] = ' +
    json.dumps(content, ensure_ascii=False, indent=2) + ';\n',
    encoding="utf-8", newline="\n")
(root / "docs/reverse-engineering-expansion.json").write_text(
    json.dumps({"slug":"reverse-engineering", "existing_modules":7, "existing_lessons":35,
        "new_modules":len(course), "new_units":73, "new_quizzes":12,
        "new_questions":36, "new_projects":1,
        "new_minutes":sum(m["minutes"] for m in summary), "modules":summary
    }, ensure_ascii=False, indent=2) + "\n", encoding="utf-8", newline="\n")
print("CREATED",len(course),"new modules;",sum(len(m["l"]) for m in course),
      "new lessons;",sum(m["minutes"] for m in summary),"minutes")
