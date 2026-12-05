#!/usr/bin/env python3
"""Build the five P0 professional courses from reviewable UTF-8 outline files.

Format:
  META|slug|name|category|level|summary
  PREREQ|... ; ...
  TOOLS|... ; ...
  OUTCOMES|... ; ...
  MODULE|heading|outcome
  LESSON|title|explanation|lab|acceptance|example or command
  QUIZ|question|correct answer|wrong answer|wrong answer|wrong answer
  PROJECT|title|specification|verification|example

QUIZ lines are attached after every second module. PROJECT is placed in the
last module; all costs include practice and independent project work.
"""
import json
from pathlib import Path
import re
from collections import Counter

root=Path(__file__).resolve().parents[1]
src=root/"curriculum"/"p0"
files=sorted(src.glob("*.txt"))
expected={
 "git-testing-workflow":("Програмиране",25,30,65),
 "sql-dizayn-bazi-danni":("Уеб и игри",25,35,70),
 "kompyutarni-mrezhi":("Програмиране",30,40,75),
 "web-application-security":("Уеб и игри",30,40,75),
 "react-typescript-production":("Уеб и игри",35,45,85),
}
assert len(files)==5,(len(files),files)
manifest=[]
for f in files:
    info={"modules":[],"prereq":[],"tools":[],"outcomes":[]}
    current=None
    for line_no,line in enumerate(f.read_text(encoding="utf-8").splitlines(),1):
        line=line.strip()
        if not line or line.startswith("#"): continue
        parts=[x.strip() for x in line.split("|",5)]
        cmd=parts[0]
        if cmd=="META":
            assert len(parts)==6,(f,line_no,"META")
            _,slug,name,cat,level,summary=parts
            info.update(slug=slug,name=name,cat=cat,level=level,summary=summary)
        elif cmd in ("PREREQ","TOOLS","OUTCOMES"):
            assert len(parts)==2,(f,line_no,cmd)
            info[cmd.lower()]=[v.strip() for v in parts[1].split(";") if v.strip()]
        elif cmd=="MODULE":
            assert len(parts)==3,(f,line_no,"MODULE")
            current={"t":parts[1],"goal":parts[2],"lessons":[],"quiz":[]}
            info["modules"].append(current)
        elif cmd=="LESSON":
            assert current is not None and len(parts)==6,(f,line_no,"LESSON",len(parts))
            title,concept,lab,verify,example=parts[1:]
            assert all(len(x)>30 for x in (concept,lab,verify)),(f,line_no,"need detailed text")
            current["lessons"].append({"title":title,"concept":concept,"lab":lab,"verify":verify,"example":example})
        elif cmd=="QUIZ":
            assert current is not None and len(parts)==6,(f,line_no,"QUIZ",len(parts))
            current["quiz"].append({"q":parts[1],"answers":parts[2:]})
        elif cmd=="PROJECT":
            assert len(parts)==5,(f,line_no,"PROJECT",len(parts))
            info["project"]={"title":parts[1],"concept":parts[2],"lab":parts[3],"example":parts[4]}
        else: raise ValueError(f"{f}:{line_no}: {cmd}")
    slug=info["slug"]
    assert slug in expected and f.stem==slug,(f,slug)
    assert info["cat"]==expected[slug][0],slug
    assert len(info["modules"])==6,(slug,len(info["modules"]))
    assert all(3<=len(m["lessons"])<=5 for m in info["modules"]),(slug,[len(m["lessons"]) for m in info["modules"]])
    assert len(info["outcomes"])>=3 and len(info["prereq"])>=1 and len(info["tools"])>=2
    assert sum(len(m["quiz"]) for m in info["modules"])>=9
    assert "project" in info
    manifest.append(info)

def pretty(x): return json.dumps(x,ensure_ascii=False,indent=2)

course_imports=[]
content_imports=[]
course_entries=[]
content_entries=[]
curriculum_stats=[]
for info in manifest:
    slug=info["slug"]
    cat,hmin,hmax,lesson_min=expected[slug]
    variable={
      "git-testing-workflow":"gitWorkflow",
      "sql-dizayn-bazi-danni":"sqlDatabases",
      "kompyutarni-mrezhi":"computerNetworks",
      "web-application-security":"webSecurity",
      "react-typescript-production":"reactProduction",
    }[slug]
    mods=[];content=[]
    outfolder=root/"lessons"/slug
    outfolder.mkdir(parents=True,exist_ok=True)
    total=0;lessons=0;quizzes=0;projects=0
    for mi,m in enumerate(info["modules"]):
        lesson_rows=[];short_rows=[]
        for li,l in enumerate(m["lessons"]):
            title=l["title"]
            minutes=lesson_min
            lesson_rows.append([title,minutes,"l"])
            total+=minutes;lessons+=1
            short_rows.append({"s":l["concept"],"k":[m["goal"],l["verify"]],"t":l["lab"]})
            # A consistent rigorous pedagogical frame; the specifics are authored per lesson.
            text=(f"# {title}\n\n"
                f"## Цел и критерий за усвояване\n\n{m['goal']} След тази сесия трябва да можеш да "
                f"покажеш резултат с реален артефакт, да обясниш решението си и да посочиш ограничение. "
                f"Планирана натовареност: **{minutes} минути**, включващи четене, изпълнение, "
                f"отстраняване на грешки и независима самопроверка.\n\n"
                f"## Механизъм и ключови понятия\n\n{l['concept']}\n\n"
                f"За да провериш, че разбираш темата, първо запиши собствена прогноза: "
                f"какво трябва да се случи, какъв резултат е коректен и кое условие би го променило. "
                f"Не приемай успешно стартиране като доказателство за правилно поведение.\n\n"
                f"## Минимален пример\n\n"
                f"Работи с локален учебен проект и без реални потребителски данни. "
                f"Запиши командата или фрагмента, разясни входа и очаквания изход.\n\n"
                f"~~~text\n{l['example']}\n~~~\n\n"
                f"## Практическа лаборатория\n\n{l['lab']}\n\n"
                f"## Проверка и гранични случаи\n\n{l['verify']}\n\n"
                f"Проверявай поне **нормален случай**, **граничен случай** и **очакван отказ**. "
                f"Ако упражнението изисква външен инструмент, запиши версията му и "
                f"повтори теста на чиста локална среда. Документирай какво си наблюдавал, "
                f"а не само какво си очаквал.\n\n"
                f"## Разширение\n\n"
                f"Промени един входен параметър или едно предположение и повтори опита. "
                f"Сравни резултатите в кратък журнал с три колони: хипотеза, наблюдение и "
                f"обяснение. След това свържи изводите с целта на модула.\n\n"
                f"## Самопроверка\n\n"
                f"- Мога да обясня поне два избора и един компромис.\n"
                f"- Имам възпроизводим резултат или изпълнима проверка.\n"
                f"- Мога да кажа кога този подход **не** е подходящ.\n")
            if slug=="web-application-security":
                text += ("\n> **Етична лаборатория:** работи само с локални приложения, "
                  "създадени за упражнението, или умишлено уязвими тестови цели, "
                  "за които имаш изрично разрешение. Не сканирай и не тествай чужди системи.\n")
            (outfolder/f"m{mi}-l{li}.md").write_text(text,encoding="utf-8")
        if m["quiz"]:
            assert len(m["quiz"])>=3
            qidx=len(lesson_rows)
            q=[]
            for n,x in enumerate(m["quiz"]):
                # Prevent a pattern where the first option is always correct.
                shift=(mi*3+n+1)%4
                answers=x["answers"]
                options=answers[-shift:]+answers[:-shift] if shift else answers[:]
                q.append((x["q"],options,shift))
            lesson_rows.append([f"Тест: {m['t']}",40,"q"])
            short_rows.append({"s":"Самостоятелна проверка на основните понятия от модула.","k":[m["goal"]],"z":q})
            total+=40;lessons+=1;quizzes+=1
            md=(f"# Тест: {m['t']}\n\n## Цел и критерий за усвояване\n\n"
              f"{m['goal']} Разреши интерактивния тест под урока, след това обясни с "
              f"думи **защо** грешните варианти са грешни.\n\n## Критерии за самопроверка\n\n"
              f"Върни се към темите, на които си отговорил грешно, и реши по един нов пример. "
              f"При първо преминаване не ползвай бележките. Всички примери са локални.\n")
            (outfolder/f"m{mi}-l{qidx}.md").write_text(md,encoding="utf-8")
        if mi==len(info["modules"])-1:
            p=info["project"]
            pidx=len(lesson_rows)
            cost=260 if slug in ("git-testing-workflow","sql-dizayn-bazi-danni") else (320 if slug=="react-typescript-production" else 300)
            lesson_rows.append([p["title"],cost,"p"])
            short_rows.append({"s":p["concept"],"k":["Финален проект с измерими критерии",p["lab"]],"t":p["lab"]})
            total+=cost;lessons+=1;projects+=1
            md=(f"# {p['title']}\n\n## Цел и критерий за усвояване\n\nЗащити самостоятелно изграден проект чрез изпълним код, тестове и аргументирани решения.\n\n## Обхват и цел\n\n{p['concept']}\n\n"
              f"## Вход и очакван изход\n\n{p['example']}\n\n"
              f"## Задание\n\n{p['lab']}\n\n"
              f"## Рубрика и защита (100 точки)\n\n"
              f"- **Коректност: 30 т.** Видимо изпълнение и измерим резултат.\n"
              f"- **Тестове: 25 т.** Нормални, гранични и отказни случаи; възпроизводимост.\n"
              f"- **Безопасност и устойчивост: 20 т.** Отказ без загуба на данни и контрол на достъпа, където е приложимо.\n"
              f"- **Документация: 15 т.** Команди за стартиране, архитектура и известни ограничения.\n"
              f"- **Самооценка: 10 т.** Поне две алтернативи с аргументирани компромиси.\n\n"
              f"**Приемане:** минимум 80/100 по собствената рубрика плюс всички критични тестове. "
              f"Това не е независимо проверен изпит или държавно призната диплома.\n\n"
              f"## Проверка и гранични случаи\n\nИзпълни демонстрация с поне три различни входа, "
              f"като включиш невалиден вход и документираш грешката и възстановяването. "
              f"Не използвай лични данни, публично достъпни чужди сървъри или чужди профили.\n")
            (outfolder/f"m{mi}-l{pidx}.md").write_text(md,encoding="utf-8")
        mods.append({"t":m["t"],"goal":m["goal"],"l":lesson_rows})
        content.append(short_rows)
    assert hmin*60<=total<=hmax*60,(slug,total,hmin,hmax)
    course={
      "slug":slug,"name":info["name"],"cat":info["cat"],"level":info["level"],
      "summary":info["summary"],
      "outcomes":info["outcomes"],"prereq":info["prereq"],
      "tools":info["tools"],"modules":mods,
    }
    source=root/"src"/"courses"/f"{variable}.ts"
    source.parent.mkdir(parents=True,exist_ok=True)
    source.write_text(f'import type {{ Course }} from "../courses";\nexport const {variable}: Course = '+pretty(course)+";\n",encoding="utf-8")
    csource=root/"src"/"content"/f"{variable}.ts"
    csource.write_text('import type { Content } from "./types";\n'+f"export const {variable}Content: Content[][] = "+pretty(content)+";\n",encoding="utf-8")
    course_imports.append(f'import {{ {variable} }} from "./courses/{variable}";')
    content_imports.append(f'import {{ {variable}Content }} from "./{variable}";')
    course_entries.append(f"  {variable},")
    content_entries.append(f'  "{slug}": {variable}Content,')
    curriculum_stats.append({"slug":slug,"modules":len(mods),"lessons":lessons,"minutes":total,"quizzes":quizzes,"projects":projects})

courses=root/"src"/"courses.ts"
s=courses.read_text(encoding="utf-8")
needle='import { algorithms } from "./courses/algorithms";'
if "import { gitWorkflow }" not in s:
    assert s.count(needle)==1
    s=s.replace(needle,needle+"\n"+"\n".join(course_imports))
    needle="  algorithms,\n];"
    assert s.count(needle)==1
    s=s.replace(needle,"  algorithms,\n"+"\n".join(course_entries)+"\n];")
    courses.write_text(s,encoding="utf-8")

index=root/"src"/"content"/"index.ts"
s=index.read_text(encoding="utf-8")
needle='import { algorithmsContent } from "./algorithms";'
if "import { gitWorkflowContent }" not in s:
    assert s.count(needle)==1
    s=s.replace(needle,needle+"\n"+"\n".join(content_imports))
    needle='  "algoritmi-strukturi-danni": algorithmsContent,'
    assert s.count(needle)==1
    s=s.replace(needle,needle+"\n"+"\n".join(content_entries))
    index.write_text(s,encoding="utf-8")

app=root/"src"/"App.tsx"
s=app.read_text(encoding="utf-8")
for anchor,extra in [
('"algoritmi-strukturi-danni"', '"git-testing-workflow", "kompyutarni-mrezhi"'),
('"igri-js-canvas"', '"sql-dizayn-bazi-danni", "web-application-security", "react-typescript-production"')
]:
    marker=anchor+'],'
    if extra not in s:
        if s.count(marker)!=1: raise AssertionError((anchor,s.count(marker)))
        s=s.replace(marker,anchor+", "+extra+'],',1)
app.write_text(s,encoding="utf-8")

# Static CI gate: ensure content, time budgets, pedagogy and quiz indexes.
test=root/"scripts"/"check-p0-curriculum.mjs"
test.write_text(r"""import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
const expected = {
  "gitWorkflow": [25, 30], "sqlDatabases": [25, 35],
  "computerNetworks": [30, 40], "webSecurity": [30, 40],
  "reactProduction": [35, 45],
};
const parse = path => JSON.parse(readFileSync(path,"utf8").split(" = ")[1].trim().replace(/;$/, ""));
for(const [variable,[min,max]] of Object.entries(expected)){
 const course=parse("src/courses/"+variable+".ts");
 const content=parse("src/content/"+variable+".ts");
 assert.equal(course.modules.length,6);
 assert.equal(content.length,6);
 let duration=0,count=0,quizzes=0,projects=0;
 for(const [mi,module] of course.modules.entries()){
   assert.equal(module.l.length,content[mi].length);
   for(const [li,[title,minutes,type]] of module.l.entries()){
     assert.ok(title&&minutes>0);
     duration+=minutes;count++;
     const text=readFileSync("lessons/"+course.slug+"/m"+mi+"-l"+li+".md","utf8");
     assert.ok(text.includes("## Цел и критерий за усвояване"),title);
     if(type==="q"){
       quizzes++;
       const q=content[mi][li].z;
       assert.ok(q.length>=3);
       for(const [question,options,correct] of q)
         assert.ok(question&&options.length===4&&correct>=0&&correct<4);
     } else if(type==="p") {
       projects++;
       assert.ok(text.includes("## Рубрика и защита"));
     } else {
       assert.ok(text.includes("## Механизъм и ключови понятия"));
       assert.ok(text.includes("## Практическа лаборатория"));
       assert.ok(text.includes("## Проверка и гранични случаи"));
       assert.ok(text.length>900, title);
     }
   }
 }
 assert.equal(readdirSync("lessons/"+course.slug).filter(p=>/^m\d+-l\d+\.md$/.test(p)).length,count);
 assert.ok(duration>=min*60 && duration<=max*60,[course.slug,duration]);
 assert.ok(quizzes>=3&&projects===1,[course.slug,quizzes,projects]);
 assert.ok(readFileSync("src/courses.ts","utf8").includes("  "+variable+","));
 assert.ok(readFileSync("src/content/index.ts","utf8").includes('"'+course.slug+'": '+variable+'Content'));
 assert.ok(readFileSync("src/App.tsx","utf8").includes('"'+course.slug+'"'));
 console.log(course.name,"modules",6,"lessons",count,"minutes",duration,"quizzes",quizzes,"projects",projects);
}
""",encoding="utf-8")
wf=root/".github"/"workflows"/"check-language-packs.yml"
s=wf.read_text(encoding="utf-8")
needle="      - name: Build standalone offline school"
assert needle in s
if "Validate P0 curriculum" not in s:
    s=s.replace(needle,"      - name: Validate P0 curriculum\n        run: node scripts/check-p0-curriculum.mjs\n"+needle)
wf.write_text(s,encoding="utf-8")

report=root/"docs"/"curriculum-roadmap.md"
s=report.read_text(encoding="utf-8")
for item in curriculum_stats:
    label={
     "git-testing-workflow":"P0.2",
     "sql-dizayn-bazi-danni":"P0.3",
     "kompyutarni-mrezhi":"P0.4",
     "web-application-security":"P0.5",
     "react-typescript-production":"P0.6",
    }[item["slug"]]
    parts=s.splitlines()
    for i,line in enumerate(parts):
        if line.startswith("| "+label+" |"):
            cells=line.split("|")
            cells[4]=f" Първа редакция: {item['lessons']} урока, {item['minutes']} мин "
            parts[i]="|".join(cells)
    s="\n".join(parts)+"\n"
if "## Статус на готовност P0.2–P0.6" not in s:
    s += ("\n## Статус на готовност P0.2–P0.6\n\n"
 "Първата редакция е каталог + съдържание + локални лаборатории + тестове + финални проекти. "
 "Часовете включват практика и самостоятелна работа. Всички лаборатории по сигурност "
 "са ограничени до разрешени локални учебни приложения. **Не** се твърди, че уроците "
 "са минали независима педагогическа или професионална рецензия. "
 "Пълни BG/EN/RU/ES преводи на учебните текстове и физически мобилни QA тестове предстоят.\n\n"
 "Източници за авторска проверка: [OWASP Top 10:2025](https://owasp.org/www-project-top-ten/), "
 "[React effects](https://react.dev/learn/you-might-not-need-an-effect), "
 "[PostgreSQL docs](https://www.postgresql.org/docs/current/), "
 "[MDN Security](https://developer.mozilla.org/en-US/docs/Web/Security).\n\n")
report.write_text(s,encoding="utf-8")

(root/"docs"/"p0-delivery-statistics.json").write_text(pretty(curriculum_stats)+"\n",encoding="utf-8")
print("CREATED",pretty(curriculum_stats))
