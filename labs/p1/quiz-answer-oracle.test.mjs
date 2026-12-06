import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = fileURLToPath(new URL("../../", import.meta.url));
const read = (name) => readFileSync(path.join(root, name), "utf8");
const oracle = JSON.parse(read("labs/p1/quiz-answer-oracle.json"));
const inventory = JSON.parse(read("docs/p1-learning-evidence.json"));

function loadJsonExport(filename) {
  const text = read(filename);
  const marker = " = ";
  const at = text.indexOf(marker);
  assert.notEqual(at, -1, "Missing JSON-export assignment: " + filename);
  let payload = text.slice(at + marker.length).trim();
  if (payload.includes(" as const;")) {
    payload = payload.slice(0, payload.indexOf(" as const;"));
  } else {
    payload = payload.replace(/;$/, "");
  }
  return JSON.parse(payload);
}

test("quiz oracle documents exactly the seven published P1 courses", () => {
  assert.equal(oracle.schemaVersion, 1);
  assert.equal(oracle.status, "editorial-draft-not-independent-review");
  assert.deepEqual(
    oracle.courses.map((course) => course.slug).sort(),
    inventory.map((course) => course.slug).sort()
  );
  assert.equal(oracle.courses.reduce((total, course) => total + course.items.length, 0), 63);
});

for (const course of oracle.courses) {
  test("published answer key and rationale: " + course.slug, () => {
    assert.match(course.source, /^src\/content\/[a-zA-Z]+\.ts$/);
    const modules = loadJsonExport(course.source);
    const found = [];
    modules.forEach((module, mi) => {
      module.forEach((unit, li) => {
        if (!Array.isArray(unit.z)) return;
        unit.z.forEach((entry, qi) => {
          found.push({ id: `m${mi}l${li}q${qi}`, entry });
        });
      });
    });

    assert.equal(found.length, 9, "Unexpected number of published P1 questions");
    assert.equal(course.items.length, found.length);
    assert.equal(new Set(course.items.map((item) => item.id)).size, found.length);

    for (let i = 0; i < found.length; i++) {
      const current = found[i];
      const expected = course.items[i];
      const [prompt, options, chosenIndex] = current.entry;
      assert.equal(current.id, expected.id, "Quiz position changed; update audited oracle");
      assert.equal(prompt, expected.prompt, "Prompt changed; review question before accepting");
      assert.equal(options.length, 4);
      assert.equal(new Set(options).size, 4);
      assert.ok(options.includes(expected.correctAnswer), "Accepted answer missing from options");
      assert.equal(
        options[chosenIndex],
        expected.correctAnswer,
        "Selected answer disagrees with editorially reviewed answer text"
      );
      assert.ok(
        typeof expected.explanation === "string" && expected.explanation.length >= 40,
        "Each answer needs an explanatory pedagogical rationale"
      );
    }
  });
}
