const checklistEl = document.querySelector("#checklist");
const progressFill = document.querySelector("#progressFill");
const progressText = document.querySelector("#progressText");
const todayEl = document.querySelector("#today");
const addForm = document.querySelector("#addForm");
const addTitle = document.querySelector("#addTitle");
const addSection = document.querySelector("#addSection");
const taskPage = document.querySelector("#taskPage");
const summaryPage = document.querySelector("#summaryPage");
const pageTitle = document.querySelector("#pageTitle");
const filterBar = document.querySelector("#filterBar");
const emptyTasks = document.querySelector("#emptyTasks");
const saveDayBtn = document.querySelector("#saveDayBtn");
const budgetAppBtn = document.querySelector("#budgetAppBtn");
const installBtn = document.querySelector("#installBtn");
const installStatus = document.querySelector("#installStatus");
const openAppGuidance = document.querySelector("#openAppGuidance");
const landingVersionHistory = document.querySelector("#landingVersionHistory");
const settingsVersionHistory = document.querySelector("#settingsVersionHistory");
const settingsNavButtons = [...document.querySelectorAll("[data-settings-section]")];
const settingsPanels = [...document.querySelectorAll("[data-settings-panel]")];
const googleAutoRefreshButtons = [...document.querySelectorAll("[data-google-auto-refresh]")];
const profileBtn = document.querySelector("#profileBtn");
const profileAvatar = document.querySelector("#profileAvatar");
const searchBtn = document.querySelector("#searchBtn");
const searchPanel = document.querySelector("#searchPanel");
const searchInput = document.querySelector("#searchInput");
const closeSearchBtn = document.querySelector("#closeSearchBtn");
const searchResults = document.querySelector("#searchResults");
const lastSavedStatus = document.querySelector("#lastSavedStatus");
const reminderBanner = document.querySelector("#reminderBanner");
const reminderSaveBtn = document.querySelector("#reminderSaveBtn");
const reminderLaterBtn = document.querySelector("#reminderLaterBtn");
const dailyNoteWrap = document.querySelector("#dailyNoteWrap");
const dailyNoteInput = document.querySelector("#dailyNoteInput");
const undoToast = document.querySelector("#undoToast");
const undoDeleteBtn = document.querySelector("#undoDeleteBtn");
const storageSetup = document.querySelector("#storageSetup");
const storageSetupNote = document.querySelector("#storageSetupNote");
const chooseFolderBtn = document.querySelector("#chooseFolderBtn");
const useBrowserStorageBtn = document.querySelector("#useBrowserStorageBtn");
const folderLocationName = document.querySelector("#folderLocationName");
const folderLocationState = document.querySelector("#folderLocationState");
const folderLocationNote = document.querySelector("#folderLocationNote");
const updateFolderLocationBtn = document.querySelector("#updateFolderLocationBtn");
const folderRequiredOverlay = document.querySelector("#folderRequiredOverlay");
const folderRequiredText = document.querySelector("#folderRequiredText");
const folderRequiredChooseBtn = document.querySelector("#folderRequiredChooseBtn");
const folderRequiredCancelBtn = document.querySelector("#folderRequiredCancelBtn");
const summaryAccordion = document.querySelector("#summaryAccordion");
const streakText = document.querySelector("#streakText");
const notesForm = document.querySelector("#notesForm");
const newNoteInput = document.querySelector("#newNoteInput");
const notesList = document.querySelector("#notesList");
const emptyNotes = document.querySelector("#emptyNotes");
const downloadExcelBtn = document.querySelector("#downloadExcelBtn");
const downloadJsonBtn = document.querySelector("#downloadJsonBtn");
const importJsonInput = document.querySelector("#importJsonInput");
const settingsOverlay = document.querySelector("#settingsOverlay");
const closeSettingsBtn = document.querySelector("#closeSettingsBtn");
const settingsAvatar = document.querySelector("#settingsAvatar");
const settingsAvatarBtn = document.querySelector("#settingsAvatarBtn");
const emojiPicker = document.querySelector("#emojiPicker");
const recentEmojiOptions = document.querySelector("#recentEmojiOptions");
const emojiOptions = document.querySelector("#emojiOptions");
const profilePhotoInput = document.querySelector("#profilePhotoInput");
const removePhotoBtn = document.querySelector("#removePhotoBtn");
const themeSwitch = document.querySelector("#themeSwitch");
const appColorOptions = document.querySelector("#appColorOptions");
const customColorInput = document.querySelector("#customColorInput");
const appColorNote = document.querySelector("#appColorNote");
const profileNameInput = document.querySelector("#profileNameInput");
const profileNameDisplay = document.querySelector("#profileNameDisplay");
const profileNameError = document.querySelector("#profileNameError");
const saveProfileBtn = document.querySelector("#saveProfileBtn");
const textSizeSlider = document.querySelector("#textSizeSlider");
const textSizeValue = document.querySelector("#textSizeValue");
const textSizeResetBtn = document.querySelector("#textSizeResetBtn");
const reminderEnabledInput = document.querySelector("#reminderEnabledInput");
const reminderTimeInput = document.querySelector("#reminderTimeInput");
const reminderBell = document.querySelector("#reminderBell");
const googleClientIdInput = document.querySelector("#googleClientIdInput");
const googleConnectBtn = document.querySelector("#googleConnectBtn");
const googleRefreshBtn = document.querySelector("#googleRefreshBtn");
const googleDisconnectBtn = document.querySelector("#googleDisconnectBtn");
const googleNotesBtn = document.querySelector("#googleNotesBtn");
const googleNotesOverlay = document.querySelector("#googleNotesOverlay");
const googleNotesOkBtn = document.querySelector("#googleNotesOkBtn");
const googleCalendarStatus = document.querySelector("#googleCalendarStatus");
const googleCalendarChoices = document.querySelector("#googleCalendarChoices");
const scheduleSection = document.querySelector("#scheduleSection");
const scheduleList = document.querySelector("#scheduleList");
const overlapList = document.querySelector("#overlapList");
const taskOverlapList = document.querySelector("#taskOverlapList");
const reminderStatus = document.querySelector("#reminderStatus");
const whatsNewOverlay = document.querySelector("#whatsNewOverlay");
const whatsNewList = document.querySelector("#whatsNewList");
const whatsNewGotItBtn = document.querySelector("#whatsNewGotItBtn");
const headingFontOptions = document.querySelector("#headingFontOptions");
const bodyFontOptions = document.querySelector("#bodyFontOptions");
const checkUpdateBtn = document.querySelector("#checkUpdateBtn");
const updateAppBtn = document.querySelector("#updateAppBtn");
const updateStatus = document.querySelector("#updateStatus");
const updateLastChecked = document.querySelector("#updateLastChecked");
const updatePopupOverlay = document.querySelector("#updatePopupOverlay");
const updateNowBtn = document.querySelector("#updateNowBtn");
const updateLaterBtn = document.querySelector("#updateLaterBtn");
const uninstallBtn = document.querySelector("#uninstallBtn");
const uninstallHelp = document.querySelector("#uninstallHelp");
const pageTabs = [...document.querySelectorAll(".page-tab")];

const EXPECTED_APP_VERSION = document.documentElement.dataset.appVersion || "";
const ROUTINE_APP_VERSION = window.Routine && window.Routine.APP_VERSION ? window.Routine.APP_VERSION : "";
if (!window.Routine || typeof window.Routine.localDateKey !== "function" ||
    (EXPECTED_APP_VERSION && ROUTINE_APP_VERSION && EXPECTED_APP_VERSION !== ROUTINE_APP_VERSION)) {
  // A cached page mixed with another version's routine.js can crash
  // before listeners register (for example, an older routine without
  // normalizeNotes). Reload once for the exact expected version; if it
  // still mismatches, continue with the defensive fallbacks below
  // instead of leaving forms such as Notes able to reload the page.
  const retryKey = `tracker-cache-retry-${EXPECTED_APP_VERSION}-${ROUTINE_APP_VERSION || "missing"}`;
  let alreadyRetried = false;
  try {
    alreadyRetried = sessionStorage.getItem(retryKey) === "true";
    if (!alreadyRetried) sessionStorage.setItem(retryKey, "true");
  } catch {}
  if (!alreadyRetried && EXPECTED_APP_VERSION) {
    window.location.replace(`./?refresh=${encodeURIComponent(EXPECTED_APP_VERSION)}`);
  }
  if (!window.Routine || typeof window.Routine.localDateKey !== "function") {
    throw new Error("Tracker files are updating. Please refresh once.");
  }
}


// Clock time picker: stored values stay HH:MM in hidden inputs, so task
// validation, reminder behaviour, and saved data are unchanged.
const clockPickerOverlay = document.querySelector("#clockPickerOverlay");
const clockPickerTitle = document.querySelector("#clockPickerTitle");
const clockPickerValue = document.querySelector("#clockPickerValue");
const clockHand = document.querySelector("#clockHand");
const clockMinuteInput = document.querySelector("#clockMinuteInput");
const clockClearBtn = document.querySelector("#clockClearBtn");
const clockCancelBtn = document.querySelector("#clockCancelBtn");
const clockDoneBtn = document.querySelector("#clockDoneBtn");
let clockPickerState = null;

function clockButtonLabel(value) {
  return value && window.Routine.isClockTime(value)
    ? `🕘 ${window.Routine.formatClockTime(value)}`
    : "🕘 Choose time";
}
function updateClockButton(input) {
  if (input?._clockButton) input._clockButton.textContent = clockButtonLabel(input.value);
}
function bindClockButton(button, input, label, allowClear = true) {
  input._clockButton = button;
  button.setAttribute("aria-label", `${label}: ${input.value ? window.Routine.formatClockTime(input.value) : "not set"}. Open clock picker`);
  updateClockButton(input);
  button.addEventListener("click", () => openClockPicker(input, label, allowClear, button));
}
function renderClockPicker() {
  if (!clockPickerState) return;
  const { hour12, minute, period } = clockPickerState;
  clockPickerValue.textContent = `${hour12}:${String(minute).padStart(2, "0")} ${period}`;
  clockHand.style.transform = `rotate(${hour12 % 12 * 30 + minute * 0.5 - 90}deg)`;
  document.querySelectorAll("[data-clock-hour]").forEach((button) => {
    const selected = Number(button.dataset.clockHour) === hour12;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  document.querySelectorAll("[data-clock-period]").forEach((button) => {
    const selected = button.dataset.clockPeriod === period;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  document.querySelectorAll("[data-clock-minute]").forEach((button) => {
    const selected = Number(button.dataset.clockMinute) === minute;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  if (document.activeElement !== clockMinuteInput) clockMinuteInput.value = minute;
  clockClearBtn.hidden = !clockPickerState.allowClear;
}
function openClockPicker(input, label, allowClear, returnFocus) {
  const fallback = /end/i.test(label) ? "10:00" : /reminder/i.test(label) ? "21:30" : "09:00";
  const value = window.Routine.isClockTime(input.value) ? input.value : fallback;
  const [hour24, minute] = value.split(":").map(Number);
  clockPickerState = {
    input, label, allowClear, returnFocus,
    hour12: hour24 % 12 || 12,
    minute,
    period: hour24 >= 12 ? "PM" : "AM"
  };
  clockPickerTitle.textContent = label;
  clockPickerOverlay.hidden = false;
  renderClockPicker();
  document.querySelector(`[data-clock-hour="${clockPickerState.hour12}"]`)?.focus();
}
function closeClockPicker() {
  const returnFocus = clockPickerState?.returnFocus;
  clockPickerOverlay.hidden = true;
  clockPickerState = null;
  returnFocus?.focus();
  maybeShowUpdatePopup();
}
function setClockInputValue(value) {
  const { input, label } = clockPickerState;
  input.value = value;
  updateClockButton(input);
  input._clockButton?.setAttribute("aria-label", `${label}: ${value ? window.Routine.formatClockTime(value) : "not set"}. Open clock picker`);
  input.dispatchEvent(new Event("input", { bubbles: true }));
  input.dispatchEvent(new Event("change", { bubbles: true }));
}
document.querySelectorAll("[data-clock-target]").forEach((button) => {
  const input = document.getElementById(button.dataset.clockTarget);
  if (input) bindClockButton(button, input, button.dataset.clockLabel || "Choose time", button.dataset.clockClear !== "false");
});
document.querySelectorAll("[data-clock-hour]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!clockPickerState) return;
    clockPickerState.hour12 = Number(button.dataset.clockHour);
    renderClockPicker();
  });
  button.addEventListener("keydown", (event) => {
    if (!["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(event.key)) return;
    event.preventDefault();
    const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
    const next = ((Number(button.dataset.clockHour) - 1 + step + 12) % 12) + 1;
    clockPickerState.hour12 = next;
    renderClockPicker();
    document.querySelector(`[data-clock-hour="${next}"]`)?.focus();
  });
});
document.querySelectorAll("[data-clock-period]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!clockPickerState) return;
    clockPickerState.period = button.dataset.clockPeriod;
    renderClockPicker();
  });
});
document.querySelectorAll("[data-clock-minute]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!clockPickerState) return;
    clockPickerState.minute = Number(button.dataset.clockMinute);
    renderClockPicker();
  });
});
clockMinuteInput?.addEventListener("input", () => {
  if (!clockPickerState) return;
  const minute = Math.max(0, Math.min(59, Number(clockMinuteInput.value) || 0));
  clockPickerState.minute = minute;
  renderClockPicker();
});
clockMinuteInput?.addEventListener("change", () => {
  if (clockPickerState) clockMinuteInput.value = clockPickerState.minute;
});
clockDoneBtn?.addEventListener("click", () => {
  if (!clockPickerState) return;
  const { hour12, minute, period } = clockPickerState;
  const hour24 = period === "AM" ? hour12 % 12 : (hour12 % 12) + 12;
  setClockInputValue(`${String(hour24).padStart(2, "0")}:${String(minute).padStart(2, "0")}`);
  closeClockPicker();
});
clockClearBtn?.addEventListener("click", () => {
  if (!clockPickerState?.allowClear) return;
  setClockInputValue("");
  closeClockPicker();
});
clockCancelBtn?.addEventListener("click", closeClockPicker);
clockPickerOverlay?.addEventListener("click", (event) => {
  if (event.target === clockPickerOverlay) closeClockPicker();
});
clockPickerOverlay?.addEventListener("keydown", (event) => {
  if (event.key === "Escape") { event.preventDefault(); closeClockPicker(); return; }
  if (event.key !== "Tab") return;
  const focusable = [...clockPickerOverlay.querySelectorAll("button:not([hidden]), input")].filter((el) => !el.disabled && el.offsetParent !== null);
  if (!focusable.length) return;
  const first = focusable[0], last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
});

const SUMMARY_ICON = `<svg class="summary-icon" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><rect class="summary-bar summary-bar-one" x="6" y="26" width="7" height="14" rx="2"/><rect class="summary-bar summary-bar-two" x="17" y="18" width="7" height="22" rx="2"/><rect class="summary-bar summary-bar-three" x="28" y="10" width="7" height="30" rx="2"/><path class="summary-axis" d="M5 42 H43"/></svg>`;
const OUTING_PLAN_ICON = `<svg class="outing-plan-icon" viewBox="0 0 100 92" aria-hidden="true" focusable="false"><path class="outing-plan-map" d="M16 42 L37 36 L57 42 L82 36 L82 64 L57 70 L37 64 L16 70 Z"/><path class="outing-plan-drop" d="M27 14 C27 -5 73 -5 73 19 C73 36 50 50 50 60 C50 50 27 36 27 19Z"/><circle class="outing-plan-drop-center" cx="50" cy="20" r="8"/></svg>`;
const PAGE_CONFIG = {
  today: { title: "Today", addTitle: "Add an item", filters: ["important", "urgent", "time", "deadline", "study", "health", "home"] },
  study: { title: "Study", addTitle: "Add a study item", filters: ["important", "urgent", "deadline", "time", "study"] },
  outingPlan: { title: "Outing plan", addTitle: "Add an outing plan item", filters: ["shopping", "outing", "deadline", "important", "urgent", "home", "health"] },
  summary: { title: "Summary", addTitle: "", filters: [] }
};
const PROFILE_EMOJIS = window.Routine.PROFILE_EMOJIS;
const todayKey = window.Routine.localDateKey();
let activePage = "today";
let activeFilter = "all";
let editingId = null;
let installPrompt = null;
let serviceWorkerRegistration = null;
let updateAvailable = false;
// The inline surface check in page-template.js decides landing vs app
// before first paint: standalone installed app (or localhost dev) = app,
// normal browser URL = landing/info page only.
const isLandingPage = document.documentElement.dataset.surface === "landing";
let isStandaloneApp = !isLandingPage;
let dataFolderHandle = null;
let storageMode = "browser";
let folderStatus = "not-chosen"; // connected | not-chosen | permission-needed | unsupported
let pendingFolderAction = null;
let saveTimer = null;
let writeQueue = Promise.resolve();
let pendingBackup = false;
let persistResolvers = [];
let searchOpen = false;
let highlightTaskId = "";
let highlightSummaryDate = "";
let openSummarySection = "today";
let highlightTimer = null;
let deletedTaskUndo = null;
let undoTimer = null;
let reminderShownForDate = "";
let googleAccessToken = "";
let googleTokenClient = null;
let googleScriptPromise = null;
let googleRefreshPromise = null;
let googleAutoRefreshTimer = null;
let googleOpenRefreshDone = false;

todayEl.textContent = new Date().toLocaleDateString(undefined, {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric"
});

function loadJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function normalizeNotesSafe(notes) {
  if (window.Routine && typeof window.Routine.normalizeNotes === "function") {
    try { return window.Routine.normalizeNotes(notes); } catch {}
  }
  const seen = new Set();
  return (Array.isArray(notes) ? notes : [])
    .map((note, index) => {
      if (!note || typeof note !== "object") return null;
      const text = String(note.text || "").trim().slice(0, 240);
      if (!text) return null;
      let id = String(note.id || `note-${index + 1}`).trim() || `note-${index + 1}`;
      while (seen.has(id)) id = `${id}-${index + 1}`;
      seen.add(id);
      return {
        id,
        text,
        done: note.done === true,
        createdAt: typeof note.createdAt === "string" ? note.createdAt : ""
      };
    })
    .filter(Boolean)
    .slice(0, 100);
}

function normalizeTask(task, referenceDate = todayKey) {
  return window.Routine.normalizeTask(task, referenceDate);
}

function normalizeSettings(settings = {}) {
  return window.Routine.normalizeSettings(settings, PROFILE_EMOJIS);
}

function normalizeSnapshotPage(page, date) {
  const tasks = Array.isArray(page?.tasks) ? page.tasks.map((task) => ({
    ...normalizeTask(task, date),
    done: task.done === true
  })) : [];
  const doneIds = Array.isArray(page?.doneIds) ? page.doneIds : tasks.filter((task) => task.done).map((task) => task.id);
  const result = window.Routine.progress(tasks, doneIds);
  return { tasks, doneIds, done: result.done, total: result.total, percent: result.percent };
}

function normalizeDays(days) {
  if (!days || typeof days !== "object") return {};
  return Object.fromEntries(Object.entries(days).map(([date, day]) => {
    const dayDate = day?.date || date;
    const today = normalizeSnapshotPage(day?.pages?.today || day, dayDate);
    const study = normalizeSnapshotPage(day?.pages?.study, dayDate);
    const outingPlan = normalizeSnapshotPage(day?.pages?.outingPlan, dayDate);
    return [date, {
      date: dayDate,
      tasks: today.tasks,
      doneIds: today.doneIds,
      done: today.done,
      total: today.total,
      percent: today.percent,
      pages: { today, study, outingPlan },
      note: typeof day?.note === "string" ? day.note : "",
      savedAt: day?.savedAt || ""
    }];
  }));
}

function initialState() {
  const oldItems = loadJson("checklist-items", window.Routine.DEFAULT_ITEMS);
  const oldDone = loadJson(`checklist-done-${todayKey}`, []);
  const oldTheme = (() => {
    try { return localStorage.getItem("tracker-theme"); } catch { return null; }
  })();
  return {
    version: 5,
    tasks: arrangeTasksSafe(oldItems.map((task) => normalizeTask(task))),
    studyTasks: [],
    outingPlanTasks: [],
    current: { date: todayKey, doneIds: oldDone, studyDoneIds: [], outingPlanDoneIds: [], dailyNote: "" },
    days: {},
    notes: [],
    settings: normalizeSettings({ theme: oldTheme, whatsNewSeenVersion: window.Routine.APP_VERSION }),
    updatedAt: new Date().toISOString()
  };
}

function normalizeState(value, options = {}) {
  const fallback = initialState();
  if (!value || typeof value !== "object") return fallback;
  const previousDate = typeof value.current?.date === "string" ? value.current.date : todayKey;
  const isRollover = previousDate < todayKey;
  const sourceTasks = Array.isArray(value.tasks) && value.tasks.length ? value.tasks : fallback.tasks;
  const sourceStudy = Array.isArray(value.studyTasks) ? value.studyTasks : [];
  const sourceOutingPlan = Array.isArray(value.outingPlanTasks) ? value.outingPlanTasks : (Array.isArray(value.lifeTasks) ? value.lifeTasks : []);
  const sourceOutingPlanDoneIds = Array.isArray(value.current?.outingPlanDoneIds) ? value.current.outingPlanDoneIds : value.current?.lifeDoneIds;
  const todayPage = isRollover
    ? window.Routine.rolloverPage(sourceTasks, value.current?.doneIds, previousDate, todayKey)
    : { tasks: sourceTasks.map((task) => normalizeTask(task, previousDate)), doneIds: Array.isArray(value.current?.doneIds) ? value.current.doneIds : [] };
  const studyPage = isRollover
    ? window.Routine.rolloverPage(sourceStudy, value.current?.studyDoneIds, previousDate, todayKey)
    : { tasks: sourceStudy.map((task) => normalizeTask(task, previousDate)), doneIds: Array.isArray(value.current?.studyDoneIds) ? value.current.studyDoneIds : [] };
  const outingPlanPage = isRollover
    ? window.Routine.rolloverPage(sourceOutingPlan, sourceOutingPlanDoneIds, previousDate, todayKey)
    : { tasks: sourceOutingPlan.map((task) => normalizeTask(task, previousDate)), doneIds: Array.isArray(sourceOutingPlanDoneIds) ? sourceOutingPlanDoneIds : [] };
  const days = normalizeDays(value.days);
  const settings = normalizeSettings(value.settings);
  if (options.markWhatsNewSeen) settings.whatsNewSeenVersion = window.Routine.APP_VERSION;
  return {
    version: 5,
    tasks: arrangeTasksSafe(todayPage.tasks),
    studyTasks: arrangeTasksSafe(studyPage.tasks),
    outingPlanTasks: arrangeTasksSafe(outingPlanPage.tasks),
    current: {
      date: todayKey,
      doneIds: todayPage.doneIds,
      studyDoneIds: studyPage.doneIds,
      outingPlanDoneIds: outingPlanPage.doneIds,
      dailyNote: isRollover
        ? ""
        : (typeof value.current?.dailyNote === "string" ? value.current.dailyNote : (days[todayKey]?.note || ""))
    },
    days,
    notes: normalizeNotesSafe(value.notes || value.futureNotes || value.updateNotes),
    settings,
    updatedAt: value.updatedAt || new Date().toISOString()
  };
}

let state = normalizeState(loadJson("tracker-state-v5", loadJson("tracker-state-v4", loadJson("tracker-state-v3", loadJson("tracker-state-v2", null)))));

function arrangeTasksSafe(tasks) {
  if (window.Routine && typeof window.Routine.arrangeTasksByTime === "function") {
    try { return window.Routine.arrangeTasksByTime(tasks); } catch {}
  }
  return Array.isArray(tasks) ? [...tasks] : [];
}

function pageTasks(page = activePage) {
  if (page === "study") return state.studyTasks;
  if (page === "outingPlan") return state.outingPlanTasks;
  return state.tasks;
}

function setPageTasks(page, tasks) {
  const arranged = arrangeTasksSafe(tasks);
  if (page === "study") state.studyTasks = arranged;
  else if (page === "outingPlan") state.outingPlanTasks = arranged;
  else state.tasks = arranged;
}

function pageDoneIds(page = activePage) {
  if (page === "study") return state.current.studyDoneIds;
  if (page === "outingPlan") return state.current.outingPlanDoneIds;
  return state.current.doneIds;
}

function setPageDoneIds(page, doneIds) {
  if (page === "study") state.current.studyDoneIds = doneIds;
  else if (page === "outingPlan") state.current.outingPlanDoneIds = doneIds;
  else state.current.doneIds = doneIds;
}

function formatSaveTime(date = new Date()) {
  return date.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
}

function setStorageStatus(message) {
  if (lastSavedStatus) lastSavedStatus.textContent = message;
}

function saveToBrowser() {
  try {
    const contents = JSON.stringify(state);
    localStorage.setItem("tracker-state-v5", contents);
    localStorage.setItem("tracker-state-v4", contents);
    localStorage.setItem("tracker-state-v3", contents);
    localStorage.setItem("tracker-state-v2", contents);
    localStorage.setItem("checklist-items", JSON.stringify(state.tasks));
    localStorage.setItem(`checklist-done-${todayKey}`, JSON.stringify(state.current.doneIds));
    localStorage.setItem("tracker-theme", state.settings.theme);
    return true;
  } catch {
    return false;
  }
}


function renderNotes() {
  if (!notesList) return;
  try {
    state.notes = normalizeNotesSafe(state.notes);
    notesList.innerHTML = "";
    if (emptyNotes) emptyNotes.hidden = state.notes.length > 0;
    state.notes.forEach((note) => {
      const item = document.createElement("li");
      item.className = "note-item";
      item.classList.toggle("is-done", note.done);
      item.dataset.noteId = note.id;

      const checkLabel = document.createElement("label");
      checkLabel.className = "note-check";
      const checkbox = document.createElement("input");
      checkbox.className = "round-checkbox-input";
      checkbox.type = "checkbox";
      checkbox.checked = note.done;
      checkbox.setAttribute("aria-label", `Mark note done: ${note.text}`);
      const round = document.createElement("span");
      round.className = "round-checkbox";
      round.setAttribute("aria-hidden", "true");
      checkLabel.append(checkbox, round);
      checkbox.addEventListener("change", () => {
        note.done = checkbox.checked;
        try { renderNotes(); } catch {}
        try { persist(); } catch { saveToBrowser(); }
      });

      const text = document.createElement("span");
      text.className = "note-text";
      text.textContent = note.text;

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "note-delete-btn";
      deleteBtn.textContent = "Delete";
      deleteBtn.setAttribute("aria-label", `Delete note: ${note.text}`);
      deleteBtn.addEventListener("click", () => {
        state.notes = normalizeNotesSafe(state.notes).filter((itemNote) => itemNote.id !== note.id);
        try { renderNotes(); } catch {}
        try { persist(); } catch { saveToBrowser(); }
      });

      item.append(checkLabel, text, deleteBtn);
      notesList.appendChild(item);
    });
  } catch {
    // Never let a Notes render error turn Add note into a page reload.
    // The inline guard/state already preserve the note; the next render
    // or reopen will show the full tick/delete row.
  }
}

function keepNotesSettingsOpen() {
  try {
    if (settingsOverlay) settingsOverlay.hidden = false;
    showSettingsSection("notes");
  } catch {}
}

function consumePendingNotes() {
  let pending = Array.isArray(window.__trackerPendingNotes) ? window.__trackerPendingNotes : [];
  try {
    const stored = JSON.parse(localStorage.getItem("tracker-pending-notes") || "[]");
    if (Array.isArray(stored)) pending = [...pending, ...stored];
  } catch {}
  if (!pending.length) return false;
  const existingIds = new Set(normalizeNotesSafe(state.notes).map((note) => note.id));
  const additions = normalizeNotesSafe(pending).filter((note) => !existingIds.has(note.id));
  window.__trackerPendingNotes = [];
  try { localStorage.removeItem("tracker-pending-notes"); } catch {}
  if (!additions.length) return false;
  state.notes = normalizeNotesSafe([...state.notes, ...additions]);
  return true;
}

// Register Notes immediately after state/browser-save helpers, long
// before calendar/update/settings feature wiring. The template's
// capture-phase guard also prevents reload if this script fails earlier.
if (notesForm && !notesForm.dataset.appNotesReady) {
  notesForm.dataset.appNotesReady = "true";
  notesForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = newNoteInput ? newNoteInput.value.trim().slice(0, 240) : "";
    if (!text) {
      keepNotesSettingsOpen();
      return;
    }
    try {
      state.notes = normalizeNotesSafe([
        ...normalizeNotesSafe(state.notes),
        {
          id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          text,
          done: false,
          createdAt: new Date().toISOString()
        }
      ]);
      if (newNoteInput) newNoteInput.value = "";
      renderNotes();
      persist();
    } catch {
      // Last-resort save: keep the note in state/browser storage and
      // show it optimistically, without leaving Settings.
      try {
        if (!state.notes.some((note) => note.text === text)) {
          state.notes = [...normalizeNotesSafe(state.notes), {
            id: `note-${Date.now()}`,
            text,
            done: false,
            createdAt: new Date().toISOString()
          }];
        }
        saveToBrowser();
        renderNotes();
        if (newNoteInput) newNoteInput.value = "";
      } catch {}
    } finally {
      keepNotesSettingsOpen();
      if (newNoteInput) newNoteInput.focus();
    }
  });
  window.__trackerNotesReady = true;
  if (consumePendingNotes()) {
    renderNotes();
    try { persist(); } catch { saveToBrowser(); }
  }
}

function applySettings() {
  const settings = state.settings;
  const tokens = window.Routine.readableColorTokens(settings.appColor);
  const headingFont = window.Routine.FONTS.find((item) => item.id === settings.headingFont)
    || window.Routine.FONTS[1];
  const bodyFont = window.Routine.FONTS.find((item) => item.id === settings.bodyFont)
    || window.Routine.FONTS[0];
  const root = document.documentElement;
  root.dataset.theme = settings.theme;
  root.dataset.textSize = String(settings.textSize);
  root.style.setProperty("--text-scale", String(settings.textSize / 100));
  if (settings.theme === "dark") {
    root.style.setProperty("--accent", "#f5f3ef");
    root.style.setProperty("--accent-soft", "#343943");
    root.style.setProperty("--on-accent", "#17191d");
    root.style.setProperty("--shadow-accent", "rgba(245, 243, 239, .14)");
  } else {
    root.style.setProperty("--accent", tokens.accent);
    root.style.setProperty("--accent-soft", tokens.accentSoft);
    root.style.setProperty("--on-accent", tokens.onAccent);
    root.style.setProperty("--shadow-accent", tokens.shadow);
  }
  root.style.setProperty("--heading-font", headingFont.family);
  root.style.setProperty("--heading-style", headingFont.style);
  root.style.setProperty("--body-font", bodyFont.family);
  root.style.setProperty("--body-style", bodyFont.style);
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) themeMeta.content = settings.theme === "dark" ? "#17191d" : tokens.accent;
  if (themeSwitch) themeSwitch.setAttribute("aria-checked", String(settings.theme === "dark"));
  if (profileNameDisplay) {
    profileNameDisplay.textContent = settings.profileName || "Profile name required";
  }
  renderAvatar(profileAvatar);
  renderAvatar(settingsAvatar);
  renderSettingsOptions();
  renderNotes();
}

function renderAvatar(element) {
  if (!element) return;
  element.innerHTML = "";
  if (state.settings.profilePhoto) {
    const image = document.createElement("img");
    image.src = state.settings.profilePhoto;
    image.alt = "";
    element.appendChild(image);
  } else {
    element.textContent = state.settings.profileEmoji;
  }
}


function validateProfileName(showError = true) {
  const value = profileNameInput ? profileNameInput.value : state.settings.profileName;
  const valid = window.Routine.isValidProfileName(value);
  if (profileNameError) profileNameError.hidden = valid || !showError;
  if (profileNameInput) profileNameInput.setAttribute("aria-invalid", String(!valid));
  if (saveProfileBtn) saveProfileBtn.disabled = !valid;
  return valid;
}

function closeEmojiPicker() {
  if (emojiPicker) emojiPicker.hidden = true;
  if (settingsAvatarBtn) settingsAvatarBtn.setAttribute("aria-expanded", "false");
}

function autoSaveProfileName() {
  if (!profileNameInput) return false;
  const valid = validateProfileName(true);
  if (!valid) return false;
  state.settings.profileName = profileNameInput.value.trim().slice(0, 60);
  if (profileNameDisplay) profileNameDisplay.textContent = state.settings.profileName;
  persist();
  return true;
}

function renderVersionHistory(container) {
  if (!container) return;
  container.innerHTML = "";
  const containerId = container.id || "versionHistory";
  window.Routine.VERSION_HISTORY.forEach((entry, index) => {
    const article = document.createElement("article");
    article.className = "version-entry";
    const heading = document.createElement("h4");
    const toggle = document.createElement("button");
    const panelId = `${containerId}-panel-${index}`;
    const isOpen = index === 0;
    toggle.type = "button";
    toggle.className = "version-toggle";
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-controls", panelId);
    const label = document.createElement("span");
    label.textContent = index === 0
      ? `${entry.version} · Latest — ${entry.title}`
      : index === 1
        ? `${entry.version} · Previous — ${entry.title}`
        : `${entry.version} — ${entry.title}`;
    const chevron = document.createElement("span");
    chevron.className = "version-chevron";
    chevron.setAttribute("aria-hidden", "true");
    chevron.textContent = "⌄";
    toggle.append(label, chevron);
    heading.appendChild(toggle);
    const panel = document.createElement("div");
    panel.id = panelId;
    panel.className = "version-panel";
    panel.hidden = !isOpen;
    const list = document.createElement("ul");
    entry.changes.forEach((change) => {
      const item = document.createElement("li");
      item.textContent = change;
      list.appendChild(item);
    });
    panel.appendChild(list);
    toggle.addEventListener("click", () => {
      const nextOpen = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(nextOpen));
      panel.hidden = !nextOpen;
    });
    article.append(heading, panel);
    container.appendChild(article);
  });
}

function setGoogleCalendarStatus(message) {
  if (googleCalendarStatus) googleCalendarStatus.textContent = message;
}

function renderGoogleCalendarSettings() {
  if (googleClientIdInput && document.activeElement !== googleClientIdInput) {
    googleClientIdInput.value = state.settings.googleClientId || "";
  }
  const connected = state.settings.googleConnected;
  if (googleConnectBtn) {
    googleConnectBtn.hidden = false;
    googleConnectBtn.disabled = false;
    googleConnectBtn.textContent = connected ? "Reconnect Google Calendar" : "Connect Google Calendar";
  }
  if (googleClientIdInput) googleClientIdInput.disabled = false;
  if (googleNotesBtn) googleNotesBtn.disabled = false;
  if (googleRefreshBtn) {
    googleRefreshBtn.hidden = false;
    googleRefreshBtn.disabled = !connected;
  }
  if (googleDisconnectBtn) {
    googleDisconnectBtn.hidden = false;
    googleDisconnectBtn.disabled = !connected;
  }
  googleAutoRefreshButtons.forEach((button) => {
    const selected = button.dataset.googleAutoRefresh === state.settings.googleAutoRefresh;
    button.disabled = !connected;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  scheduleGoogleAutoRefresh();
  if (googleCalendarChoices) {
    googleCalendarChoices.innerHTML = "";
    if (state.settings.googleCalendars.length) {
      const heading = document.createElement("p");
      heading.className = "muted settings-note";
      heading.textContent = "Choose calendars to pull:";
      googleCalendarChoices.appendChild(heading);
    } else {
      const heading = document.createElement("p");
      heading.className = "muted settings-note calendar-choices-disabled";
      heading.textContent = connected
        ? "Choose calendars to pull after reconnecting."
        : "Choose calendars to pull: connect Google Calendar first.";
      googleCalendarChoices.appendChild(heading);
    }
    state.settings.googleCalendars.forEach((calendar) => {
      const label = document.createElement("label");
      label.className = connected ? "calendar-choice" : "calendar-choice is-disabled";
      const input = document.createElement("input");
      input.type = "checkbox";
      input.className = "round-checkbox-input";
      input.checked = state.settings.googleCalendarIds.includes(calendar.id);
      input.disabled = !connected;
      const roundCheck = document.createElement("span");
      roundCheck.className = "round-checkbox";
      roundCheck.setAttribute("aria-hidden", "true");
      const text = document.createElement("span");
      text.textContent = calendar.primary ? `${calendar.summary} (primary)` : calendar.summary;
      input.addEventListener("change", async () => {
        const selected = new Set(state.settings.googleCalendarIds);
        if (input.checked) selected.add(calendar.id);
        else selected.delete(calendar.id);
        state.settings.googleCalendarIds = [...selected];
        persist();
        render();
        if (googleAccessToken) {
          await refreshGoogleCalendar().catch((error) => handleGoogleError(error));
        } else {
          setGoogleCalendarStatus("Calendar choice saved. Reconnect Google Calendar to refresh events.");
        }
      });
      label.append(input, roundCheck, text);
      googleCalendarChoices.appendChild(label);
    });
  }
  if (connected && googleCalendarStatus && !googleCalendarStatus.dataset.message) {
    const lastSync = state.settings.googleLastSync
      ? ` Last pulled ${new Date(state.settings.googleLastSync).toLocaleString()}.`
      : "";
    setGoogleCalendarStatus(`Connected read-only.${lastSync} Reconnect if Google asks for permission again.`);
  }
}

function loadGoogleIdentityScript() {
  if (window.google?.accounts?.oauth2) return Promise.resolve();
  if (googleScriptPromise) return googleScriptPromise;
  googleScriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Could not load Google sign-in. Check internet and try again."));
    document.head.appendChild(script);
  });
  return googleScriptPromise;
}

async function googleApiFetch(path) {
  const response = await fetch(`https://www.googleapis.com/calendar/v3${path}`, {
    headers: { Authorization: `Bearer ${googleAccessToken}` }
  });
  if (!response.ok) {
    const error = new Error(response.status === 401
      ? "Google permission expired. Please reconnect Google Calendar."
      : `Google Calendar request failed (${response.status}).`);
    error.status = response.status;
    throw error;
  }
  return response.json();
}

async function fetchGoogleEvents() {
  const selectedIds = state.settings.googleCalendarIds;
  const calendars = state.settings.googleCalendars.filter((calendar) => selectedIds.includes(calendar.id));
  const dayStart = new Date(`${todayKey}T00:00:00`);
  const dayEnd = new Date(dayStart);
  dayEnd.setDate(dayEnd.getDate() + 1);
  const params = new URLSearchParams({
    timeMin: dayStart.toISOString(),
    timeMax: dayEnd.toISOString(),
    singleEvents: "true",
    orderBy: "startTime",
    maxResults: "100"
  });
  const allEvents = [];
  for (const calendar of calendars) {
    const data = await googleApiFetch(`/calendars/${encodeURIComponent(calendar.id)}/events?${params}`);
    (data.items || []).forEach((event) => {
      const normalized = window.Routine.normalizeCalendarEvent(event, calendar);
      if (normalized) allEvents.push(normalized);
    });
  }
  state.settings.googleEvents = window.Routine.normalizeCalendarEvents(allEvents);
  state.settings.googleLastSync = new Date().toISOString();
  state.settings.googleConnected = true;
  if (googleCalendarStatus) googleCalendarStatus.dataset.message = "true";
  setGoogleCalendarStatus(`Connected read-only. Pulled ${state.settings.googleEvents.length} event${state.settings.googleEvents.length === 1 ? "" : "s"} for today.`);
  persist();
  applySettings();
  render();
}

async function fetchGoogleCalendarsAndEvents() {
  const data = await googleApiFetch("/users/me/calendarList?maxResults=100");
  const calendars = window.Routine.normalizeCalendarList(data.items || []);
  state.settings.googleCalendars = calendars;
  const existingSelected = state.settings.googleCalendarIds.filter((id) => calendars.some((calendar) => calendar.id === id));
  state.settings.googleCalendarIds = existingSelected.length
    ? existingSelected
    : calendars
      .filter((calendar) => calendar.primary || /birthday|holiday/i.test(calendar.summary))
      .map((calendar) => calendar.id);
  if (!state.settings.googleCalendarIds.length && calendars[0]) {
    state.settings.googleCalendarIds = [calendars[0].id];
  }
  state.settings.googleConnected = true;
  persist();
  renderGoogleCalendarSettings();
  await fetchGoogleEvents();
}

function refreshGoogleCalendar() {
  if (googleRefreshPromise) return googleRefreshPromise;
  googleRefreshPromise = (async () => {
    try {
      await fetchGoogleCalendarsAndEvents();
    } finally {
      googleRefreshPromise = null;
    }
  })();
  return googleRefreshPromise;
}

function scheduleGoogleAutoRefresh() {
  const shouldRun = !isLandingPage
    && state.settings.googleConnected
    && state.settings.googleAutoRefresh === "hourly";
  if (!shouldRun) {
    if (googleAutoRefreshTimer) clearInterval(googleAutoRefreshTimer);
    googleAutoRefreshTimer = null;
    return;
  }
  if (googleAutoRefreshTimer) return; // one timer only, never duplicate loops
  googleAutoRefreshTimer = setInterval(() => {
    if (!state.settings.googleConnected || state.settings.googleAutoRefresh !== "hourly") {
      scheduleGoogleAutoRefresh();
      return;
    }
    if (!googleAccessToken) {
      if (googleCalendarStatus) googleCalendarStatus.dataset.message = "true";
      setGoogleCalendarStatus("Google permission expired. Please reconnect Google Calendar to refresh.");
      renderGoogleCalendarSettings();
      return;
    }
    refreshGoogleCalendar().catch((error) => handleGoogleError(error));
  }, 60 * 60 * 1000);
}

function maybeAutoRefreshCalendarOnOpen() {
  if (isLandingPage || googleOpenRefreshDone) return;
  googleOpenRefreshDone = true;
  scheduleGoogleAutoRefresh();
  if (!state.settings.googleConnected || state.settings.googleAutoRefresh !== "open") return;
  if (!googleAccessToken) {
    if (googleCalendarStatus) googleCalendarStatus.dataset.message = "true";
    setGoogleCalendarStatus("Auto-refresh on app open is on. Reconnect Google Calendar once so Tracker can pull today's schedule.");
    renderGoogleCalendarSettings();
    return;
  }
  refreshGoogleCalendar().catch((error) => handleGoogleError(error));
}

function handleGoogleError(error) {
  if (error?.status === 401) googleAccessToken = "";
  if (googleCalendarStatus) googleCalendarStatus.dataset.message = "true";
  setGoogleCalendarStatus(error?.message || "Google Calendar could not connect. Please try again.");
  renderGoogleCalendarSettings();
}

async function connectGoogleCalendar() {
  const clientId = (googleClientIdInput?.value || state.settings.googleClientId || "").trim();
  if (!clientId) {
    if (googleCalendarStatus) googleCalendarStatus.dataset.message = "true";
    setGoogleCalendarStatus("Please paste your Google OAuth Client ID first. README has the setup steps.");
    googleClientIdInput?.focus();
    return;
  }
  state.settings.googleClientId = clientId;
  persist();
  try {
    setGoogleCalendarStatus("Opening Google permission…");
    await loadGoogleIdentityScript();
    googleTokenClient = window.google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: "https://www.googleapis.com/auth/calendar.readonly",
      callback: async (response) => {
        if (response.error || !response.access_token) {
          handleGoogleError(new Error("Google permission was not granted. Tracker did not connect."));
          return;
        }
        googleAccessToken = response.access_token;
        try {
          await refreshGoogleCalendar();
        } catch (error) {
          handleGoogleError(error);
        }
      },
      error_callback: () => handleGoogleError(new Error("Google sign-in was closed or blocked. Please try again."))
    });
    googleTokenClient.requestAccessToken({ prompt: state.settings.googleConnected ? "" : "consent" });
  } catch (error) {
    handleGoogleError(error);
  }
}

function updateInstalledUi() {
  if (profileBtn) profileBtn.hidden = !isStandaloneApp;
  if (isStandaloneApp) {
    if (installBtn) installBtn.hidden = true;
    if (installStatus) installStatus.hidden = true;
    if (openAppGuidance) openAppGuidance.hidden = true;
    try { localStorage.setItem("tracker-installed", "true"); } catch {}
  }
}

function showInstalledStatusOnWebsite() {
  if (isStandaloneApp) {
    updateInstalledUi();
    return;
  }
  if (installBtn) installBtn.hidden = true;
  if (installStatus) installStatus.hidden = false;
  if (openAppGuidance) openAppGuidance.hidden = false;
  try { localStorage.setItem("tracker-installed", "true"); } catch {}
}

async function detectInstalledApp() {
  updateInstalledUi();
  if (isStandaloneApp) return;
  if ("getInstalledRelatedApps" in navigator) {
    try {
      const relatedApps = await navigator.getInstalledRelatedApps();
      if (relatedApps.length > 0) {
        showInstalledStatusOnWebsite();
        return;
      }
    } catch {}
  }
  try {
    if (localStorage.getItem("tracker-installed") === "true") showInstalledStatusOnWebsite();
  } catch {}
}

window.addEventListener("beforeinstallprompt", (event) => {
  if (isStandaloneApp) return;
  event.preventDefault();
  installPrompt = event;
  if (installStatus) installStatus.hidden = true;
  if (openAppGuidance) openAppGuidance.hidden = true;
  if (installBtn) installBtn.hidden = false;
  try { localStorage.removeItem("tracker-installed"); } catch {}
});

if (installBtn) {
  installBtn.addEventListener("click", async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    installPrompt = null;
    if (choice.outcome === "accepted") showInstalledStatusOnWebsite();
    else installBtn.hidden = true;
  });
}

window.addEventListener("appinstalled", () => {
  installPrompt = null;
  showInstalledStatusOnWebsite();
});

function openHandleDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("tracker-storage", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("handles");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function idbGet(key) {
  const db = await openHandleDb();
  return new Promise((resolve, reject) => {
    const request = db.transaction("handles", "readonly").objectStore("handles").get(key);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error);
  });
}

async function idbSet(key, value) {
  const db = await openHandleDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("handles", "readwrite");
    tx.objectStore("handles").put(value, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function writeFile(directoryHandle, fileName, contents) {
  const fileHandle = await directoryHandle.getFileHandle(fileName, { create: true });
  const writable = await fileHandle.createWritable();
  await writable.write(contents);
  await writable.close();
}

async function readDataFile(directoryHandle) {
  try {
    const fileHandle = await directoryHandle.getFileHandle("tracker-data.json");
    const file = await fileHandle.getFile();
    const text = await file.text();
    return text.trim() ? JSON.parse(text) : null;
  } catch (error) {
    if (error && error.name === "NotFoundError") return null;
    throw error;
  }
}

async function pruneBackups(backupsHandle) {
  const names = [];
  for await (const entry of backupsHandle.values()) {
    if (entry.kind === "file" && entry.name.startsWith("tracker-data-")) names.push(entry.name);
  }
  names.sort();
  while (names.length > 30) await backupsHandle.removeEntry(names.shift());
}

async function writeStateToFolder(makeBackup = false) {
  if (!dataFolderHandle) return;
  state.updatedAt = new Date().toISOString();
  const contents = JSON.stringify(state, null, 2);
  if (makeBackup) {
    const backupsHandle = await dataFolderHandle.getDirectoryHandle("backups", { create: true });
    await writeFile(backupsHandle, `tracker-data-${todayKey}.json`, contents);
    await pruneBackups(backupsHandle);
  }
  await writeFile(dataFolderHandle, "tracker-data.json", contents);
  setStorageStatus(`💾 Saved to ${dataFolderHandle.name} · ${formatSaveTime()}`);
}

function persist(makeBackup = false) {
  const browserSaved = saveToBrowser();
  if (storageMode !== "folder" || !dataFolderHandle) {
    setStorageStatus(browserSaved
      ? `💾 Saved in browser storage · ${formatSaveTime()}`
      : "⚠ Could not save in browser storage. Export JSON for backup.");
    return Promise.resolve({ ok: browserSaved, mode: "browser" });
  }
  pendingBackup = pendingBackup || makeBackup;
  setStorageStatus(`Saving to ${dataFolderHandle.name}…`);
  clearTimeout(saveTimer);
  return new Promise((resolve) => {
    persistResolvers.push(resolve);
    saveTimer = setTimeout(() => {
      const shouldBackup = pendingBackup;
      const resolvers = persistResolvers;
      pendingBackup = false;
      persistResolvers = [];
      writeQueue = writeQueue
        .then(() => writeStateToFolder(shouldBackup))
        .then(() => ({ ok: true, mode: "folder" }))
        .catch(() => {
          setStorageStatus(browserSaved
            ? `⚠ Folder save failed · saved in browser storage · ${formatSaveTime()}`
            : "⚠ Folder save failed and browser storage is unavailable. Export JSON for backup.");
          folderStatus = "permission-needed";
          storageMode = "browser";
          updateFolderLocationUi();
          return { ok: false, mode: "folder" };
        })
        .then((result) => resolvers.forEach((resolver) => resolver(result)));
    }, 250);
  });
}

function folderPickerSupported() {
  return "showDirectoryPicker" in window;
}

function updateFolderLocationUi() {
  const supported = folderPickerSupported();
  if (!supported && folderStatus !== "connected") folderStatus = "unsupported";
  if (folderLocationName) {
    folderLocationName.textContent = dataFolderHandle ? dataFolderHandle.name : "Not chosen";
  }
  if (folderLocationState) {
    folderLocationState.textContent =
      folderStatus === "connected" ? "Connected ✓" :
      folderStatus === "permission-needed" ? "Permission needed" :
      folderStatus === "unsupported" ? "Folder picker not supported here" :
      "Not chosen";
  }
  if (folderLocationNote) {
    folderLocationNote.textContent = supported
      ? "Tracker can show the folder name only, not the full path. Updating the location copies current data to the new folder; the old folder stays untouched."
      : "This device/browser does not support choosing a data folder. Use Backup data or Download data.xlsx here; folder storage works best in Chrome on Mac.";
  }
  if (updateFolderLocationBtn) {
    updateFolderLocationBtn.disabled = !supported;
    updateFolderLocationBtn.title = supported ? "" : "Folder picker is not supported on this device/browser";
  }
  if (chooseFolderBtn) chooseFolderBtn.disabled = !supported;
}

function showStorageSetup(note = "") {
  // First-open banner only when no folder has been chosen. Once a folder
  // exists, Data & Backup is the single place to see/update its location.
  if (!storageSetup || dataFolderHandle) return;
  storageSetup.hidden = false;
  if (storageSetupNote) storageSetupNote.textContent = note;
  if (!folderPickerSupported() && storageSetupNote) {
    storageSetupNote.textContent =
      "This browser does not support choosing a data folder. Tracker will use browser storage here; use Backup data or Download data.xlsx regularly. Folder storage works best in Chrome on Mac.";
  }
  updateFolderLocationUi();
}

function hideStorageSetup() {
  if (storageSetup) storageSetup.hidden = true;
}

async function connectFolder(directoryHandle, requestPermission = false, options = {}) {
  let permission = await directoryHandle.queryPermission({ mode: "readwrite" });
  if (permission !== "granted" && requestPermission) {
    permission = await directoryHandle.requestPermission({ mode: "readwrite" });
  }
  if (permission !== "granted") {
    dataFolderHandle = directoryHandle;
    storageMode = "browser";
    folderStatus = "permission-needed";
    hideStorageSetup();
    updateFolderLocationUi();
    setStorageStatus("⚠ Folder permission needed. Latest data is in browser storage for now.");
    return false;
  }
  const previousHandle = dataFolderHandle;
  dataFolderHandle = directoryHandle;
  storageMode = "folder";
  folderStatus = "connected";
  await idbSet("dataFolder", directoryHandle).catch(() => {});
  if (!options.preserveCurrentState) {
    const existing = await readDataFile(directoryHandle);
    if (existing) state = normalizeState(existing);
  }
  applySettings();
  // Immediate save: for an updated location this copies current data into
  // the new folder. The previous folder is never written or deleted here.
  await writeStateToFolder(false);
  if (options.preserveCurrentState && previousHandle && previousHandle !== directoryHandle) {
    setStorageStatus(`💾 Saved to ${directoryHandle.name} · ${formatSaveTime()}`);
  }
  hideStorageSetup();
  updateFolderLocationUi();
  render();
  return true;
}

async function chooseFolder({ preserveCurrentState = false, reusePermissionHandle = false } = {}) {
  if (!folderPickerSupported()) {
    folderStatus = "unsupported";
    updateFolderLocationUi();
    return false;
  }
  try {
    const handle = reusePermissionHandle && dataFolderHandle && folderStatus === "permission-needed"
      ? dataFolderHandle
      : await window.showDirectoryPicker({ mode: "readwrite" });
    return await connectFolder(handle, true, { preserveCurrentState });
  } catch {
    updateFolderLocationUi();
    setStorageStatus(dataFolderHandle
      ? "Folder location not changed."
      : "Folder not chosen yet. Tracker is using browser storage for now.");
    return false;
  }
}

function closeFolderRequiredPopup() {
  if (folderRequiredOverlay) folderRequiredOverlay.hidden = true;
  pendingFolderAction = null;
}

function showFolderRequiredPopup(action) {
  pendingFolderAction = action;
  const supported = folderPickerSupported();
  if (folderRequiredText) {
    folderRequiredText.textContent = supported
      ? "Can’t save data without database folder."
      : "This device/browser cannot choose a database folder. You can continue with browser storage / downloaded backup here, or use Chrome on Mac for folder storage.";
  }
  if (folderRequiredChooseBtn) {
    folderRequiredChooseBtn.textContent = supported ? "Choose folder" : "Continue";
  }
  if (folderRequiredOverlay) folderRequiredOverlay.hidden = false;
  if (folderRequiredChooseBtn) folderRequiredChooseBtn.focus();
}

// Returns true when the action may proceed. Save day / Backup data are
// gated; ordinary ticks never call this, so they are not blocked.
async function ensureFolderForSave(action) {
  if (!folderPickerSupported()) {
    folderStatus = "unsupported";
    updateFolderLocationUi();
    return new Promise((resolve) => {
      showFolderRequiredPopup(async () => resolve(true));
      const cancel = () => resolve(false);
      if (folderRequiredCancelBtn) folderRequiredCancelBtn.onclick = () => { closeFolderRequiredPopup(); cancel(); };
    });
  }
  if (storageMode === "folder" && dataFolderHandle) {
    try {
      const permission = await dataFolderHandle.queryPermission({ mode: "readwrite" });
      if (permission === "granted") {
        folderStatus = "connected";
        updateFolderLocationUi();
        return true;
      }
    } catch {}
    folderStatus = "permission-needed";
    storageMode = "browser";
    updateFolderLocationUi();
  }
  return new Promise((resolve) => {
    showFolderRequiredPopup(async () => {
      const connected = await chooseFolder({ preserveCurrentState: true, reusePermissionHandle: true });
      resolve(Boolean(connected));
    });
    if (folderRequiredCancelBtn) {
      folderRequiredCancelBtn.onclick = () => { closeFolderRequiredPopup(); resolve(false); };
    }
  });
}

if (folderRequiredChooseBtn) {
  folderRequiredChooseBtn.addEventListener("click", async () => {
    const action = pendingFolderAction;
    closeFolderRequiredPopup();
    if (action) await action();
  });
}
if (folderRequiredOverlay) {
  folderRequiredOverlay.addEventListener("click", (event) => {
    if (event.target === folderRequiredOverlay && folderRequiredCancelBtn) folderRequiredCancelBtn.click();
  });
}

async function initStorage() {
  if (!folderPickerSupported()) {
    storageMode = "browser";
    folderStatus = "unsupported";
    showStorageSetup();
    updateFolderLocationUi();
    setStorageStatus(saveToBrowser()
      ? `💾 Saved in browser storage · ${formatSaveTime()}`
      : "⚠ Browser storage unavailable. Use Backup data or Download data.xlsx regularly.");
    render();
    return;
  }
  try {
    const savedHandle = await idbGet("dataFolder");
    if (savedHandle) {
      const connected = await connectFolder(savedHandle, false);
      if (!connected) render();
      updateFolderLocationUi();
      return;
    }
  } catch {}
  storageMode = "browser";
  folderStatus = "not-chosen";
  showStorageSetup("Choose a folder once. Tracker will create tracker-data.json and backups automatically.");
  updateFolderLocationUi();
  setStorageStatus(saveToBrowser()
    ? `💾 Saved in browser storage · ${formatSaveTime()} · choose a folder for safer storage`
    : "⚠ Browser storage unavailable. Choose a data folder to keep summary safe.");
  render();
}

if (chooseFolderBtn) {
  chooseFolderBtn.addEventListener("click", () => chooseFolder());
}
if (updateFolderLocationBtn) {
  updateFolderLocationBtn.addEventListener("click", () =>
    chooseFolder({ preserveCurrentState: true, reusePermissionHandle: false }));
}

if (useBrowserStorageBtn) {
  useBrowserStorageBtn.addEventListener("click", () => {
    storageMode = "browser";
    if (!dataFolderHandle) folderStatus = folderPickerSupported() ? "not-chosen" : "unsupported";
    hideStorageSetup();
    updateFolderLocationUi();
    setStorageStatus(saveToBrowser()
      ? `💾 Saved in browser storage · ${formatSaveTime()}`
      : "⚠ Browser storage unavailable. Use Backup data or Download data.xlsx regularly.");
  });
}

const UPDATE_CHECK_MIN_GAP_MS = 60 * 1000;
const UPDATE_POPUP_SHOWN_SESSION_KEY = "trackerUpdatePopupShownFor";
let updateCheckPromise = null;
let updateMarkPromise = null;
let serviceWorkerRegistrationPromise = null;
let updateListenersAttached = false;
let updateInitAttached = false;
let lastUpdateCheckAt = 0;
let applyingUpdate = false;
let refreshingForUpdate = false;
let updatePopupKey = "";
let updatePopupVisibleKey = "";
let updatePopupDismissedKey = "";
let updatePopupPending = false;
const watchedInstallingWorkers = new WeakMap();
const updateCandidatePromises = new WeakMap();
const hadServiceWorkerController = "serviceWorker" in navigator && Boolean(navigator.serviceWorker.controller);

function getUpdatePopupShownKey() {
  try {
    return window.sessionStorage.getItem(UPDATE_POPUP_SHOWN_SESSION_KEY) || "";
  } catch {
    return "";
  }
}

function rememberUpdatePopupShown(key) {
  if (!key) return;
  try {
    window.sessionStorage.setItem(UPDATE_POPUP_SHOWN_SESSION_KEY, key);
  } catch {
    // The in-memory visible/dismissed keys still prevent duplicates in
    // this page if session storage is unavailable.
  }
}

function setUpdateStatus(message) {
  if (updateStatus) updateStatus.textContent = message;
}

function setLastChecked() {
  lastUpdateCheckAt = Date.now();
  if (updateLastChecked) {
    const time = new Date(lastUpdateCheckAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    updateLastChecked.textContent = `Last checked ${time}`;
  }
}

function setCheckButtonChecking(checking) {
  if (!checkUpdateBtn) return;
  checkUpdateBtn.disabled = checking || applyingUpdate;
  checkUpdateBtn.textContent = checking ? "Checking…" : "⟳ Check for update";
}

function isUpdatePopupSafeToShow() {
  const active = document.activeElement;
  const typing = active && (active.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(active.tagName));
  const anotherDialogOpen = [settingsOverlay, whatsNewOverlay, googleNotesOverlay, clockPickerOverlay]
    .some((overlay) => overlay && !overlay.hidden);
  return Boolean(
    isStandaloneApp && !isLandingPage && updateAvailable &&
    updatePopupDismissedKey !== updatePopupKey && !applyingUpdate &&
    !editingId && !document.querySelector(".task-bubble.dragging") && !typing && !anotherDialogOpen &&
    (!storageSetup || storageSetup.hidden) &&
    (!folderRequiredOverlay || folderRequiredOverlay.hidden)
  );
}

function maybeShowUpdatePopup() {
  if (!updatePopupOverlay) return;
  if (!updateAvailable || updatePopupDismissedKey === updatePopupKey || applyingUpdate) {
    updatePopupPending = false;
    updatePopupVisibleKey = "";
    updatePopupOverlay.hidden = true;
    return;
  }
  // One popup per waiting version in this browser session. The visible
  // instance is allowed to stay open; a reload/return/manual check for
  // that same version only keeps the App & Version status.
  if (getUpdatePopupShownKey() === updatePopupKey && updatePopupVisibleKey !== updatePopupKey) {
    updatePopupPending = false;
    updatePopupOverlay.hidden = true;
    return;
  }
  if (!isUpdatePopupSafeToShow()) {
    // Defer instead of interrupting editing, dragging, typing, or
    // another dialog; render/close/focusout hooks retry when safe.
    updatePopupPending = true;
    updatePopupVisibleKey = "";
    updatePopupOverlay.hidden = true;
    return;
  }
  updatePopupPending = false;
  if (updatePopupOverlay.hidden) {
    updatePopupVisibleKey = updatePopupKey;
    rememberUpdatePopupShown(updatePopupKey);
    updatePopupOverlay.hidden = false;
    updateNowBtn?.focus();
  }
}

function dismissUpdatePopupForSession() {
  updatePopupDismissedKey = updatePopupKey;
  rememberUpdatePopupShown(updatePopupKey);
  updatePopupPending = false;
  updatePopupVisibleKey = "";
  if (updatePopupOverlay) updatePopupOverlay.hidden = true;
  setUpdateStatus("✨ New version available. Tap Update app when you are ready — your data stays safe.");
}

function getServiceWorkerVersion(worker) {
  if (!worker || typeof MessageChannel === "undefined") return Promise.resolve("");
  return new Promise((resolve) => {
    const channel = new MessageChannel();
    let settled = false;
    const finish = (version = "") => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      channel.port1.close();
      resolve(typeof version === "string" ? version : "");
    };
    const timer = setTimeout(() => finish(""), 700);
    channel.port1.onmessage = (event) => finish(event.data?.version || "");
    try {
      worker.postMessage({ type: "GET_VERSION" }, [channel.port2]);
    } catch {
      finish("");
    }
  });
}

function resolveUpdateCandidate(worker) {
  if (!worker) return Promise.resolve({ key: "waiting-worker" });
  if (!updateCandidatePromises.has(worker)) {
    updateCandidatePromises.set(worker, (async () => {
      const version = await getServiceWorkerVersion(worker);
      // A changed service-worker script URL can install the exact same
      // app version again after an update/reload. That is not a new
      // version and must not show the popup a second time.
      if (version && version === window.Routine.APP_VERSION) return null;
      return { key: version || worker.scriptURL || "waiting-worker" };
    })());
  }
  return updateCandidatePromises.get(worker);
}

function markUpdateAvailable(worker) {
  if (updateMarkPromise) return updateMarkPromise;
  updateMarkPromise = (async () => {
    const candidate = await resolveUpdateCandidate(worker);
    if (!candidate) {
      if (!applyingUpdate) markAppUpdated();
      return false;
    }
    if (updatePopupKey !== candidate.key) {
      updatePopupKey = candidate.key;
      updatePopupPending = false;
      updatePopupVisibleKey = "";
    }
    updateAvailable = true;
    if (updateAppBtn) {
      updateAppBtn.disabled = applyingUpdate;
      updateAppBtn.textContent = "New version available — Update app";
    }
    setCheckButtonChecking(false);
    setUpdateStatus("✨ New version available. Tap Update app when you are ready — your data stays safe.");
    maybeShowUpdatePopup();
    return true;
  })().finally(() => {
    updateMarkPromise = null;
  });
  return updateMarkPromise;
}

function markAppUpdated() {
  updateAvailable = false;
  if (updateAppBtn) {
    updateAppBtn.disabled = true;
    updateAppBtn.textContent = "Update app";
  }
  updatePopupPending = false;
  updatePopupVisibleKey = "";
  if (updatePopupOverlay) updatePopupOverlay.hidden = true;
  setCheckButtonChecking(false);
  setUpdateStatus(`✓ App is updated (version ${window.Routine.APP_VERSION}).`);
}

function watchInstallingWorker(worker) {
  if (!worker) return Promise.resolve();
  if (watchedInstallingWorkers.has(worker)) return watchedInstallingWorkers.get(worker);
  const watching = new Promise((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve();
    };
    const timer = setTimeout(finish, 20000);
    worker.addEventListener("statechange", () => {
      if (worker.state === "installed" && navigator.serviceWorker.controller) {
        void markUpdateAvailable(worker);
      }
      if (worker.state === "installed" || worker.state === "redundant" || worker.state === "activated") finish();
    });
    if (worker.state === "installed" || worker.state === "redundant" || worker.state === "activated") finish();
  });
  watchedInstallingWorkers.set(worker, watching);
  return watching;
}

async function ensureServiceWorkerRegistration() {
  if (!("serviceWorker" in navigator)) return null;
  if (!serviceWorkerRegistrationPromise) {
    serviceWorkerRegistrationPromise = (async () => {
      // Keep this URL stable across versions. Adding ?v=<version> made
      // the browser install the same version again after the update
      // reload, which could show the popup twice. updateViaCache:"none"
      // still fetches the worker script fresh for update checks.
      serviceWorkerRegistration = await navigator.serviceWorker.register(
        "./service-worker.js",
        { updateViaCache: "none" }
      );
      if (!updateListenersAttached) {
        updateListenersAttached = true;
        serviceWorkerRegistration.addEventListener("updatefound", () => {
          watchInstallingWorker(serviceWorkerRegistration.installing);
        });
      }
      return serviceWorkerRegistration;
    })().catch((error) => {
      serviceWorkerRegistrationPromise = null;
      throw error;
    });
  }
  return serviceWorkerRegistrationPromise;
}

function checkForAppUpdate(reason = "manual") {
  if (updateCheckPromise) return updateCheckPromise;
  if (!("serviceWorker" in navigator)) {
    setCheckButtonChecking(false);
    if (checkUpdateBtn) checkUpdateBtn.disabled = true;
    setUpdateStatus("Update check is not supported in this browser. Please reopen Tracker from its icon.");
    return Promise.resolve(false);
  }
  const now = Date.now();
  if (reason !== "manual" && reason !== "open" && lastUpdateCheckAt && now - lastUpdateCheckAt < UPDATE_CHECK_MIN_GAP_MS) {
    return Promise.resolve(updateAvailable);
  }
  if (navigator.onLine === false) {
    setCheckButtonChecking(false);
    setUpdateStatus(updateAvailable
      ? "✨ New version available. Tap Update app when you are ready — your data stays safe."
      : "You are offline. Tracker will check again when you are back online.");
    return Promise.resolve(updateAvailable);
  }

  setCheckButtonChecking(true);
  if (!updateAvailable) setUpdateStatus("Checking for updates…");
  updateCheckPromise = (async () => {
    try {
      const registration = await ensureServiceWorkerRegistration();
      if (registration.waiting && navigator.serviceWorker.controller) {
        setLastChecked();
        return await markUpdateAvailable(registration.waiting);
      }
      await registration.update();
      if (registration.installing) await watchInstallingWorker(registration.installing);
      setLastChecked();
      if (registration.waiting && navigator.serviceWorker.controller) {
        return await markUpdateAvailable(registration.waiting);
      }
      markAppUpdated();
      return false;
    } catch {
      setCheckButtonChecking(false);
      setUpdateStatus(updateAvailable
        ? "✨ New version available. Tap Update app when you are ready — your data stays safe."
        : "Could not check for updates. Please try again when online.");
      return updateAvailable;
    } finally {
      updateCheckPromise = null;
      setCheckButtonChecking(false);
    }
  })();
  return updateCheckPromise;
}

async function applyAppUpdate() {
  if (!updateAvailable || applyingUpdate) return;
  if (editingId || document.querySelector(".task-bubble.dragging")) {
    setUpdateStatus("Finish editing or dragging first, then tap Update app. Your new version is ready and waiting.");
    return;
  }
  applyingUpdate = true;
  updatePopupPending = false;
  updatePopupVisibleKey = "";
  if (updatePopupOverlay) updatePopupOverlay.hidden = true;
  setCheckButtonChecking(false);
  if (updateAppBtn) updateAppBtn.disabled = true;
  if (updateNowBtn) updateNowBtn.disabled = true;
  if (updateLaterBtn) updateLaterBtn.disabled = true;
  setUpdateStatus("Updating Tracker… your data stays safe.");
  try {
    await persist();
    const registration = await ensureServiceWorkerRegistration();
    const waitingWorker = registration?.waiting;
    if (waitingWorker) {
      waitingWorker.postMessage({ type: "SKIP_WAITING" });
      // controllerchange reloads once; fallback if it never fires.
      setTimeout(() => {
        if (!refreshingForUpdate) {
          refreshingForUpdate = true;
          window.location.reload();
        }
      }, 4000);
    } else {
      refreshingForUpdate = true;
      window.location.reload();
    }
  } catch {
    applyingUpdate = false;
    if (updateAppBtn) updateAppBtn.disabled = false;
    if (updateNowBtn) updateNowBtn.disabled = false;
    if (updateLaterBtn) updateLaterBtn.disabled = false;
    setCheckButtonChecking(false);
    setUpdateStatus("Could not update. Please try again when online.");
    maybeShowUpdatePopup();
  }
}

function initAppUpdateChecks() {
  if (updateInitAttached) return;
  updateInitAttached = true;
  if (!("serviceWorker" in navigator)) {
    checkForAppUpdate("open");
    return;
  }
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    // First-ever install claiming the page is not an update; do not reload.
    if (!hadServiceWorkerController && !applyingUpdate) return;
    if (refreshingForUpdate) return;
    refreshingForUpdate = true;
    window.location.reload();
  });
  // Check only on app open, on return to the app, and back online.
  // No periodic timer: after a push/pipeline deploy, reopening or
  // returning to Tracker (or tapping Check for update) finds it.
  checkForAppUpdate("open");
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") checkForAppUpdate("visible");
  });
  window.addEventListener("focus", () => checkForAppUpdate("focus"));
  window.addEventListener("online", () => checkForAppUpdate("online"));
}

initAppUpdateChecks();

if (checkUpdateBtn) {
  checkUpdateBtn.addEventListener("click", () => checkForAppUpdate("manual"));
}
if (updateAppBtn) updateAppBtn.addEventListener("click", applyAppUpdate);
if (updateNowBtn) updateNowBtn.addEventListener("click", applyAppUpdate);
if (updateLaterBtn) updateLaterBtn.addEventListener("click", dismissUpdatePopupForSession);
if (updatePopupOverlay) {
  updatePopupOverlay.addEventListener("click", (event) => {
    if (event.target === updatePopupOverlay) dismissUpdatePopupForSession();
  });
  updatePopupOverlay.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      dismissUpdatePopupForSession();
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = [updateNowBtn, updateLaterBtn].filter((button) => button && !button.disabled);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
}
document.addEventListener("focusout", () => setTimeout(maybeShowUpdatePopup, 0));

function renderEmojiButtons(container, emojis) {
  if (!container) return;
  container.innerHTML = "";
  emojis.forEach((emoji) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "emoji-option";
    button.textContent = emoji;
    button.setAttribute("aria-label", `Use ${emoji} as profile emoji`);
    button.classList.toggle("is-selected", !state.settings.profilePhoto && state.settings.profileEmoji === emoji);
    button.addEventListener("click", () => {
      state.settings.profileEmoji = emoji;
      state.settings.profilePhoto = "";
      state.settings.recentEmojis = window.Routine.addRecentEmoji(state.settings.recentEmojis, emoji, PROFILE_EMOJIS);
      closeEmojiPicker();
      applySettings();
      persist();
    });
    container.appendChild(button);
  });
}

function renderSettingsOptions() {
  if (!emojiOptions || !appColorOptions || !headingFontOptions || !bodyFontOptions) return;

  renderEmojiButtons(recentEmojiOptions, state.settings.recentEmojis);
  renderEmojiButtons(emojiOptions, PROFILE_EMOJIS);
  if (removePhotoBtn) {
    removePhotoBtn.textContent = state.settings.profilePhoto ? "Use emoji" : "Choose emoji";
    removePhotoBtn.title = state.settings.profilePhoto
      ? "Remove profile photo and use an emoji"
      : "Open emoji list";
  }

  const isDark = state.settings.theme === "dark";
  appColorOptions.innerHTML = "";
  state.settings.recentColors.forEach((color) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "color-option";
    button.style.background = color;
    button.title = color;
    button.disabled = isDark;
    button.setAttribute("aria-label", `Use recent app colour ${color}`);
    button.classList.toggle("is-selected", state.settings.appColor === color);
    button.addEventListener("click", () => {
      if (state.settings.theme === "dark") return;
      state.settings.appColor = color;
      state.settings.recentColors = window.Routine.addRecentColor(state.settings.recentColors, color);
      applySettings();
      persist();
      render();
    });
    appColorOptions.appendChild(button);
  });
  if (customColorInput) {
    customColorInput.value = state.settings.appColor;
    customColorInput.disabled = isDark;
  }
  if (appColorNote) {
    appColorNote.textContent = isDark
      ? "App colour is disabled in Dark mode. Dark stays charcoal, grey, and soft white."
      : "Only your last 4 selected colours are kept.";
  }
  if (profileNameInput && document.activeElement !== profileNameInput) {
    profileNameInput.value = state.settings.profileName;
  }
  validateProfileName(false);
  if (textSizeSlider && document.activeElement !== textSizeSlider) {
    textSizeSlider.value = String(state.settings.textSize);
  }
  if (textSizeSlider) textSizeSlider.setAttribute("aria-valuetext", `${state.settings.textSize}%`);
  if (textSizeValue) textSizeValue.textContent = `${state.settings.textSize}%`;
  if (textSizeResetBtn) textSizeResetBtn.disabled = state.settings.textSize === 100;
  if (reminderEnabledInput) reminderEnabledInput.checked = state.settings.reminderEnabled;
  if (reminderBell) reminderBell.textContent = state.settings.reminderEnabled ? "🔔" : "🔕";
  if (reminderTimeInput) {
    reminderTimeInput.value = state.settings.reminderTime;
    updateClockButton(reminderTimeInput);
  }
  updateNotificationStatus();
  renderGoogleCalendarSettings();

  const renderFontOptions = (container, settingKey) => {
    container.innerHTML = "";
    window.Routine.FONTS.forEach((font) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "font-option";
      button.textContent = font.label;
      button.style.fontFamily = font.family;
      button.style.fontStyle = font.style;
      button.classList.toggle("is-selected", state.settings[settingKey] === font.id);
      button.addEventListener("click", () => {
        state.settings[settingKey] = font.id;
        applySettings();
        persist();
      });
      container.appendChild(button);
    });
  };
  renderFontOptions(headingFontOptions, "headingFont");
  renderFontOptions(bodyFontOptions, "bodyFont");
}

function showSettingsSection(sectionId) {
  settingsNavButtons.forEach((button) => {
    const active = button.dataset.settingsSection === sectionId;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  settingsPanels.forEach((panel) => {
    const active = panel.dataset.settingsPanel === sectionId;
    panel.hidden = !active;
    panel.classList.toggle("is-active", active);
  });
}
settingsNavButtons.forEach((button) => {
  button.addEventListener("click", () => showSettingsSection(button.dataset.settingsSection));
});

if (profileBtn) {
  profileBtn.addEventListener("click", () => {
    if (!isStandaloneApp) return;
    showSettingsSection("profile");
    settingsOverlay.hidden = false;
    if (!window.Routine.isValidProfileName(state.settings.profileName)) {
      validateProfileName(true);
      profileNameInput?.focus();
    } else {
      closeSettingsBtn.focus();
    }
  });
}
if (settingsAvatarBtn) {
  settingsAvatarBtn.addEventListener("click", () => {
    if (!emojiPicker) return;
    showSettingsSection("profile");
    emojiPicker.hidden = !emojiPicker.hidden;
    settingsAvatarBtn.setAttribute("aria-expanded", String(!emojiPicker.hidden));
  });
}
if (closeSettingsBtn) {
  closeSettingsBtn.addEventListener("click", () => {
    settingsOverlay.hidden = true;
    profileBtn.focus();
    maybeShowUpdatePopup();
  });
}
if (settingsOverlay) {
  settingsOverlay.addEventListener("click", (event) => {
    if (event.target === settingsOverlay) {
      settingsOverlay.hidden = true;
      maybeShowUpdatePopup();
    }
  });
}
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (googleNotesOverlay && !googleNotesOverlay.hidden) {
    googleNotesOverlay.hidden = true;
    googleNotesBtn?.focus();
    maybeShowUpdatePopup();
  } else if (settingsOverlay && !settingsOverlay.hidden) {
    settingsOverlay.hidden = true;
    maybeShowUpdatePopup();
  }
});
if (themeSwitch) {
  themeSwitch.addEventListener("click", () => {
    state.settings.theme = state.settings.theme === "dark" ? "light" : "dark";
    applySettings();
    persist();
    render();
  });
}
if (removePhotoBtn) {
  removePhotoBtn.addEventListener("click", () => {
    state.settings.profilePhoto = "";
    if (emojiPicker) emojiPicker.hidden = false;
    if (settingsAvatarBtn) settingsAvatarBtn.setAttribute("aria-expanded", "true");
    applySettings();
    persist();
  });
}
if (profilePhotoInput) {
  profilePhotoInput.addEventListener("change", () => {
    const file = profilePhotoInput.files && profilePhotoInput.files[0];
    if (!file) return;
    const image = new Image();
    const objectUrl = URL.createObjectURL(file);
    image.onload = () => {
      const size = 160;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const context = canvas.getContext("2d");
      const scale = Math.max(size / image.width, size / image.height);
      const width = image.width * scale;
      const height = image.height * scale;
      context.drawImage(image, (size - width) / 2, (size - height) / 2, width, height);
      state.settings.profilePhoto = canvas.toDataURL("image/jpeg", 0.82);
      closeEmojiPicker();
      URL.revokeObjectURL(objectUrl);
      profilePhotoInput.value = "";
      applySettings();
      persist();
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      profilePhotoInput.value = "";
    };
    image.src = objectUrl;
  });
}
if (uninstallBtn) {
  uninstallBtn.addEventListener("click", () => {
    uninstallHelp.hidden = !uninstallHelp.hidden;
  });
}

if (customColorInput) {
  customColorInput.addEventListener("change", () => {
    if (state.settings.theme === "dark") return;
    const color = window.Routine.normalizeHexColor(customColorInput.value);
    if (!color) return;
    state.settings.appColor = color;
    state.settings.recentColors = window.Routine.addRecentColor(state.settings.recentColors, color);
    applySettings();
    persist();
    render();
  });
}
if (profileNameInput) {
  textSizeSlider?.addEventListener("input", () => {
    state.settings.textSize = window.Routine.normalizeTextSize(textSizeSlider.value);
    applySettings();
    if (textSizeValue) textSizeValue.textContent = `${state.settings.textSize}%`;
    textSizeSlider.setAttribute("aria-valuetext", `${state.settings.textSize}%`);
    if (textSizeResetBtn) textSizeResetBtn.disabled = state.settings.textSize === 100;
  });
  textSizeSlider?.addEventListener("change", () => persist());
  textSizeResetBtn?.addEventListener("click", () => {
    state.settings.textSize = 100;
    applySettings();
    persist();
    renderSettingsOptions();
  });
  profileNameInput.addEventListener("input", () => autoSaveProfileName());
  profileNameInput.addEventListener("blur", () => autoSaveProfileName());
}
if (saveProfileBtn) {
  saveProfileBtn.addEventListener("click", () => {
    if (!autoSaveProfileName()) {
      profileNameInput?.focus();
      return;
    }
    applySettings();
    persist();
    setStorageStatus(`💾 Profile saved · ${formatSaveTime()}`);
    if (settingsOverlay) settingsOverlay.hidden = true;
    profileBtn?.focus();
    maybeShowUpdatePopup();
  });
}
if (googleNotesBtn) {
  googleNotesBtn.addEventListener("click", () => {
    if (googleNotesOverlay) googleNotesOverlay.hidden = false;
    googleNotesOkBtn?.focus();
  });
}
if (googleNotesOkBtn) {
  googleNotesOkBtn.addEventListener("click", () => {
    if (googleNotesOverlay) googleNotesOverlay.hidden = true;
    googleNotesBtn?.focus();
    maybeShowUpdatePopup();
  });
}
if (googleNotesOverlay) {
  googleNotesOverlay.addEventListener("click", (event) => {
    if (event.target === googleNotesOverlay) {
      googleNotesOverlay.hidden = true;
      googleNotesBtn?.focus();
      maybeShowUpdatePopup();
    }
  });
}
if (reminderEnabledInput) {
  reminderEnabledInput.addEventListener("change", async () => {
    state.settings.reminderEnabled = reminderEnabledInput.checked;
    state.settings.reminderSnoozedUntil = "";
    reminderShownForDate = "";
    if (reminderBell) reminderBell.textContent = state.settings.reminderEnabled ? "🔔" : "🔕";
    if (state.settings.reminderEnabled && "Notification" in window && Notification.permission === "default") {
      try { await Notification.requestPermission(); } catch {}
    }
    persist();
    updateNotificationStatus();
    checkSaveDayReminder();
  });
}
if (reminderTimeInput) {
  reminderTimeInput.addEventListener("change", () => {
    if (!reminderTimeInput.value) return;
    state.settings.reminderTime = reminderTimeInput.value;
    state.settings.reminderSnoozedUntil = "";
    reminderShownForDate = "";
    persist();
    checkSaveDayReminder();
  });
}

function updateNotificationStatus() {
  if (!reminderStatus) return;
  const permission = "Notification" in window ? Notification.permission : "unsupported";
  const permissionText = permission === "granted"
    ? "Notifications are allowed."
    : permission === "denied"
      ? "Notifications are blocked in the browser; the in-app reminder can still show."
      : permission === "unsupported"
        ? "This browser does not support notifications; the in-app reminder can still show."
        : "Notifications are optional.";
  reminderStatus.textContent = state.settings.reminderEnabled
    ? `🔔 Reminder is ON for ${window.Routine.formatClockTime(state.settings.reminderTime)}. Tracker shows an in-app reminder when it is open. ${permissionText} A browser notification may not arrive if Tracker or the browser is closed.`
    : "🔕 Reminder is OFF. Tracker will send no reminder notification.";
}

if (googleClientIdInput) {
  googleClientIdInput.addEventListener("change", () => {
    state.settings.googleClientId = googleClientIdInput.value.trim().slice(0, 300);
    persist();
    renderGoogleCalendarSettings();
  });
}
googleAutoRefreshButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (!state.settings.googleConnected) return;
    state.settings.googleAutoRefresh = button.dataset.googleAutoRefresh;
    persist();
    renderGoogleCalendarSettings();
    if (googleCalendarStatus) googleCalendarStatus.dataset.message = "true";
    setGoogleCalendarStatus(
      state.settings.googleAutoRefresh === "manual"
        ? "Calendar auto-refresh is Manual. Tap Refresh schedule when you want today's events."
        : state.settings.googleAutoRefresh === "open"
          ? "Calendar will auto-refresh on app open when Google permission is still valid."
          : "Calendar will auto-refresh every hour while Tracker is open."
    );
  });
});
if (googleConnectBtn) googleConnectBtn.addEventListener("click", connectGoogleCalendar);
if (googleRefreshBtn) {
  googleRefreshBtn.addEventListener("click", async () => {
    if (!googleAccessToken) {
      await connectGoogleCalendar();
      return;
    }
    try {
      await refreshGoogleCalendar();
    } catch (error) {
      handleGoogleError(error);
    }
  });
}
if (googleDisconnectBtn) {
  googleDisconnectBtn.addEventListener("click", () => {
    googleAccessToken = "";
    if (googleAutoRefreshTimer) clearInterval(googleAutoRefreshTimer);
    googleAutoRefreshTimer = null;
    state.settings.googleConnected = false;
    state.settings.googleCalendars = [];
    state.settings.googleCalendarIds = [];
    state.settings.googleEvents = [];
    state.settings.googleLastSync = "";
    if (googleCalendarStatus) delete googleCalendarStatus.dataset.message;
    setGoogleCalendarStatus("Disconnected. Google Calendar events were removed from Tracker. Your Client ID is kept for reconnecting.");
    persist();
    applySettings();
    render();
  });
}

function checkSaveDayReminder() {
  const shouldShow = window.Routine.shouldShowReminder(
    state.settings,
    state.days,
    todayKey,
    new Date()
  );
  if (reminderBanner) reminderBanner.hidden = !shouldShow;
  if (!shouldShow || reminderShownForDate === todayKey) return;
  reminderShownForDate = todayKey;
  if ("Notification" in window && Notification.permission === "granted") {
    try {
      new Notification("Tracker", { body: "🌙 Save your day?" });
    } catch {}
  }
}

if (reminderLaterBtn) {
  reminderLaterBtn.addEventListener("click", () => {
    state.settings.reminderSnoozedUntil = new Date(Date.now() + 30 * 60 * 1000).toISOString();
    reminderShownForDate = "";
    if (reminderBanner) reminderBanner.hidden = true;
    persist();
  });
}

function maybeShowWhatsNew() {
  if (!whatsNewOverlay || state.settings.whatsNewSeenVersion === window.Routine.APP_VERSION) return;
  if (whatsNewList) {
    whatsNewList.innerHTML = "";
    window.Routine.VERSION_HISTORY[0].changes.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      whatsNewList.appendChild(li);
    });
  }
  whatsNewOverlay.hidden = false;
}

if (whatsNewGotItBtn) {
  whatsNewGotItBtn.addEventListener("click", () => {
    state.settings.whatsNewSeenVersion = window.Routine.APP_VERSION;
    if (whatsNewOverlay) whatsNewOverlay.hidden = true;
    persist();
    maybeShowUpdatePopup();
  });
}
if (whatsNewOverlay) {
  whatsNewOverlay.addEventListener("click", (event) => {
    if (event.target !== whatsNewOverlay) return;
    state.settings.whatsNewSeenVersion = window.Routine.APP_VERSION;
    whatsNewOverlay.hidden = true;
    persist();
    maybeShowUpdatePopup();
  });
}

function symbolById(id) {
  return window.Routine.SYMBOLS.find((symbol) => symbol.id === id);
}

function symbolText(symbols) {
  return window.Routine.normalizeSymbols(symbols)
    .map((id) => symbolById(id)?.icon || "")
    .filter(Boolean)
    .join("");
}

function buildSymbolPicker(container, selectedSymbols = []) {
  container.innerHTML = "";
  const selected = new Set(window.Routine.normalizeSymbols(selectedSymbols));
  window.Routine.SYMBOLS.forEach((symbol) => {
    const label = document.createElement("label");
    label.className = "symbol-option";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.className = "round-checkbox-input";
    input.value = symbol.id;
    input.checked = selected.has(symbol.id);
    const roundCheck = document.createElement("span");
    roundCheck.className = "round-checkbox";
    roundCheck.setAttribute("aria-hidden", "true");
    input.addEventListener("change", () => {
      const checked = [...container.querySelectorAll("input:checked")];
      if (checked.length > 2) input.checked = false;
    });
    const text = document.createElement("span");
    text.textContent = `${symbol.icon} ${symbol.label}`;
    label.append(input, roundCheck, text);
    container.appendChild(label);
  });
  return () => window.Routine.normalizeSymbols(
    [...container.querySelectorAll("input:checked")].map((input) => input.value)
  );
}

let getNewSymbols = () => [];

function buildKeepForNextDayControl(initialValue = true) {
  const label = document.createElement("label");
  label.className = "keep-next-day";
  const input = document.createElement("input");
  input.type = "checkbox";
  input.className = "round-checkbox-input";
  input.checked = initialValue !== false;
  const roundCheck = document.createElement("span");
  roundCheck.className = "round-checkbox";
  roundCheck.setAttribute("aria-hidden", "true");
  const text = document.createElement("span");
  text.textContent = "Keep for next day";
  label.append(input, roundCheck, text);
  return { element: label, input, getValue: () => input.checked };
}


function calendarEventTimeLabel(event) {
  if (event.allDay) return "All day";
  const start = new Date(event.start);
  const end = new Date(event.end || event.start);
  const format = (date) => date.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
  return Number.isNaN(end.getTime()) || end <= start ? format(start) : `${format(start)}-${format(end)}`;
}

function renderSchedule() {
  if (!scheduleSection || !scheduleList || !overlapList) return;
  const selectedIds = new Set(state.settings.googleCalendarIds);
  const events = window.Routine.normalizeCalendarEvents(state.settings.googleEvents)
    .filter((event) => !selectedIds.size || selectedIds.has(event.calendarId))
    .filter((event) => event.allDay
      ? event.start.slice(0, 10) <= todayKey && (!event.end || event.end.slice(0, 10) > todayKey)
      : window.Routine.localDateKey(new Date(event.start)) === todayKey);
  const showSchedule = activePage === "today" && (state.settings.googleConnected || events.length > 0);
  scheduleSection.hidden = !showSchedule;
  scheduleList.innerHTML = "";
  overlapList.innerHTML = "";
  if (!showSchedule) return;

  if (!events.length) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.textContent = "No Google Calendar events today.";
    scheduleList.appendChild(empty);
  }
  events.forEach((event) => {
    const row = document.createElement("div");
    row.className = "schedule-row";
    const main = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = `${calendarEventTimeLabel(event)} · ${event.title}`;
    const detail = document.createElement("small");
    detail.textContent = [event.source, event.calendarName, event.location].filter(Boolean).join(" · ");
    main.append(title, detail);
    row.appendChild(main);
    if (event.htmlLink) {
      const link = document.createElement("a");
      link.href = event.htmlLink;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Open";
      row.appendChild(link);
    }
    scheduleList.appendChild(row);
  });

  const overlaps = window.Routine.findCalendarOverlaps(
    state.tasks,
    events,
    todayKey,
    state.settings.overlapDismissals
  );
  overlaps.forEach((overlap) => {
    const warning = document.createElement("div");
    warning.className = "overlap-warning";
    const text = document.createElement("p");
    const suggestion = overlap.suggestedStartTime
      ? ` Suggested: move ${overlap.taskTitle} to ${window.Routine.formatTimeRange(overlap.suggestedStartTime, overlap.suggestedEndTime)}.`
      : " No free time found today.";
    text.textContent = `⚠️ Time overlap: ${overlap.eventTitle} (${window.Routine.formatTimeRange(overlap.eventStartTime, overlap.eventEndTime)}) overlaps ${overlap.taskTitle} (${window.Routine.formatTimeRange(overlap.taskStartTime, overlap.taskEndTime)}).${suggestion}`;
    const actions = document.createElement("div");
    actions.className = "button-row";
    if (overlap.suggestedStartTime) {
      const moveBtn = document.createElement("button");
      moveBtn.type = "button";
      moveBtn.textContent = `Move task to ${window.Routine.formatClockTime(overlap.suggestedStartTime)}`;
      moveBtn.addEventListener("click", () => {
        const task = state.tasks.find((candidate) => candidate.id === overlap.taskId);
        if (!task) return;
        task.startTime = overlap.suggestedStartTime;
        task.endTime = overlap.suggestedEndTime;
        task.time = window.Routine.formatTimeRange(task.startTime, task.endTime);
        setPageTasks("today", state.tasks);
        persist();
        render();
      });
      actions.appendChild(moveBtn);
    }
    const keepBtn = document.createElement("button");
    keepBtn.type = "button";
    keepBtn.className = "secondary";
    keepBtn.textContent = "Keep both";
    keepBtn.addEventListener("click", () => {
      state.settings.overlapDismissals = [...new Set([...state.settings.overlapDismissals, overlap.key])].slice(-200);
      persist();
      render();
    });
    actions.appendChild(keepBtn);
    warning.append(text, actions);
    overlapList.appendChild(warning);
  });
}

function renderTaskOverlaps() {
  if (!taskOverlapList) return;
  taskOverlapList.innerHTML = "";
  if (activePage === "summary" || !window.Routine || typeof window.Routine.findTaskOverlaps !== "function") {
    taskOverlapList.hidden = true;
    return;
  }
  const dismissals = Array.isArray(state.settings.taskOverlapDismissals)
    ? state.settings.taskOverlapDismissals
    : [];
  const overlaps = window.Routine.findTaskOverlaps(pageTasks(), activePage, dismissals);
  taskOverlapList.hidden = overlaps.length === 0;
  overlaps.forEach((overlap) => {
    const warning = document.createElement("div");
    warning.className = "overlap-warning task-overlap-warning";
    const text = document.createElement("p");
    const suggestion = overlap.suggestedStartTime
      ? ` Suggested: move ${overlap.taskTitle} to ${window.Routine.formatTimeRange(overlap.suggestedStartTime, overlap.suggestedEndTime)}.`
      : " No free time found today.";
    text.textContent = `⚠️ Time overlap: ${overlap.otherTaskTitle} (${window.Routine.formatTimeRange(overlap.otherTaskStartTime, overlap.otherTaskEndTime)}) overlaps ${overlap.taskTitle} (${window.Routine.formatTimeRange(overlap.taskStartTime, overlap.taskEndTime)}) by ${overlap.overlapMinutes} minutes.${suggestion}`;
    const actions = document.createElement("div");
    actions.className = "button-row";
    if (overlap.suggestedStartTime) {
      const moveBtn = document.createElement("button");
      moveBtn.type = "button";
      moveBtn.textContent = `Move task to ${window.Routine.formatClockTime(overlap.suggestedStartTime)}`;
      moveBtn.addEventListener("click", () => {
        const task = pageTasks().find((candidate) => candidate.id === overlap.taskId);
        if (!task) return;
        task.startTime = overlap.suggestedStartTime;
        task.endTime = overlap.suggestedEndTime;
        task.time = window.Routine.formatTimeRange(task.startTime, task.endTime);
        setPageTasks(activePage, pageTasks());
        persist();
        render();
      });
      actions.appendChild(moveBtn);
    }
    const keepBtn = document.createElement("button");
    keepBtn.type = "button";
    keepBtn.className = "secondary";
    keepBtn.textContent = "Keep both";
    keepBtn.addEventListener("click", () => {
      state.settings.taskOverlapDismissals = [...new Set([...dismissals, overlap.key])].slice(-200);
      persist();
      render();
    });
    actions.appendChild(keepBtn);
    warning.append(text, actions);
    taskOverlapList.appendChild(warning);
  });
}

function renderFilters() {
  filterBar.innerHTML = "";
  if (activePage === "summary") return;
  const tasks = pageTasks();
  const doneIds = pageDoneIds();
  const filters = [
    { id: "all", label: "All", count: tasks.length },
    ...PAGE_CONFIG[activePage].filters
      .map((id) => ({
        id,
        label: `${symbolById(id).icon} ${symbolById(id).label}`,
        count: tasks.filter((task) => task.symbols.includes(id)).length
      }))
      .filter((filter) => filter.count > 0),
    { id: "pending", label: "○ Pending", count: tasks.filter((task) => !doneIds.includes(task.id)).length },
    { id: "done", label: "✓ Done", count: tasks.filter((task) => doneIds.includes(task.id)).length }
  ];
  if (!filters.some((filter) => filter.id === activeFilter)) activeFilter = "all";
  filters.forEach((filter) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-chip";
    button.textContent = `${filter.label} · ${filter.count}`;
    button.classList.toggle("is-active", activeFilter === filter.id);
    button.setAttribute("aria-pressed", String(activeFilter === filter.id));
    button.addEventListener("click", () => {
      activeFilter = filter.id;
      editingId = null;
      render();
    });
    filterBar.appendChild(button);
  });
}

function summaryDonut(label, percent, detail) {
  const wrap = document.createElement("div");
  wrap.className = "summary-chart";
  const donut = document.createElement("div");
  donut.className = "summary-donut";
  donut.style.setProperty("--summary-percent", `${Math.max(0, Math.min(100, percent))}%`);
  donut.setAttribute("role", "img");
  donut.setAttribute("aria-label", `${label} ${percent}%`);
  const value = document.createElement("strong");
  value.textContent = `${percent}%`;
  donut.appendChild(value);
  const name = document.createElement("span");
  name.className = "summary-chart-label";
  name.textContent = label;
  const note = document.createElement("span");
  note.className = "summary-chart-detail";
  note.textContent = detail;
  wrap.append(donut, name, note);
  return wrap;
}

function renderSummarySection(page, title, currentTasks, currentDoneIds) {
  const current = window.Routine.progress(currentTasks, currentDoneIds);
  const summary = window.Routine.summarizePageSummary(state.days, page, todayKey, current);
  const section = document.createElement("section");
  section.className = "version-entry summary-entry";
  const heading = document.createElement("h3");
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "version-toggle summary-toggle";
  const isOpen = openSummarySection === page;
  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.setAttribute("aria-controls", `summaryPanel-${page}`);
  const titleSpan = document.createElement("span");
  titleSpan.textContent = title;
  const chevron = document.createElement("span");
  chevron.className = "version-chevron";
  chevron.setAttribute("aria-hidden", "true");
  chevron.textContent = "⌄";
  toggle.append(titleSpan, chevron);
  toggle.addEventListener("click", () => {
    openSummarySection = openSummarySection === page ? "" : page;
    renderSummary();
  });
  heading.appendChild(toggle);

  const panel = document.createElement("div");
  panel.id = `summaryPanel-${page}`;
  panel.className = "version-panel summary-panel";
  panel.hidden = !isOpen;

  const charts = document.createElement("div");
  charts.className = "summary-charts";
  charts.append(
    summaryDonut("Daily", summary.daily.percent, summary.daily.saved ? `${summary.daily.done}/${summary.daily.total} saved` : `${summary.daily.done}/${summary.daily.total} today`),
    summaryDonut("Weekly", summary.weekly.percent, `${summary.weekly.savedDays} saved day${summary.weekly.savedDays === 1 ? "" : "s"}`),
    summaryDonut("Monthly", summary.monthly.percent, `${summary.monthly.savedDays} saved day${summary.monthly.savedDays === 1 ? "" : "s"}`)
  );
  panel.appendChild(charts);

  const entries = [...summary.entries].sort((a, b) => b.date.localeCompare(a.date));
  const list = document.createElement("div");
  list.className = "summary-list";
  if (!entries.length) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.textContent = page === "study"
      ? "No saved Study days yet. Press Save day to save Today, Study, and Outing plan together."
      : "No saved days yet. Press Save day tonight.";
    list.appendChild(empty);
  }
  entries.forEach((day) => {
    const row = document.createElement("div");
    row.className = "summary-row";
    if (page === "today") row.dataset.summaryDate = day.date;
    row.classList.toggle("is-highlighted", page === "today" && highlightSummaryDate === day.date);
    const dateWrap = document.createElement("span");
    const date = document.createElement("span");
    date.textContent = new Date(`${day.date}T00:00:00`).toLocaleDateString(undefined, {
      weekday: "short", day: "numeric", month: "short", year: "numeric"
    });
    dateWrap.appendChild(date);
    if (day.note) {
      const note = document.createElement("span");
      note.className = "summary-note";
      note.textContent = `📝 ${day.note}`;
      dateWrap.appendChild(note);
    }
    const score = document.createElement("strong");
    score.textContent = `${day.percent}% (${day.done}/${day.total})`;
    row.append(dateWrap, score);
    list.appendChild(row);
  });
  panel.appendChild(list);

  const consistencyTitle = document.createElement("h4");
  consistencyTitle.className = "summary-consistency-title";
  consistencyTitle.textContent = "Task consistency · last 7 saved days";
  panel.appendChild(consistencyTitle);
  const consistency = document.createElement("div");
  consistency.className = "consistency-list";
  const consistencyItems = window.Routine.taskConsistency(currentTasks, state.days, todayKey, 7, page);
  if (!consistencyItems.length) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.textContent = "No current tasks to compare yet.";
    consistency.appendChild(empty);
  }
  consistencyItems.forEach((item) => {
    const row = document.createElement("div");
    row.className = "consistency-row";
    const taskTitle = document.createElement("span");
    taskTitle.textContent = item.title;
    const score = document.createElement("span");
    score.textContent = item.total ? `done ${item.done} of last ${item.total} saved days` : "no saved days yet";
    row.append(taskTitle, score);
    consistency.appendChild(row);
  });
  panel.appendChild(consistency);
  section.append(heading, panel);
  return section;
}

function renderSummary() {
  const streak = window.Routine.streak(state.days, todayKey);
  streakText.textContent = streak ? `🔥 ${streak} day streak` : "";
  summaryAccordion.innerHTML = "";
  summaryAccordion.append(
    renderSummarySection("today", "📅 Today summary", state.tasks, state.current.doneIds),
    renderSummarySection("study", "📚 Study summary", state.studyTasks, state.current.studyDoneIds)
  );
}

function attachWholeBubbleDrag(li, item) {
  li.tabIndex = 0;
  li.setAttribute("aria-label", `${item.title}. Long-press to drag. Alt plus arrow keys to reorder.`);
  li.addEventListener("keydown", (event) => {
    if (!event.altKey || (event.key !== "ArrowUp" && event.key !== "ArrowDown")) return;
    if (activeFilter !== "all") return;
    event.preventDefault();
    setPageTasks(
      activePage,
      window.Routine.moveItem(pageTasks(), item.id, event.key === "ArrowUp" ? -1 : 1)
    );
    persist();
    render();
    document.querySelector(`li[data-task-id="${CSS.escape(item.id)}"]`)?.focus();
  });

  li.addEventListener("pointerdown", (event) => {
    if (activeFilter !== "all" || editingId) return;
    if (event.button !== undefined && event.button !== 0) return;
    if (event.target.closest("button, input, textarea, label, a, form")) return;

    const startX = event.clientX;
    const startY = event.clientY;
    let dragging = false;
    let placeholder = null;
    let offsetX = 0;
    let offsetY = 0;
    let scrollTimer = null;

    const cleanup = () => {
      clearTimeout(longPressTimer);
      clearInterval(scrollTimer);
      li.removeEventListener("pointermove", onPointerMove);
      li.removeEventListener("pointerup", onPointerUp);
      li.removeEventListener("pointercancel", onPointerUp);
    };

    const beginDrag = () => {
      const rect = li.getBoundingClientRect();
      offsetX = startX - rect.left;
      offsetY = startY - rect.top;
      placeholder = document.createElement("li");
      placeholder.className = "drop-placeholder";
      placeholder.style.height = `${rect.height}px`;
      li.after(placeholder);
      li.classList.add("dragging");
      li.style.position = "fixed";
      li.style.left = `${rect.left}px`;
      li.style.top = `${rect.top}px`;
      li.style.width = `${rect.width}px`;
      li.style.margin = "0";
      li.style.transform = "scale(1.025) rotate(-1deg)";
      dragging = true;
      try { li.setPointerCapture(event.pointerId); } catch {}
      if (navigator.vibrate) navigator.vibrate(20);
    };

    const longPressTimer = setTimeout(beginDrag, 350);

    const movePlaceholder = (clientY) => {
      const siblings = [...checklistEl.querySelectorAll("li[data-task-id]")]
        .filter((element) => element !== li);
      let inserted = false;
      for (const sibling of siblings) {
        const rect = sibling.getBoundingClientRect();
        if (clientY < rect.top + rect.height / 2) {
          checklistEl.insertBefore(placeholder, sibling);
          inserted = true;
          break;
        }
      }
      if (!inserted) checklistEl.appendChild(placeholder);
    };

    const onPointerMove = (moveEvent) => {
      if (!dragging) {
        if (Math.hypot(moveEvent.clientX - startX, moveEvent.clientY - startY) > 10) cleanup();
        return;
      }
      moveEvent.preventDefault();
      li.style.left = `${moveEvent.clientX - offsetX}px`;
      li.style.top = `${moveEvent.clientY - offsetY}px`;
      movePlaceholder(moveEvent.clientY);
      clearInterval(scrollTimer);
      const edge = 72;
      const direction = moveEvent.clientY < edge
        ? -1
        : moveEvent.clientY > window.innerHeight - edge
          ? 1
          : 0;
      if (direction) {
        scrollTimer = setInterval(() => {
          window.scrollBy(0, direction * 12);
          movePlaceholder(moveEvent.clientY);
        }, 16);
      }
    };

    const onPointerUp = () => {
      if (!dragging) {
        cleanup();
        return;
      }
      cleanup();
      placeholder.replaceWith(li);
      li.classList.remove("dragging");
      li.removeAttribute("style");
      const orderedIds = [...checklistEl.querySelectorAll("li[data-task-id]")]
        .map((element) => element.dataset.taskId);
      setPageTasks(activePage, window.Routine.reorderByIds(pageTasks(), orderedIds));
      persist();
      render();
    };

    li.addEventListener("pointermove", onPointerMove);
    li.addEventListener("pointerup", onPointerUp);
    li.addEventListener("pointercancel", onPointerUp);
  });
}

function renderTask(item) {
  const li = document.createElement("li");
  const doneIds = pageDoneIds();
  const isDone = doneIds.includes(item.id);
  li.className = isDone ? "task-bubble done" : "task-bubble";
  li.classList.toggle("is-highlighted", highlightTaskId === item.id);
  li.dataset.taskId = item.id;

  const checkButton = document.createElement("button");
  checkButton.type = "button";
  checkButton.className = isDone ? "round-check is-done" : "round-check";
  checkButton.textContent = isDone ? "✓" : "";
  checkButton.setAttribute("aria-label", `Mark ${item.title} ${isDone ? "not done" : "done"}`);
  checkButton.setAttribute("aria-pressed", String(isDone));
  checkButton.addEventListener("click", () => {
    setPageDoneIds(
      activePage,
      isDone
        ? doneIds.filter((id) => id !== item.id)
        : [...new Set([...doneIds, item.id])]
    );
    persist();
    render();
  });

  const text = document.createElement("div");
  const title = document.createElement("div");
  title.className = "item-title";
  const icons = symbolText(item.symbols);
  title.textContent = icons ? `${icons} ${item.title}` : item.title;
  const bracketTime = window.Routine.formatTaskTimeBracket(item);
  if (bracketTime) {
    const time = document.createElement("span");
    time.className = "item-time-bracket";
    time.textContent = ` (${bracketTime})`;
    title.appendChild(time);
  }
  text.appendChild(title);
  if ((activePage === "study" || activePage === "outingPlan") && item.dueDate) {
    const due = document.createElement("div");
    const dueLabel = window.Routine.dueDateLabel(item.dueDate, todayKey);
    due.className = dueLabel.startsWith("Overdue") ? "item-due is-overdue" : "item-due";
    due.textContent = dueLabel;
    text.appendChild(due);
  }
  if (item.description) {
    const description = document.createElement("div");
    description.className = "item-description";
    description.textContent = item.description;
    text.appendChild(description);
  }

  const actions = document.createElement("div");
  actions.className = "task-actions";
  const editBtn = document.createElement("button");
  editBtn.type = "button";
  editBtn.className = "edit-btn";
  editBtn.textContent = "Edit";
  editBtn.addEventListener("click", () => {
    editingId = editingId === item.id ? null : item.id;
    render();
  });
  actions.appendChild(editBtn);
  li.append(checkButton, text, actions);

  if (editingId === item.id) {
    const form = document.createElement("form");
    form.className = "edit-form task-form";
    const titleInput = document.createElement("input");
    titleInput.type = "text";
    titleInput.value = item.title;
    titleInput.required = true;
    titleInput.placeholder = "Title e.g. Workout";
    titleInput.setAttribute("aria-label", "Task title");
    const timeInput = document.createElement("input");
    timeInput.type = "text";
    timeInput.value = item.startTime && item.endTime ? "" : (item.time || "");
    timeInput.placeholder = "Time label (optional)";
    timeInput.setAttribute("aria-label", "Task time label");
    const timeFields = document.createElement("div");
    timeFields.className = "time-fields";
    const makeClockField = (labelText, value) => {
      const wrap = document.createElement("div");
      wrap.className = "time-field";
      const label = document.createElement("span");
      label.textContent = labelText;
      const input = document.createElement("input");
      input.type = "hidden";
      input.value = value || "";
      const button = document.createElement("button");
      button.type = "button";
      button.className = "clock-time-btn";
      button.setAttribute("aria-haspopup", "dialog");
      bindClockButton(button, input, labelText, true);
      wrap.append(label, input, button);
      return { wrap, input };
    };
    const startField = makeClockField("Start time", item.startTime);
    const endField = makeClockField("End time", item.endTime);
    const startWrap = startField.wrap;
    const endWrap = endField.wrap;
    const startTimeInput = startField.input;
    const endTimeInput = endField.input;
    timeFields.append(startWrap, endWrap);
    const timeError = document.createElement("p");
    timeError.className = "form-error";
    timeError.setAttribute("role", "alert");
    timeError.hidden = true;
    const descriptionInput = document.createElement("textarea");
    descriptionInput.value = item.description || "";
    descriptionInput.placeholder = "Description (optional)";
    descriptionInput.rows = 2;
    descriptionInput.setAttribute("aria-label", "Task description");
    const dueDateWrap = document.createElement("label");
    dueDateWrap.className = "due-date-wrap";
    dueDateWrap.hidden = activePage === "today";
    const dueDateLabel = document.createElement("span");
    dueDateLabel.textContent = "Due date (optional)";
    const dueDateInput = document.createElement("input");
    dueDateInput.type = "date";
    dueDateInput.value = item.dueDate || "";
    dueDateInput.setAttribute("aria-label", "Due date");
    dueDateWrap.append(dueDateLabel, dueDateInput);
    const keepControl = buildKeepForNextDayControl(item.keepForNextDay);
    const symbolField = document.createElement("fieldset");
    symbolField.className = "symbol-picker";
    const legend = document.createElement("legend");
    legend.textContent = "Symbols (choose up to 2)";
    const symbolOptions = document.createElement("div");
    symbolOptions.className = "symbol-options";
    symbolField.append(legend, symbolOptions);
    const getSymbols = buildSymbolPicker(symbolOptions, item.symbols);

    const editActions = document.createElement("div");
    editActions.className = "edit-actions";
    const saveBtn = document.createElement("button");
    saveBtn.type = "submit";
    saveBtn.textContent = "Save";
    const cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "secondary";
    cancelBtn.textContent = "Cancel";
    cancelBtn.addEventListener("click", () => {
      editingId = null;
      render();
    });
    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "danger-btn";
    deleteBtn.textContent = "Delete task";
    deleteBtn.addEventListener("click", () => {
      if (!window.confirm(`Delete "${item.title}"? Saved summary will not change.`)) return;
      const page = activePage;
      const index = pageTasks(page).findIndex((candidate) => candidate.id === item.id);
      const wasDone = pageDoneIds(page).includes(item.id);
      deletedTaskUndo = {
        page,
        index: Math.max(0, index),
        task: { ...item, symbols: [...item.symbols] },
        wasDone
      };
      setPageTasks(page, pageTasks(page).filter((candidate) => candidate.id !== item.id));
      setPageDoneIds(page, pageDoneIds(page).filter((id) => id !== item.id));
      editingId = null;
      persist();
      render();
      showUndoDelete();
    });
    editActions.append(saveBtn, cancelBtn, deleteBtn);
    form.append(titleInput, timeInput, timeFields, timeError, descriptionInput, dueDateWrap, symbolField, keepControl.element, editActions);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const nextTitle = titleInput.value.trim();
      if (!nextTitle) return;
      const timeValidation = window.Routine.validateTaskTimes(startTimeInput.value, endTimeInput.value);
      if (!timeValidation.ok) {
        timeError.textContent = timeValidation.message;
        timeError.hidden = false;
        return;
      }
      item.title = nextTitle;
      item.startTime = timeValidation.startTime;
      item.endTime = timeValidation.endTime;
      item.time = item.startTime && item.endTime
        ? window.Routine.formatTimeRange(item.startTime, item.endTime)
        : timeInput.value.trim();
      item.description = descriptionInput.value.trim();
      item.symbols = getSymbols();
      if (activePage === "study" || activePage === "outingPlan") item.dueDate = dueDateInput.value || "";
      item.keepForNextDay = keepControl.getValue();
      item.oneDayDate = item.keepForNextDay ? "" : todayKey;
      editingId = null;
      setPageTasks(activePage, pageTasks());
      persist();
      render();
    });
    li.appendChild(form);
  }

  attachWholeBubbleDrag(li, item);
  return li;
}

function showUndoDelete() {
  if (!undoToast) return;
  undoToast.hidden = false;
  clearTimeout(undoTimer);
  undoTimer = setTimeout(() => {
    undoToast.hidden = true;
    deletedTaskUndo = null;
  }, 10000);
}

if (undoDeleteBtn) {
  undoDeleteBtn.addEventListener("click", () => {
    if (!deletedTaskUndo) return;
    const { page, index, task, wasDone } = deletedTaskUndo;
    const tasks = [...pageTasks(page)];
    tasks.splice(Math.min(index, tasks.length), 0, normalizeTask(task));
    setPageTasks(page, tasks);
    if (wasDone) setPageDoneIds(page, [...new Set([...pageDoneIds(page), task.id])]);
    deletedTaskUndo = null;
    clearTimeout(undoTimer);
    if (undoToast) undoToast.hidden = true;
    activePage = page;
    activeFilter = "all";
    persist();
    render();
  });
}

function render() {
  pageTabs.forEach((tab) => {
    const selected = tab.dataset.page === activePage;
    tab.classList.toggle("is-active", selected);
    tab.setAttribute("aria-pressed", String(selected));
  });

  const isSummary = activePage === "summary";
  if (searchPanel) searchPanel.hidden = !searchOpen;
  if (searchBtn) searchBtn.setAttribute("aria-expanded", String(searchOpen));
  taskPage.hidden = isSummary || searchOpen;
  addSection.hidden = isSummary || searchOpen;
  summaryPage.hidden = !isSummary || searchOpen;
  if (dailyNoteWrap) dailyNoteWrap.hidden = activePage !== "today";
  if (dailyNoteInput && document.activeElement !== dailyNoteInput) {
    dailyNoteInput.value = state.current.dailyNote || "";
  }
  const newDueDateWrap = document.querySelector("#newDueDateWrap");
  if (newDueDateWrap) newDueDateWrap.hidden = activePage === "today" || activePage === "summary";

  const result = window.Routine.progress(state.tasks, state.current.doneIds);
  progressFill.style.width = `${result.percent}%`;
  progressText.textContent = `${result.done} of ${result.total} done (${result.percent}%)`;

  checkSaveDayReminder();
  if (searchOpen) renderSearchResults();
  if (isSummary) {
    renderSummary();
    maybeShowUpdatePopup();
    return;
  }

  if (activePage === "outingPlan") pageTitle.innerHTML = `${OUTING_PLAN_ICON}<span>Outing plan</span>`;
  else pageTitle.textContent = PAGE_CONFIG[activePage].title;
  addTitle.textContent = PAGE_CONFIG[activePage].addTitle;
  saveDayBtn.hidden = false;
  if (budgetAppBtn) budgetAppBtn.hidden = activePage !== "outingPlan";
  renderSchedule();
  renderTaskOverlaps();
  renderFilters();

  const visibleTasks = window.Routine.filterTasks(pageTasks(), pageDoneIds(), activeFilter);
  checklistEl.innerHTML = "";
  visibleTasks.forEach((item) => checklistEl.appendChild(renderTask(item)));
  emptyTasks.hidden = visibleTasks.length > 0;
  if (!visibleTasks.length) {
    emptyTasks.textContent = pageTasks().length
      ? "No tasks in this filter. Tap All to see everything."
      : activePage === "study"
        ? "No study items yet. Add your first study item below."
        : activePage === "outingPlan"
          ? "No outing plan items yet. Add shopping, outing, or another outing plan item below."
          : "No tasks yet. Add your first item below.";
  }
  maybeShowUpdatePopup();
}

function closeSearch() {
  searchOpen = false;
  if (searchInput) searchInput.value = "";
  render();
}

function openSearchResult(result) {
  searchOpen = false;
  if (searchInput) searchInput.value = "";
  activePage = result.page;
  activeFilter = "all";
  editingId = null;
  highlightTaskId = result.id || "";
  highlightSummaryDate = result.date || "";
  if (result.page === "summary") openSummarySection = "today";
  render();
  requestAnimationFrame(() => {
    const selector = result.date
      ? `[data-summary-date="${CSS.escape(result.date)}"]`
      : `li[data-task-id="${CSS.escape(result.id)}"]`;
    document.querySelector(selector)?.scrollIntoView({ behavior: "smooth", block: "center" });
  });
  clearTimeout(highlightTimer);
  highlightTimer = setTimeout(() => {
    highlightTaskId = "";
    highlightSummaryDate = "";
    render();
  }, 3000);
}

function renderSearchResults() {
  if (!searchResults || !searchInput) return;
  const query = searchInput.value.trim();
  searchResults.innerHTML = "";
  if (!query) {
    const hint = document.createElement("p");
    hint.className = "muted";
    hint.textContent = "Type to search all 4 tabs.";
    searchResults.appendChild(hint);
    return;
  }
  const grouped = window.Routine.searchAll(state, query, todayKey);
  const labels = { today: "📅 Today", study: "📚 Study", outingPlan: "Outing plan", summary: "Summary" };
  Object.entries(grouped).forEach(([page, results]) => {
    const group = document.createElement("div");
    group.className = "search-group";
    const heading = document.createElement("h3");
    if (page === "outingPlan") heading.innerHTML = `${OUTING_PLAN_ICON}<span>Outing plan</span>`;
    else if (page === "summary") heading.innerHTML = `${SUMMARY_ICON}<span>Summary</span>`;
    else heading.textContent = labels[page];
    group.appendChild(heading);
    if (!results.length) {
      const empty = document.createElement("p");
      empty.className = "muted search-empty";
      empty.textContent = "No matching result";
      group.appendChild(empty);
    }
    results.forEach((result) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "search-result";
      const title = document.createElement("span");
      title.textContent = result.title;
      const detail = document.createElement("small");
      detail.textContent = result.detail || "Open ›";
      button.append(title, detail);
      button.addEventListener("click", () => openSearchResult(result));
      group.appendChild(button);
    });
    searchResults.appendChild(group);
  });
}

if (searchBtn) {
  searchBtn.addEventListener("click", () => {
    searchOpen = !searchOpen;
    render();
    if (searchOpen && searchInput) searchInput.focus();
  });
}
if (searchInput) {
  searchInput.addEventListener("input", renderSearchResults);
  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeSearch();
  });
}
if (closeSearchBtn) closeSearchBtn.addEventListener("click", closeSearch);
if (dailyNoteInput) {
  dailyNoteInput.addEventListener("input", () => {
    state.current.dailyNote = dailyNoteInput.value.slice(0, 140);
    persist();
  });
}

pageTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    activePage = tab.dataset.page;
    activeFilter = "all";
    editingId = null;
    searchOpen = false;
    if (searchInput) searchInput.value = "";
    render();
  });
});

addForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = document.querySelector("#newTitle").value.trim();
  const time = document.querySelector("#newTime").value.trim();
  const startTime = document.querySelector("#newStartTime")?.value || "";
  const endTime = document.querySelector("#newEndTime")?.value || "";
  const timeValidation = window.Routine.validateTaskTimes(startTime, endTime);
  const newTimeError = document.querySelector("#newTimeError");
  if (!timeValidation.ok) {
    if (newTimeError) {
      newTimeError.textContent = timeValidation.message;
      newTimeError.hidden = false;
    }
    return;
  }
  if (newTimeError) newTimeError.hidden = true;
  const description = document.querySelector("#newDescription").value.trim();
  const dueDate = document.querySelector("#newDueDate")?.value || "";
  const keepForNextDay = document.querySelector("#newKeepForNextDay")?.checked !== false;
  if (!title || activePage === "summary") return;
  pageTasks().push(normalizeTask({
    id: `custom-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    title,
    time: timeValidation.startTime && timeValidation.endTime
      ? window.Routine.formatTimeRange(timeValidation.startTime, timeValidation.endTime)
      : time,
    startTime: timeValidation.startTime,
    endTime: timeValidation.endTime,
    description,
    symbols: getNewSymbols(),
    dueDate: activePage === "study" || activePage === "outingPlan" ? dueDate : "",
    keepForNextDay,
    oneDayDate: keepForNextDay ? "" : todayKey
  }));
  setPageTasks(activePage, pageTasks());
  addForm.reset();
  ["#newStartTime", "#newEndTime"].forEach((selector) => updateClockButton(document.querySelector(selector)));
  const keepInput = document.querySelector("#newKeepForNextDay");
  if (keepInput) keepInput.checked = true;
  persist();
  render();
});


async function saveToday() {
  if (!(await ensureFolderForSave("saveDay"))) return { ok: false, mode: "folder-required" };
  state.days[todayKey] = window.Routine.createDaySnapshot(
    todayKey,
    {
      today: { tasks: state.tasks, doneIds: state.current.doneIds },
      study: { tasks: state.studyTasks, doneIds: state.current.studyDoneIds },
      outingPlan: { tasks: state.outingPlanTasks, doneIds: state.current.outingPlanDoneIds }
    },
    new Date().toISOString(),
    state.current.dailyNote || ""
  );
  const result = await persist(true);
  render();
  if (result.ok && result.mode === "folder") {
    setStorageStatus(`💾 Day saved to ${dataFolderHandle.name} · ${formatSaveTime()}`);
  } else if (result.ok) {
    setStorageStatus(`💾 Day saved in browser storage · ${formatSaveTime()}`);
  }
  return result;
}

saveDayBtn.addEventListener("click", saveToday);
if (reminderSaveBtn) reminderSaveBtn.addEventListener("click", saveToday);

function downloadFile(fileName, contents, type) {
  const blob = new Blob([contents], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}

downloadExcelBtn.addEventListener("click", () => {
  downloadFile(
    "tracker-data.xlsx",
    window.Routine.buildExcelWorkbook(state.days),
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  );
  setStorageStatus(`💾 data.xlsx downloaded · ${formatSaveTime()}`);
});
downloadJsonBtn.addEventListener("click", () => {
  downloadFile("tracker-data.json", JSON.stringify(state, null, 2), "application/json;charset=utf-8");
  setStorageStatus(`💾 data.json downloaded · ${formatSaveTime()}`);
});
async function backupData() {
  if (!(await ensureFolderForSave("backupData"))) return;
  downloadFile("tracker-data.json", JSON.stringify(state, null, 2), "application/json;charset=utf-8");
  if (storageMode === "folder" && dataFolderHandle) {
    const result = await persist(true);
    if (result.ok) setStorageStatus(`💾 Data backup downloaded and saved to ${dataFolderHandle.name}/backups · ${formatSaveTime()}`);
  } else {
    setStorageStatus(`💾 data.json downloaded · ${formatSaveTime()}`);
  }
}
document.querySelectorAll(".backup-data-btn").forEach((button) => {
  button.addEventListener("click", backupData);
});
importJsonInput.addEventListener("change", async () => {
  const file = importJsonInput.files && importJsonInput.files[0];
  if (!file) return;
  try {
    state = normalizeState(JSON.parse(await file.text()), { markWhatsNewSeen: true });
    editingId = null;
    activePage = "today";
    activeFilter = "all";
    applySettings();
    const result = await persist(true);
    render();
    if (result.ok) setStorageStatus(`💾 Tracker data imported and saved · ${formatSaveTime()}`);
  } catch {
    setStorageStatus("Import failed. Please choose a valid Tracker data.json file.");
  } finally {
    importJsonInput.value = "";
  }
});

getNewSymbols = buildSymbolPicker(document.querySelector("#newSymbols"));
renderVersionHistory(landingVersionHistory);
renderVersionHistory(settingsVersionHistory);
updateInstalledUi();
detectInstalledApp();
if (!isLandingPage) {
  applySettings();
  updateFolderLocationUi();
  render();
  initStorage().then(() => {
    applySettings();
    render();
    maybeShowWhatsNew();
    checkSaveDayReminder();
    maybeAutoRefreshCalendarOnOpen();
  });
  setInterval(() => {
    if (window.Routine.localDateKey() !== todayKey) {
      window.location.reload();
      return;
    }
    checkSaveDayReminder();
  }, 60000);
}
