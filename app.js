const checklistEl = document.querySelector("#checklist");
const progressFill = document.querySelector("#progressFill");
const progressText = document.querySelector("#progressText");
const todayEl = document.querySelector("#today");
const addForm = document.querySelector("#addForm");
const addTitle = document.querySelector("#addTitle");
const addSection = document.querySelector("#addSection");
const taskPage = document.querySelector("#taskPage");
const historyPage = document.querySelector("#historyPage");
const pageTitle = document.querySelector("#pageTitle");
const filterBar = document.querySelector("#filterBar");
const emptyTasks = document.querySelector("#emptyTasks");
const saveDayBtn = document.querySelector("#saveDayBtn");
const installBtn = document.querySelector("#installBtn");
const installStatus = document.querySelector("#installStatus");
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
const storageStatus = document.querySelector("#storageStatus");
const historyStorageStatus = document.querySelector("#historyStorageStatus");
const historySummary = document.querySelector("#historySummary");
const historyList = document.querySelector("#historyList");
const consistencyList = document.querySelector("#consistencyList");
const streakText = document.querySelector("#streakText");
const exportCsvBtn = document.querySelector("#exportCsvBtn");
const exportJsonBtn = document.querySelector("#exportJsonBtn");
const importJsonInput = document.querySelector("#importJsonInput");
const settingsOverlay = document.querySelector("#settingsOverlay");
const closeSettingsBtn = document.querySelector("#closeSettingsBtn");
const settingsAvatar = document.querySelector("#settingsAvatar");
const emojiOptions = document.querySelector("#emojiOptions");
const profilePhotoInput = document.querySelector("#profilePhotoInput");
const removePhotoBtn = document.querySelector("#removePhotoBtn");
const themeSwitch = document.querySelector("#themeSwitch");
const appColorOptions = document.querySelector("#appColorOptions");
const customColorInput = document.querySelector("#customColorInput");
const appColorNote = document.querySelector("#appColorNote");
const profileNameInput = document.querySelector("#profileNameInput");
const profileNameDisplay = document.querySelector("#profileNameDisplay");
const textSizeOptions = document.querySelector("#textSizeOptions");
const reminderEnabledInput = document.querySelector("#reminderEnabledInput");
const reminderTimeInput = document.querySelector("#reminderTimeInput");
const notificationPermissionBtn = document.querySelector("#notificationPermissionBtn");
const reminderStatus = document.querySelector("#reminderStatus");
const whatsNewOverlay = document.querySelector("#whatsNewOverlay");
const whatsNewList = document.querySelector("#whatsNewList");
const whatsNewGotItBtn = document.querySelector("#whatsNewGotItBtn");
const headingFontOptions = document.querySelector("#headingFontOptions");
const bodyFontOptions = document.querySelector("#bodyFontOptions");
const updateAppBtn = document.querySelector("#updateAppBtn");
const updateStatus = document.querySelector("#updateStatus");
const uninstallBtn = document.querySelector("#uninstallBtn");
const uninstallHelp = document.querySelector("#uninstallHelp");
const pageTabs = [...document.querySelectorAll(".page-tab")];

if (!window.Routine || typeof window.Routine.localDateKey !== "function") {
  if (!sessionStorage.getItem("tracker-cache-retry")) {
    sessionStorage.setItem("tracker-cache-retry", "true");
    window.location.replace("./?refresh=11");
  }
  throw new Error("Tracker files are updating. Please refresh once.");
}

const PAGE_CONFIG = {
  today: { title: "Today", addTitle: "Add an item", filters: ["important", "urgent", "time", "deadline", "study", "health", "home"] },
  study: { title: "Study", addTitle: "Add a study item", filters: ["important", "urgent", "deadline", "time", "study"] },
  life: { title: "Life", addTitle: "Add a life item", filters: ["shopping", "outing", "deadline", "important", "urgent", "home", "health"] },
  history: { title: "History", addTitle: "", filters: [] }
};
const PROFILE_EMOJIS = ["🌸", "🦋", "🌙", "⭐", "🐱", "🌿"];
const todayKey = window.Routine.localDateKey();
let activePage = "today";
let activeFilter = "all";
let editingId = null;
let installPrompt = null;
let serviceWorkerRegistration = null;
let updateAvailable = false;
let isStandaloneApp =
  window.matchMedia("(display-mode: standalone)").matches ||
  window.navigator.standalone === true;
let dataFolderHandle = null;
let storageMode = "browser";
let saveTimer = null;
let writeQueue = Promise.resolve();
let pendingBackup = false;
let persistResolvers = [];
let searchOpen = false;
let highlightTaskId = "";
let highlightHistoryDate = "";
let highlightTimer = null;
let deletedTaskUndo = null;
let undoTimer = null;
let reminderShownForDate = "";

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

function normalizeTask(task, referenceDate = todayKey) {
  return window.Routine.normalizeTask(task, referenceDate);
}

function normalizeSettings(settings = {}) {
  return window.Routine.normalizeSettings(settings, PROFILE_EMOJIS);
}

function normalizeDays(days) {
  if (!days || typeof days !== "object") return {};
  return Object.fromEntries(Object.entries(days).map(([date, day]) => [date, {
    ...day,
    date: day?.date || date,
    tasks: Array.isArray(day?.tasks) ? day.tasks.map((task) => ({
      ...normalizeTask(task, day?.date || date),
      done: task.done === true
    })) : [],
    doneIds: Array.isArray(day?.doneIds) ? day.doneIds : [],
    done: Number(day?.done || 0),
    total: Number(day?.total || 0),
    percent: Number(day?.percent || 0),
    note: typeof day?.note === "string" ? day.note : "",
    savedAt: day?.savedAt || ""
  }]));
}

function initialState() {
  const oldItems = loadJson("checklist-items", window.Routine.DEFAULT_ITEMS);
  const oldDone = loadJson(`checklist-done-${todayKey}`, []);
  const oldTheme = (() => {
    try { return localStorage.getItem("tracker-theme"); } catch { return null; }
  })();
  return {
    version: 4,
    tasks: oldItems.map((task) => normalizeTask(task)),
    studyTasks: [],
    lifeTasks: [],
    current: { date: todayKey, doneIds: oldDone, studyDoneIds: [], lifeDoneIds: [], dailyNote: "" },
    days: {},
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
  const sourceLife = Array.isArray(value.lifeTasks) ? value.lifeTasks : [];
  const todayPage = isRollover
    ? window.Routine.rolloverPage(sourceTasks, value.current?.doneIds, previousDate, todayKey)
    : { tasks: sourceTasks.map((task) => normalizeTask(task, previousDate)), doneIds: Array.isArray(value.current?.doneIds) ? value.current.doneIds : [] };
  const studyPage = isRollover
    ? window.Routine.rolloverPage(sourceStudy, value.current?.studyDoneIds, previousDate, todayKey)
    : { tasks: sourceStudy.map((task) => normalizeTask(task, previousDate)), doneIds: Array.isArray(value.current?.studyDoneIds) ? value.current.studyDoneIds : [] };
  const lifePage = isRollover
    ? window.Routine.rolloverPage(sourceLife, value.current?.lifeDoneIds, previousDate, todayKey)
    : { tasks: sourceLife.map((task) => normalizeTask(task, previousDate)), doneIds: Array.isArray(value.current?.lifeDoneIds) ? value.current.lifeDoneIds : [] };
  const days = normalizeDays(value.days);
  const settings = normalizeSettings(value.settings);
  if (options.markWhatsNewSeen) settings.whatsNewSeenVersion = window.Routine.APP_VERSION;
  return {
    version: 4,
    tasks: todayPage.tasks,
    studyTasks: studyPage.tasks,
    lifeTasks: lifePage.tasks,
    current: {
      date: todayKey,
      doneIds: todayPage.doneIds,
      studyDoneIds: studyPage.doneIds,
      lifeDoneIds: lifePage.doneIds,
      dailyNote: isRollover
        ? ""
        : (typeof value.current?.dailyNote === "string" ? value.current.dailyNote : (days[todayKey]?.note || ""))
    },
    days,
    settings,
    updatedAt: value.updatedAt || new Date().toISOString()
  };
}

let state = normalizeState(loadJson("tracker-state-v4", loadJson("tracker-state-v3", loadJson("tracker-state-v2", null))));

function pageTasks(page = activePage) {
  if (page === "study") return state.studyTasks;
  if (page === "life") return state.lifeTasks;
  return state.tasks;
}

function setPageTasks(page, tasks) {
  if (page === "study") state.studyTasks = tasks;
  else if (page === "life") state.lifeTasks = tasks;
  else state.tasks = tasks;
}

function pageDoneIds(page = activePage) {
  if (page === "study") return state.current.studyDoneIds;
  if (page === "life") return state.current.lifeDoneIds;
  return state.current.doneIds;
}

function setPageDoneIds(page, doneIds) {
  if (page === "study") state.current.studyDoneIds = doneIds;
  else if (page === "life") state.current.lifeDoneIds = doneIds;
  else state.current.doneIds = doneIds;
}

function formatSaveTime(date = new Date()) {
  return date.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
}

function setStorageStatus(message) {
  if (storageStatus) storageStatus.textContent = message;
  if (historyStorageStatus) historyStorageStatus.textContent = message;
  if (lastSavedStatus) lastSavedStatus.textContent = message;
}

function saveToBrowser() {
  try {
    const contents = JSON.stringify(state);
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

function applySettings() {
  const settings = state.settings;
  const tokens = window.Routine.readableColorTokens(settings.appColor);
  const headingFont = window.Routine.FONTS.find((item) => item.id === settings.headingFont)
    || window.Routine.FONTS[1];
  const bodyFont = window.Routine.FONTS.find((item) => item.id === settings.bodyFont)
    || window.Routine.FONTS[0];
  const root = document.documentElement;
  root.dataset.theme = settings.theme;
  root.dataset.textSize = settings.textSize;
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
    profileNameDisplay.textContent = settings.profileName || "Emoji or profile photo";
  }
  renderAvatar(profileAvatar);
  renderAvatar(settingsAvatar);
  renderSettingsOptions();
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

function updateInstalledUi() {
  if (profileBtn) profileBtn.hidden = !isStandaloneApp;
  if (isStandaloneApp) {
    if (installBtn) installBtn.hidden = true;
    if (installStatus) installStatus.hidden = true;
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
          showStorageSetup("Tracker could not write to the chosen folder. Please choose or allow the folder again.");
          return { ok: false, mode: "folder" };
        })
        .then((result) => resolvers.forEach((resolver) => resolver(result)));
    }, 250);
  });
}

function showStorageSetup(note = "") {
  if (!storageSetup) return;
  storageSetup.hidden = false;
  if (storageSetupNote) storageSetupNote.textContent = note;
  const supportsFolder = "showDirectoryPicker" in window;
  if (chooseFolderBtn) chooseFolderBtn.disabled = !supportsFolder;
  if (!supportsFolder && storageSetupNote) {
    storageSetupNote.textContent =
      "This browser does not support choosing a data folder. Tracker will use browser storage here; export JSON regularly for backup. Folder storage works best in Chrome on Mac.";
  }
}

function hideStorageSetup() {
  if (storageSetup) storageSetup.hidden = true;
}

async function connectFolder(directoryHandle, requestPermission = false) {
  let permission = await directoryHandle.queryPermission({ mode: "readwrite" });
  if (permission !== "granted" && requestPermission) {
    permission = await directoryHandle.requestPermission({ mode: "readwrite" });
  }
  if (permission !== "granted") {
    dataFolderHandle = directoryHandle;
    storageMode = "browser";
    showStorageSetup("Folder permission is needed before Tracker can save there.");
    setStorageStatus("⚠ Folder permission needed. Latest data is in browser storage for now.");
    return false;
  }
  dataFolderHandle = directoryHandle;
  storageMode = "folder";
  await idbSet("dataFolder", directoryHandle).catch(() => {});
  const existing = await readDataFile(directoryHandle);
  if (existing) state = normalizeState(existing);
  applySettings();
  await writeStateToFolder(false);
  hideStorageSetup();
  render();
  return true;
}

async function initStorage() {
  if (!("showDirectoryPicker" in window)) {
    storageMode = "browser";
    showStorageSetup();
    setStorageStatus(saveToBrowser()
      ? `💾 Saved in browser storage · ${formatSaveTime()}`
      : "⚠ Browser storage unavailable. Export JSON regularly for backup.");
    render();
    return;
  }
  try {
    const savedHandle = await idbGet("dataFolder");
    if (savedHandle) {
      const connected = await connectFolder(savedHandle, false);
      if (!connected) render();
      return;
    }
  } catch {}
  storageMode = "browser";
  showStorageSetup("Choose a folder once. Tracker will create tracker-data.json and backups automatically.");
  setStorageStatus(saveToBrowser()
    ? `💾 Saved in browser storage · ${formatSaveTime()} · choose a folder for safer storage`
    : "⚠ Browser storage unavailable. Choose a data folder to keep history safe.");
  render();
}

if (chooseFolderBtn) {
  chooseFolderBtn.addEventListener("click", async () => {
    try {
      const handle = dataFolderHandle && storageSetupNote.textContent.includes("permission")
        ? dataFolderHandle
        : await window.showDirectoryPicker({ mode: "readwrite" });
      await connectFolder(handle, true);
    } catch {
      setStorageStatus("Folder not chosen yet. Tracker is using browser storage for now.");
    }
  });
}

if (useBrowserStorageBtn) {
  useBrowserStorageBtn.addEventListener("click", () => {
    storageMode = "browser";
    hideStorageSetup();
    setStorageStatus(saveToBrowser()
      ? `💾 Saved in browser storage · ${formatSaveTime()}`
      : "⚠ Browser storage unavailable. Export JSON regularly for backup.");
  });
}

function setUpdateStatus(message) {
  if (updateStatus) updateStatus.textContent = message;
}

function markUpdateAvailable() {
  updateAvailable = true;
  if (updateAppBtn) {
    updateAppBtn.disabled = false;
    updateAppBtn.textContent = "New version available — Update app";
  }
  setUpdateStatus("A new Tracker version is ready.");
}

function markNoUpdate() {
  updateAvailable = false;
  if (updateAppBtn) {
    updateAppBtn.disabled = true;
    updateAppBtn.textContent = "Update app";
  }
  setUpdateStatus("No update available.");
}

if ("serviceWorker" in navigator) {
  let refreshingForUpdate = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (refreshingForUpdate) return;
    refreshingForUpdate = true;
    window.location.reload();
  });

  window.addEventListener("load", async () => {
    try {
      serviceWorkerRegistration = await navigator.serviceWorker.register(
        "./service-worker.js?v=20261221-11"
      );
      if (serviceWorkerRegistration.waiting && navigator.serviceWorker.controller) {
        markUpdateAvailable();
      } else {
        markNoUpdate();
        await serviceWorkerRegistration.update().catch(() => {});
        if (serviceWorkerRegistration.waiting && navigator.serviceWorker.controller) {
          markUpdateAvailable();
        }
      }
      serviceWorkerRegistration.addEventListener("updatefound", () => {
        const worker = serviceWorkerRegistration.installing;
        if (!worker) return;
        worker.addEventListener("statechange", () => {
          if (worker.state === "installed" && navigator.serviceWorker.controller) {
            markUpdateAvailable();
          }
        });
      });
    } catch {
      markNoUpdate();
    }
  });
} else {
  markNoUpdate();
}

if (updateAppBtn) {
  updateAppBtn.addEventListener("click", async () => {
    if (!updateAvailable) return;
    updateAppBtn.disabled = true;
    setUpdateStatus("Updating Tracker…");
    try {
      if (!serviceWorkerRegistration) {
        serviceWorkerRegistration = await navigator.serviceWorker.getRegistration();
      }
      const waitingWorker = serviceWorkerRegistration?.waiting;
      if (waitingWorker) waitingWorker.postMessage({ type: "SKIP_WAITING" });
      else window.location.reload();
    } catch {
      updateAppBtn.disabled = false;
      setUpdateStatus("Could not update. Please try again when online.");
    }
  });
}

function renderSettingsOptions() {
  if (!emojiOptions || !appColorOptions || !headingFontOptions || !bodyFontOptions) return;

  emojiOptions.innerHTML = "";
  PROFILE_EMOJIS.forEach((emoji) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "emoji-option";
    button.textContent = emoji;
    button.setAttribute("aria-label", `Use ${emoji} as profile emoji`);
    button.classList.toggle("is-selected", !state.settings.profilePhoto && state.settings.profileEmoji === emoji);
    button.addEventListener("click", () => {
      state.settings.profileEmoji = emoji;
      state.settings.profilePhoto = "";
      applySettings();
      persist();
    });
    emojiOptions.appendChild(button);
  });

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
  if (textSizeOptions) {
    textSizeOptions.innerHTML = "";
    [["small", "Small"], ["medium", "Medium"], ["large", "Large"]].forEach(([id, label]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "font-option text-size-option";
      button.dataset.textSize = id;
      button.textContent = label;
      button.classList.toggle("is-selected", state.settings.textSize === id);
      button.setAttribute("aria-pressed", String(state.settings.textSize === id));
      button.addEventListener("click", () => {
        state.settings.textSize = id;
        applySettings();
        persist();
      });
      textSizeOptions.appendChild(button);
    });
  }
  if (reminderEnabledInput) reminderEnabledInput.checked = state.settings.reminderEnabled;
  if (reminderTimeInput && document.activeElement !== reminderTimeInput) {
    reminderTimeInput.value = state.settings.reminderTime;
  }
  updateNotificationStatus();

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

if (profileBtn) {
  profileBtn.addEventListener("click", () => {
    if (!isStandaloneApp) return;
    settingsOverlay.hidden = false;
    closeSettingsBtn.focus();
  });
}
if (closeSettingsBtn) {
  closeSettingsBtn.addEventListener("click", () => {
    settingsOverlay.hidden = true;
    profileBtn.focus();
  });
}
if (settingsOverlay) {
  settingsOverlay.addEventListener("click", (event) => {
    if (event.target === settingsOverlay) settingsOverlay.hidden = true;
  });
}
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && settingsOverlay && !settingsOverlay.hidden) {
    settingsOverlay.hidden = true;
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
  profileNameInput.addEventListener("input", () => {
    state.settings.profileName = profileNameInput.value.trim().slice(0, 60);
    if (profileNameDisplay) {
      profileNameDisplay.textContent = state.settings.profileName || "Emoji or profile photo";
    }
    persist();
  });
}
if (reminderEnabledInput) {
  reminderEnabledInput.addEventListener("change", () => {
    state.settings.reminderEnabled = reminderEnabledInput.checked;
    state.settings.reminderSnoozedUntil = "";
    reminderShownForDate = "";
    persist();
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
  reminderStatus.textContent =
    `Tracker shows an in-app reminder when it is open. ${permissionText} A browser notification may not arrive if Tracker or the browser is closed.`;
  if (notificationPermissionBtn) {
    notificationPermissionBtn.disabled = permission === "granted" || permission === "unsupported";
    notificationPermissionBtn.textContent = permission === "granted" ? "Notifications allowed" : "Allow notifications";
  }
}

if (notificationPermissionBtn) {
  notificationPermissionBtn.addEventListener("click", async () => {
    if (!("Notification" in window)) {
      updateNotificationStatus();
      return;
    }
    try { await Notification.requestPermission(); } catch {}
    updateNotificationStatus();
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
    window.Routine.WHATS_NEW.forEach((item) => {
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
  });
}
if (whatsNewOverlay) {
  whatsNewOverlay.addEventListener("click", (event) => {
    if (event.target !== whatsNewOverlay) return;
    state.settings.whatsNewSeenVersion = window.Routine.APP_VERSION;
    whatsNewOverlay.hidden = true;
    persist();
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

function renderFilters() {
  filterBar.innerHTML = "";
  if (activePage === "history") return;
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

function renderHistory() {
  const summary7 = window.Routine.summarizeHistory(state.days, todayKey, 7);
  const summary30 = window.Routine.summarizeHistory(state.days, todayKey, 30);
  const streak = window.Routine.streak(state.days, todayKey);
  streakText.textContent = streak ? `${streak} day streak` : "";

  historySummary.innerHTML = "";
  [
    [`${summary7.average}%`, `Last 7 days average (${summary7.savedDays} saved)`],
    [`${summary30.average}%`, `Last 30 days average (${summary30.savedDays} saved)`]
  ].forEach(([value, label]) => {
    const box = document.createElement("div");
    box.className = "summary-box";
    const strong = document.createElement("strong");
    strong.textContent = value;
    const span = document.createElement("span");
    span.textContent = label;
    box.append(strong, span);
    historySummary.appendChild(box);
  });

  const weekly = window.Routine.weeklyImprovement(state.days, todayKey);
  const weeklyBox = document.createElement("div");
  weeklyBox.className = "summary-box weekly-box";
  const weeklyStrong = document.createElement("strong");
  const weeklySpan = document.createElement("span");
  if (weekly.hasComparison) {
    const sign = weekly.difference > 0 ? "+" : "";
    weeklyStrong.textContent = `📈 ${sign}${weekly.difference}%`;
    weeklySpan.textContent =
      `Weekly improvement · This week ${weekly.thisWeek.average}% · Last week ${weekly.lastWeek.average}%`;
  } else if (weekly.thisWeek.average !== null) {
    weeklyStrong.textContent = `${weekly.thisWeek.average}%`;
    weeklySpan.textContent = "This week · save days last week to compare improvement";
  } else {
    weeklyStrong.textContent = "—";
    weeklySpan.textContent = "Weekly improvement · save a day to start";
  }
  weeklyBox.append(weeklyStrong, weeklySpan);
  historySummary.appendChild(weeklyBox);

  historyList.innerHTML = "";
  const entries = Object.values(state.days).sort((a, b) => b.date.localeCompare(a.date));
  if (!entries.length) {
    const empty = document.createElement("p");
    empty.className = "muted";
    empty.textContent = "No saved days yet. Tick today's tasks and press Save day tonight.";
    historyList.appendChild(empty);
  }
  entries.forEach((day) => {
    const row = document.createElement("div");
    row.className = "history-row";
    const date = document.createElement("span");
    date.textContent = new Date(`${day.date}T00:00:00`).toLocaleDateString(undefined, {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric"
    });
    const score = document.createElement("strong");
    score.textContent = `${day.percent}% (${day.done}/${day.total})`;
    row.dataset.historyDate = day.date;
    row.classList.toggle("is-highlighted", highlightHistoryDate === day.date);
    const dateWrap = document.createElement("span");
    dateWrap.appendChild(date);
    if (day.note) {
      const note = document.createElement("span");
      note.className = "history-note";
      note.textContent = `📝 ${day.note}`;
      dateWrap.appendChild(note);
    }
    row.append(dateWrap, score);
    historyList.appendChild(row);
  });

  consistencyList.innerHTML = "";
  window.Routine.taskConsistency(state.tasks, state.days, todayKey, 7).forEach((item) => {
    const row = document.createElement("div");
    row.className = "consistency-row";
    const title = document.createElement("span");
    title.textContent = item.title;
    const score = document.createElement("span");
    score.textContent = item.total ? `done ${item.done} of last ${item.total} saved days` : "no saved days yet";
    row.append(title, score);
    consistencyList.appendChild(row);
  });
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
  text.appendChild(title);
  if (item.time) {
    const time = document.createElement("div");
    time.className = "item-time";
    time.textContent = item.time;
    text.appendChild(time);
  }
  if ((activePage === "study" || activePage === "life") && item.dueDate) {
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
    titleInput.setAttribute("aria-label", "Task title");
    const timeInput = document.createElement("input");
    timeInput.type = "text";
    timeInput.value = item.time || "";
    timeInput.placeholder = "Time (optional)";
    timeInput.setAttribute("aria-label", "Task time");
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
      if (!window.confirm(`Delete "${item.title}"? Saved history will not change.`)) return;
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
    form.append(titleInput, timeInput, descriptionInput, dueDateWrap, symbolField, keepControl.element, editActions);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const nextTitle = titleInput.value.trim();
      if (!nextTitle) return;
      item.title = nextTitle;
      item.time = timeInput.value.trim();
      item.description = descriptionInput.value.trim();
      item.symbols = getSymbols();
      if (activePage === "study" || activePage === "life") item.dueDate = dueDateInput.value || "";
      item.keepForNextDay = keepControl.getValue();
      item.oneDayDate = item.keepForNextDay ? "" : todayKey;
      editingId = null;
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

  const isHistory = activePage === "history";
  if (searchPanel) searchPanel.hidden = !searchOpen;
  if (searchBtn) searchBtn.setAttribute("aria-expanded", String(searchOpen));
  taskPage.hidden = isHistory || searchOpen;
  addSection.hidden = isHistory || searchOpen;
  historyPage.hidden = !isHistory || searchOpen;
  if (dailyNoteWrap) dailyNoteWrap.hidden = activePage !== "today";
  if (dailyNoteInput && document.activeElement !== dailyNoteInput) {
    dailyNoteInput.value = state.current.dailyNote || "";
  }
  const newDueDateWrap = document.querySelector("#newDueDateWrap");
  if (newDueDateWrap) newDueDateWrap.hidden = activePage === "today" || activePage === "history";

  const result = window.Routine.progress(state.tasks, state.current.doneIds);
  progressFill.style.width = `${result.percent}%`;
  progressText.textContent = `${result.done} of ${result.total} done (${result.percent}%)`;

  checkSaveDayReminder();
  if (searchOpen) renderSearchResults();
  if (isHistory) {
    renderHistory();
    return;
  }

  pageTitle.textContent = PAGE_CONFIG[activePage].title;
  addTitle.textContent = PAGE_CONFIG[activePage].addTitle;
  saveDayBtn.hidden = activePage !== "today";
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
        : activePage === "life"
          ? "No life items yet. Add shopping, outing, or another life item below."
          : "No tasks yet. Add your first item below.";
  }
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
  highlightHistoryDate = result.date || "";
  render();
  requestAnimationFrame(() => {
    const selector = result.date
      ? `[data-history-date="${CSS.escape(result.date)}"]`
      : `li[data-task-id="${CSS.escape(result.id)}"]`;
    document.querySelector(selector)?.scrollIntoView({ behavior: "smooth", block: "center" });
  });
  clearTimeout(highlightTimer);
  highlightTimer = setTimeout(() => {
    highlightTaskId = "";
    highlightHistoryDate = "";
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
  const labels = { today: "🏠 Today", study: "📚 Study", life: "🛒 Life", history: "📈 History" };
  Object.entries(grouped).forEach(([page, results]) => {
    const group = document.createElement("div");
    group.className = "search-group";
    const heading = document.createElement("h3");
    heading.textContent = labels[page];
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
  const description = document.querySelector("#newDescription").value.trim();
  const dueDate = document.querySelector("#newDueDate")?.value || "";
  const keepForNextDay = document.querySelector("#newKeepForNextDay")?.checked !== false;
  if (!title || activePage === "history") return;
  pageTasks().push(normalizeTask({
    id: `custom-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    title,
    time,
    description,
    symbols: getNewSymbols(),
    dueDate: activePage === "study" || activePage === "life" ? dueDate : "",
    keepForNextDay,
    oneDayDate: keepForNextDay ? "" : todayKey
  }));
  addForm.reset();
  const keepInput = document.querySelector("#newKeepForNextDay");
  if (keepInput) keepInput.checked = true;
  getNewSymbols = buildSymbolPicker(document.querySelector("#newSymbols"));
  persist();
  render();
});

async function saveToday() {
  state.days[todayKey] = window.Routine.createSnapshot(
    todayKey,
    state.tasks,
    state.current.doneIds,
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

exportCsvBtn.addEventListener("click", () => {
  downloadFile(`tracker-history-${todayKey}.csv`, window.Routine.buildCsv(state.days), "text/csv;charset=utf-8");
});
exportJsonBtn.addEventListener("click", () => {
  downloadFile(`tracker-backup-${todayKey}.json`, JSON.stringify(state, null, 2), "application/json;charset=utf-8");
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
    setStorageStatus("Import failed. Please choose a valid Tracker JSON backup.");
  } finally {
    importJsonInput.value = "";
  }
});

getNewSymbols = buildSymbolPicker(document.querySelector("#newSymbols"));
applySettings();
updateInstalledUi();
detectInstalledApp();
render();
initStorage().then(() => {
  applySettings();
  render();
  maybeShowWhatsNew();
  checkSaveDayReminder();
});
setInterval(() => {
  if (window.Routine.localDateKey() !== todayKey) {
    window.location.reload();
    return;
  }
  checkSaveDayReminder();
}, 60000);
