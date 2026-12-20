const checklistEl = document.querySelector("#checklist");
const progressFill = document.querySelector("#progressFill");
const progressText = document.querySelector("#progressText");
const todayEl = document.querySelector("#today");
const addForm = document.querySelector("#addForm");
const saveDayBtn = document.querySelector("#saveDayBtn");
const installBtn = document.querySelector("#installBtn");
const installStatus = document.querySelector("#installStatus");
const storageSetup = document.querySelector("#storageSetup");
const storageSetupNote = document.querySelector("#storageSetupNote");
const chooseFolderBtn = document.querySelector("#chooseFolderBtn");
const useBrowserStorageBtn = document.querySelector("#useBrowserStorageBtn");
const storageStatus = document.querySelector("#storageStatus");
const historySummary = document.querySelector("#historySummary");
const historyList = document.querySelector("#historyList");
const consistencyList = document.querySelector("#consistencyList");
const streakText = document.querySelector("#streakText");
const exportCsvBtn = document.querySelector("#exportCsvBtn");
const exportJsonBtn = document.querySelector("#exportJsonBtn");
const importJsonInput = document.querySelector("#importJsonInput");
const updateAppBtn = document.querySelector("#updateAppBtn");
const themeBtn = document.querySelector("#themeBtn");
const updateStatus = document.querySelector("#updateStatus");
let serviceWorkerRegistration = null;
let updateAvailable = false;

function applyTheme(theme) {
  const nextTheme = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = nextTheme;
  if (themeBtn) themeBtn.textContent = nextTheme === "dark" ? "Light mode" : "Dark mode";
  try {
    localStorage.setItem("tracker-theme", nextTheme);
  } catch {}
}

applyTheme(localStorage.getItem("tracker-theme") || "light");

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });
}

function setUpdateStatus(message) {
  if (updateStatus) updateStatus.textContent = message;
}

function markUpdateAvailable() {
  updateAvailable = true;
  if (updateAppBtn) updateAppBtn.textContent = "New version available — Update app";
  setUpdateStatus("A new Tracker version is ready.");
}

let installPrompt = null;
let editingId = null;
let dataFolderHandle = null;
let storageMode = "browser";
let saveTimer = null;
let writeQueue = Promise.resolve();

if (!window.Routine || typeof window.Routine.localDateKey !== "function") {
  if (!sessionStorage.getItem("tracker-cache-retry")) {
    sessionStorage.setItem("tracker-cache-retry", "true");
    window.location.replace("./?refresh=7");
  }
  throw new Error("Tracker files are updating. Please refresh once.");
}

const todayKey = window.Routine.localDateKey();
todayEl.textContent = new Date().toLocaleDateString(undefined, {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric"
});

function showInstalledStatus() {
  if (installBtn) installBtn.hidden = true;
  if (installStatus) installStatus.hidden = false;
  try {
    localStorage.setItem("tracker-installed", "true");
  } catch {}
}

function hideInstalledStatus() {
  if (installStatus) installStatus.hidden = true;
  try {
    localStorage.removeItem("tracker-installed");
  } catch {}
}

async function detectInstalledApp() {
  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  if (isStandalone) {
    showInstalledStatus();
    return;
  }

  if ("getInstalledRelatedApps" in navigator) {
    try {
      const relatedApps = await navigator.getInstalledRelatedApps();
      if (relatedApps.length > 0) {
        showInstalledStatus();
        return;
      }
    } catch {}
  }

  try {
    if (localStorage.getItem("tracker-installed") === "true") {
      showInstalledStatus();
    }
  } catch {}
}

detectInstalledApp();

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
        "./service-worker.js?v=20261221-9"
      );
      if (serviceWorkerRegistration.waiting && navigator.serviceWorker.controller) {
        markUpdateAvailable();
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
    } catch {}
  });
}

if (updateAppBtn) {
  updateAppBtn.addEventListener("click", async () => {
    if (!("serviceWorker" in navigator)) {
      setUpdateStatus("App updates are not supported in this browser.");
      return;
    }
    updateAppBtn.disabled = true;
    setUpdateStatus("Checking for a new version…");
    try {
      if (!serviceWorkerRegistration) {
        serviceWorkerRegistration = await navigator.serviceWorker.getRegistration();
      }
      if (serviceWorkerRegistration) {
        await serviceWorkerRegistration.update();
      }
      const waitingWorker = serviceWorkerRegistration?.waiting;
      if (waitingWorker || updateAvailable) {
        setUpdateStatus("Updating Tracker…");
        if (waitingWorker) {
          waitingWorker.postMessage({ type: "SKIP_WAITING" });
        } else {
          window.location.reload();
        }
      } else {
        setUpdateStatus("Tracker is up to date.");
      }
    } catch {
      setUpdateStatus("Could not check for update. Please try again when online.");
    } finally {
      updateAppBtn.disabled = false;
    }
  });
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  hideInstalledStatus();
  if (installBtn) installBtn.hidden = false;
});

if (installBtn) {
  installBtn.addEventListener("click", async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    installPrompt = null;
    if (choice.outcome === "accepted") {
      showInstalledStatus();
    } else {
      installBtn.hidden = true;
    }
  });
}

window.addEventListener("appinstalled", () => {
  installPrompt = null;
  showInstalledStatus();
});

function loadJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function normalizeTask(task) {
  return {
    id: task.id || `custom-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    title: task.title || "Untitled task",
    time: task.time || "",
    description: task.description || ""
  };
}

function initialState() {
  const oldItems = loadJson("checklist-items", window.Routine.DEFAULT_ITEMS);
  const oldDone = loadJson(`checklist-done-${todayKey}`, []);
  return {
    version: 2,
    tasks: oldItems.map(normalizeTask),
    current: { date: todayKey, doneIds: oldDone },
    days: {},
    updatedAt: new Date().toISOString()
  };
}

function normalizeState(value) {
  const fallback = initialState();
  if (!value || typeof value !== "object") return fallback;
  const tasks = Array.isArray(value.tasks) && value.tasks.length
    ? value.tasks.map(normalizeTask)
    : fallback.tasks;
  const current = value.current && value.current.date === todayKey
    ? { date: todayKey, doneIds: Array.isArray(value.current.doneIds) ? value.current.doneIds : [] }
    : { date: todayKey, doneIds: [] };
  return {
    version: 2,
    tasks,
    current,
    days: value.days && typeof value.days === "object" ? value.days : {},
    updatedAt: value.updatedAt || new Date().toISOString()
  };
}

let state = normalizeState(loadJson("tracker-state-v2", null));

function setStorageStatus(message) {
  if (storageStatus) storageStatus.textContent = message;
}

function saveToBrowser() {
  try {
    localStorage.setItem("tracker-state-v2", JSON.stringify(state));
    localStorage.setItem("checklist-items", JSON.stringify(state.tasks));
    localStorage.setItem(`checklist-done-${todayKey}`, JSON.stringify(state.current.doneIds));
  } catch {}
}

function openHandleDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("tracker-storage", 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore("handles");
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function idbGet(key) {
  const db = await openHandleDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("handles", "readonly");
    const request = tx.objectStore("handles").get(key);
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
    if (entry.kind === "file" && entry.name.startsWith("tracker-data-")) {
      names.push(entry.name);
    }
  }
  names.sort();
  while (names.length > 30) {
    await backupsHandle.removeEntry(names.shift());
  }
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
  setStorageStatus(`Saved to ${dataFolderHandle.name}/tracker-data.json`);
}

function persist(makeBackup = false) {
  saveToBrowser();
  if (storageMode !== "folder" || !dataFolderHandle) {
    setStorageStatus("Saved in browser storage. Choose a data folder for safer storage.");
    return Promise.resolve();
  }

  clearTimeout(saveTimer);
  return new Promise((resolve) => {
    saveTimer = setTimeout(() => {
      writeQueue = writeQueue
        .then(() => writeStateToFolder(makeBackup))
        .catch(() => {
          setStorageStatus("Folder permission needed. Your latest change is saved in browser storage for now.");
          showStorageSetup("Tracker could not write to the chosen folder. Please choose or allow the folder again.");
        })
        .finally(resolve);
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
    setStorageStatus("Folder permission needed.");
    return false;
  }

  dataFolderHandle = directoryHandle;
  storageMode = "folder";
  await idbSet("dataFolder", directoryHandle).catch(() => {});

  const existing = await readDataFile(directoryHandle);
  if (existing) {
    state = normalizeState(existing);
  }
  await writeStateToFolder(false);
  hideStorageSetup();
  render();
  return true;
}

async function initStorage() {
  if (!("showDirectoryPicker" in window)) {
    storageMode = "browser";
    showStorageSetup();
    setStorageStatus("Saved in browser storage. Export JSON regularly for backup.");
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
  setStorageStatus("Choose a data folder to keep history safe from browser clearing.");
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
    saveToBrowser();
    setStorageStatus("Saved in browser storage. Export JSON regularly for backup.");
  });
}

function doneIds() {
  return state.current.doneIds;
}

function renderHistory() {
  const summary7 = window.Routine.summarizeHistory(state.days, todayKey, 7);
  const summary30 = window.Routine.summarizeHistory(state.days, todayKey, 30);
  const streak = window.Routine.streak(state.days, todayKey);

  if (streakText) {
    streakText.textContent = streak ? `${streak} day streak` : "";
  }

  if (historySummary) {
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
  }

  if (historyList) {
    historyList.innerHTML = "";
    const entries = Object.values(state.days).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 14);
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
      row.append(date, score);
      historyList.appendChild(row);
    });
  }

  if (consistencyList) {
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
}

function render() {
  checklistEl.innerHTML = "";

  state.tasks.forEach((item, index) => {
    const li = document.createElement("li");
    const isDone = doneIds().includes(item.id);
    li.className = isDone ? "task-bubble done" : "task-bubble";
    li.dataset.taskId = item.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = isDone;
    checkbox.setAttribute("aria-label", `Mark ${item.title} done`);
    checkbox.addEventListener("change", () => {
      state.current.doneIds = checkbox.checked
        ? [...new Set([...doneIds(), item.id])]
        : doneIds().filter((id) => id !== item.id);
      persist();
      render();
    });

    const text = document.createElement("div");
    const title = document.createElement("div");
    title.className = "item-title";
    title.textContent = item.title;
    const time = document.createElement("div");
    time.className = "item-time";
    time.textContent = item.time || "";
    text.append(title, time);
    if (item.description) {
      const description = document.createElement("div");
      description.className = "item-description";
      description.textContent = item.description;
      text.appendChild(description);
    }

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const dragHandle = document.createElement("button");
    dragHandle.type = "button";
    dragHandle.className = "secondary drag-handle";
    dragHandle.textContent = "⋮⋮";
    dragHandle.title = "Drag to reorder";
    dragHandle.setAttribute("aria-label", `Drag ${item.title} to reorder`);

    dragHandle.addEventListener("pointerdown", (event) => {
      if (event.button !== undefined && event.button !== 0) return;
      event.preventDefault();
      li.classList.add("dragging");
      dragHandle.setPointerCapture(event.pointerId);

      const onPointerMove = (moveEvent) => {
        moveEvent.preventDefault();
        const siblings = [...checklistEl.querySelectorAll("li[data-task-id]")]
          .filter((element) => element !== li);
        const target = siblings.find((element) => {
          const rect = element.getBoundingClientRect();
          return moveEvent.clientY >= rect.top && moveEvent.clientY <= rect.bottom;
        });
        if (!target) return;
        const rect = target.getBoundingClientRect();
        const insertAfter = moveEvent.clientY > rect.top + rect.height / 2;
        checklistEl.insertBefore(li, insertAfter ? target.nextSibling : target);
      };

      const onPointerUp = () => {
        dragHandle.removeEventListener("pointermove", onPointerMove);
        dragHandle.removeEventListener("pointerup", onPointerUp);
        dragHandle.removeEventListener("pointercancel", onPointerUp);
        li.classList.remove("dragging");
        const orderedIds = [...checklistEl.querySelectorAll("li[data-task-id]")]
          .map((element) => element.dataset.taskId);
        state.tasks = orderedIds
          .map((id) => state.tasks.find((candidate) => candidate.id === id))
          .filter(Boolean);
        persist();
        render();
      };

      dragHandle.addEventListener("pointermove", onPointerMove);
      dragHandle.addEventListener("pointerup", onPointerUp);
      dragHandle.addEventListener("pointercancel", onPointerUp);
    });

    dragHandle.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
      event.preventDefault();
      state.tasks = window.Routine.moveItem(
        state.tasks,
        item.id,
        event.key === "ArrowUp" ? -1 : 1
      );
      persist();
      render();
    });

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "secondary";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => {
      editingId = editingId === item.id ? null : item.id;
      render();
    });

    actions.append(dragHandle, editBtn);
    li.append(checkbox, text, actions);

    if (editingId === item.id) {
      const form = document.createElement("form");
      form.className = "edit-form";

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
        state.tasks = state.tasks.filter((candidate) => candidate.id !== item.id);
        state.current.doneIds = doneIds().filter((id) => id !== item.id);
        editingId = null;
        persist();
        render();
      });

      editActions.append(saveBtn, cancelBtn, deleteBtn);
      form.append(titleInput, timeInput, descriptionInput, editActions);
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const nextTitle = titleInput.value.trim();
        if (!nextTitle) return;
        item.title = nextTitle;
        item.time = timeInput.value.trim();
        item.description = descriptionInput.value.trim();
        editingId = null;
        persist();
        render();
      });
      li.appendChild(form);
    }

    checklistEl.appendChild(li);
  });

  const result = window.Routine.progress(state.tasks, doneIds());
  progressFill.style.width = `${result.percent}%`;
  progressText.textContent = `${result.done} of ${result.total} done (${result.percent}%)`;
  renderHistory();
}

addForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = document.querySelector("#newTitle").value.trim();
  const time = document.querySelector("#newTime").value.trim();
  const description = document.querySelector("#newDescription").value.trim();
  if (!title) return;

  state.tasks.push({
    id: `custom-${Date.now()}`,
    title,
    time,
    description
  });
  addForm.reset();
  persist();
  render();
});

saveDayBtn.addEventListener("click", async () => {
  state.days[todayKey] = window.Routine.createSnapshot(
    todayKey,
    state.tasks,
    doneIds(),
    new Date().toISOString()
  );
  await persist(true);
  render();
  setStorageStatus(
    storageMode === "folder" && dataFolderHandle
      ? `Day saved to ${dataFolderHandle.name}/tracker-data.json`
      : "Day saved in browser storage. Export JSON regularly for backup."
  );
});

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
    const imported = JSON.parse(await file.text());
    state = normalizeState(imported);
    editingId = null;
    await persist(true);
    render();
    setStorageStatus("Tracker data imported successfully.");
  } catch {
    setStorageStatus("Import failed. Please choose a valid Tracker JSON backup.");
  } finally {
    importJsonInput.value = "";
  }
});

render();
initStorage();
