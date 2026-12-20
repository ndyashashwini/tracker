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
  buildCsv,
  normalizeSymbols,
  filterTasks,
  reorderByIds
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
  assert.match(csv, /date,task,time,description,symbols,done,day_percent,saved_at/);
  assert.match(csv, /"Workout, evening"/);
  assert.match(csv, /yes,100/);
});

test("symbols are limited to two and filters match symbols or status", () => {
  const items = [
    { id: "class", title: "Class", symbols: ["study", "time", "important"] },
    { id: "cook", title: "Cook", symbols: ["home", "time"] },
    { id: "shop", title: "Shop", symbols: ["shopping", "important"] }
  ];
  assert.deepEqual(normalizeSymbols(items[0].symbols), ["study", "time"]);
  assert.deepEqual(filterTasks(items, ["class"], "time").map((item) => item.id), ["class", "cook"]);
  assert.deepEqual(filterTasks(items, ["class"], "pending").map((item) => item.id), ["cook", "shop"]);
  assert.deepEqual(filterTasks(items, ["class"], "done").map((item) => item.id), ["class"]);
  assert.deepEqual(reorderByIds(items, ["shop", "class", "cook"]).map((item) => item.id), ["shop", "class", "cook"]);
});

test("final design has one top tab bar, app-only settings, colour, fonts, and whole-bubble drag", () => {
  const template = fs.readFileSync(path.join(root, "page-template.js"), "utf8");
  const appScript = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const styles = fs.readFileSync(path.join(root, "styles.css"), "utf8");

  assert.doesNotMatch(template, /Morning class, cooking before 11/);
  assert.doesNotMatch(template, /Reset today/);
  assert.equal((template.match(/class="page-tabs"/g) || []).length, 1);
  assert.match(template, /data-page="today"/);
  assert.match(template, /data-page="study"/);
  assert.match(template, /data-page="life"/);
  assert.match(template, /data-page="history"/);
  assert.match(template, /id="profileBtn"[^>]*hidden/);
  assert.match(template, /id="installStatus"[^>]*hidden>✓ Tracker is already installed/);
  assert.match(template, /App colour/);
  assert.match(template, /Heading font/);
  assert.match(template, /Task \/ body font/);
  assert.match(template, /id="updateAppBtn"[^>]*disabled/);
  assert.match(template, /Uninstall Tracker/);
  assert.doesNotMatch(template, /Check for update|>Dark mode</);

  assert.match(appScript, /let activePage = "today"/);
  assert.match(appScript, /isStandaloneApp/);
  assert.match(appScript, /profileBtn\.hidden = !isStandaloneApp/);
  assert.match(appScript, /showInstalledStatusOnWebsite/);
  assert.match(appScript, /round-check/);
  assert.match(appScript, /attachWholeBubbleDrag/);
  assert.match(appScript, /setTimeout\(beginDrag, 350\)/);
  assert.match(appScript, /drop-placeholder/);
  assert.doesNotMatch(appScript, /drag-handle|⋮⋮|item\.section|upBtn|downBtn/);
  assert.match(appScript, /showDirectoryPicker/);
  assert.match(appScript, /tracker-data\.json/);
  assert.match(appScript, /Delete task/);
  assert.match(styles, /\.round-check/);
  assert.match(styles, /html\[data-theme="dark"\]/);
  assert.match(styles, /--accent:/);
});
