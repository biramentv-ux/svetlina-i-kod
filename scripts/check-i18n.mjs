import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const source = readFileSync("src/i18n.ts", "utf8");
const match = source.match(/const dictionary:[^\n]+ = (\{[\s\S]*?\});\nfunction valid/);
assert.ok(match, "Could not read the translation dictionary");
const translations = JSON.parse(match[1]);
assert.ok(Object.keys(translations).length >= 200, "Expected at least 200 translated UI strings");
for (const [bg, variants] of Object.entries(translations)) {
  assert.ok(bg.trim(), "Empty source string");
  for (const locale of ["en", "ru", "es"]) {
    assert.equal(typeof variants[locale], "string", `Missing ${locale} translation: ${bg}`);
    assert.ok(variants[locale].trim().length, `Blank ${locale} translation: ${bg}`);
  }
}
const app = readFileSync("src/App.tsx", "utf8");
assert.match(app, /LANGUAGES\.map/, "Language selector missing");
assert.match(app, /changeLanguage\(lang\); setLanguageState\(lang\)/, "Language must update before rendering");
assert.match(app, /language !== "bg"/, "Course-content language notice missing");
const store = readFileSync("src/store.ts", "utf8");
assert.match(store, /k === "sk-language"/, "Progress import must preserve locale value");
console.log(`Validated ${Object.keys(translations).length} UI translations for en, ru and es.`);
