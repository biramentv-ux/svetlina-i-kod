import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const read = p => readFileSync(p,"utf8");
const manifest = JSON.parse(read("docs/ethical-hacking-curriculum.json"));
const typedJSON = path => {
  const text=read(path);
  const marker=" = ";
  assert.ok(text.includes(marker),"Missing export "+path);
  return JSON.parse(text.slice(text.indexOf(marker)+marker.length).trim().replace(/;$/,""));
};
const course=typedJSON("src/courses/ethicalHacking.ts");
const content=typedJSON("src/content/ethicalHacking.ts");
const slug="etichno-hakerstvo-kibersigurnost";
const src=read("src/courses.ts");
const index=read("src/content/index.ts");
const app=read("src/App.tsx");
const ci=read(".github/workflows/check-language-packs.yml");
assert.equal(manifest.slug,slug);
assert.equal(course.slug,slug);
assert.equal(course.cat,"Софтуер");
assert.equal(manifest.modules,18);
assert.equal(manifest.practice_lessons,108);
assert.equal(manifest.quizzes,18);
assert.equal(manifest.questions,54);
assert.equal(manifest.projects,2);
assert.equal(manifest.units,128);
assert.equal(manifest.minutes,9000);
assert.equal(course.modules.length,18);
assert.equal(content.length,18);
assert.equal(manifest.outline.length,18);
assert.ok(src.includes('import { ethicalHacking } from "./courses/ethicalHacking";'));
assert.ok(src.includes("  ethicalHacking,\n"));
assert.ok(index.includes('"'+slug+'": ethicalHackingContent'));
assert.ok(app.includes('n: "G"') && app.includes('slugs: ["etichno-hakerstvo-kibersigurnost"'));
assert.ok(ci.includes("check-ethical-hacking.mjs"));
assert.ok(ci.includes("labs/ethical-hacking"));
assert.ok(read("README.md").includes("1185 пълни Markdown урока"));
const files=readdirSync("lessons/"+slug).filter(n=>/^m\d+-l\d+\.md$/.test(n));
assert.equal(files.length,128);
let num=0,lessons=0,quizzes=0,projects=0,questions=0,minutes=0;
const seen=new Set();
for(const [mi,mod] of course.modules.entries()){
  const contents=content[mi], count=(mi===8||mi===17)?8:7;
  assert.equal(mod.l.length,count,"Unit count for "+mi);
  assert.equal(contents.length,count);
  assert.ok(mod.goal.length>=80);
  assert.equal(manifest.outline[mi].name,mod.t);
  assert.ok(manifest.outline[mi].resource.startsWith("https://"));
  let actualTime=0;
  for(const [li,unit] of mod.l.entries()){
    const [title,duration,kind]=unit;
    assert.ok(!seen.has(title),"Duplicate title "+title);
    seen.add(title);
    assert.ok(Number.isInteger(duration)&&duration>=30);
    assert.ok(["l","q","p"].includes(kind));
    const md=read("lessons/"+slug+"/m"+mi+"-l"+li+".md");
    assert.ok(md.startsWith("# "+title+"\n"),"Markdown heading mismatch "+mi+"/"+li);
    assert.ok(!md.includes("\ufffd"),"Broken Unicode "+mi+"/"+li);
    if(kind==="l"){
      assert.equal(li<6,true);
      assert.ok(md.length>2600,"Short practical text "+mi+"/"+li+" "+md.length);
      const headings=[
        "## Основни понятия и контекст","## Инструмент и учебна среда",
        "## Учебен пример за анализ","## Практическа лаборатория",
        "## Критерии за приемане","## Честа грешка и как се поправя",
        "## Самопроверка","## Източници и следващо упражнение"
      ];
      for(const h of headings)assert.ok(md.includes(h),h+" missing from "+mi+"/"+li);
      assert.ok(contents[li].s.length>=140);
      assert.ok(contents[li].t.length>=130);
      assert.ok(contents[li].k.some(k=>k.length>=90));
      lessons++;
    }else if(kind==="q"){
      assert.equal(li,6);
      assert.equal(contents[li].z.length,3);
      for(const [q,options,correct] of contents[li].z){
        assert.ok(q.length>=18);
        assert.equal(options.length,4);
        assert.equal(new Set(options).size,4);
        assert.ok(Number.isInteger(correct)&&correct>=0&&correct<=3);
        questions++;
      }
      quizzes++;
    }else{
      assert.equal(li,7);
      assert.ok(mi===8||mi===17);
      assert.ok(md.includes("## Рубрика: 100 точки"));
      assert.ok(md.includes("20 теста")||md.includes("20+"));
      assert.ok(md.length>1600);
      projects++;
    }
    actualTime+=duration;
    num++;minutes+=duration;
  }
  assert.equal(actualTime,manifest.outline[mi].minutes);
  console.log("CYBER",mi,mod.t,mod.l.length,"units",actualTime,"min");
}
assert.deepEqual({num,lessons,quizzes,projects,questions,minutes},
 {num:128,lessons:108,quizzes:18,projects:2,questions:54,minutes:9000});
const lab=read("labs/ethical-hacking/README.md");
assert.ok(lab.includes("127.0.0.1"));
assert.ok(read("docs/ethical-hacking-toolbox.md").includes("Wireshark"));
assert.ok(read("docs/ethical-hacking-masterclass.md").includes("150 часа"));
console.log("Cybersecurity PASS: 18 modules, 128 units, 108 practical lessons, 18 quizzes, 54 questions, 2 projects, 150h first-edition");
