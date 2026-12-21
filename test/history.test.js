const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const {
  DEFAULT_ITEMS,
  createSnapshot,
  createDaySnapshot,
  pageSnapshot,
  summarizePageSummary,
  summarizeSummary,
  normalizeNotes,
  taskConsistency,
  streak,
  moveItem,
  excelRows,
  buildExcelWorkbook,
  normalizeSymbols,
  filterTasks,
  reorderByIds,
  normalizeHexColor,
  normalizeRecentColors,
  addRecentColor,
  readableColorTokens,
  normalizeSettings,
  normalizeTask,
  rolloverPage,
  weeklyImprovement,
  dueDateLabel,
  searchAll,
  shouldShowReminder,
  addRecentEmoji,
  normalizeRecentEmojis,
  isValidProfileName,
  parseLegacyTimeRange,
  validateTaskTimes,
  formatTaskTimeBracket,
  normalizeTextSize,
  normalizeCalendarList,
  normalizeCalendarEvent,
  normalizeCalendarEvents,
  findCalendarOverlaps,
  arrangeTasksByTime,
  findTaskOverlaps,
  APP_VERSION,
  VERSION_HISTORY,
  WHATS_NEW,
  GOOGLE_AUTO_REFRESH_OPTIONS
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

test("summary average, consistency, and streak track improvement", () => {
  const days = {
    "2026-12-19": createSnapshot("2026-12-19", DEFAULT_ITEMS, ["workout"]),
    "2026-12-20": createSnapshot("2026-12-20", DEFAULT_ITEMS, ["workout", "morning-class"]),
    "2026-12-21": createSnapshot("2026-12-21", DEFAULT_ITEMS, ["morning-class"])
  };

  const summary = summarizeSummary(days, "2026-12-21", 7);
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

test("Save day snapshot stores Today, Study, and Outing plan together", () => {
  const snapshot = createDaySnapshot("2026-12-21", {
    today: { tasks: [{ id: "class", title: "Class", time: "7 to 9 AM" }], doneIds: ["class"] },
    study: { tasks: [{ id: "practice", title: "Practice", description: "Revise" }], doneIds: [] },
    outingPlan: { tasks: [{ id: "mall", title: "Mall", description: "Shopping" }], doneIds: ["mall"] }
  }, "2026-12-21T15:00:00.000Z", "Good day");
  assert.equal(snapshot.percent, 100);
  assert.equal(pageSnapshot(snapshot, "study").percent, 0);
  assert.equal(pageSnapshot(snapshot, "outingPlan").tasks[0].done, true);
  assert.equal(snapshot.note, "Good day");

  const summary = summarizePageSummary({ "2026-12-21": snapshot }, "study", "2026-12-21", { percent: 50, done: 1, total: 2 });
  assert.equal(summary.daily.percent, 0);
  assert.equal(summary.weekly.percent, 0);
  assert.equal(summary.monthly.savedDays, 1);
});

test("Excel workbook has Today, Study, and Outing plan sheets", () => {
  const days = {
    "2026-12-21": createDaySnapshot("2026-12-21", {
      today: { tasks: [{ id: "workout", title: "Workout, evening", time: "5:00 PM", description: "Walk & stretch" }], doneIds: ["workout"] },
      study: { tasks: [{ id: "practice", title: "Practice <notes>", time: "Night", description: "Revise" }], doneIds: [] },
      outingPlan: { tasks: [{ id: "mall", title: "Mall", time: "Saturday", description: "Shopping" }], doneIds: ["mall"] }
    }, "2026-12-21T15:00:00.000Z", "Good day")
  };
  assert.deepEqual(excelRows(days, "today")[0], ["Date", "Task", "Time", "Done", "Description", "Daily note"]);
  assert.deepEqual(excelRows(days, "study")[1], ["2026-12-21", "Practice <notes>", "Night", "No", "Revise", "Good day"]);
  assert.equal(excelRows(days, "outingPlan")[1][3], "Yes");

  const workbook = Buffer.from(buildExcelWorkbook(days));
  assert.equal(workbook.subarray(0, 2).toString(), "PK");
  const text = workbook.toString("utf8");
  for (const sheet of ["Today", "Study", "Outing plan"]) assert.match(text, new RegExp(`name="${sheet}"`));
  for (const part of ["[Content_Types].xml", "xl/workbook.xml", "xl/worksheets/sheet1.xml", "xl/worksheets/sheet2.xml", "xl/worksheets/sheet3.xml"]) {
    assert.ok(text.includes(part), part);
  }
  assert.match(text, /Workout, evening/);
  assert.match(text, /Practice &lt;notes&gt;/);
  assert.match(text, /Walk &amp; stretch/);
});

test("future update notes normalize for saved state and restore", () => {
  assert.deepEqual(normalizeNotes([
    { id: "firebase", text: " Firebase login later ", done: false, createdAt: "2026-12-21T13:00:00.000Z" },
    { id: "firebase", title: "Budget connect", done: true },
    { text: "  " },
    null
  ]), [
    { id: "firebase", text: "Firebase login later", done: false, createdAt: "2026-12-21T13:00:00.000Z" },
    { id: "firebase-2", text: "Budget connect", done: true, createdAt: "" }
  ]);
  assert.deepEqual(normalizeNotes(null), []);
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
  assert.match(template, /data-page="outingPlan"/);
  assert.match(template, /data-page="summary"/);
  assert.match(template, /id="profileBtn"[^>]*hidden/);
  assert.match(template, /id="installStatus"[^>]*hidden>✓ Tracker is already installed/);
  assert.match(template, /App colour/);
  assert.match(template, /Heading font/);
  assert.match(template, /Task \/ body font/);
  assert.match(template, /id="updateAppBtn"[^>]*disabled/);
  assert.match(template, /Uninstall Tracker/);
  assert.match(template, /id="checkUpdateBtn"[^>]*>⟳ Check for update/);
  assert.doesNotMatch(template, />Dark mode</);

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


test("recent colours migrate presets, dedupe, move to front, and cap at four", () => {
  assert.equal(normalizeHexColor("purple"), "#7c4dbd");
  assert.equal(normalizeHexColor("#ABC"), "#aabbcc");
  assert.deepEqual(
    addRecentColor(["#111111", "#222222", "#333333", "#444444"], "#222222"),
    ["#222222", "#111111", "#333333", "#444444"]
  );
  assert.deepEqual(
    addRecentColor(["#111111", "#222222", "#333333", "#444444"], "#555555"),
    ["#555555", "#111111", "#222222", "#333333"]
  );
  assert.deepEqual(normalizeRecentColors(["green", "#2f7d5b", "bad"]), ["#2f7d5b"]);
  const settings = normalizeSettings({ appColor: "purple" });
  assert.equal(settings.appColor, "#7c4dbd");
  assert.deepEqual(settings.recentColors, ["#7c4dbd"]);
  assert.equal(settings.textSize, 100);
  const yellow = readableColorTokens("#ffff00");
  assert.notEqual(yellow.accent, "#ffff00");
  assert.equal(yellow.onAccent, "#ffffff");
});

test("keep for next day defaults on, one-day tasks roll off, kept tasks untick", () => {
  const migrated = normalizeTask({ id: "old", title: "Old" }, "2026-12-21");
  assert.equal(migrated.keepForNextDay, true);
  const rolled = rolloverPage([
    { id: "keep", title: "Keep", keepForNextDay: true },
    { id: "once", title: "Once", keepForNextDay: false, oneDayDate: "2026-12-21" },
    { id: "future-once", title: "Future", keepForNextDay: false, oneDayDate: "2026-12-22" }
  ], ["keep", "once", "future-once"], "2026-12-21", "2026-12-22");
  assert.deepEqual(rolled.tasks.map((task) => task.id), ["keep", "future-once"]);
  assert.deepEqual(rolled.doneIds, []);
});

test("weekly improvement handles comparison and missing weeks", () => {
  const days = {
    "2026-12-10": { date: "2026-12-10", percent: 50 },
    "2026-12-20": { date: "2026-12-20", percent: 75 },
    "2026-12-21": { date: "2026-12-21", percent: 85 }
  };
  const weekly = weeklyImprovement(days, "2026-12-21");
  assert.equal(weekly.thisWeek.average, 80);
  assert.equal(weekly.lastWeek.average, 50);
  assert.equal(weekly.difference, 30);
  assert.equal(weeklyImprovement({}, "2026-12-21").difference, null);
  assert.equal(weeklyImprovement({ "2026-12-21": days["2026-12-21"] }, "2026-12-21").hasComparison, false);
});

test("due date labels and snapshot preserve due date and daily note", () => {
  assert.equal(dueDateLabel("2026-12-21", "2026-12-21"), "Due Today");
  assert.equal(dueDateLabel("2026-12-22", "2026-12-21"), "Due Tomorrow");
  assert.equal(dueDateLabel("2026-12-19", "2026-12-21"), "Overdue · 2 days");
  assert.match(dueDateLabel("2026-12-25", "2026-12-21"), /^Due /);
  const snapshot = createSnapshot(
    "2026-12-21",
    [{ id: "assignment", title: "Assignment", dueDate: "2026-12-22", keepForNextDay: false }],
    [],
    "2026-12-21T15:00:00.000Z",
    "Practised DevOps"
  );
  assert.equal(snapshot.tasks[0].dueDate, "2026-12-22");
  assert.equal(snapshot.note, "Practised DevOps");
  assert.deepEqual(excelRows({ "2026-12-21": snapshot }, "today")[1], ["2026-12-21", "Assignment", "", "No", "", "Practised DevOps"]);
});

test("common search groups all four tabs without changing data", () => {
  const state = {
    tasks: [{ id: "practice", title: "Preparation & practice", description: "Class notes", symbols: ["study"] }],
    studyTasks: [{ id: "devops", title: "DevOps practice", dueDate: "2026-12-22", symbols: ["deadline"] }],
    outingPlanTasks: [{ id: "shop", title: "Buy vegetables", symbols: ["shopping"] }],
    days: {
      "2026-12-20": {
        date: "2026-12-20", percent: 85, done: 11, total: 13,
        note: "Practice improved",
        tasks: [{ id: "practice", title: "Practice", done: true }]
      }
    }
  };
  const before = JSON.stringify(state);
  const results = searchAll(state, "practice", "2026-12-21");
  assert.deepEqual(results.today.map((item) => item.id), ["practice"]);
  assert.deepEqual(results.study.map((item) => item.id), ["devops"]);
  assert.deepEqual(results.outingPlan, []);
  assert.deepEqual(results.summary.map((item) => item.date), ["2026-12-20"]);
  assert.equal(JSON.stringify(state), before);
  assert.equal(searchAll(state, "shopping", "2026-12-21").outingPlan[0].id, "shop");
});

test("reminder only shows when enabled, due, unsaved, and not snoozed", () => {
  const settings = { reminderEnabled: true, reminderTime: "21:30" };
  assert.equal(shouldShowReminder(settings, {}, "2026-12-21", new Date(2026, 11, 21, 21, 31)), true);
  assert.equal(shouldShowReminder(settings, {}, "2026-12-21", new Date(2026, 11, 21, 21, 0)), false);
  assert.equal(shouldShowReminder(settings, { "2026-12-21": {} }, "2026-12-21", new Date(2026, 11, 21, 22, 0)), false);
  assert.equal(shouldShowReminder(
    { ...settings, reminderSnoozedUntil: new Date(2026, 11, 21, 22, 30).toISOString() },
    {},
    "2026-12-21",
    new Date(2026, 11, 21, 22, 0)
  ), false);
});


test("Notes add handler is early, guarded, and updates immediately without leaving Settings", () => {
  const appScript = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const template = fs.readFileSync(path.join(root, "page-template.js"), "utf8");
  const notesSubmit = appScript.indexOf('notesForm.addEventListener("submit"');
  const applySettings = appScript.indexOf("function applySettings()");
  const addFormStart = appScript.indexOf('addForm.addEventListener("submit"');
  assert.ok(notesSubmit > 0 && notesSubmit < applySettings, "Notes listener must register early, before feature wiring");
  assert.ok(notesSubmit < addFormStart, "Notes listener must not depend on Add-task wiring");
  assert.match(appScript, /function normalizeNotesSafe\(notes\) \{[\s\S]*typeof window\.Routine\.normalizeNotes === "function"/);
  assert.match(appScript, /notes: normalizeNotesSafe\(value\.notes \|\| value\.futureNotes \|\| value\.updateNotes\)/);
  assert.equal((appScript.match(/window\.Routine\.normalizeNotes\(/g) || []).length, 1, "only the safe wrapper may call Routine.normalizeNotes");
  assert.match(appScript, /notesForm\.addEventListener\("submit", \(event\) => \{\s*event\.preventDefault\(\);/);
  assert.match(appScript, /state\.notes = normalizeNotesSafe\(\[[\s\S]*?newNoteInput\.value = "";\s*renderNotes\(\);\s*persist\(\);/);
  assert.match(appScript, /keepNotesSettingsOpen\(\);[\s\S]*newNoteInput\.focus\(\)/);
  assert.match(appScript, /window\.__trackerNotesReady = true;/);
  assert.match(appScript, /consumePendingNotes\(\)/);
  assert.match(appScript, /tracker-pending-notes/);
  // Inline capture guard exists before external routine/app scripts and
  // queues/renders a note instead of ever allowing a form reload.
  assert.ok(template.indexOf('form.dataset.notesGuard') < template.indexOf('src="${asset("routine.js")}"'));
  assert.match(template, /form\.addEventListener\("submit", function \(event\) \{\s*event\.preventDefault\(\);/);
  assert.match(template, /window\.__trackerPendingNotes = pending;/);
  assert.match(template, /localStorage\.setItem\("tracker-pending-notes"/);
  // Page/routine version consistency check.
  assert.match(template, /data-app-version="\$\{assetVersion\}"/);
  assert.match(appScript, /EXPECTED_APP_VERSION !== ROUTINE_APP_VERSION/);
  assert.match(appScript, /tracker-cache-retry-/);
  assert.equal((appScript.match(/getNewSymbols = buildSymbolPicker/g) || []).length, 1);
});

test("expanded design UI markers are present and superseded controls are gone", () => {
  const template = fs.readFileSync(path.join(root, "page-template.js"), "utf8");
  const appScript = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const styles = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  const worker = fs.readFileSync(path.join(root, "service-worker.js"), "utf8");

  assert.equal(APP_VERSION, "20261221-26");
  assert.ok(WHATS_NEW.length >= 3);
  assert.match(template, /id="searchBtn"[^>]*>🔎/);
  assert.ok(template.indexOf('id="searchBtn"') < template.indexOf('id="profileBtn"'));
  assert.doesNotMatch(template, /Summary<\/button>\s*<button[^>]*>🔎/);
  assert.match(template, /id="searchPanel"[^>]*hidden/);
  assert.match(template, /class="search-line"/);
  assert.match(template, /Recent colours/);
  assert.match(template, /id="customColorInput" type="color"/);
  assert.doesNotMatch(template, />Green<|>Purple<|>Blue<|>Pink<|>Orange<|>Teal</);
  assert.match(template, /id="newKeepForNextDay"[^>]*checked/);
  assert.match(template, /Keep for next day/);
  assert.match(template, /id="dailyNoteInput"/);
  assert.match(template, /id="profileNameInput"/);
  assert.match(template, /Text size/);
  assert.match(template, /Save-day reminder/);
  assert.match(template, /What's new/);
  assert.match(template, /Task deleted/);
  assert.match(template, /20261221-26/);

  assert.match(appScript, /searchAll\(state, query, todayKey\)/);
  assert.match(appScript, /addRecentColor/);
  assert.match(appScript, /customColorInput\.disabled = isDark/);
  assert.match(appScript, /button\.disabled = isDark/);
  assert.match(appScript, /rolloverPage/);
  assert.match(appScript, /summarizePageSummary/);
  assert.match(appScript, /dueDateLabel/);
  assert.match(appScript, /showUndoDelete/);
  assert.match(appScript, /10000/);
  assert.match(appScript, /Saved to \$\{dataFolderHandle\.name\}/);
  assert.match(appScript, /Saving to \$\{dataFolderHandle\.name\}…/);
  assert.match(appScript, /shouldShowReminder/);
  assert.match(appScript, /Notification\.requestPermission/);
  assert.match(appScript, /whatsNewSeenVersion/);
  assert.match(appScript, /"\.\/service-worker\.js"/);
  assert.doesNotMatch(appScript, /service-worker\.js\?v=/);
  assert.doesNotMatch(appScript, /APP_COLORS|color\.light|color\.dark/);

  assert.match(styles, /\.profile-btn \{[^}]*width: 52px;[^}]*min-width: 52px;[^}]*max-width: 52px;[^}]*height: 52px;[^}]*flex: 0 0 52px;/s);
  assert.match(styles, /\.settings-avatar \{[^}]*width: 62px;[^}]*min-width: 62px;[^}]*max-width: 62px;[^}]*height: 62px;[^}]*flex: 0 0 62px;/s);
  assert.match(styles, /html \{ font-size: calc\(16px \* var\(--text-scale, 1\)\); \}/);
  assert.match(styles, /\.round-checkbox \{[^}]*border-radius: 50%;/s);
  assert.match(styles, /\.keep-next-day \{[^}]*background: transparent;[^}]*border: 0;[^}]*box-shadow: none;/s);
  assert.match(styles, /\.search-line \{[^}]*border-bottom: 2px solid var\(--accent\);[^}]*background: transparent;/s);
  assert.match(styles, /html\[data-theme="dark"\] \{[^}]*--accent: #f5f3ef;[^}]*--accent-soft: #343943;/s);
  assert.doesNotMatch(styles, /#62b98d|accent-color/);
  assert.match(worker, /tracker-v26/);
});


test("recent emojis dedupe, move to front, and cap at four", () => {
  assert.deepEqual(addRecentEmoji(["🌸", "🦋", "🌙", "⭐"], "🌙"), ["🌙", "🌸", "🦋", "⭐"]);
  assert.deepEqual(addRecentEmoji(["🌸", "🦋", "🌙", "⭐"], "🐱"), ["🐱", "🌸", "🦋", "🌙"]);
  assert.deepEqual(normalizeRecentEmojis(["🌸", "🌸", "bad"]), ["🌸"]);
  const settings = normalizeSettings({ profileEmoji: "🦋" });
  assert.deepEqual(settings.recentEmojis, ["🦋"]);
});

test("profile name is mandatory and cannot be blank", () => {
  assert.equal(isValidProfileName("Yashashwini"), true);
  assert.equal(isValidProfileName("  "), false);
  const template = fs.readFileSync(path.join(root, "page-template.js"), "utf8");
  const appScript = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.match(template, /Profile name <span class="required-mark"/);
  assert.match(template, /id="profileNameInput"[^>]*required/);
  assert.match(template, /Profile name is required/);
  assert.doesNotMatch(template, /Profile name \(optional\)/);
  assert.match(appScript, /validateProfileName\(true\)/);
  assert.match(appScript, /saveProfileBtn\.disabled = !valid/);
});

test("profile Save is top-right, auto-saves, emoji closes box, and calendar notes popup exists", () => {
  const template = fs.readFileSync(path.join(root, "page-template.js"), "utf8");
  const appScript = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const styles = fs.readFileSync(path.join(root, "styles.css"), "utf8");

  // Save sits in the settings header (top-right), not under the name field
  const header = template.slice(template.indexOf('class="settings-header"'), template.indexOf('class="settings-section"'));
  assert.match(header, /class="settings-header-actions"/);
  assert.match(header, /id="saveProfileBtn"[^>]*>Save</);
  assert.ok(header.indexOf('id="saveProfileBtn"') < header.indexOf('id="closeSettingsBtn"'));
  assert.equal((template.match(/id="saveProfileBtn"/g) || []).length, 1);
  assert.doesNotMatch(template, />Save profile</);

  // Auto-save valid name; emoji/photo selection closes emoji box
  assert.match(appScript, /function autoSaveProfileName\(\)/);
  assert.match(appScript, /profileNameInput\.addEventListener\("input", \(\) => autoSaveProfileName\(\)\)/);
  assert.match(appScript, /function closeEmojiPicker\(\)/);
  assert.ok((appScript.match(/closeEmojiPicker\(\);/g) || []).length >= 2);

  // Clicking Save closes the profile/settings popup
  const saveHandler = appScript.slice(appScript.indexOf('saveProfileBtn.addEventListener'));
  assert.match(saveHandler.slice(0, 500), /settingsOverlay\.hidden = true/);

  // Notes symbol near Connect, popup with only the Console link, OK closes
  assert.ok(template.indexOf('id="googleConnectBtn"') < template.indexOf('id="googleNotesBtn"'));
  assert.match(template, /id="googleNotesBtn"[^>]*>📝</);
  assert.match(template, /id="googleNotesOverlay"[^>]*hidden/);
  assert.match(template, /id="googleNotesOkBtn"[^>]*>OK</);
  const notes = template.slice(template.indexOf('id="googleNotesOverlay"'), template.indexOf('id="undoToast"'));
  assert.equal((notes.match(/href=/g) || []).length, 1);
  assert.match(notes, /href="https:\/\/console\.cloud\.google\.com\/"[^>]*>Google Cloud Console</);
  assert.match(notes, /https:\/\/ndyashashwini\.github\.io/);
  assert.match(notes, /Authorized redirect URIs empty/);
  assert.match(notes, /Client ID only/);
  assert.match(notes, /Never paste the Client Secret/);
  assert.match(notes, /Do not enable billing, do not add a card, and do not activate the \$300 trial/);
  assert.match(notes, /Free for personal use/);
  assert.match(notes, /Refresh pulls today's schedule/);
  assert.match(notes, /Disconnect removes calendar events from Tracker only/);
  assert.match(notes, /reconnect anytime/);
  assert.match(appScript, /googleNotesBtn\.addEventListener\("click"/);
  assert.match(appScript, /googleNotesOkBtn\.addEventListener\("click"[\s\S]{0,200}googleNotesOverlay\.hidden = true/);
  assert.match(styles, /\.settings-header-actions \{/);
  assert.match(styles, /\.notes-symbol-btn \{/);
});

test("task start/end times migrate legacy text and validate order", () => {
  assert.deepEqual(parseLegacyTimeRange("7:00-9:00 AM"), { startTime: "07:00", endTime: "09:00" });
  assert.deepEqual(parseLegacyTimeRange("6:30-7:00 PM"), { startTime: "18:30", endTime: "19:00" });
  const migrated = normalizeTask({ id: "class", title: "Class", time: "7:00-9:00 AM" });
  assert.equal(migrated.startTime, "07:00");
  assert.equal(migrated.endTime, "09:00");
  assert.equal(migrated.time, "7:00 AM-9:00 AM");
  const labelOnly = normalizeTask({ id: "cook", title: "Cook", time: "Before 11:00 AM" });
  assert.equal(labelOnly.time, "Before 11:00 AM");
  assert.equal(validateTaskTimes("17:00", "17:30").ok, true);
  assert.equal(validateTaskTimes("17:30", "17:00").ok, false);
  assert.equal(validateTaskTimes("17:00", "").ok, false);
  assert.equal(formatTaskTimeBracket({ startTime: "07:00", endTime: "08:00", time: "7:00 AM-8:00 AM" }), "7 to 8 AM");
  assert.equal(formatTaskTimeBracket({ startTime: "18:30", endTime: "19:00" }), "6:30 to 7 PM");
  assert.equal(formatTaskTimeBracket({ startTime: "11:30", endTime: "12:00" }), "11:30 AM to 12 PM");
  assert.equal(formatTaskTimeBracket({ time: "after class" }), "after class");
  assert.equal(formatTaskTimeBracket({ time: "Before 11:00 AM", startTime: "11:00", endTime: "" }), "Before 11:00 AM");
  assert.equal(formatTaskTimeBracket({ startTime: "17:00" }), "5 PM");
  assert.equal(formatTaskTimeBracket({}), "");
  const snapshot = createSnapshot("2026-12-21", [migrated], ["class"]);
  assert.equal(snapshot.tasks[0].startTime, "07:00");
  assert.equal(excelRows({ "2026-12-21": snapshot }, "today")[1][2], "7:00 AM-9:00 AM");
});

test("google calendar normalization and overlap suggestion", () => {
  const calendars = normalizeCalendarList([
    { id: "primary", summary: "Personal", primary: true },
    { id: "birthdays", summary: "Birthdays" },
    { id: "primary", summary: "Duplicate" }
  ]);
  assert.deepEqual(calendars.map((calendar) => calendar.id), ["primary", "birthdays"]);
  const event = normalizeCalendarEvent({
    id: "call1",
    summary: "Project call",
    start: { dateTime: "2026-12-21T17:00:00" },
    end: { dateTime: "2026-12-21T17:45:00" }
  }, calendars[0]);
  assert.equal(event.source, "Google");
  assert.equal(event.calendarName, "Personal");
  assert.equal(normalizeCalendarEvents([event, event]).length, 1);
  const overlaps = findCalendarOverlaps(
    [{ id: "workout", title: "Workout", startTime: "17:00", endTime: "17:30" }],
    [event],
    "2026-12-21",
    []
  );
  assert.equal(overlaps.length, 1);
  assert.equal(overlaps[0].suggestedStartTime, "17:45");
  assert.equal(overlaps[0].suggestedEndTime, "18:15");
  assert.equal(findCalendarOverlaps(
    [{ id: "workout", title: "Workout", startTime: "17:00", endTime: "17:30" }],
    [event],
    "2026-12-21",
    [overlaps[0].key]
  ).length, 0);
});

test("timed tasks auto-arrange while untimed tasks keep manual slots", () => {
  const tasks = [
    { id: "untimed-a", title: "Untimed A" },
    { id: "cook", title: "Cook", startTime: "10:00", endTime: "11:00" },
    { id: "untimed-b", title: "Untimed B" },
    { id: "class", title: "Class", startTime: "07:00", endTime: "09:00" },
    { id: "same-a", title: "Same A", startTime: "18:30", endTime: "19:00" },
    { id: "same-b", title: "Same B", startTime: "18:30", endTime: "19:15" }
  ];
  assert.deepEqual(
    arrangeTasksByTime(tasks).map((task) => task.id),
    ["untimed-a", "class", "untimed-b", "cook", "same-a", "same-b"]
  );
  // Dragging the untimed task to the end changes only its manual slot;
  // timed tasks still fill their slots in start-time order.
  const dragged = [tasks[1], tasks[3], tasks[4], tasks[5], tasks[2], tasks[0]];
  assert.deepEqual(
    arrangeTasksByTime(dragged).map((task) => task.id),
    ["class", "cook", "same-a", "same-b", "untimed-b", "untimed-a"]
  );
  const template = fs.readFileSync(path.join(root, "page-template.js"), "utf8");
  const appScript = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.doesNotMatch(template + appScript, /drag me/i);
  assert.match(appScript, /function setPageTasks\(page, tasks\) \{\s*const arranged = arrangeTasksSafe\(tasks\);/);
  assert.match(appScript, /setPageTasks\(activePage, window\.Routine\.reorderByIds\(pageTasks\(\), orderedIds\)\)/);
  assert.match(appScript, /window\.Routine\.moveItem\(pageTasks\(\), item\.id/);
});

test("task overlap allows 15 minutes and warns with suggestion after that", () => {
  const allowed = findTaskOverlaps([
    { id: "class", title: "Class", startTime: "07:00", endTime: "09:00" },
    { id: "cook", title: "Cook", startTime: "08:45", endTime: "10:00" }
  ], "today", []);
  assert.equal(allowed.length, 0);

  const tasks = [
    { id: "class", title: "Class", startTime: "07:00", endTime: "09:00" },
    { id: "cook", title: "Cook", startTime: "08:30", endTime: "09:30" },
    { id: "clean", title: "Clean", startTime: "09:00", endTime: "09:45" }
  ];
  const overlaps = findTaskOverlaps(tasks, "study", []);
  assert.equal(overlaps.length, 1);
  assert.equal(overlaps[0].page, "study");
  assert.equal(overlaps[0].overlapMinutes, 30);
  assert.equal(overlaps[0].taskId, "cook");
  assert.equal(overlaps[0].suggestedStartTime, "09:45");
  assert.equal(overlaps[0].suggestedEndTime, "10:45");
  assert.equal(findTaskOverlaps(tasks, "study", [overlaps[0].key]).length, 0);
  // A dismissal is page-specific and time-specific.
  assert.equal(findTaskOverlaps(tasks, "outingPlan", [overlaps[0].key]).length, 1);
  assert.deepEqual(normalizeSettings({ taskOverlapDismissals: [overlaps[0].key, overlaps[0].key] }).taskOverlapDismissals, [overlaps[0].key]);

  const template = fs.readFileSync(path.join(root, "page-template.js"), "utf8");
  const appScript = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const styles = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  assert.match(template, /id="taskOverlapList" class="overlap-list task-overlap-list" hidden/);
  assert.match(appScript, /function renderTaskOverlaps\(\)/);
  assert.match(appScript, /findTaskOverlaps\(pageTasks\(\), activePage, dismissals\)/);
  assert.match(appScript, /Move task to \$\{window\.Routine\.formatClockTime\(overlap\.suggestedStartTime\)\}/);
  assert.match(appScript, /keepBtn\.textContent = "Keep both";/);
  assert.match(styles, /\.task-overlap-list \{ margin-top: \.875rem; \}/);
});

test("required updates UI: reminder switch, emoji picker, calendar, backup", () => {
  const template = fs.readFileSync(path.join(root, "page-template.js"), "utf8");
  const appScript = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const styles = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");

  assert.match(template, /Remind me to save the day<\/span>\s*<span id="reminderBell"[^>]*>🔕<\/span>\s*<label class="small-switch">/);
  assert.doesNotMatch(template + appScript, /Allow notifications|notificationPermissionBtn/);
  assert.match(appScript, /Notification\.requestPermission/);
  assert.match(appScript, /reminderBell\.textContent = state\.settings\.reminderEnabled \? "🔔" : "🔕"/);

  assert.match(template, /id="settingsAvatarBtn"/);
  assert.match(template, /id="emojiPicker"[^>]*hidden/);
  assert.match(template, /Recent emojis/);
  assert.match(template, /All emojis/);
  assert.match(appScript, /addRecentEmoji/);
  assert.match(template, />Use emoji</);

  assert.match(template, /id="newStartTime" type="hidden"/);
  assert.match(template, /id="newEndTime" type="hidden"/);
  assert.doesNotMatch(template, /type="time"/);
  assert.doesNotMatch(appScript, /type = "time"/);
  assert.match(template, /data-clock-target="newStartTime"/);
  assert.match(template, /data-clock-target="newEndTime"/);
  assert.match(template, /data-clock-target="reminderTimeInput"/);
  assert.match(template, /id="clockPickerOverlay"/);
  assert.equal((template.match(/data-clock-hour=/g) || []).length, 12);
  assert.match(template, /data-clock-period="AM"/);
  assert.match(template, /data-clock-period="PM"/);
  for (const minute of [0, 15, 30, 45]) assert.match(template, new RegExp(`data-clock-minute="${minute}"`));
  assert.match(template, /id="clockMinuteInput" type="number" min="0" max="59"/);
  assert.match(template, /id="clockClearBtn"/);
  assert.match(template, /id="clockCancelBtn"/);
  assert.match(template, /id="clockDoneBtn"/);
  assert.match(appScript, /openClockPicker/);
  assert.match(appScript, /bindClockButton\(button, input, labelText, true\)/);
  assert.match(appScript, /ArrowRight/);
  assert.match(styles, /\.clock-face/);
  assert.match(styles, /\.clock-period/);
  assert.match(appScript, /validateTaskTimes/);

  assert.match(template, /Google Calendar/);
  assert.match(template, /id="googleClientIdInput"/);
  assert.match(template, /Connect Google Calendar/);
  assert.match(template, /Today’s schedule/);
  assert.match(appScript, /calendar\.readonly/);
  assert.match(appScript, /calendarList/);
  assert.match(appScript, /findCalendarOverlaps/);
  assert.match(appScript, /Keep both/);
  assert.match(readme, /https:\/\/ndyashashwini\.github\.io/);
  assert.match(readme, /Do not copy or paste any client secret/);

  assert.match(template, /Backup before sync/);
  assert.equal((template.match(/>Backup data<\/button>/g) || []).length, 1);
  assert.equal((template.match(/>Restore data<\/label>/g) || []).length, 1);
  assert.equal((template.match(/id="downloadExcelBtn"[^>]*>Download data\.xlsx<\/button>/g) || []).length, 1);
  assert.equal((template.match(/id="downloadJsonBtn"[^>]*>Download data\.json<\/button>/g) || []).length, 1);
  const summarySection = template.slice(template.indexOf('id="summaryPage"'), template.indexOf('id="settingsOverlay"'));
  assert.doesNotMatch(summarySection, /downloadExcelBtn|downloadJsonBtn|backup-data-btn|importJsonInput|Download data|Backup data|Restore data|summaryStorageStatus|Outing plan summary/);
  const dataSection = template.slice(template.indexOf('data-settings-panel="data"'), template.indexOf('data-settings-panel="app"'));
  assert.match(dataSection, /Backup data/);
  assert.match(dataSection, /Restore data/);
  assert.match(dataSection, /Download data\.xlsx/);
  assert.match(dataSection, /Download data\.json/);
  assert.match(appScript, /downloadExcelBtn\.addEventListener/);
  assert.match(appScript, /tracker-data\.xlsx/);
  assert.match(appScript, /buildExcelWorkbook\(state\.days\)/);
  assert.doesNotMatch(template + appScript, /Export CSV|exportCsvBtn|buildCsv|\.csv/);
  assert.equal((template.match(/id="lastSavedStatus"/g) || []).length, 1);
  assert.doesNotMatch(template + appScript, /id="storageStatus"|storageStatus/);
  assert.match(appScript, /saveDayBtn\.hidden = false/);
  assert.match(appScript, /createDaySnapshot\([\s\S]*outingPlan: \{ tasks: state\.outingPlanTasks, doneIds: state\.current\.outingPlanDoneIds \}/);
  assert.match(template, /id="summaryAccordion"/);
  assert.match(appScript, /let openSummarySection = "today"/);
  assert.match(appScript, /renderSummarySection\("today", "📅 Today summary"/);
  assert.match(appScript, /renderSummarySection\("study", "📚 Study summary"/);
  assert.doesNotMatch(appScript, /renderSummarySection\("outingPlan"/);
  assert.match(appScript, /summaryDonut\("Daily"/);
  assert.match(appScript, /summaryDonut\("Weekly"/);
  assert.match(appScript, /summaryDonut\("Monthly"/);
  assert.match(appScript, /downloadJsonBtn\.addEventListener/);
  assert.match(appScript, /downloadFile\("tracker-data\.json"/);
  assert.doesNotMatch(appScript, /tracker-history-|tracker-backup-/);
  assert.match(template, /data-settings-section="notes"[^>]*>📝 Notes/);
  assert.ok(template.indexOf('data-settings-section="uninstall"') < template.indexOf('data-settings-section="notes"'));
  assert.match(template, /data-settings-panel="notes"[\s\S]*id="notesForm"[\s\S]*id="newNoteInput"[\s\S]*Add note[\s\S]*id="notesList"/);
  assert.match(appScript, /notes: normalizeNotesSafe\(value\.notes \|\| value\.futureNotes \|\| value\.updateNotes\)/);
  assert.match(appScript, /function renderNotes\(\)/);
  assert.match(appScript, /checkbox\.className = "round-checkbox-input"/);
  assert.match(appScript, /note\.done = checkbox\.checked;[\s\S]*renderNotes\(\);[\s\S]*persist\(\);/);
  assert.match(appScript, /state\.notes = normalizeNotesSafe\(state\.notes\)\.filter[\s\S]*renderNotes\(\);[\s\S]*persist\(\);/);
  assert.match(appScript, /notesForm\.addEventListener\("submit"/);
  assert.match(appScript, /async function backupData/);
  assert.match(appScript, /persist\(true\)/);
  // Folder location is always visible in Data & Backup, with status + update
  assert.match(dataSection, /id="folderLocationName"/);
  assert.match(dataSection, /id="folderLocationState"/);
  assert.match(dataSection, /Connected \/ Not chosen \/ Permission needed|Folder location/);
  assert.equal((template.match(/id="updateFolderLocationBtn"[^>]*>Update folder location<\/button>/g) || []).length, 1);
  assert.match(dataSection, /Update folder location/);
  assert.match(appScript, /folderStatus = "permission-needed"/);
  assert.match(appScript, /folderStatus = "unsupported"/);
  assert.match(appScript, /chooseFolder\(\{ preserveCurrentState: true, reusePermissionHandle: false \}\)/);
  assert.match(appScript, /previous folder is never written or deleted/);
  // Save day / Backup data popup gate; ticks do not call the gate
  assert.match(template, /id="folderRequiredOverlay"/);
  assert.match(template, /Can’t save data without database folder/);
  assert.match(template, /id="folderRequiredChooseBtn"[^>]*>Choose folder<\/button>/);
  assert.match(template, /id="folderRequiredCancelBtn"[^>]*>Cancel<\/button>/);
  assert.match(appScript, /async function saveToday\(\) \{\s*if \(!\(await ensureFolderForSave\("saveDay"\)\)\)/);
  assert.match(appScript, /async function backupData\(\) \{\s*if \(!\(await ensureFolderForSave\("backupData"\)\)\) return;/);
  assert.equal((appScript.match(/ensureFolderForSave\(/g) || []).length, 3); // definition + Save day + Backup data only
  assert.match(appScript, /cannot choose a database folder/);
  assert.match(appScript, /folderRequiredChooseBtn\.textContent = supported \? "Choose folder" : "Continue"/);
  // First-open banner only when no folder handle exists
  assert.match(appScript, /if \(!storageSetup \|\| dataFolderHandle\) return;/);
});


test("landing page, settings sections, calendar auto-refresh, shared version history", () => {
  const template = fs.readFileSync(path.join(root, "page-template.js"), "utf8");
  const appScript = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const styles = fs.readFileSync(path.join(root, "styles.css"), "utf8");

  // Shared version history: What's new is the latest entry, prior versions kept
  assert.equal(VERSION_HISTORY[0].version, APP_VERSION);
  assert.deepEqual(WHATS_NEW, VERSION_HISTORY[0].changes);
  assert.deepEqual(
    VERSION_HISTORY.slice(0, 4).map((entry) => entry.version),
    ["20261221-26", "20261221-25", "20261221-24", "20261221-23"]
  );
  assert.ok(VERSION_HISTORY.length >= 6);
  assert.match(appScript, /VERSION_HISTORY\[0\]\.changes/);
  assert.match(appScript, /renderVersionHistory\(landingVersionHistory\)/);
  assert.match(appScript, /renderVersionHistory\(settingsVersionHistory\)/);

  // Browser = landing only; standalone/local dev = app
  assert.match(template, /dataset\.surface = standalone \|\| localDev \? "app" : "landing"/);
  assert.match(template, /id="landingPage"/);
  assert.match(template, /id="trackerApp"/);
  assert.equal((template.match(/class="landing-picture[ "]/g) || []).length, 6);
  for (const title of ["📅 Today", "📚 Study", "Outing plan", "Summary", "📅 Calendar", "🌸 Profile"]) {
    assert.ok(template.includes(title), title);
  }
  assert.match(template, /What Tracker helps with/);
  assert.match(template, /How to install/);
  assert.match(template, /Add to Home Screen/);
  assert.match(template, /Chrome Apps/);
  assert.match(template, /id="openAppGuidance"/);
  assert.match(template, /id="landingVersionHistory"/);
  assert.match(template, /Latest version <strong>20261221-26<\/strong>/);
  assert.match(styles, /html\[data-surface="landing"\] #trackerApp/);
  assert.match(styles, /html\[data-surface="app"\] #landingPage/);
  // Landing never renders/persists the personal app
  assert.match(appScript, /if \(!isLandingPage\) \{[\s\S]*initStorage\(\)/);
  // Install controls live on the landing page, before the app markup
  assert.ok(template.indexOf('id="installBtn"') < template.indexOf('id="trackerApp"'));
  assert.ok(template.indexOf('id="installStatus"') < template.indexOf('id="trackerApp"'));

  // Settings organised into the seven agreed sections, one panel at a time
  for (const section of ["profile", "appearance", "reminder", "calendar", "data", "app", "uninstall", "notes"]) {
    assert.match(template, new RegExp(`data-settings-section="${section}"`));
    assert.match(template, new RegExp(`data-settings-panel="${section}"`));
  }
  assert.match(appScript, /function showSettingsSection\(sectionId\)/);
  assert.match(styles, /\.settings-layout \{[\s\S]*?display: grid; grid-template-columns: 196px/);
  assert.match(styles, /\.settings-panel-section\[hidden\] \{ display: none; \}/);

  // Fixed-size Settings popup: header stable, section content scrolls inside
  assert.match(template, /class="settings-panel settings-popup"/);
  assert.match(styles, /#settingsOverlay \{ overflow: hidden; \}/);
  assert.match(styles, /#settingsOverlay \.settings-popup \{[\s\S]*?width: min\(860px, 100%\);[\s\S]*?height: min\(760px, calc\(100dvh - 32px\)\);[\s\S]*?display: flex;[\s\S]*?overflow: hidden;/);
  assert.match(styles, /#settingsOverlay \.settings-header \{ flex: 0 0 auto; \}/);
  assert.match(styles, /\.settings-layout \{[\s\S]*?flex: 1 1 auto; min-height: 0;/);
  assert.match(styles, /\.settings-panels \{[\s\S]*?min-height: 0; overflow-y: auto;/);
  assert.match(styles, /@media \(max-width: 720px\)[\s\S]*?#settingsOverlay \.settings-popup \{[\s\S]*?height: calc\(100dvh - 20px\);/);

  // Version dropdown/accordion is identical on landing + app, latest open
  assert.match(appScript, /toggle\.className = "version-toggle"/);
  assert.match(appScript, /const isOpen = index === 0;/);
  assert.match(appScript, /toggle\.setAttribute\("aria-expanded", String\(isOpen\)\)/);
  assert.match(appScript, /toggle\.setAttribute\("aria-controls", panelId\)/);
  assert.match(appScript, /panel\.hidden = !isOpen;/);
  assert.match(appScript, /toggle\.addEventListener\("click"/);
  assert.match(appScript, /panel\.hidden = !nextOpen;/);
  assert.match(styles, /\.version-panel\[hidden\] \{ display: none; \}/);
  assert.match(styles, /\.version-toggle\[aria-expanded="false"\] \.version-chevron/);

  // Calendar auto-refresh: only Manual / On app open / Every hour
  assert.deepEqual(GOOGLE_AUTO_REFRESH_OPTIONS.map((option) => option.id), ["manual", "open", "hourly"]);
  assert.equal(normalizeSettings({}).googleAutoRefresh, "manual");
  assert.equal(normalizeSettings({ googleAutoRefresh: "hourly" }).googleAutoRefresh, "hourly");
  assert.equal(normalizeSettings({ googleAutoRefresh: "weekly" }).googleAutoRefresh, "manual");
  for (const mode of ["manual", "open", "hourly"]) {
    assert.match(template, new RegExp(`data-google-auto-refresh="${mode}"[^>]*disabled`));
  }
  assert.doesNotMatch(template, /data-google-auto-refresh="(15|daily|weekly)"/);
  // Disconnected: refresh/auto-refresh/choices disabled; connect/notes/client enabled
  assert.match(template, /id="googleRefreshBtn"[^>]*disabled/);
  assert.match(template, /id="googleDisconnectBtn"[^>]*disabled/);
  assert.match(appScript, /googleRefreshBtn\.disabled = !connected/);
  assert.match(appScript, /button\.disabled = !connected/);
  assert.match(appScript, /input\.disabled = !connected/);
  assert.match(appScript, /googleConnectBtn\.disabled = false/);
  assert.match(appScript, /googleNotesBtn\.disabled = false/);
  // Single hourly timer + in-flight guard, plain expired-permission message
  assert.match(appScript, /if \(googleAutoRefreshTimer\) return;/);
  assert.match(appScript, /60 \* 60 \* 1000/);
  assert.match(appScript, /if \(googleRefreshPromise\) return googleRefreshPromise;/);
  assert.match(appScript, /maybeAutoRefreshCalendarOnOpen/);
  assert.match(appScript, /Google permission expired\. Please reconnect/);
});

test("compact settings sidebar, bracket task time, smaller description", () => {
  const appScript = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const styles = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  // Sidebar rows must not stretch over the fixed popup height
  assert.match(styles, /\.settings-nav \{[\s\S]*?align-content: start; grid-auto-rows: min-content;/);
  assert.match(styles, /\.settings-nav-btn \{[\s\S]*?padding: \.5625rem \.6875rem;/);
  assert.match(styles, /@media \(max-width: 720px\)[\s\S]*?\.settings-nav \{ display: flex; gap: \.25rem; padding: \.5rem;/);
  // Fixed popup + internal scroll preserved
  assert.match(styles, /#settingsOverlay \.settings-popup \{[\s\S]*?height: min\(760px, calc\(100dvh - 32px\)\);/);
  assert.match(styles, /\.settings-panels \{[\s\S]*?overflow-y: auto;/);
  // Time in brackets after title; no separate time line
  assert.match(appScript, /formatTaskTimeBracket\(item\)/);
  assert.match(appScript, /time\.className = "item-time-bracket";/);
  assert.match(appScript, /time\.textContent = ` \(\$\{bracketTime\}\)`;/);
  assert.match(appScript, /title\.appendChild\(time\);/);
  assert.doesNotMatch(appScript, /item-time"/);
  assert.match(styles, /\.item-time-bracket \{ color: var\(--muted\);/);
  // Description smaller below; modest compact spacing
  assert.match(styles, /\.item-description \{[\s\S]*?font-size: \.84em;[\s\S]*?line-height: 1\.35;[\s\S]*?margin-top: \.125rem;/);
  assert.match(styles, /\.checklist li\.task-bubble \{[\s\S]*?padding: \.6875rem \.75rem \.6875rem 1\.0625rem;/);
  assert.match(styles, /\.app \{[\s\S]*?padding: 1\.25rem 1rem 2rem;/);
});

test("Add/Edit form: title+time label row1, start+end row2, description below", () => {
  const template = fs.readFileSync(path.join(root, "page-template.js"), "utf8");
  const appScript = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const styles = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  // Row 1: exact title placeholder + time label, before the time-fields row
  assert.match(template, /id="newTitle"[^>]*placeholder="Title e\.g\. Workout"/);
  assert.doesNotMatch(template, /Read 10 pages/);
  assert.ok(template.indexOf('id="newTitle"') < template.indexOf('id="newTime"'));
  assert.ok(template.indexOf('id="newTime"') < template.indexOf('class="time-fields"'));
  // Row 2: start + end inside one time-fields wrapper, description after it
  const row2 = template.slice(template.indexOf('class="time-fields"'), template.indexOf('id="newDescription"'));
  assert.match(row2, /<span>Start time<\/span>[\s\S]*id="newStartTime"[\s\S]*<span>End time<\/span>[\s\S]*id="newEndTime"/);
  assert.ok(template.indexOf('id="newDescription"') > template.indexOf('id="newEndTime"'));
  // Edit form: same placeholder + same append order (title, label, timeFields, error, description)
  assert.match(appScript, /titleInput\.placeholder = "Title e\.g\. Workout";/);
  assert.match(appScript, /timeInput\.placeholder = "Time label \(optional\)";/);
  assert.match(appScript, /form\.append\(titleInput, timeInput, timeFields, timeError, descriptionInput, dueDateWrap, symbolField, keepControl\.element, editActions\);/);
  // Two-column form grid; time-fields full row, equal columns; responsive stack only when narrow
  assert.match(styles, /\.task-form \{[\s\S]*?grid-template-columns: minmax\(0, 1\.6fr\) minmax\(0, 1fr\);/);
  assert.match(styles, /\.task-form \.time-fields, \.task-form \.form-error \{ grid-column: 1 \/ -1; \}/);
  assert.match(styles, /\.time-fields \{[\s\S]*?grid-template-columns: minmax\(0, 1fr\) minmax\(0, 1fr\);/);
  assert.match(styles, /@media \(max-width: 520px\) \{[\s\S]*?\.task-form \{ grid-template-columns: 1fr; \}/);
  assert.match(styles, /@media \(max-width: 360px\) \{[\s\S]*?\.time-fields \{ grid-template-columns: 1fr; \}/);
  assert.doesNotMatch(styles, /grid-template-columns: 1fr 170px auto/);
});

test("text size slider: whole-app percent, legacy migration, fixed avatar", () => {
  assert.equal(normalizeTextSize("small"), 95);
  assert.equal(normalizeTextSize("medium"), 100);
  assert.equal(normalizeTextSize("large"), 115);
  assert.equal(normalizeTextSize(85), 85);
  assert.equal(normalizeTextSize(125), 125);
  assert.equal(normalizeTextSize(102), 100);
  assert.equal(normalizeTextSize(200), 125);
  assert.equal(normalizeTextSize(10), 85);
  assert.equal(normalizeTextSize("bad"), 100);
  assert.equal(normalizeSettings({ textSize: "large" }).textSize, 115);
  assert.equal(normalizeSettings({ textSize: 110 }).textSize, 110);

  const template = fs.readFileSync(path.join(root, "page-template.js"), "utf8");
  const appScript = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const styles = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  assert.match(template, /id="textSizeSlider" type="range" min="85" max="125" step="5"/);
  assert.match(template, /text-size-a-small" aria-hidden="true">A</);
  assert.match(template, /text-size-a-large" aria-hidden="true">A</);
  assert.match(template, /id="textSizeValue"/);
  assert.match(template, /id="textSizeResetBtn"[^>]*>Reset to 100%<\/button>/);
  assert.doesNotMatch(template, /textSizeOptions/);
  assert.match(appScript, /--text-scale/);
  assert.match(appScript, /textSizeSlider\?\.addEventListener\("input"/);
  assert.match(appScript, /textSizeSlider\?\.addEventListener\("change", \(\) => persist\(\)\)/);
  assert.doesNotMatch(appScript, /\["small", "Small"\]/);
  // Whole-app scaling via root rem; description proportional to title
  assert.match(styles, /html \{ font-size: calc\(16px \* var\(--text-scale, 1\)\); \}/);
  assert.match(styles, /\.item-title \{ font-size: 1rem;/);
  assert.match(styles, /\.item-description \{[\s\S]*?font-size: \.84em;/);
  // Avatar/profile dimensions stay fixed px at any text size
  assert.match(styles, /\.profile-btn \{[^}]*width: 52px;[^}]*height: 52px;/s);
  assert.match(styles, /\.settings-avatar \{[^}]*width: 62px;[^}]*height: 62px;/s);
  assert.doesNotMatch(styles, /data-text-size="(small|medium|large)"/);
});

test("boxes and divider spacing scale with text size at min/default/max", () => {
  const styles = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  // No fixed-px padding/margin/gap remains: spacing is rem, so it grows at
  // 125%, stays compact at 85%, and is unchanged at the 100% default.
  assert.doesNotMatch(styles, /(padding|margin|gap)(-\w+)?:[^;}]*\dpx/);
  assert.match(styles, /\.checklist li\.task-bubble \{[\s\S]*?padding: \.6875rem \.75rem \.6875rem 1\.0625rem;/);
  assert.match(styles, /\.checklist li\.drop-placeholder \{[\s\S]*?min-height: 3rem;/);
  // Effective task-bubble vertical padding: 85% -> 9.35px, 100% -> 11px, 125% -> 13.75px
  for (const [percent, px] of [[85, 9.35], [100, 11], [125, 13.75]]) {
    assert.equal(Math.round(0.6875 * 16 * percent / 100 * 100) / 100, px);
  }
  // Fixed popup size + internal scroll preserved, so larger text scrolls
  // inside instead of clipping or resizing the popup.
  assert.match(styles, /width: min\(860px, 100%\);/);
  assert.match(styles, /height: min\(760px, calc\(100dvh - 32px\)\);/);
  assert.match(styles, /overflow-y: auto;/);
});


test("installed app auto update check: open/return/online, no periodic timer, manual button, status", () => {
  const template = fs.readFileSync(path.join(root, "page-template.js"), "utf8");
  const appScript = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const styles = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  const worker = fs.readFileSync(path.join(root, "service-worker.js"), "utf8");

  // Manual check always available in App & Version; Update only when ready
  assert.match(template, /id="checkUpdateBtn" class="secondary" type="button">⟳ Check for update/);
  assert.doesNotMatch(template, /id="checkUpdateBtn"[^>]*disabled/);
  assert.match(template, /id="updateAppBtn"[^>]*disabled>Update app/);
  assert.match(template, /id="updateStatus"[^>]*role="status">Checking for updates…/);
  assert.match(template, /id="updateLastChecked"/);
  assert.match(template, /checks automatically when the app opens/);
  // Centered modal popup on the installed-app main screen, not a header
  // banner and not only inside Profile/App & Version. Simple wording only.
  assert.doesNotMatch(template, /id="updateBanner"|update-banner/);
  assert.match(template, /id="updatePopupOverlay" class="settings-overlay update-popup-overlay" hidden/);
  assert.match(template, /class="settings-panel update-popup-panel" role="dialog" aria-modal="true" aria-labelledby="updatePopupTitle"/);
  assert.match(template, /id="updatePopupTitle">✨ New version available<\/h2>/);
  assert.match(template, /id="updatePopupText">Update Tracker now\?<\/p>/);
  assert.match(template, /id="updateNowBtn"[^>]*>Update now/);
  assert.match(template, /id="updateLaterBtn"[^>]*>Later/);
  assert.doesNotMatch(template, /pipeline/i);
  assert.match(styles, /\.update-popup-overlay \{ z-index: 150; \}/);
  assert.match(styles, /\.update-popup-panel \{[\s\S]*width: min\(440px, 100%\);[\s\S]*text-align: center;/);
  assert.match(styles, /html\[data-surface="landing"\] #updatePopupOverlay/);
  // Popup defers while editing/dragging/typing/another dialog is open,
  // then retries on render/dialog close/focusout; Later is session-only
  // and App & Version status + enabled Update remain.
  assert.match(appScript, /function isUpdatePopupSafeToShow\(\)/);
  assert.match(appScript, /isStandaloneApp && !isLandingPage && updateAvailable &&\s*updatePopupDismissedKey !== updatePopupKey/);
  assert.match(appScript, /!editingId && !document\.querySelector\("\.task-bubble\.dragging"\) && !typing && !anotherDialogOpen/);
  assert.match(appScript, /updatePopupPending = true;[\s\S]*updatePopupOverlay\.hidden = true;/);
  assert.match(appScript, /function dismissUpdatePopupForSession\(\) \{[\s\S]*updatePopupDismissedKey = updatePopupKey;[\s\S]*rememberUpdatePopupShown\(updatePopupKey\);[\s\S]*✨ New version available\. Tap Update app/);
  assert.match(appScript, /updateLaterBtn\.addEventListener\("click", dismissUpdatePopupForSession\)/);
  assert.match(appScript, /updateNowBtn\.addEventListener\("click", applyAppUpdate\)/);
  assert.match(appScript, /document\.addEventListener\("focusout", \(\) => setTimeout\(maybeShowUpdatePopup, 0\)\)/);
  // Regression: one modal, one popup per waiting version/session.
  // A versioned worker script URL used to reinstall the same version
  // after the update reload and show this popup a second time.
  assert.equal((template.match(/id="updatePopupOverlay"/g) || []).length, 1);
  assert.equal((template.match(/id="updateNowBtn"/g) || []).length, 1);
  assert.equal((template.match(/id="updateLaterBtn"/g) || []).length, 1);
  assert.match(appScript, /UPDATE_POPUP_SHOWN_SESSION_KEY/);
  assert.match(appScript, /getUpdatePopupShownKey\(\) === updatePopupKey && updatePopupVisibleKey !== updatePopupKey/);
  assert.match(appScript, /updatePopupVisibleKey = updatePopupKey;[\s\S]*rememberUpdatePopupShown\(updatePopupKey\);[\s\S]*updatePopupOverlay\.hidden = false;/);
  assert.match(appScript, /if \(updateMarkPromise\) return updateMarkPromise;/);
  assert.match(appScript, /watchedInstallingWorkers\.has\(worker\)/);
  assert.match(appScript, /updateCandidatePromises\.has\(worker\)/);
  assert.match(appScript, /serviceWorkerRegistrationPromise/);
  assert.match(appScript, /if \(updateInitAttached\) return;/);
  assert.match(appScript, /worker\.postMessage\(\{ type: "GET_VERSION" \}, \[channel\.port2\]\)/);
  assert.match(appScript, /if \(version && version === window\.Routine\.APP_VERSION\) return null;/);
  assert.match(worker, /const APP_VERSION = "20261221-26";/);
  assert.match(worker, /event\.data\.type === "GET_VERSION"[\s\S]*version: APP_VERSION/);
  assert.ok((appScript.match(/maybeShowUpdatePopup\(\);/g) || []).length >= 8);

  // Automatic checks: open, visibility return, focus, online; no periodic timer
  assert.match(appScript, /checkForAppUpdate\("open"\)/);
  assert.match(appScript, /visibilitychange[\s\S]*checkForAppUpdate\("visible"\)/);
  assert.match(appScript, /addEventListener\("focus", \(\) => checkForAppUpdate\("focus"\)\)/);
  assert.match(appScript, /addEventListener\("online", \(\) => checkForAppUpdate\("online"\)\)/);
  assert.doesNotMatch(appScript, /UPDATE_CHECK_INTERVAL_MS|updateCheckTimer|checkForAppUpdate\("hourly"\)/);
  assert.match(template, /does not keep checking periodically/);
  assert.match(appScript, /if \(updateCheckPromise\) return updateCheckPromise/);
  assert.match(appScript, /UPDATE_CHECK_MIN_GAP_MS/);
  assert.match(appScript, /checkUpdateBtn\.addEventListener\("click", \(\) => checkForAppUpdate\("manual"\)\)/);

  // Fresh SW script, waiting/installing detection, clear statuses
  assert.match(appScript, /navigator\.serviceWorker\.register\(\s*"\.\/service-worker\.js",\s*\{ updateViaCache: "none" \}/);
  assert.doesNotMatch(appScript, /service-worker\.js\?v=/);
  assert.match(appScript, /registration\.update\(\)/);
  assert.match(appScript, /addEventListener\("updatefound"/);
  assert.match(appScript, /watchInstallingWorker\(registration\.installing\)/);
  assert.match(appScript, /Checking for updates…/);
  assert.match(appScript, /✓ App is updated \(version \$\{window\.Routine\.APP_VERSION\}\)/);
  assert.match(appScript, /✨ New version available\. Tap Update app/);
  assert.match(appScript, /Last checked \$\{time\}/);
  assert.match(appScript, /You are offline\. Tracker will check again/);

  // Safe apply: no interrupt while editing/dragging, persist first,
  // SKIP_WAITING, single reload, first-install claim does not reload
  assert.match(appScript, /editingId \|\| document\.querySelector\("\.task-bubble\.dragging"\)/);
  assert.match(appScript, /await persist\(\);[\s\S]*SKIP_WAITING/);
  assert.match(appScript, /hadServiceWorkerController/);
  assert.match(appScript, /if \(!hadServiceWorkerController && !applyingUpdate\) return/);
  assert.match(appScript, /if \(refreshingForUpdate\) return;\s*refreshingForUpdate = true;\s*window\.location\.reload\(\)/);

  // Worker: versioned shell fetched fresh, network-first, claim in activate
  assert.match(worker, /tracker-v26/);
  assert.match(worker, /app\.js\?v=20261221-26/);
  assert.match(worker, /new Request\(url, \{ cache: "reload" \}\)/);
  assert.match(worker, /fetch\(event\.request, \{ cache: "reload" \}\)/);
  assert.match(worker, /\.then\(\(\) => self\.clients\.claim\(\)\)/);
  assert.doesNotMatch(worker, /caches\.match\(event\.request, \{ ignoreSearch: true \}\)/);
  assert.equal((worker.match(/self\.skipWaiting\(\)/g) || []).length, 1);
});


test("Outing plan rename and disabled Budget connector", () => {
  const template = fs.readFileSync(path.join(root, "page-template.js"), "utf8");
  const appScript = fs.readFileSync(path.join(root, "app.js"), "utf8");
  const styles = fs.readFileSync(path.join(root, "styles.css"), "utf8");
  assert.match(template, /data-page="today"[^>]*>📅 Today/);
  assert.match(template, /data-page="study"[^>]*>📚 Study/);
  assert.match(template, /data-page="outingPlan"[^>]*><svg class="outing-plan-icon"[^>]*aria-hidden="true"[^>]*>[\s\S]*?class="outing-plan-map"[\s\S]*?class="outing-plan-drop"[\s\S]*?class="outing-plan-drop-center"[\s\S]*?<\/svg>Outing plan/);
  assert.match(template, /data-page="summary"[^>]*><svg class="summary-icon"[^>]*aria-hidden="true"[\s\S]*?class="summary-bar summary-bar-one"[\s\S]*?class="summary-bar summary-bar-two"[\s\S]*?class="summary-bar summary-bar-three"[\s\S]*?<\/svg>Summary/);
  assert.match(template, /<h2><svg class="summary-icon"[\s\S]*?<\/svg>Summary<\/h2>/);
  assert.match(template, /<h3><svg class="summary-icon"[\s\S]*?<\/svg>Summary<\/h3>/);
  assert.doesNotMatch(template + appScript, /🕰️|📊 History|data-page="history"|id="historyPage"|Today history|Study history/);
  assert.match(template, /<h3><svg class="outing-plan-icon"[\s\S]*?<\/svg>Outing plan<\/h3>/);
  assert.match(template, /placeholder="Search Today, Study, Outing plan, Summary"/);
  assert.match(template, /id="budgetAppBtn"[^>]*disabled[^>]*aria-disabled="true"[^>]*title="Budget app link coming later"[^>]*hidden>Budget app ↗/);
  assert.ok(template.indexOf('id="pageTitle"') < template.indexOf('id="budgetAppBtn"'));
  assert.match(appScript, /outingPlan: \{ title: "Outing plan", addTitle: "Add an outing plan item"/);
  assert.match(appScript, /const OUTING_PLAN_ICON = `<svg class="outing-plan-icon"[^>]*aria-hidden="true"/);
  assert.match(appScript, /pageTitle\.innerHTML = `\$\{OUTING_PLAN_ICON\}<span>Outing plan<\/span>`/);
  assert.match(appScript, /heading\.innerHTML = `\$\{OUTING_PLAN_ICON\}<span>Outing plan<\/span>`/);
  assert.match(appScript, /outingPlan: "Outing plan"/);
  assert.doesNotMatch(template + appScript, /📍 Outing plan|🛣️ Outing plan/);
  assert.match(styles, /\.outing-plan-icon \{\s+width: 1\.3em;\s+height: 1\.18em;/);
  assert.match(styles, /\.outing-plan-drop \{ fill: #e5484d;/);
  assert.match(styles, /html\[data-theme="dark"\] \.outing-plan-map/);
  assert.match(appScript, /budgetAppBtn\.hidden = activePage !== "outingPlan"/);
  assert.match(appScript, /value\.lifeTasks/);
  assert.match(appScript, /value\.current\?\.lifeDoneIds/);
  assert.match(appScript, /outingPlanTasks: arrangeTasksSafe\(outingPlanPage\.tasks\)/);
  assert.doesNotMatch(template + appScript, /🛒 Life|Add a life item|No life items/);
  assert.match(styles, /\.budget-app-btn:disabled \{ opacity: \.55; cursor: not-allowed;/);
});
