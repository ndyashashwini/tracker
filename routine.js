(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.Routine = api;
})(typeof self !== "undefined" ? self : this, function () {
  const DEFAULT_ITEMS = [
    { id: "morning-class", title: "Morning class", time: "7:00-9:00 AM", description: "" },
    { id: "cook", title: "Cook before husband leaves", time: "Before 11:00 AM", description: "" },
    { id: "clean-home", title: "Clean home", time: "After 11:00 AM", description: "" },
    { id: "preparation-practice", title: "Preparation & practice what was taught", time: "Late morning", description: "" },
    { id: "coffee-break", title: "Coffee break", time: "Afternoon", description: "" },
    { id: "workout", title: "Workout", time: "5:00 PM", description: "" },
    { id: "freshen-snack", title: "Freshen up & light snack", time: "After workout", description: "" },
    { id: "evening-class", title: "Evening discussion class", time: "6:30-7:00 PM", description: "" },
    { id: "dinner", title: "Dinner", time: "7:15 PM", description: "" },
    { id: "evening-practice", title: "Practice", time: "After dinner", description: "" },
    { id: "prepare-breakfast", title: "Prepare tomorrow's breakfast", time: "Night", description: "" },
    { id: "pending-tasks", title: "Complete pending tasks", time: "Night", description: "" },
    { id: "sleep-early", title: "Sleep early", time: "Night", description: "" }
  ];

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
    const rows = [["date", "task", "time", "description", "done", "day_percent", "saved_at"]];
    Object.values(days || {})
      .sort((a, b) => a.date.localeCompare(b.date))
      .forEach((day) => {
        (day.tasks || []).forEach((task) => {
          rows.push([
            day.date,
            task.title,
            task.time || "",
            task.description || "",
            task.done ? "yes" : "no",
            day.percent,
            day.savedAt || ""
          ]);
        });
      });
    return rows.map((row) => row.map(csvCell).join(",")).join("\n");
  }

  return {
    DEFAULT_ITEMS,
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
