#!/usr/bin/env python3
"""Build original Bulgarian ethical-hacking curriculum from reviewed structured sources.

Safety: every exercise is about owned assets, purpose-built local fixtures or
publicly authorized training labs. No external scan, no live credential testing,
no persistence, no bypass of third-party protections and no exploit delivery.
"""
from pathlib import Path
import json
from collections import Counter

ROOT=Path(__file__).resolve().parents[1]
SRC=ROOT/"curriculum"/"ethical-hacking"
SLUG="etichno-hakerstvo-kibersigurnost"
files=sorted(SRC.glob("modules-*.txt"))
assert len(files)==4,files
modules=[]
current=None
lesson_titles=set()
for file in files:
    for number,line in enumerate(file.read_text(encoding="utf-8").splitlines(),1):
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        row=[s.strip() for s in line.split("|")]
        if row[0]=="MODULE":
            assert len(row)==5, (file,number,row)
            title,goal,tool,source=row[1:]
            assert len(title)>=10 and len(goal)>=80 and len(tool)>=3 and source.startswith("https://"),(file,number,row)
            current={"title":title,"goal":goal,"tool":tool,"source":source,"lessons":[],"quiz":[]}
            modules.append(current)
        elif row[0]=="LESSON":
            assert current is not None and len(row)==7,(file,number,len(row))
            title,concept,lab,evidence,pitfall,example=row[1:]
            assert title not in lesson_titles,("Duplicate title",title)
            lesson_titles.add(title)
            assert all(len(s)>=v for s,v in zip(row[1:],[12,140,130,90,55,22])),(file,number,title,[len(s) for s in row[1:]])
            current["lessons"].append({"title":title,"concept":concept,"lab":lab,
                                       "evidence":evidence,"pitfall":pitfall,"example":example})
        elif row[0]=="QUIZ":
            assert current is not None and len(row)==6,(file,number,row)
            question,correct,a,b,c=row[1:]
            assert len(question)>=18 and len(correct)>=12 and len(set([correct,a,b,c]))==4,(file,number,row)
            current["quiz"].append({"question":question,"correct":correct,"distractors":[a,b,c]})
        else: raise ValueError(f"{file}:{number}: unknown record {row[0]}")
assert len(modules)==18, len(modules)
assert len(lesson_titles)==108
for i,m in enumerate(modules):
    assert len(m["lessons"])==6 and len(m["quiz"])==3,(i,len(m["lessons"]),len(m["quiz"]))
outdir=ROOT/"lessons"/SLUG
outdir.mkdir(parents=True,exist_ok=True)
module_course=[]
module_content=[]
manifest=[]
all_minutes=0
for mi,m in enumerate(modules):
    units=[]
    details=[]
    for li,unit in enumerate(m["lessons"]):
        title=unit["title"]
        minutes=75 if li%3==0 else (65 if li%3==1 else 70)
        module_goal=m["goal"]
        txt=f"""# {title}

> **Област:** {m['title']}. **Цел:** {module_goal}

## Основни понятия и контекст

{unit['concept']}

Обсъжданият механизъм се разглежда от две страни: как може да възникне технически проблем и как екипът може да го **открие, обясни и предотврати**. Самото наличие на инструмент или подозрителна индикация не е доказателство за уязвимост. За всяка констатация уточни каква е границата на доверие и кое наблюдение би опровергало първоначалната хипотеза.

## Инструмент и учебна среда

**Основен инструмент за раздела:** {m['tool']}. Справочник: {m['source']}

Използвай само собствени файлове, фиктивни потребители, loopback адреси или лаборатория с изрично разрешен обхват. Препоръчва се непривилегирован потребител, временна директория и snapshot. Не приемай, че инструмент, предназначен за тестове, сам по себе си прави всеки тест разрешен.

## Учебен пример за анализ

~~~text
{unit['example']}
~~~

Това е **илюстрация за защитно тестване**, не команда за прилагане към произволен външен адрес. Ако инструментът не е инсталиран, изгради еквивалентния резултат от предоставени фиктивни данни, отбележи, че реален инструментален тест не е изпълнен, и обясни как би го валидирал.

## Практическа лаборатория

{unit['lab']}

**Метод за работа:**
1. Запиши задачата, разрешения учебен обект и очаквания изход преди експеримента.
2. Подготви детерминистични входни данни; фиксирай версията на приложението и инструмента.
3. Изпълни експеримента само в разрешената изолирана среда и съхрани лог без реални секрети.
4. Повтори с граничен случай и невалиден вход или очакван отказ.
5. Сравни резултата с документация, исходен код на собствения пример или независим тест.

## Критерии за приемане

{unit['evidence']}

Предай минимален набор от доказателства: вход, конфигурация, очаквано/реално поведение, кратък извод, приложена корекция или обяснение на безопасния контрол и regression тест. Отличавай реално изпълнен тест от симулация или четене на документация.

## Честа грешка и как се поправя

{unit['pitfall']}

Прегледай дали изводът е ограничен до действително видяното, дали не преувеличава чувствителността на инструмента и дали минимизирането на данните пази личните данни на участниците.

## Самопроверка

- Кой конкретен факт от примера потвърждава основната хипотеза за **{title.lower()}**?
- Какво е граничното условие, при което очакваш отказ, а не успешно действие?
- Кое е минималното защитно изменение, което би предотвратило повторение на проблема?
- Можеш ли да повториш същия резултат с фиксирани версии и без никакъв достъп до чужд сървър?

## Източници и следващо упражнение

Свери понятията с официалната документация на използвания инструмент: {m['source']}. Не копирай целия чужд наръчник, а приложи определенията към своята контролирана лаборатория. Отдели фактите от предположенията в кратък запис за портфолиото си.

**Планирана продължителност:** {minutes} минути (теория, лаборатория, тестове и отчет); това е оценка, а не измерено време от реални курсисти.
"""
        (outdir/f"m{mi}-l{li}.md").write_text(txt,encoding="utf-8",newline="\n")
        units.append([title,minutes,"l"])
        details.append({"s":unit["concept"],"k":[module_goal,unit["evidence"],unit["pitfall"]],
                        "t":unit["lab"]})
    qi=6
    qrows=[]
    for k,q in enumerate(m["quiz"]):
        right=(mi+k)%4
        options=q["distractors"].copy()
        options.insert(right,q["correct"])
        qrows.append([q["question"],options,right])
    quiz_name="Контролен тест: "+m["title"]
    units.append([quiz_name,30,"q"])
    details.append({"s":"Интерактивен контрол на понятия, приложими граници и защитни мерки по темата.",
                    "k":[module_goal],"z":qrows})
    qtext="# "+quiz_name+"\n\n## Инструкции\n\n"+module_goal+"\n\n"
    qtext+="Отговори на трите въпроса в интерактивната част на урока. За всеки въпрос обясни защо останалите три отговора са неверни. За професионална обратна връзка провери твърденията с конкретен експеримент върху собствен образец.\n\n"
    qtext+="## Отворени въпроси\n\n1. Посочи защитен контрол и негов regression тест.\n2. Дай пример за невярно положителна находка.\n3. Опиши какво би направил при липса на изрично разрешение за тест.\n\nТози кратък тест не е независимо акредитирано оценяване.\n"
    (outdir/f"m{mi}-l6.md").write_text(qtext,encoding="utf-8",newline="\n")
    if mi in (8,17):
        name=("Междинен проект: сигурна лаборатория и пълен технически отчет" if mi==8 else
              "Финален проект: разрешен киберодит, защита, откриване и повторна проверка")
        time=300 if mi==8 else 600
        units.append([name,time,"p"])
        details.append({"s":"Провери собствена изолирана лаборатория и състави професионален защитен технически отчет с доказателства.",
                        "k":["Изрични разрешения и без външни цели","Изпълними regression тестове и 100-точкова рубрика"],
                        "t":"Предай репо с безопасни fixtures, логове без секрети, findings, patch и сравнение преди/след."})
        project=f"""# {name}

## Цел

Изгради **само собствена локална учебна система** с приложение, API, минимална база данни и синтетични логове. Тестовата система може да бъде авторски Python HTTP server на 127.0.0.1; тя не трябва да слуша на публични интерфейси и не трябва да има реални акаунти или данни. Ако използваш външна OWASP лаборатория, спазвай стриктно условията ѝ.

## Етапи

1. **Мандат и граници:** напиши scope.md с автор, разрешени директории, loopback адреси, период на работа, stop criteria и контакти при неуспех.
2. **Архитектура:** data-flow diagram, inventory със собствени компоненти, доверителни граници и профил на заплахите.
3. **Базово състояние:** създай hash manifest, запиши версиите и за всеки инструмент обозначи наличен, симулиран или неизползван.
4. **Контролирана проверка:** прегледай конфигурация, security headers, role matrix, input validation и логове, като приложиш по едно доказателство за всеки тест.
5. **Поправки:** добави поне три defensive контроли, документирай очаквания ефект и провери, че няма regression за валидните потребители.
6. **Автоматизация:** напиши поне 20 теста за положителни, отрицателни и гранични случаи без външни HTTP цели.
7. **Отчет:** threat model, приоритизиран risk register, evidence index, ограничения, остатъчен риск и reproducible build.
8. **Защита:** друг човек възпроизвежда минимум пет твърдения само по README и артефактите без да използва твоите лични пароли.

## Рубрика: 100 точки

| Показател | Точки |
|---|---:|
| Разрешение, изолация, етика и защита на лични данни | 15 |
| Пълнота на инвентара, карта на данните и trust boundaries | 15 |
| Качество на тестове, логове и повторяеми доказателства | 25 |
| Реални защитни поправки и регресии | 20 |
| Приоритизация на рискове и комуникация | 10 |
| Достъпност, документация и независима възпроизводимост | 15 |

**Праг:** минимум 85/100 при нула критични нарушения на обхвата. Учебното удостоверение не е сертификат за професионална квалификация или разрешение за penetration tests.
"""
        (outdir/f"m{mi}-l7.md").write_text(project,encoding="utf-8",newline="\n")
    module_course.append({"t":m["title"],"goal":m["goal"],"l":units})
    module_content.append(details)
    time_minutes=sum(v[1] for v in units)
    manifest.append({"index":mi,"name":m["title"],"units":len(units),"minutes":time_minutes,
                     "resource":m["source"],"tool":m["tool"]})
    all_minutes+=time_minutes
assert sum(len(m["l"]) for m in module_course)==128
(ROOT/"src"/"courses"/"ethicalHacking.ts").write_text(
    'import type { Course } from "../courses";\n'
    'export const ethicalHacking: Course = '+json.dumps({
       "slug":SLUG,
       "name":"Етично хакерство и киберсигурност: професионална академия",
       "cat":"Софтуер",
       "level":"Начинаещи → напреднали (само разрешени лаборатории)",
       "summary":"18 модула и 128 практически учебни единици: Linux, мрежи, Wireshark, Nmap, Burp Suite, OWASP ZAP, безопасни уеб и API тестове, cloud, digital forensics, SIEM, SOC и два проекта. Подробен каталог на инструменти; всички тестове са само върху собствена или изрично разрешена учебна инфраструктура.",
       "outcomes":[
         "Изграждаш възпроизводима законна лаборатория с изолирани VM, контейнери и разрешени цели.",
         "Четеш мрежов трафик, системни и приложни логове и анализираш защити и пропуски.",
         "Използваш защитно специализирани инструменти и интерпретираш резултатите без фалшиви заключения.",
         "Валидираш authentication, authorization, TLS, API и cloud конфигурация със собствени фикстури.",
         "Пишеш защитни поправки, регресионни тестове, incident timeline и професионален доклад."
       ],
       "prereq":["Основи на компютърни мрежи и HTTP","Базов терминал и файлове в Linux или Windows","Python или JavaScript за автоматизиране на упражненията","Изрично разрешение за всички тестови системи"],
       "tools":["Linux/WSL2","VirtualBox или Hyper-V","Docker/Podman","Wireshark","tcpdump/tshark",
         "Nmap (само 127.0.0.1 и разрешена лаборатория)","Burp Suite Community","OWASP ZAP","mitmproxy",
         "curl/HTTPie","Python 3","OpenSSL","Git","Ghidra","YARA","Sigma","Zeek","Suricata",
         "Wazuh","Semgrep","CodeQL","Gitleaks","Trivy","Syft/Grype","Lynis",
         "OWASP Juice Shop/WebGoat (само изолирани)"],
       "modules":module_course
    },ensure_ascii=False,indent=2)+';\n',encoding="utf-8",newline="\n")
(ROOT/"src"/"content"/"ethicalHacking.ts").write_text(
    'import type { Content } from "./types";\n'
    'export const ethicalHackingContent: Content[][] = '+
    json.dumps(module_content,ensure_ascii=False,indent=2)+';\n',encoding="utf-8",newline="\n")
(ROOT/"docs"/"ethical-hacking-curriculum.json").write_text(
    json.dumps({"slug":SLUG,"modules":18,"practice_lessons":108,"quizzes":18,
               "questions":54,"projects":2,"units":128,"minutes":all_minutes,
               "status":"first-edition-not-independently-reviewed","outline":manifest},
               ensure_ascii=False,indent=2)+"\n",encoding="utf-8",newline="\n")
print("CREATED",len(modules),"modules,",sum(len(m["l"]) for m in module_course),"units,",all_minutes,"minutes")
