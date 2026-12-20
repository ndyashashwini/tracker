const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const {
  DEFAULT_ITEMS,
  createSnapshot,
  summarizeHistory,
  taskConsistency,
  streak,
  moveItem,
  buildCsv
} = require("../routine");

const root = path.join(__dirname, "..");

test("save day snapshot keeps task copy and percentage", () => {
  const items = [
    { id: "workout", title: "Workout", time: "5:00 PM", description: "Walk" },
    { id: "practice", title: "Practice", time: "Night", description: "" }
  ];
  const snapshot = createSnapshot("2026-12-21", items, ["workout"], "2026-12-21T15:00:00.000Z");
  items[0].title = "Changed later";

  assert.equal(snapshot.percent, 50);
  assert.equal(snapshot.tasks[0].title, "Workout");
  assert.equal(snapshot.tasks[0].description, "Walk");
  assert.equal(snapshot.tasks[0].done, true);
  assert.equal(snapshot.tasks[1].done, false);
});

test("history average, consistency, and streak track improvement", () => {
  const days = {
    "2026-12-19": createSnapshot("2026-12-19", DEFAULT_ITEMS, ["workout"]),
    "2026-12-20": createSnapshot("2026-12-20", DEFAULT_ITEMS, ["workout", "morning-class"]),
    "2026-12-21": createSnapshot("2026-12-21", DEFAULT_ITEMS, ["morning-class"])
  };

  const summary = summarizeHistory(days, "2026-12-21", 7);
  assert.equal(summary.savedDays, 3);
  assert.ok(summary.average > 0);

  const workout = taskConsistency(DEFAULT_ITEMS, days, "2026-12-21", 7)
    .find((item) => item.id === "workout");
  assert.deepEqual(
    { done: workout.done, total: workout.total },
    { done: 2, total: 3 }
  );
  assert.equal(streak(days, "2026-12-21"), 3);
});

test("reorder moves tasks without changing other tasks", () => {
  const moved = moveItem(DEFAULT_ITEMS, "workout", -1);
  assert.equal(moved[4].id, "workout");
  assert.equal(moved[5].id, "coffee-break");
});

test("csv export includes saved task details", () => {
  const days = {
    "2026-12-21": createSnapshot(
      "2026-12-21",
      [{ id: "workout", title: "Workout, evening", time: "5:00 PM", description: "Walk" }],
      ["workout"]
    )
  };
  const csv = buildCsv(days);
  assert.match(csv, /date,task,time,description,done,day_percent,saved_at/);
  assert.match(csv, /"Workout, evening"/);
  assert.match(csv, /yes,100/);
});

test("templates remove subtitle, reset, and section labels", () => {
  const buildScript = fs.readFileSync(path.join(root, "scripts/build-static.js"), "utf8");
  const appScript = fs.readFileSync(path.join(root, "app.js"), "utf8");

  assert.doesNotMatch(buildScript, /Morning class, cooking before 11/);
  assert.doesNotMatch(buildScript, /Reset today/);
  assert.match(buildScript, /Save day/);
  assert.match(buildScript, /Choose your Tracker data folder/);
  assert.match(buildScript, /newDescription/);
  assert.doesNotMatch(appScript, /item\.section/);
  assert.match(appScript, /showDirectoryPicker/);
  assert.match(appScript, /tracker-data\.json/);
  assert.match(appScript, /Delete task/);
  assert.match(appScript, /drag-handle/);
  assert.match(appScript, /task-bubble/);
  assert.doesNotMatch(appScript, /upBtn|downBtn|Move .* up|Move .* down/);
  assert.match(appScript, /const siblings =/);
  const styles = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  assert.match(styles, /Calm 3D polish/);
  assert.match(styles, /html\[data-theme="dark"\]/);
  assert.match(buildScript, /Check for update/);
  assert.match(buildScript, /Dark mode/);
  assert.match(appScript, /New version available/);
  assert.match(appScript, /tracker-theme/);
  assert.match(styles, /\.checklist li\.dragging \{[^}]*pointer-events: auto/s);
});
