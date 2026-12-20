(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.Routine = api;
})(typeof self !== "undefined" ? self : this, function () {
  const SYMBOLS = [
    { id: "important", icon: "⭐", label: "Important" },
    { id: "urgent", icon: "⚡", label: "Urgent" },
    { id: "time", icon: "⏰", label: "Time" },
    { id: "deadline", icon: "📅", label: "Deadline" },
    { id: "study", icon: "📚", label: "Study" },
    { id: "health", icon: "❤️", label: "Health" },
    { id: "home", icon: "🏠", label: "Home" },
    { id: "outing", icon: "🚶", label: "Outing" },
    { id: "shopping", icon: "🛒", label: "Shopping" }
  ];

  const APP_COLORS = [
    { id: "green", label: "Green", light: "#2f7d5b", dark: "#62b98d", softLight: "#e3f1e9", softDark: "#263d31" },
    { id: "purple", label: "Purple", light: "#7c4dbd", dark: "#b794e6", softLight: "#efe7fa", softDark: "#34294a" },
    { id: "blue", label: "Blue", light: "#3976c6", dark: "#82b4ec", softLight: "#e4eef9", softDark: "#27384d" },
    { id: "pink", label: "Pink", light: "#c6537d", dark: "#eda0bb", softLight: "#f9e8ef", softDark: "#472b38" },
    { id: "orange", label: "Orange", light: "#c96a1b", dark: "#eeb27c", softLight: "#faecdd", softDark: "#4a3522" },
    { id: "teal", label: "Teal", light: "#16877a", dark: "#6fc9bc", softLight: "#e0f2ef", softDark: "#24423e" }
  ];

  const FONTS = [
    { id: "normal", label: "Normal", family: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", style: "normal" },
    { id: "elegant-italic", label: "Elegant Italic", family: "Georgia, 'Times New Roman', serif", style: "italic" },
    { id: "classic-serif", label: "Classic Serif", family: "Palatino, Georgia, serif", style: "normal" },
    { id: "rounded", label: "Rounded Cute", family: "ui-rounded, 'SF Pro Rounded', system-ui, sans-serif", style: "normal" },
    { id: "handwritten", label: "Handwritten", family: "'Bradley Hand', 'Segoe Print', cursive", style: "normal" },
    { id: "modern", label: "Modern Clean", family: "Avenir, Futura, system-ui, sans-serif", style: "normal" }
  ];

  const DEFAULT_ITEMS = [
    { id: "morning-class", title: "Morning class", time: "7:00-9:00 AM", description: "", symbols: ["study", "time"] },
    { id: "cook", title: "Cook before husband leaves", time: "Before 11:00 AM", description: "", symbols: ["home", "time"] },
    { id: "clean-home", title: "Clean home", time: "After 11:00 AM", description: "", symbols: ["home"] },
    { id: "preparation-practice", title: "Preparation & practice what was taught", time: "Late morning", description: "", symbols: ["study", "important"] },
    { id: "coffee-break", title: "Coffee break", time: "Afternoon", description: "", symbols: [] },
    { id: "workout", title: "Workout", time: "5:00 PM", description: "", symbols: ["health", "important"] },
    { id: "freshen-snack", title: "Freshen up & light snack", time: "After workout", description: "", symbols: ["health"] },
    { id: "evening-class", title: "Evening discussion class", time: "6:30-7:00 PM", description: "", symbols: ["study", "time"] },
    { id: "dinner", title: "Dinner", time: "7:15 PM", description: "", symbols: ["home"] },
    { id: "evening-practice", title: "Practice", time: "After dinner", description: "", symbols: ["study", "important"] },
    { id: "prepare-breakfast", title: "Prepare tomorrow's breakfast", time: "Night", description: "", symbols: ["home"] },
    { id: "pending-tasks", title: "Complete pending tasks", time: "Night", description: "", symbols: ["important"] },
    { id: "sleep-early", title: "Sleep early", time: "Night", description: "", symbols: ["health"] }
  ];

  function normalizeSymbols(symbols) {
    const valid = new Set(SYMBOLS.map((symbol) => symbol.id));
    return [...new Set(Array.isArray(symbols) ? symbols : [])]
      .filter((symbol) => valid.has(symbol))
      .slice(0, 2);
  }

  function filterTasks(items, doneIds, filter) {
    if (!filter || filter === "all") return [...items];
    if (filter === "pending") return items.filter((item) => !doneIds.includes(item.id));
    if (filter === "done") return items.filter((item) => doneIds.includes(item.id));
    return items.filter((item) => normalizeSymbols(item.symbols).includes(filter));
  }

  function reorderByIds(items, orderedIds) {
    const byId = new Map(items.map((item) => [item.id, item]));
    const ordered = orderedIds.map((id) => byId.get(id)).filter(Boolean);
    const missing = items.filter((item) => !orderedIds.includes(item.id));
    return [...ordered, ...missing];
  }

  function progress(items, doneIds) {
    const done = items.filter((item) => doneIds.includes(item.id)).length;
    return {
      done,
      total: items.length,
      percent: items.length === 0 ? 0 : Math.round((done / items.length) * 100)
    };
  }

  function localDateKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function addDays(dateKey, amount) {
    const [year, month, day] = dateKey.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    date.setDate(date.getDate() + amount);
    return localDateKey(date);
  }

  function createSnapshot(dateKey, items, doneIds, savedAt = new Date().toISOString(), note = "") {
    const result = progress(items, doneIds);
    return {
      date: dateKey,
      tasks: items.map((item) => ({
        id: item.id,
        title: item.title,
        time: item.time || "",
        description: item.description || "",
        symbols: normalizeSymbols(item.symbols),
        done: doneIds.includes(item.id)
      })),
      doneIds: [...doneIds],
      done: result.done,
      total: result.total,
      percent: result.percent,
      note,
      savedAt
    };
  }

  function recentDays(days, todayKey, range) {
    const startKey = addDays(todayKey, -(range - 1));
    return Object.values(days || {})
      .filter((day) => day.date >= startKey && day.date <= todayKey)
      .sort((a, b) => a.date.localeCompare(b.date));
  }

  function summarizeHistory(days, todayKey, range) {
    const entries = recentDays(days, todayKey, range);
    const average = entries.length
      ? Math.round(entries.reduce((sum, day) => sum + day.percent, 0) / entries.length)
      : 0;
    return { entries, average, savedDays: entries.length, range };
  }

  function taskConsistency(items, days, todayKey, range = 7) {
    const entries = recentDays(days, todayKey, range);
    return items.map((item) => {
      const done = entries.filter((day) =>
        (day.tasks || []).some((task) => task.id === item.id && task.done)
      ).length;
      return { id: item.id, title: item.title, done, total: entries.length, range };
    });
  }

  function streak(days, todayKey) {
    let count = 0;
    let cursor = days && days[todayKey] ? todayKey : addDays(todayKey, -1);
    while (days && days[cursor]) {
      count += 1;
      cursor = addDays(cursor, -1);
    }
    return count;
  }

  function moveItem(items, id, direction) {
    const index = items.findIndex((item) => item.id === id);
    const nextIndex = index + direction;
    if (index < 0 || nextIndex < 0 || nextIndex >= items.length) return items;
    const copy = [...items];
    [copy[index], copy[nextIndex]] = [copy[nextIndex], copy[index]];
    return copy;
  }

  function csvCell(value) {
    const text = String(value ?? "");
    return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  }

  function buildCsv(days) {
    const rows = [["date", "task", "time", "description", "symbols", "done", "day_percent", "saved_at"]];
    Object.values(days || {})
      .sort((a, b) => a.date.localeCompare(b.date))
      .forEach((day) => {
        (day.tasks || []).forEach((task) => {
          rows.push([
            day.date,
            task.title,
            task.time || "",
            task.description || "",
            normalizeSymbols(task.symbols).join("|"),
            task.done ? "yes" : "no",
            day.percent,
            day.savedAt || ""
          ]);
        });
      });
    return rows.map((row) => row.map(csvCell).join(",")).join("\n");
  }

  return {
    SYMBOLS,
    APP_COLORS,
    FONTS,
    DEFAULT_ITEMS,
    normalizeSymbols,
    filterTasks,
    reorderByIds,
    progress,
    localDateKey,
    addDays,
    createSnapshot,
    recentDays,
    summarizeHistory,
    taskConsistency,
    streak,
    moveItem,
    buildCsv
  };
});
