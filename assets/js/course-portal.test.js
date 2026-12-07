const test = require("node:test");
const assert = require("node:assert/strict");
const {
  interpolatePrompt,
  groupLessonsByModule,
  pickInitialLessonId,
} = require("./course-portal.js");

test("interpolatePrompt replaces filled variables and leaves clear placeholders for empty ones", () => {
  const result = interpolatePrompt("Product: {{product}} | Goal: {{goal}}", {
    product: "Zendo",
    goal: "  ",
  });
  assert.equal(result, "Product: Zendo | Goal: [goal]");
});

test("groupLessonsByModule preserves order and groups consecutive modules", () => {
  const lessons = [
    { id: "l1", module: { fa: "هفته ۱", en: "Week 1" } },
    { id: "l2", module: { fa: "هفته ۱", en: "Week 1" } },
    { id: "l3", module: { fa: "هفته ۲", en: "Week 2" } },
  ];
  const groupsFa = groupLessonsByModule(lessons, "fa");
  assert.equal(groupsFa.length, 2);
  assert.equal(groupsFa[0].title, "هفته ۱");
  assert.equal(groupsFa[0].lessons.length, 2);
  assert.equal(groupsFa[1].title, "هفته ۲");
});

test("pickInitialLessonId prefers saved id, else first incomplete, else first lesson", () => {
  const lessons = [{ id: "l1" }, { id: "l2" }, { id: "l3" }];
  const progress = { l1: { completed: true }, l2: { completed: false } };

  assert.equal(pickInitialLessonId(lessons, progress, "l3"), "l3");
  assert.equal(pickInitialLessonId(lessons, progress, "missing"), "l2");
  assert.equal(
    pickInitialLessonId(lessons, { l1: { completed: true }, l2: { completed: true }, l3: { completed: true } }, ""),
    "l1"
  );
});
