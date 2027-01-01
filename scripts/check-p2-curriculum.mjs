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
const items=json("docs/p2-learning-evidence.json");
assert.equal(items.length,3);
const catalog=readFileSync("src/courses.ts","utf8");
const index=readFileSync("src/content/index.ts","utf8");
const app=readFileSync("src/App.tsx","utf8");
const roadmap=readFileSync("src/academic-roadmap.ts","utf8");
assert.match(roadmap,/export const availableP2Courses/);
const p2Available = JSON.parse(roadmap.slice(roadmap.indexOf("export const availableP2Courses = ")+"export const availableP2Courses = ".length).split(" as const;")[0]);
const planned = JSON.parse(roadmap.slice(roadmap.indexOf("export const plannedSpecializations = ")+"export const plannedSpecializations = ".length).split(" as const;")[0]);
assert.equal(p2Available.length,3);
assert.equal(planned.length,13);
assert.ok(!planned.some(item=>["Мобилни приложения (React Native / Flutter)","Distributed systems","Computer Vision"].includes(item.title)));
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
  assert.equal(p2Available.find(x=>x.slug===c.slug)?.status,"first-edition");
  assert.ok(catalog.includes("  "+item.variable+","),"Missing catalog "+c.slug);
  assert.ok(index.includes('"'+item.slug+'": '+item.variable+"Content"),"Missing content "+c.slug);
  assert.ok(app.includes('"'+item.slug+'"'),"Missing pathway "+c.slug);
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
assert.equal(units,66); assert.equal(quizzes,9); assert.equal(questions,27);
assert.equal(projects,3);assert.equal(minutes,7740);
const displayedCourses = readFileSync("README.md","utf8").match(/\*\*(\d+)\*\* \| \*\*08\*\*/);
assert.ok(displayedCourses && Number(displayedCourses[1]) >= 47,
  "README must document at least 47 published courses including the three P2 first editions");
console.log("P2 PASS: 3 courses, 18 modules, 66 units, 27 questions, 3 projects, 7740 min");
