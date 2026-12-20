const test = require("node:test");
const assert = require("node:assert/strict");
const { DEFAULT_ITEMS, progress } = require("../routine");

test("routine starts with morning class and cooking before 11", () => {
  assert.equal(DEFAULT_ITEMS[0].title, "Morning class");
  assert.equal(DEFAULT_ITEMS[0].time, "7:00-9:00 AM");
  assert.equal(DEFAULT_ITEMS[1].title, "Cook before husband leaves");
  assert.equal(DEFAULT_ITEMS[1].time, "Before 11:00 AM");
});

test("dinner is after the evening discussion class", () => {
  const eveningClass = DEFAULT_ITEMS.findIndex((item) => item.id === "evening-class");
  const dinner = DEFAULT_ITEMS.findIndex((item) => item.id === "dinner");
  assert.ok(eveningClass < dinner);
  assert.equal(DEFAULT_ITEMS[dinner].time, "7:15 PM");
});

test("progress calculates completed percentage", () => {
  assert.deepEqual(progress(DEFAULT_ITEMS, ["morning-class", "cook"]), {
    done: 2,
    total: DEFAULT_ITEMS.length,
    percent: 15
  });
});
