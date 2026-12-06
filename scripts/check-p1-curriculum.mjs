import assert from "node:assert/strict";
import {readFileSync,readdirSync} from "node:fs";

const json = path => JSON.parse(readFileSync(path,"utf8"));
const readData = path => {
  const text=readFileSync(path,"utf8");
  const marker=" = ";
  assert.ok(text.includes(marker),"Missing data export: "+path);
  let payload=text.slice(text.indexOf(marker)+marker.length).trim();
  if(payload.includes(" as const;")) payload=payload.slice(0,payload.indexOf(" as const;"));
  else payload=payload.replace(/;$/,"");
  return JSON.parse(payload);
};
const items=json("docs/p1-learning-evidence.json");
assert.equal(items.length,7);
const catalog=readFileSync("src/courses.ts","utf8");
const index=readFileSync("src/content/index.ts","utf8");
const app=readFileSync("src/App.tsx","utf8");
const available=readData("src/academic-roadmap.ts");
assert.equal(available.length,7);
const roadmap=readFileSync("src/academic-roadmap.ts","utf8");
assert.match(roadmap,/export const plannedSpecializations/);
let units=0,quizzes=0,questions=0,projects=0,minutes=0;
const seen=new Set();

for(const item of items) {
  assert.ok(!seen.has(item.slug),"Duplicate slug "+item.slug);
  seen.add(item.slug);
  const c=readData("src/courses/"+item.variable+".ts");
  const body=readData("src/content/"+item.variable+".ts");
  assert.equal(c.slug,item.slug);
  assert.equal(c.modules.length,6);
  assert.equal(body.length,6);
  assert.ok(c.prereq.length>=1&&c.outcomes.length>=3&&c.tools.length>=2);
  assert.ok(c.summary.length>65);
  assert.equal(available.find(x=>x.slug===c.slug)?.status,"first-edition");
  assert.ok(catalog.includes("  "+item.variable+","),"Missing catalog "+c.slug);
  assert.ok(index.includes('"'+item.slug+'": '+item.variable+"Content"),"Missing content "+c.slug);
  assert.ok(app.includes('"'+item.slug+'"'),"Missing pathway "+c.slug);
  assert.ok(app.includes('href={"#/kurs/" + course.slug}'),"P1 cards need links");
  let count=0,time=0,qcount=0,pcnt=0,qs=0;
  const correctIndices=new Set();
  for(const [mi,mod] of c.modules.entries()){
    assert.ok(mod.t.length>5&&mod.goal.length>35);
    assert.equal(body[mi].length,mod.l.length);
    assert.equal(mod.l.filter(u=>u[2]==="q").length,mi%2?1:0);
    for(const [li,unit] of mod.l.entries()){
      const [title,duration,type]=unit;
      assert.ok(title.length>=8&&duration>0);
      assert.ok(["l","q","p"].includes(type));
      count++;time+=duration;
      const md=readFileSync("lessons/"+c.slug+"/m"+mi+"-l"+li+".md","utf8");
      assert.ok(md.startsWith("# "+title+"\n"),"Bad title "+title);
      assert.ok(md.includes("## Цел и критерий за усвояване"),title);
      if(type==="l"){
        for(const heading of ["## Теория и механизъм","## Практическа лаборатория","## Приемателни критерии и тестови случаи","## Учебен пример"])assert.ok(md.includes(heading),title+" missing "+heading);
        assert.ok(md.length>=1400,"Short lesson: "+title);
      }else if(type==="q"){
        qcount++;
        const questionList=body[mi][li].z;
        assert.equal(questionList.length,3);
        for(const [question,answers,right] of questionList){
          assert.ok(question.length>=10);
          assert.equal(answers.length,4);
          assert.equal(new Set(answers).size,4);
          assert.ok(Number.isInteger(right)&&right>=0&&right<=3);
          qs++;correctIndices.add(right);
        }
      }else{
        pcnt++;
        assert.ok(md.includes("## Рубрика: 100 точки"));
        assert.ok(md.includes("## Приемателни критерии и тестове"));
      }
    }
  }
  assert.equal(qcount,3); assert.equal(pcnt,1); assert.equal(qs,9);
  assert.equal(count,22); assert.ok(correctIndices.size>=3);
  assert.equal(readdirSync("lessons/"+c.slug).filter(n=>/^m\d+-l\d+\.md$/.test(n)).length,count);
  assert.equal(time,item.minutes);
  units+=count;quizzes+=qcount;questions+=qs;projects+=pcnt;minutes+=time;
  console.log("PASS",c.slug,"units",count,"minutes",time,"questions",qs);
}
assert.equal(units,154); assert.equal(quizzes,21); assert.equal(questions,63);
assert.equal(projects,7);assert.equal(minutes,16700);
const displayedCourses = readFileSync("README.md","utf8").match(/\*\*(\d+) реални курса\*\*/);
assert.ok(displayedCourses && Number(displayedCourses[1]) >= 41,
  "README must document at least 41 published courses including the P1 baseline");
console.log("P1 PASS: 7 courses, 42 modules, 154 units, 63 questions, 7 projects, 16700 min");
