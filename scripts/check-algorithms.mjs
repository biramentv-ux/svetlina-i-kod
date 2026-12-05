import assert from "node:assert/strict";
import {readFileSync,readdirSync} from "node:fs";
import ts from "typescript";
const load=async p=>import("data:text/javascript;base64,"+Buffer.from(ts.transpileModule(readFileSync(p,"utf8"),{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText).toString("base64"));
const {algorithms:c}=await load("src/courses/algorithms.ts");
const {algorithmsContent:b}=await load("src/content/algorithms.ts");
assert.equal(c.modules.length,b.length);
let minutes=0,count=0,quizzes=0,projects=0;
for(const [mi,m] of c.modules.entries()){
 assert.equal(m.l.length,b[mi].length);
 for(const [li,[title,min,type]] of m.l.entries()){
  assert.ok(title&&min>0);minutes+=min;count++;
  const md=readFileSync("lessons/"+c.slug+"/m"+mi+"-l"+li+".md","utf8");
  assert.ok(md.includes("## Цел и план")&&md.includes("## Критерии за самопроверка")&&md.length>350);
  if(type==="q"){quizzes++;assert.ok(b[mi][li].z.length>=3);for(const [q,o,i] of b[mi][li].z)assert.ok(q&&o.length>=3&&Number.isInteger(i)&&i>=0&&i<o.length);}
  else assert.ok(md.includes("## Практическа лаборатория"));
  if(type==="p")projects++;
 }
}
assert.equal(readdirSync("lessons/"+c.slug).filter(f=>/^m\d+-l\d+\.md$/.test(f)).length,count);
assert.ok(minutes>=2100&&minutes<=2700&&quizzes>=3&&projects>=1);
assert.ok(readFileSync("src/courses.ts","utf8").includes("  algorithms,"));
assert.ok(readFileSync("src/content/index.ts","utf8").includes('"'+c.slug+'": algorithmsContent'));
assert.ok(readFileSync("src/App.tsx","utf8").includes('"'+c.slug+'"'));
console.log({count,minutes,quizzes,projects});
