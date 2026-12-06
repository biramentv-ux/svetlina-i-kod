import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const readText = path => readFileSync(path, "utf8");
const manifest = JSON.parse(readText("docs/reverse-engineering-expansion.json"));
const typedJSON = path => {
  const s = readText(path);
  const marker = " = ";
  assert.ok(s.includes(marker), "Missing typed export in " + path);
  return JSON.parse(s.slice(s.indexOf(marker)+marker.length).trim().replace(/;$/, ""));
};
const modules = typedJSON("src/courses/reverseEngineeringExpansion.ts");
const content = typedJSON("src/content/reverseEngineeringExpansion.ts");
const source = readText("src/courses.ts");
const index = readText("src/content/index.ts");
const workflow = readText(".github/workflows/check-language-packs.yml");
const slug = "reverse-engineering";
assert.equal(manifest.slug, slug);
assert.equal(manifest.existing_modules, 7);
assert.equal(manifest.existing_lessons, 35);
assert.equal(modules.length, 12);
assert.equal(content.length, 12);
assert.equal(manifest.new_units, 73);
assert.equal(manifest.new_quizzes, 12);
assert.equal(manifest.new_questions, 36);
assert.equal(manifest.new_projects, 1);
assert.ok(index.includes('"reverse-engineering": [...c15, ...reverseEngineeringExpansionContent]'));
assert.ok(source.includes('import { reverseEngineeringExpansionModules }'));
assert.ok(workflow.includes("check-reverse-expansion.mjs"));
assert.ok(workflow.includes("labs/reverse-engineering"));

const start = source.indexOf('slug: "reverse-engineering"');
const end = source.indexOf("/* ───────────────────────── ПРОГРАМИРАНЕ", start);
assert.ok(start > 0 && end > start, "Original reverse engineering course disappeared");
const chunk = source.slice(start, end);
assert.equal((chunk.match(/\n        t: "/g) || []).length, 7, "Original seven modules changed");
assert.equal((chunk.match(/\n          \["/g) || []).length, 35, "Original lesson count changed");
assert.ok(chunk.includes("...reverseEngineeringExpansionModules"));
const originalCounts = [4,5,4,6,5,6,5];
for(const [mi, count] of originalCounts.entries()){
  for(let li=0; li<count; li++){
    const md = readText("lessons/" + slug + "/m" + mi + "-l" + li + ".md");
    assert.ok(md.length > 800, "Old lesson missing or unexpectedly short: " + mi + "/" + li);
  }
}
let count=0,time=0,questions=0,quizzes=0,projects=0;
const seen=new Set();
for(const [i,m] of modules.entries()){
  const mi=i+7;
  assert.equal(manifest.modules[i].index,mi);
  assert.equal(manifest.modules[i].name,m.t);
  assert.equal(m.l.length,mi===18?7:6);
  assert.equal(content[i].length,m.l.length);
  assert.ok(m.goal.length>=50);
  let dur=0,hasQuiz=false;
  for(const [li,item] of m.l.entries()){
    const [title,minutes,type]=item;
    assert.ok(!seen.has(title), "Duplicate lesson title: "+title);
    seen.add(title);
    assert.ok(["l","q","p"].includes(type));
    assert.ok(Number.isInteger(minutes) && minutes>0);
    const md=readText("lessons/"+slug+"/m"+mi+"-l"+li+".md");
    assert.ok(md.startsWith("# "+title+"\n"),"Wrong heading for "+mi+"/"+li);
    if(type==="l"){
      assert.ok(md.length>=1600,"Insufficient lesson text: "+title);
      for(const heading of ["## Теория и механизъм","## Практическа лаборатория","## Приемателни критерии","## Типични грешки","## Самопроверка"]) {
        assert.ok(md.includes(heading),title+" lacks "+heading);
      }
      assert.ok(content[i][li].s.length>=110);
      assert.ok(content[i][li].t.length>=110);
    }else if(type==="q"){
      hasQuiz=true;quizzes++;
      assert.equal(content[i][li].z.length,3,"Bad question count at module "+mi);
      for(const [q,options,right] of content[i][li].z){
        assert.ok(q.length>=20 && options.length===4 && new Set(options).size===4);
        assert.ok(Number.isInteger(right) && right>=0 && right<=3);
        questions++;
      }
    }else{
      projects++;
      assert.equal(mi,18);
      assert.ok(md.includes("## Рубрика: 100 точки"));
      assert.ok(md.includes("двадесет") || md.includes("20"));
      assert.ok(md.length>1000);
    }
    dur+=minutes;count++;
  }
  assert.ok(hasQuiz);
  assert.equal(dur,manifest.modules[i].minutes);
  assert.equal(m.l.length,manifest.modules[i].units);
  time+=dur;
  console.log("RE:",mi,m.t,m.l.length,"units",dur,"min");
}
assert.equal(count,73);
assert.equal(quizzes,12);
assert.equal(questions,36);
assert.equal(projects,1);
assert.equal(time,4020);
assert.equal(readdirSync("lessons/"+slug).filter(x=>/^m\d+-l\d+\.md$/.test(x)).length,108);
const publishedLessons = readText("README.md").match(/\*\*(\d+) пълни Markdown урока\*\*/);
assert.ok(publishedLessons && Number(publishedLessons[1]) >= 842,
  "README lesson total must preserve at least the 842 pre-expansion lessons");
console.log("Reverse Engineering PASS: 19 modules, 108 total units, 73 added units, 36 questions, 1 new project, "+(1430+time)+" total minutes");
