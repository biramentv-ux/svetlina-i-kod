/** React/TypeScript course: testable, framework-independent progress domain.
 * No browser globals, storage, network access or side effects.
 */

/**
 * @param {unknown} raw
 * @returns {{id:string,title:string,minutes:number}}
 */
export function parseLesson(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    throw new TypeError("Lesson must be an object");
  }
  const value = /** @type {Record<string,unknown>} */ (raw);
  if (typeof value.id !== "string" || !/^[a-z0-9-]+$/.test(value.id)) {
    throw new TypeError("Invalid lesson id");
  }
  if (typeof value.title !== "string" || !value.title.trim()) {
    throw new TypeError("Lesson title required");
  }
  if (!Number.isInteger(value.minutes) || value.minutes <= 0 || value.minutes > 600) {
    throw new RangeError("Invalid duration");
  }
  return { id: value.id, title: value.title, minutes: value.minutes };
}

/**
 * Pure immutable update, appropriate for setState(prev => updateCompleted(prev,id)).
 * @param {ReadonlySet<string>} snapshot
 * @param {string} lessonId
 * @returns {Set<string>}
 */
export function updateCompleted(snapshot, lessonId) {
  if (!/^[a-z0-9-]+$/.test(lessonId)) throw new TypeError("Invalid lesson id");
  const next = new Set(snapshot);
  if (next.has(lessonId)) next.delete(lessonId);
  else next.add(lessonId);
  return next;
}

/**
 * Filter without modifying source data.
 * @param {Array<{slug:string,name:string}>} courses
 * @param {string} query
 * @returns {Array<{slug:string,name:string}>}
 */
export function filterCatalog(courses, query) {
  const lower = query.trim().toLocaleLowerCase("bg-BG");
  return courses.filter(course =>
    course.name.toLocaleLowerCase("bg-BG").includes(lower) ||
    course.slug.includes(lower)
  );
}
