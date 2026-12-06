#!/usr/bin/env python3
"""Integrate authored P1 courses as first-edition active curricula, keeping P2 planned."""
import json,re
from pathlib import Path
root=Path(__file__).resolve().parents[1]
items=json.loads((root/"docs"/"p1-learning-evidence.json").read_text(encoding="utf-8"))
assert len(items)==7 and sum(c["units"] for c in items)==154
def change(path,needle,replacement):
    file=root/path
    src=file.read_text(encoding="utf-8")
    assert src.count(needle)==1,(str(path),src.count(needle),needle[:100])
    file.write_text(src.replace(needle,replacement,1),encoding="utf-8",newline="\n")

change("src/courses.ts",'import { webSecurity } from "./courses/webSecurity";',
       'import { webSecurity } from "./courses/webSecurity";\n'+"\n".join(f'import {{ {c["variable"]} }} from "./courses/{c["variable"]}";' for c in items))
change("src/courses.ts","  webSecurity,\n];",
       "  webSecurity,\n"+"\n".join(f'  {c["variable"]},' for c in items)+"\n];")
change("src/content/index.ts",'import { webSecurityContent } from "./webSecurity";',
       'import { webSecurityContent } from "./webSecurity";\n'+"\n".join(f'import {{ {c["variable"]}Content }} from "./{c["variable"]}";' for c in items))
change("src/content/index.ts",'  "web-application-security": webSecurityContent,',
       '  "web-application-security": webSecurityContent,\n'+"\n".join(f'  "{c["slug"]}": {c["variable"]}Content,' for c in items))

app=root/"src"/"App.tsx"
s=app.read_text(encoding="utf-8")
def replace(old,new):
    global s
    assert s.count(old)==1,("app",old[:90],s.count(old))
    s=s.replace(old,new,1)
for anchor,added in [
    ('"zapisi-ot-strimove"',['creative-coding-audio-midi']),
    ('"ii-modeli-destilaciya-kvantizaciya"',['machine-learning-engineering','rag-agent-evaluation']),
    ('"kompyutarni-mrezhi"',['diskretna-matematika-programisti','operating-systems-praktika']),
    ('"asembler-x86-arm"',['operating-systems-praktika']),
    ('"react-typescript-production"',['docker-cicd-cloud-native','data-engineering-pipelines']),
]:
    replace(anchor+'],',anchor+", "+", ".join('"'+x+'"' for x in added)+'],')
replace('import { plannedAcademicCourses, plannedSpecializations } from "./academic-roadmap";',
        'import { availableAcademicCourses, plannedSpecializations } from "./academic-roadmap";')
replace('P1 / P2 · ROADMAP','P1 · COURSES / P2 · ROADMAP')
replace('tr("Следващи академични курсове")','tr("P1: Академични основи")')
replace('tr("Тези курсове са планирани. Не са достъпни за обучение, докато не бъдат подготвени и проверени.")',
        'tr("Седемте P1 курса имат уроци и проекти. Това са първи редакции на български, които предстои да преминат независима рецензия.")')
replace("{plannedAcademicCourses.map((course) => (","{availableAcademicCourses.map((course) => (")
replace('<article key={course.title} className="card reveal flex flex-col gap-3 p-5">',
        '<a key={course.slug} href={"#/kurs/" + course.slug} className="card reveal group flex flex-col gap-3 p-5 hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">')
replace('P1 · {tr("Планиран")}','P1 · {tr("Достъпен курс")}')
replace('              <p className="mt-auto text-xs text-mute">{course.hours}</p>\n            </article>',
        '              <p className="mt-auto text-xs text-mute">{course.hours}</p>\n            </a>')
app.write_text(s,encoding="utf-8",newline="\n")

road=root/"src"/"academic-roadmap.ts"
s=road.read_text(encoding="utf-8")
pivot='export const plannedSpecializations = '
assert s.count(pivot)==1 and "plannedAcademicCourses" in s
p2=s[s.index(pivot):]
p1=[{"phase":"P1","slug":c["slug"],"title":c["title"],"hours":f'{c["minutes"]//60} ч {c["minutes"]%60} мин',"status":"first-edition"} for c in items]
road.write_text('/** Active P1 first-edition courses; separate from P2 plans. */\nexport const availableAcademicCourses = '+json.dumps(p1,ensure_ascii=False,indent=2)+' as const;\n'+p2,encoding="utf-8",newline="\n")

i18n=root/"src"/"i18n.ts"
s=i18n.read_text(encoding="utf-8")
m=re.search(r'(const dictionary:[^\n]+ = )(\{[\s\S]*?\})(;\nfunction valid)',s)
assert m
d=json.loads(m.group(2))
for k,v in {
"P1: Академични основи":{"en":"P1: Academic foundations","ru":"P1: Академические основы","es":"P1: Fundamentos académicos"},
"Седемте P1 курса имат уроци и проекти. Това са първи редакции на български, които предстои да преминат независима рецензия.":{"en":"The seven P1 courses now offer lessons and projects. They are first Bulgarian editions awaiting independent review.","ru":"Семь курсов P1 уже содержат уроки и проекты. Это первые болгарские редакции, ожидающие независимой проверки.","es":"Los siete cursos P1 ya incluyen lecciones y proyectos. Son primeras ediciones en búlgaro pendientes de revisión independiente."},
"Достъпен курс":{"en":"Available course","ru":"Доступный курс","es":"Curso disponible"}
}.items():
    assert k not in d
    d[k]=v
i18n.write_text(s[:m.start()]+m.group(1)+json.dumps(d,ensure_ascii=False,indent=2)+m.group(3)+s[m.end():],encoding="utf-8",newline="\n")

readme=root/"README.md"
s=readme.read_text(encoding="utf-8")
assert s.count("🎓_34_КУРСА")==1 and s.count("| **34** | **06**")==1
s=s.replace("🎓_34_КУРСА","🎓_41_КУРСА").replace("| **34** | **06**","| **41** | **06**")
s=s.replace("34 реални курса","41 реални курса").replace("614 пълни Markdown урока","768 пълни Markdown урока")
needle="**Нов учебен фундамент:** пет P0 курса по Git/testing, SQL, мрежи, уеб сигурност и React + TypeScript."
assert s.count(needle)==1
s=s.replace(needle,needle+" **Седем P1 курса** добавят дискретна математика, OS, cloud-native, ML, RAG, Data Engineering и аудио-визуално програмиране.")
marker="## 🌍 Академия без езикови бариери пред интерфейса"
assert s.count(marker)==1
s=s.replace(marker,"**Важно:** P1 са първи учебни редакции. Проверената компилация и тестовете не заместват независима педагогическа рецензия. [P1 лаборатории](labs/p1/README.md).\n\n"+marker)
readme.write_text(s,encoding="utf-8",newline="\n")
svg=root/"assets"/"dyraxium-readme-hero.svg"
s=svg.read_text(encoding="utf-8")
assert s.count("34 КУРСА")==1
svg.write_text(s.replace("34 КУРСА","41 КУРСА"),encoding="utf-8",newline="\n")

road=root/"docs"/"curriculum-next-stages.md"
s=road.read_text(encoding="utf-8")
s=s.replace("# DYRAXIUM: P1 и P2 — следващо академично разширяване","# DYRAXIUM: P1 курсове и P2 специализации")
s=s.replace("**Статус: ПЛАН.** Тези курсове **не са публикувани като готови учебни програми**. Първо се приемат P0 фундаментите с независимо редакторско оценяване, проверими лаборатории, локален build и accessibility QA.",
"""**P1 е достъпен като първа учебна редакция на български с интерактивни тестове, задания и финални проекти.** Независимата педагогическа и експертна рецензия и пълните преводи предстоят. **P2 остава само план.**""")
s=s.replace("## P1: Седем академични курса","## P1: седем достъпни първи редакции")
details="\n## Доказателства за P1 интеграцията\n\n"
for item in items:
    details+=f"- [{item['title']}](https://shkola.dyrakarmy.eu/#/kurs/{item['slug']}): 6 модула, 22 учебни единици, {item['minutes']//60} ч {item['minutes']%60} мин, 3 теста и проект.\n"
details+="\n[Лабораторни задачи](../labs/p1/README.md) · [Машинно проверим отчет](p1-learning-evidence.json)\n\n"
marker="## P2: Специализации по пътеки"
assert s.count(marker)==1
s=s.replace(marker,details+marker)
road.write_text(s.rstrip()+"\n",encoding="utf-8",newline="\n")

wf=root/".github"/"workflows"/"check-language-packs.yml"
s=wf.read_text(encoding="utf-8")
needle="      - name: Build standalone offline school"
assert s.count(needle)==1
s=s.replace(needle,"""      - name: Validate P1 catalog and lesson corpus
        run: node scripts/check-p1-curriculum.mjs
      - name: Execute P1 reference labs
        run: |
          python3 -m unittest discover -s labs/p1 -p 'test_*.py' -v
          node --test labs/p1/*.test.mjs
"""+needle)
wf.write_text(s,encoding="utf-8",newline="\n")
print("INTEGRATED",len(items),"P1 COURSES")
