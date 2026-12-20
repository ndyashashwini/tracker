(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.Routine = api;
})(typeof self !== "undefined" ? self : this, function () {
  const DEFAULT_ITEMS = [
    { id: "morning-class", title: "Morning class", time: "7:00-9:00 AM", section: "Morning" },
    { id: "cook", title: "Cook before husband leaves", time: "Before 11:00 AM", section: "Morning" },
    { id: "clean-home", title: "Clean home", time: "After 11:00 AM", section: "Morning" },
    { id: "preparation-practice", title: "Preparation & practice what was taught", time: "Late morning", section: "Study" },
    { id: "coffee-break", title: "Coffee break", time: "Afternoon", section: "Break" },
    { id: "workout", title: "Workout", time: "5:00 PM", section: "Health" },
    { id: "freshen-snack", title: "Freshen up & light snack", time: "After workout", section: "Health" },
    { id: "evening-class", title: "Evening discussion class", time: "6:30-7:00 PM", section: "Evening" },
    { id: "dinner", title: "Dinner", time: "7:15 PM", section: "Evening" },
    { id: "evening-practice", title: "Practice", time: "After dinner", section: "Study" },
    { id: "prepare-breakfast", title: "Prepare tomorrow's breakfast", time: "Night", section: "Night" },
    { id: "pending-tasks", title: "Complete pending tasks", time: "Night", section: "Night" },
    { id: "sleep-early", title: "Sleep early", time: "Night", section: "Night" }
  ];

  function progress(items, doneIds) {
    const done = items.filter((item) => doneIds.includes(item.id)).length;
    return {
      done,
      total: items.length,
      percent: items.length === 0 ? 0 : Math.round((done / items.length) * 100)
    };
  }

  return { DEFAULT_ITEMS, progress };
});
