import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
const read = p => readFileSync(p, "utf8");
const typed = p => JSON.parse(read(p).split(" = ")[1].trim().replace(/;$/, ""));
const course = typed("src/courses/webHackersWeapons.ts");
const c = typed("src/content/webHackersWeapons.ts");
const slug = "webhackersweapons-tools";
assert.equal(course.slug, slug);
assert.equal(course.modules.length, 4);
assert.equal(c.length, 4);
assert.ok(read("src/courses.ts").includes("  webHackersWeapons,"));
assert.ok(read("src/content/index.ts").includes('"' + slug + '": webHackersWeaponsContent'));
assert.ok(read("src/App.tsx").includes('"' + slug + '"'));
const files = readdirSync("lessons/" + slug).filter(n => /^m\d+-l\d+\.md$/.test(n));
assert.equal(files.length, 20);
let units = 0, quizzes = 0, questions = 0, projects = 0;
for (const [mi, mod] of course.modules.entries()) {
  assert.equal(mod.l.length, 5);
  assert.equal(c[mi].length, 5);
  for (const [li, [title, minutes, kind]] of mod.l.entries()) {
    const md = read("lessons/" + slug + "/m" + mi + "-l" + li + ".md");
    assert.ok(md.startsWith("# " + title + "\n"), title);
    assert.ok(md.includes("WebHackersWeapons"), title);
    assert.ok(md.includes("MIT"), title);
    assert.ok(md.length > 750, title);
    assert.ok(minutes >= 20, title);
    if (kind === "q") {
      quizzes++;
      assert.equal(c[mi][li].z.length, 3);
      for (const [question, options, correct] of c[mi][li].z) {
        assert.ok(question.length > 10 && options.length === 4 && correct >= 0 && correct <= 3);
      }
      questions += 3;
    } else {
      assert.ok(md.includes("## Практическа лаборатория"), title);
      assert.ok(md.includes("## Критерии за приемане"), title);
      if (kind === "p") projects++;
    }
    units++;
  }
}
assert.deepEqual({ units, quizzes, questions, projects }, { units: 20, quizzes: 4, questions: 12, projects: 1 });
assert.ok(read("docs/webhackersweapons-module.md").includes("58e1cc58d545ec185c090903d9b0a6e4a444bc12"));
console.log("WebHackersWeapons Academy PASS: 4 modules, 20 units, 4 quizzes, 12 questions, 1 project");
