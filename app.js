const checklistEl = document.querySelector("#checklist");
const progressFill = document.querySelector("#progressFill");
const progressText = document.querySelector("#progressText");
const todayEl = document.querySelector("#today");
const addForm = document.querySelector("#addForm");
const resetBtn = document.querySelector("#resetBtn");
const installBtn = document.querySelector("#installBtn");
let installPrompt = null;

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {});
  });
}

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  if (installBtn) installBtn.hidden = false;
});

if (installBtn) {
  installBtn.addEventListener("click", async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    installBtn.hidden = true;
  });
}

window.addEventListener("appinstalled", () => {
  installPrompt = null;
  if (installBtn) installBtn.hidden = true;
});

const todayKey = new Date().toISOString().slice(0, 10);
todayEl.textContent = new Date().toLocaleDateString(undefined, {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric"
});

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

let items = load("checklist-items", window.Routine.DEFAULT_ITEMS);
let doneIds = load(`checklist-done-${todayKey}`, []);

function save() {
  localStorage.setItem("checklist-items", JSON.stringify(items));
  localStorage.setItem(`checklist-done-${todayKey}`, JSON.stringify(doneIds));
}

function render() {
  checklistEl.innerHTML = "";

  items.forEach((item) => {
    const li = document.createElement("li");
    const isDone = doneIds.includes(item.id);
    li.className = isDone ? "done" : "";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = isDone;
    checkbox.setAttribute("aria-label", `Mark ${item.title} done`);
    checkbox.addEventListener("change", () => {
      doneIds = checkbox.checked
        ? [...new Set([...doneIds, item.id])]
        : doneIds.filter((id) => id !== item.id);
      save();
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

    const section = document.createElement("span");
    section.className = "section";
    section.textContent = item.section || "Custom";

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
      items = items.filter((candidate) => candidate.id !== item.id);
      doneIds = doneIds.filter((id) => id !== item.id);
      save();
      render();
    });

    li.append(checkbox, text, section, deleteBtn);
    checklistEl.appendChild(li);
  });

  const result = window.Routine.progress(items, doneIds);
  progressFill.style.width = `${result.percent}%`;
  progressText.textContent = `${result.done} of ${result.total} done (${result.percent}%)`;
}

addForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = document.querySelector("#newTitle").value.trim();
  const time = document.querySelector("#newTime").value.trim();
  if (!title) return;

  items.push({
    id: `custom-${Date.now()}`,
    title,
    time,
    section: "Custom"
  });
  addForm.reset();
  save();
  render();
});

resetBtn.addEventListener("click", () => {
  doneIds = [];
  save();
  render();
});

render();
