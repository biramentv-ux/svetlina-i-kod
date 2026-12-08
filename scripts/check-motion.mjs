// Static regression tests for DYRAXIUM 2.0 animation integration.
// The production build and browser smoke checks cover behavior separately.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const css = readFileSync("src/dyraxium-motion.css", "utf8");
const app = readFileSync("src/App.tsx", "utf8");
const my = readFileSync("src/My.tsx", "utf8");
const main = readFileSync("src/main.tsx", "utf8");

const required = [
  "dyx-hero", "dyx-reactor", "dyx-orbit", "dyx-hero-ticker",
  "dyx-feature-grid", "dyx-pathways", "dyx-catalog", "dyx-course-hero",
  "dyx-module-list", "dyx-lesson-page", "dyx-progress-view", "dyx-review-view",
  "dyx-accordions", "dyx-footer", "dyx-pointer-light", "dyx-scroll-track",
  "dyx-motion-toggle", "dyx-marquee-track",
];
for (const name of required) {
  assert.ok(css.includes("." + name), "Missing motion style: " + name);
  assert.ok(app.includes(name) || my.includes(name), "Style not wired to React: " + name);
}
assert.match(main, /import ['"]\.\/dyraxium-motion\.css['"]/, "Motion CSS must be loaded");
assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/, "Missing OS reduced-motion fallback");
assert.match(css, /:root\[data-motion="off"\]/, "Missing manual FX-off fallback");
assert.match(css, /@media\s+print/, "Print mode must disable cinematic effects");
assert.match(css, /@media\s*\(hover:none\)/, "Coarse pointer must not get desktop hover effects");
assert.match(app, /localStorage\.getItem\("dyx-motion"\)/, "Saved motion preference missing");
assert.match(app, /localStorage\.setItem\("dyx-motion"/, "Motion preference must persist");
assert.match(app, /aria-pressed=\{motionOn\}/, "Motion button accessibility state missing");
assert.match(app, /document\.hidden/, "Canvas must stop on background tabs");
assert.match(app, /IntersectionObserver\(/, "Canvas must stop when off screen");
assert.match(app, /t - lastPaint < 33/, "Canvas frame throttle missing");
assert.match(app, /Math\.min\(window\.devicePixelRatio \|\| 1, 2\)/, "High-density canvas budget missing");
assert.match(app, /"Осем посоки\. Избери откъде да тръгнеш\."/, "Number of learning paths is wrong");
for (const id of "ABCDEFGH") assert.ok(app.includes('n: "' + id + '"'), "Missing learning path: " + id);

console.log("Motion QA: " + required.length + " feature hooks, reduced-motion, manual toggle, print and canvas budgets verified.");
