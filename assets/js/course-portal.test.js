const test = require("node:test");
const assert = require("node:assert/strict");
const {
  interpolatePrompt,
  groupLessonsByModule,
  pickInitialLessonId,
  computeIceScore,
  computeRiceScore,
  simulateConfusionMatrix,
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

test("computeIceScore and computeRiceScore match standard formulas", () => {
  assert.equal(computeIceScore(7, 2, 8), 112);
  assert.equal(computeRiceScore(1000, 2, 80, 4), 400);
  assert.equal(computeRiceScore(1000, 2, 80, 0), 0);
});

test("simulateConfusionMatrix demonstrates 99% accuracy trap with 0% recall", () => {
  const trap = simulateConfusionMatrix("fraud", 0.92);
  assert.equal(trap.accuracy, 99);
  assert.equal(trap.recall, 0);
  assert.equal(trap.fn, 10);

  const balanced = simulateConfusionMatrix("fraud", 0.45);
  assert.ok(balanced.recall > 0);
  assert.ok(balanced.tp > 0);
});
