import assert from "node:assert/strict";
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
