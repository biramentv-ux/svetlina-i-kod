import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
const read = p => readFileSync(p, "utf8");
const typed = p => { const text = read(p); return JSON.parse(text.slice(text.indexOf(" = ") + 3).trim().replace(/;$/, "")); };
const manifest = JSON.parse(read("docs/dj-production-manifest.json"));
const course = typed("src/courses/djProduction.ts");
const c = typed("src/content/djProduction.ts");
const slug = "dj-production-academy";
assert.equal(course.slug, slug);
assert.equal(course.modules.length, 18);
assert.equal(c.length, 18);
assert.equal(manifest.modules, 18);
assert.equal(manifest.units, 129);
assert.equal(manifest.lessons, 108);
assert.equal(manifest.quizzes, 18);
assert.equal(manifest.questions, 54);
assert.equal(manifest.projects, 3);
assert.equal(manifest.planned_hours, 150);
assert.equal(manifest.minutes, 9000);
assert.ok(read("src/courses.ts").includes("  djProduction,"));
assert.ok(read("src/content/index.ts").includes('"' + slug + '": djProductionContent'));
assert.ok(read("src/App.tsx").includes('"' + slug + '"'));
assert.ok(read("src/App.tsx").includes("<DJProductionLab"));
assert.ok(read("src/App.tsx").includes('import { DJProductionLab }'));
assert.ok(read(".github/workflows/check-language-packs.yml").includes("node scripts/check-dj-production.mjs"));
assert.ok(read(".github/workflows/check-language-packs.yml").includes("labs/dj-production"));
assert.ok(read("README.md").includes("DJ & Music Production Masterclass"));
const files = readdirSync("lessons/" + slug).filter(n => /^m\d+-l\d+\.md$/.test(n));
assert.equal(files.length, 129);
let units = 0, practice = 0, quizzes = 0, questions = 0, projects = 0, minutes = 0;
const quizAnswers = new Set();
const titles = new Set();
for (const [mi, mod] of course.modules.entries()) {
  const count = [5,13,17].includes(mi) ? 8 : 7;
  assert.equal(mod.l.length, count);
  assert.equal(c[mi].length, count);
  for (const [li, [title, time, type]] of mod.l.entries()) {
    assert.ok(!titles.has(title), "Duplicate title: " + title);
    titles.add(title);
    assert.ok(time >= 20);
    const md = read("lessons/" + slug + "/m" + mi + "-l" + li + ".md");
    assert.ok(md.startsWith("# " + title + "\n"), "Lesson heading: " + title);
    assert.ok(!md.includes("\ufffd"), "Broken text: " + title);
    if (type === "l") {
      practice++;
      assert.ok(md.length > 2000, "Too short: " + title);
      for (const heading of ["## Очакван резултат", "## Основни понятия и професионален контекст",
        "## Практическа лаборатория", "## Гранични случаи, грешки и поправки",
        "## Критерии за приемане", "## Проверка на знанията", "## Източници и допълнителни материали"])
        assert.ok(md.includes(heading), "Missing heading: " + title);
      assert.ok(c[mi][li].s.length >= 100);
      assert.ok(c[mi][li].t.length >= 50);
    } else if (type === "q") {
      quizzes++;
      assert.equal(c[mi][li].z.length, 3);
      assert.ok(md.length >= 650);
      for (const [question, options, correct] of c[mi][li].z) {
        assert.ok(question.length > 20);
        assert.equal(options.length, 4);
        assert.equal(new Set(options).size, 4);
        assert.ok(Number.isInteger(correct) && correct >= 0 && correct <= 3);
        quizAnswers.add(correct);
        questions++;
      }
      assert.ok(md.includes("## Ключ и критерии"));
    } else {
      assert.equal(type,"p");
      projects++;
      assert.ok(md.includes("## Рубрика: 100 точки"));
      assert.ok(md.length >= 1200);
    }
    units++;minutes+=time;
  }
}
assert.deepEqual({units,practice,quizzes,questions,projects,minutes},
  {units:129,practice:108,quizzes:18,questions:54,projects:3,minutes:9000});
assert.equal(quizAnswers.size, 4, "Quiz correct positions must be varied");
for (const file of ["src/dj/musicCore.ts","src/DJProductionLab.tsx","labs/dj-production/musicCore.test.mjs"]) {
  assert.ok(read(file).length >= 1000, "Missing interactive feature: "+file);
}
console.log("DJ Production Academy PASS: 18 modules, 129 units, 108 practice, 18 quizzes, 54 questions, 3 projects, 150h");
