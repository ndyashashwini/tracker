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

  const APP_VERSION = "20261221-26";
  // One shared list: the website landing page and the in-app What's new
  // both read VERSION_HISTORY, so they can never disagree.
  const VERSION_HISTORY = [
    {
      version: "20261221-26",
      title: "Auto-arrange by time + task overlap help",
      changes: [
        "Timed tasks on Today, Study, and Outing plan arrange themselves by start time; tasks without time keep the place where you drag them",
        "Adding or editing a task time moves it to the correct time place, while same-time tasks keep your order",
        "Task overlap up to 15 minutes is allowed quietly; more than 15 minutes warns and suggests a move time or Keep both, without changing times silently"
      ]
    },
    {
      version: "20261221-25",
      title: "Notes stay-and-save fix",
      changes: [
        "Adding a future update note now stays in Settings → Notes and saves immediately, even if an older cached file is mixed in",
        "Tracker checks that its page, routine, and app files are the same version before starting",
        "The offline cache no longer substitutes a different version of app or routine files"
      ]
    },
    {
      version: "20261221-24",
      title: "Notes add fix",
      changes: [
        "Adding a future update note now stays in Settings → Notes and the note appears immediately",
        "Ticking or deleting a note updates immediately and saves with Tracker data",
        "The note box clears and stays ready for the next future update idea",
        "The New version available popup now shows only once for each new version"
      ]
    },
    {
      version: "20261221-23",
      title: "Summary, meaningful data names + Notes",
      changes: [
        "History is now Summary everywhere in the app, with a small bar-chart icon in the tab, heading, landing picture, and search",
        "Today summary and Study summary dropdowns keep daily, weekly, and monthly donut charts; saved days migrate safely",
        "Data & Backup buttons are Backup data, Restore data, Download data.xlsx, and Download data.json",
        "Settings has 📝 Notes below Uninstall for future update ideas; add, tick when done, or delete, saved with Tracker data"
      ]
    },
    {
      version: "20261221-22",
      title: "Summary charts, data.xlsx download + folder location",
      changes: [
        "Saved status shows only at the top, with no duplicate line at the bottom",
        "Save day is on Today, Study, and Outing plan; one tap saves the full day for all pages",
        "Summary has Today and Study dropdowns with daily, weekly, and monthly donut charts; Today opens by default and Outing plan data still saves quietly in the background",
        "Download data.xlsx gives one file with Today, Study, and Outing plan sheets from Profile → Data & Backup only; no CSV or duplicate backup controls",
        "Profile → Data & Backup shows the database folder name and Connected / Not chosen / Permission needed status, with Update folder location always visible",
        "Save day and Backup data ask to choose a database folder first if none is connected; normal ticks are not blocked"
      ]
    },
    {
      version: "20261221-21",
      title: "Outing plan + Budget connector",
      changes: [
        "Life page is now Outing plan everywhere, with the same UI and task bubbles",
        "Tab symbols are 📅 Today, 📚 Study, a small map-and-location-drop Outing plan icon, and a bar-chart Summary icon",
        "A small Budget app connector sits near the Outing plan heading, grey for now until the Budget app link is ready",
        "No expenses or amount fields inside Tracker; Budget stays a separate app"
      ]
    },
    {
      version: "20261221-20",
      title: "Automatic update check",
      changes: [
        "Installed Tracker checks for a new version on open, when you return to it, and when back online — no periodic background checking",
        "Settings → App & Version has a Check for update button with clear status",
        "A centered New version available popup appears in the installed app with Update now / Later; Update app also enables in App & Version, with no browser refresh needed after this version"
      ]
    },
    {
      version: "20261221-19",
      title: "Text size slider",
      changes: [
        "Drag from small A to large A to set whole-app text size, 85% to 125%",
        "Text changes live while dragging and the percentage is shown",
        "Task description always stays a little smaller than the task title",
        "Profile picture size stays fixed"
      ]
    },
    {
      version: "20261221-18",
      title: "Clean Add/Edit form layout",
      changes: [
        "Title and Time label sit together on the first line",
        "Start time and End time sit side by side on the second line",
        "Description stays below, with symbols, due date, and Keep for next day unchanged"
      ]
    },
    {
      version: "20261221-17",
      title: "Compact layout + bracket time",
      changes: [
        "Settings menu items sit close together at the top, with no stretched gaps",
        "Task time shows in brackets after the task name, like Class (7 to 9 AM)",
        "Task description is a little smaller below the task",
        "Less wasted space in the header, tabs, filters, and task bubbles"
      ]
    },
    {
      version: "20261221-16",
      title: "Clock time picker",
      changes: [
        "Choose task and reminder times on a clock face, with AM/PM on the side",
        "Minute choices 00, 15, 30, 45 plus a custom minute",
        "Fixed-size scrolling Settings popup and version dropdown included"
      ]
    },
    {
      version: "20261221-15",
      title: "Fixed popup + version dropdown",
      changes: [
        "Profile/Settings popup keeps the same size across every section",
        "Long Settings sections scroll inside the popup",
        "Version history opens and closes the same on the website and in the app"
      ]
    },
    {
      version: "20261221-14",
      title: "Landing page + organised settings",
      changes: [
        "Website URL is now an info page with pictures, uses, install steps, and version history",
        "Full Tracker opens only from the installed app icon",
        "Settings organised into Profile, Appearance, Reminder, Calendar, Data & Backup, App & Version, and Uninstall",
        "Calendar auto-refresh: Manual, On app open, or Every hour"
      ]
    },
    {
      version: "20261221-13",
      title: "Save + calendar notes",
      changes: [
        "Profile auto-saves; Save is at the top-right and closes the profile popup",
        "Selecting an emoji closes the emoji box",
        "Tap 📝 near Google Calendar Connect for clear connection notes"
      ]
    },
    {
      version: "20261221-12",
      title: "Reminder, calendar, and backup",
      changes: [
        "Remind me to save the day 🔔 switch with editable time",
        "Emoji picker with last 4 recent emojis; profile name is mandatory",
        "Task start/end times and read-only Google Calendar with overlap warning",
        "Backup data and Restore data"
      ]
    },
    {
      version: "20261221-11",
      title: "Search, colours, and improvement",
      changes: [
        "Common search across Today, Study, Outing plan, and Summary",
        "Last 4 recent colours plus custom colour; dark mode colour lock",
        "Keep for next day, round checkboxes, undo delete, due dates",
        "Weekly improvement, daily note, and text size"
      ]
    },
    {
      version: "20261221-10",
      title: "Pages, symbols, and settings",
      changes: [
        "Today, Study, Outing plan, and Summary pages with one top tab bar",
        "Profile/settings in the installed app; installed line only on the website",
        "Task symbols, filters, plain Edit, and whole-bubble drag",
        "Two font choices, light/dark switch, and update button"
      ]
    },
    {
      version: "20261221-9",
      title: "Calm 3D + dark mode",
      changes: [
        "Previous calm colouring kept with soft 3D bubbles",
        "Dark mode and Check for update controls added"
      ]
    },
    {
      version: "Earlier",
      title: "Tracker becomes an installable app",
      changes: [
        "Renamed to Tracker with its own icon and standalone app window",
        "Save day summary, streak, consistency, export/import",
        "Choose a TrackerData folder so clearing browser history keeps data safe",
        "Drag-and-place task bubbles"
      ]
    }
  ];
  const WHATS_NEW = VERSION_HISTORY[0].changes;
  const GOOGLE_AUTO_REFRESH_OPTIONS = [
    { id: "manual", label: "Manual" },
    { id: "open", label: "On app open" },
    { id: "hourly", label: "Every hour" }
  ];
  const PROFILE_EMOJIS = ["🌸", "🦋", "🌙", "⭐", "🐱", "🌿", "🌻", "🍀", "💜", "☀️", "🌈", "🪷", "🐼", "🦊", "🐰", "🍓", "☕", "📚", "🎧", "🧘", "🌊", "🔥", "🍎", "🎨"];
  const LEGACY_APP_COLORS = {
    green: "#2f7d5b",
    purple: "#7c4dbd",
    blue: "#3976c6",
    pink: "#c6537d",
    orange: "#c96a1b",
    teal: "#16877a"
  };
  const DEFAULT_APP_COLOR = LEGACY_APP_COLORS.green;
  const TEXT_SIZE_MIN = 85;
  const TEXT_SIZE_MAX = 125;
  const TEXT_SIZE_STEP = 5;
  const LEGACY_TEXT_SIZES = { small: 95, medium: 100, large: 115 };

  function normalizeTextSize(value) {
    if (typeof value === "string" && LEGACY_TEXT_SIZES[value]) return LEGACY_TEXT_SIZES[value];
    const number = Number(value);
    if (!Number.isFinite(number)) return 100;
    const stepped = Math.round(number / TEXT_SIZE_STEP) * TEXT_SIZE_STEP;
    return Math.min(TEXT_SIZE_MAX, Math.max(TEXT_SIZE_MIN, stepped));
  }

  const FONTS = [
    { id: "normal", label: "Normal", family: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", style: "normal" },
    { id: "elegant-italic", label: "Elegant Italic", family: "Georgia, 'Times New Roman', serif", style: "italic" },
    { id: "classic-serif", label: "Classic Serif", family: "Palatino, Georgia, serif", style: "normal" },
    { id: "rounded", label: "Rounded Cute", family: "ui-rounded, 'SF Pro Rounded', system-ui, sans-serif", style: "normal" },
    { id: "handwritten", label: "Handwritten", family: "'Bradley Hand', 'Segoe Print', cursive", style: "normal" },
    { id: "modern", label: "Modern Clean", family: "Avenir, Futura, system-ui, sans-serif", style: "normal" }
  ];

  const DEFAULT_ITEMS = [
    { id: "morning-class", title: "Morning class", time: "7:00-9:00 AM", startTime: "07:00", endTime: "09:00", description: "", symbols: ["study", "time"] },
    { id: "cook", title: "Cook before husband leaves", time: "Before 11:00 AM", description: "", symbols: ["home", "time"] },
    { id: "clean-home", title: "Clean home", time: "After 11:00 AM", description: "", symbols: ["home"] },
    { id: "preparation-practice", title: "Preparation & practice what was taught", time: "Late morning", description: "", symbols: ["study", "important"] },
    { id: "coffee-break", title: "Coffee break", time: "Afternoon", description: "", symbols: [] },
    { id: "workout", title: "Workout", time: "5:00 PM", startTime: "17:00", endTime: "17:30", description: "", symbols: ["health", "important"] },
    { id: "freshen-snack", title: "Freshen up & light snack", time: "After workout", description: "", symbols: ["health"] },
    { id: "evening-class", title: "Evening discussion class", time: "6:30-7:00 PM", startTime: "18:30", endTime: "19:00", description: "", symbols: ["study", "time"] },
    { id: "dinner", title: "Dinner", time: "7:15 PM", startTime: "19:15", endTime: "19:45", description: "", symbols: ["home"] },
    { id: "evening-practice", title: "Practice", time: "After dinner", description: "", symbols: ["study", "important"] },
    { id: "prepare-breakfast", title: "Prepare tomorrow's breakfast", time: "Night", description: "", symbols: ["home"] },
    { id: "pending-tasks", title: "Complete pending tasks", time: "Night", description: "", symbols: ["important"] },
    { id: "sleep-early", title: "Sleep early", time: "Night", description: "", symbols: ["health"] }
  ];

  DEFAULT_ITEMS.forEach((item) => {
    item.keepForNextDay = true;
    item.dueDate = "";
    item.oneDayDate = "";
  });

  function normalizeSymbols(symbols) {
    const valid = new Set(SYMBOLS.map((symbol) => symbol.id));
    return [...new Set(Array.isArray(symbols) ? symbols : [])]
      .filter((symbol) => valid.has(symbol))
      .slice(0, 2);
  }


  function normalizeHexColor(value) {
    if (typeof value !== "string") return "";
    const text = value.trim().toLowerCase();
    if (LEGACY_APP_COLORS[text]) return LEGACY_APP_COLORS[text];
    const short = text.match(/^#([0-9a-f]{3})$/);
    if (short) return `#${[...short[1]].map((char) => char + char).join("")}`;
    return /^#[0-9a-f]{6}$/.test(text) ? text : "";
  }

  function normalizeRecentColors(colors, currentColor = "") {
    const seen = new Set();
    const normalized = [];
    [...(Array.isArray(colors) ? colors : []), currentColor].forEach((color) => {
      const hex = normalizeHexColor(color);
      if (!hex || seen.has(hex)) return;
      seen.add(hex);
      normalized.push(hex);
    });
    return normalized.slice(0, 4);
  }

  function addRecentColor(colors, color) {
    const hex = normalizeHexColor(color);
    if (!hex) return normalizeRecentColors(colors);
    return [hex, ...normalizeRecentColors(colors).filter((item) => item !== hex)].slice(0, 4);
  }


  function normalizeRecentEmojis(emojis, currentEmoji = "", profileEmojis = PROFILE_EMOJIS) {
    const valid = new Set(profileEmojis);
    const seen = new Set();
    const normalized = [];
    [...(Array.isArray(emojis) ? emojis : []), currentEmoji].forEach((emoji) => {
      if (!valid.has(emoji) || seen.has(emoji)) return;
      seen.add(emoji);
      normalized.push(emoji);
    });
    return normalized.slice(0, 4);
  }

  function addRecentEmoji(emojis, emoji, profileEmojis = PROFILE_EMOJIS) {
    if (!profileEmojis.includes(emoji)) return normalizeRecentEmojis(emojis, "", profileEmojis);
    return [emoji, ...normalizeRecentEmojis(emojis, "", profileEmojis).filter((item) => item !== emoji)].slice(0, 4);
  }

  function isValidProfileName(name) {
    return typeof name === "string" && name.trim().length > 0;
  }

  function isClockTime(value) {
    return typeof value === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
  }

  function clockToMinutes(value) {
    if (!isClockTime(value)) return null;
    const [hours, minutes] = value.split(":").map(Number);
    return hours * 60 + minutes;
  }

  function minutesToClock(minutes) {
    if (!Number.isFinite(minutes) || minutes < 0 || minutes > 23 * 60 + 59) return "";
    return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
  }

  function formatClockTime(value) {
    const minutes = clockToMinutes(value);
    if (minutes === null) return "";
    const hours24 = Math.floor(minutes / 60);
    const suffix = hours24 >= 12 ? "PM" : "AM";
    const hours = hours24 % 12 || 12;
    return `${hours}:${String(minutes % 60).padStart(2, "0")} ${suffix}`;
  }

  function formatTimeRange(startTime, endTime) {
    if (!isClockTime(startTime)) return "";
    return isClockTime(endTime)
      ? `${formatClockTime(startTime)}-${formatClockTime(endTime)}`
      : formatClockTime(startTime);
  }

  function compactClockParts(value) {
    const minutes = clockToMinutes(value);
    if (minutes === null) return null;
    const hours24 = Math.floor(minutes / 60);
    return {
      text: `${hours24 % 12 || 12}${minutes % 60 ? `:${String(minutes % 60).padStart(2, "0")}` : ""}`,
      suffix: hours24 >= 12 ? "PM" : "AM"
    };
  }

  // Display-only label for the task bubble, e.g. "7 to 9 AM" or
  // "after class". Stored start/end/label values are never changed.
  function formatTaskTimeBracket(task = {}) {
    const start = compactClockParts(task.startTime);
    const end = compactClockParts(task.endTime);
    if (start && end) {
      return start.suffix === end.suffix
        ? `${start.text} to ${end.text} ${end.suffix}`
        : `${start.text} ${start.suffix} to ${end.text} ${end.suffix}`;
    }
    const label = String(task.time || "").trim().replace(/^\((.*)\)$/, "$1").trim();
    if (label) return label;
    return start ? `${start.text} ${start.suffix}` : "";
  }

  function parseLegacyTimeRange(value) {
    const text = String(value || "").trim();
    const match = text.match(/(\d{1,2})(?::(\d{2}))?\s*(AM|PM)?\s*(?:-|–|to)\s*(\d{1,2})(?::(\d{2}))?\s*(AM|PM)/i);
    const toMinutes = (hourText, minuteText, suffix) => {
      let hour = Number(hourText);
      const minute = Number(minuteText || 0);
      if (!Number.isFinite(hour) || minute > 59) return null;
      if (suffix) {
        const upper = suffix.toUpperCase();
        if (upper === "PM" && hour < 12) hour += 12;
        if (upper === "AM" && hour === 12) hour = 0;
      }
      return hour <= 23 ? hour * 60 + minute : null;
    };
    if (match) {
      const endSuffix = match[6];
      let start = toMinutes(match[1], match[2], match[3] || endSuffix);
      const end = toMinutes(match[4], match[5], endSuffix);
      // Example: 11:30-12:00 PM means 11:30 AM to noon.
      if (start !== null && end !== null && start >= end && !match[3] && start >= 12 * 60) start -= 12 * 60;
      if (start !== null && end !== null && end > start) {
        return { startTime: minutesToClock(start), endTime: minutesToClock(end) };
      }
      return { startTime: "", endTime: "" };
    }
    const single = text.match(/(?:^|\b)(\d{1,2})(?::(\d{2}))?\s*(AM|PM)\b/i);
    if (single) {
      const start = toMinutes(single[1], single[2], single[3]);
      if (start !== null) return { startTime: minutesToClock(start), endTime: "" };
    }
    return { startTime: "", endTime: "" };
  }

  function validateTaskTimes(startTime, endTime) {
    const start = String(startTime || "");
    const end = String(endTime || "");
    if (!start && !end) return { ok: true, startTime: "", endTime: "" };
    if (!isClockTime(start) || !isClockTime(end)) {
      return { ok: false, message: "Please choose both start and end time." };
    }
    if (clockToMinutes(end) <= clockToMinutes(start)) {
      return { ok: false, message: "End time must be after start time." };
    }
    return { ok: true, startTime: start, endTime: end };
  }

  function normalizeCalendarList(calendars) {
    const seen = new Set();
    return (Array.isArray(calendars) ? calendars : [])
      .map((calendar) => ({
        id: String(calendar?.id || ""),
        summary: String(calendar?.summary || calendar?.summaryOverride || "Calendar"),
        primary: calendar?.primary === true,
        backgroundColor: typeof calendar?.backgroundColor === "string" ? calendar.backgroundColor : ""
      }))
      .filter((calendar) => calendar.id && !seen.has(calendar.id) && seen.add(calendar.id));
  }

  function normalizeCalendarEvent(event = {}, calendar = {}) {
    const calendarId = String(calendar.id || event.calendarId || "");
    const eventId = String(event.id || event.eventId || "");
    const allDay = Boolean(event.allDay || event.start?.date || (typeof event.start === "string" && /^\d{4}-\d{2}-\d{2}$/.test(event.start)));
    const start = String(event.start?.dateTime || event.start?.date || event.start || "");
    const end = String(event.end?.dateTime || event.end?.date || event.end || "");
    if (!eventId || !start) return null;
    return {
      id: `${calendarId}:${eventId}`,
      eventId,
      calendarId,
      calendarName: String(calendar.summary || event.calendarName || "Google Calendar"),
      source: "Google",
      title: String(event.summary || event.title || "Calendar event"),
      start,
      end,
      allDay,
      location: String(event.location || ""),
      htmlLink: String(event.htmlLink || ""),
      description: String(event.description || "")
    };
  }

  function normalizeCalendarEvents(events) {
    const seen = new Set();
    return (Array.isArray(events) ? events : [])
      .map((event) => normalizeCalendarEvent(event, { id: event?.calendarId, summary: event?.calendarName }))
      .filter((event) => event && !seen.has(event.id) && seen.add(event.id))
      .sort((a, b) => a.start.localeCompare(b.start) || a.title.localeCompare(b.title));
  }

  function eventMinutes(event, dateKey = localDateKey()) {
    if (!event || event.allDay) return null;
    const start = new Date(event.start);
    const end = new Date(event.end || event.start);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return null;
    if (localDateKey(start) !== dateKey) return null;
    const startMinutes = start.getHours() * 60 + start.getMinutes();
    let endMinutes = localDateKey(end) === dateKey ? end.getHours() * 60 + end.getMinutes() : 23 * 60 + 59;
    if (endMinutes <= startMinutes) endMinutes = Math.min(23 * 60 + 59, startMinutes + 30);
    return { start: startMinutes, end: endMinutes };
  }

  function taskInterval(task) {
    const normalized = normalizeTask(task);
    const start = clockToMinutes(normalized.startTime);
    if (start === null) return null;
    const end = clockToMinutes(normalized.endTime);
    return { start, end: end !== null && end > start ? end : Math.min(23 * 60 + 59, start + 30) };
  }

  function findCalendarOverlaps(tasks, events, dateKey = localDateKey(), dismissed = []) {
    const dismissedSet = new Set(Array.isArray(dismissed) ? dismissed : []);
    const taskIntervals = (tasks || []).map((task) => ({ task: normalizeTask(task, dateKey), interval: taskInterval(task) }))
      .filter((item) => item.interval);
    const eventIntervals = normalizeCalendarEvents(events)
      .map((event) => ({ event, interval: eventMinutes(event, dateKey) }))
      .filter((item) => item.interval);
    const overlaps = [];
    taskIntervals.forEach(({ task, interval }) => {
      eventIntervals.forEach(({ event, interval: eventInterval }) => {
        if (interval.start >= eventInterval.end || eventInterval.start >= interval.end) return;
        const key = `${dateKey}|${event.id}|${task.id}`;
        if (dismissedSet.has(key)) return;
        const duration = interval.end - interval.start;
        let suggestedStart = Math.max(eventInterval.end, interval.end);
        const blockers = [
          ...eventIntervals.map((item) => item.interval),
          ...taskIntervals.filter((item) => item.task.id !== task.id).map((item) => item.interval)
        ].sort((a, b) => a.start - b.start);
        let moved = true;
        while (moved) {
          moved = false;
          for (const blocker of blockers) {
            if (suggestedStart < blocker.end && blocker.start < suggestedStart + duration) {
              suggestedStart = blocker.end;
              moved = true;
            }
          }
        }
        const suggestedEnd = suggestedStart + duration;
        overlaps.push({
          key,
          date: dateKey,
          taskId: task.id,
          taskTitle: task.title,
          eventId: event.id,
          eventTitle: event.title,
          taskStartTime: minutesToClock(interval.start),
          taskEndTime: minutesToClock(interval.end),
          eventStartTime: minutesToClock(eventInterval.start),
          eventEndTime: minutesToClock(eventInterval.end),
          suggestedStartTime: suggestedEnd <= 23 * 60 + 59 ? minutesToClock(suggestedStart) : "",
          suggestedEndTime: suggestedEnd <= 23 * 60 + 59 ? minutesToClock(suggestedEnd) : ""
        });
      });
    });
    return overlaps;
  }

  // Timed tasks fill the timed slots in start-time order. Untimed tasks
  // keep their exact manual slots, so dragging an untimed task between
  // timed tasks is preserved while timed tasks arrange themselves.
  // Same-start timed tasks keep their existing (manual) order.
  function arrangeTasksByTime(tasks) {
    const items = Array.isArray(tasks) ? [...tasks] : [];
    const timed = items
      .map((task, index) => ({ task, index, interval: taskInterval(task) }))
      .filter((item) => item.interval)
      .sort((a, b) => a.interval.start - b.interval.start || a.index - b.index);
    let timedIndex = 0;
    return items.map((task) => taskInterval(task) ? timed[timedIndex++].task : task);
  }

  function findTaskOverlaps(tasks, page = "today", dismissed = []) {
    const dismissedSet = new Set(Array.isArray(dismissed) ? dismissed : []);
    const timed = (tasks || [])
      .map((task, index) => ({ task: normalizeTask(task), index, interval: taskInterval(task) }))
      .filter((item) => item.interval)
      .sort((a, b) => a.interval.start - b.interval.start || a.index - b.index);
    const parent = timed.map((_, index) => index);
    const findRoot = (index) => parent[index] === index ? index : (parent[index] = findRoot(parent[index]));
    const union = (a, b) => { parent[findRoot(b)] = findRoot(a); };
    const edges = [];
    for (let firstIndex = 0; firstIndex < timed.length; firstIndex += 1) {
      for (let secondIndex = firstIndex + 1; secondIndex < timed.length; secondIndex += 1) {
        const first = timed[firstIndex];
        const second = timed[secondIndex];
        if (second.interval.start >= first.interval.end) break;
        const overlapMinutes = Math.min(first.interval.end, second.interval.end) - second.interval.start;
        if (overlapMinutes <= 15) continue;
        union(firstIndex, secondIndex);
        edges.push({ firstIndex, secondIndex, overlapMinutes });
      }
    }
    const components = new Map();
    edges.forEach((edge) => {
      const root = findRoot(edge.firstIndex);
      if (!components.has(root)) components.set(root, { indexes: new Set(), edges: [] });
      const component = components.get(root);
      component.indexes.add(edge.firstIndex);
      component.indexes.add(edge.secondIndex);
      component.edges.push(edge);
    });
    const overlaps = [];
    components.forEach((component) => {
      const items = [...component.indexes].sort((a, b) => a - b).map((index) => timed[index]);
      // One warning per connected overlap group. Move the second task in
      // the group (the first later-starting conflict); its suggested time
      // is after every blocker, so a chain such as Class/Cook/Clean does
      // not produce duplicate warnings for the same plan.
      const movable = items[1] || items[0];
      const others = items.filter((item) => item.task.id !== movable.task.id);
      const overlapMinutes = Math.max(...component.edges.map((edge) => edge.overlapMinutes));
      const other = others.reduce((largest, candidate) => {
        const overlapWithMovable = (item) => Math.max(0, Math.min(item.interval.end, movable.interval.end) - Math.max(item.interval.start, movable.interval.start));
        return overlapWithMovable(candidate) > overlapWithMovable(largest) ? candidate : largest;
      }, others[0]);
      const key = [
        "task", page, movable.task.id,
        ...items.map((item) => `${item.task.id}:${minutesToClock(item.interval.start)}-${minutesToClock(item.interval.end)}`)
      ].join("|");
      if (dismissedSet.has(key)) return;
      const duration = movable.interval.end - movable.interval.start;
      let suggestedStart = Math.max(...others.map((item) => item.interval.end));
      const blockers = timed
        .filter((item) => item.task.id !== movable.task.id)
        .map((item) => item.interval)
        .sort((a, b) => a.start - b.start);
      let moved = true;
      while (moved) {
        moved = false;
        for (const blocker of blockers) {
          if (suggestedStart < blocker.end && blocker.start < suggestedStart + duration) {
            suggestedStart = blocker.end;
            moved = true;
          }
        }
      }
      const suggestedEnd = suggestedStart + duration;
      overlaps.push({
        key,
        page,
        overlapMinutes,
        taskId: movable.task.id,
        taskTitle: movable.task.title,
        taskStartTime: minutesToClock(movable.interval.start),
        taskEndTime: minutesToClock(movable.interval.end),
        otherTaskId: other.task.id,
        otherTaskTitle: other.task.title,
        otherTaskStartTime: minutesToClock(other.interval.start),
        otherTaskEndTime: minutesToClock(other.interval.end),
        suggestedStartTime: suggestedEnd <= 23 * 60 + 59 ? minutesToClock(suggestedStart) : "",
        suggestedEndTime: suggestedEnd <= 23 * 60 + 59 ? minutesToClock(suggestedEnd) : ""
      });
    });
    return overlaps;
  }

  function hexToRgb(hex) {
    const value = normalizeHexColor(hex) || DEFAULT_APP_COLOR;
    return [1, 3, 5].map((index) => parseInt(value.slice(index, index + 2), 16));
  }

  function rgbToHex(rgb) {
    return `#${rgb.map((value) => Math.max(0, Math.min(255, Math.round(value))).toString(16).padStart(2, "0")).join("")}`;
  }

  function relativeLuminance(hex) {
    const channels = hexToRgb(hex).map((value) => {
      const channel = value / 255;
      return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  }

  function mixHex(hex, target, amount) {
    const source = hexToRgb(hex);
    const destination = hexToRgb(target);
    return rgbToHex(source.map((value, index) => value + (destination[index] - value) * amount));
  }

  function readableColorTokens(color) {
    const selected = normalizeHexColor(color) || DEFAULT_APP_COLOR;
    let accent = selected;
    // Darken very light custom colours so text and filled controls stay readable on cream.
    while (relativeLuminance(accent) > 0.34) accent = mixHex(accent, "#000000", 0.12);
    const onAccent = relativeLuminance(accent) > 0.42 ? "#24211d" : "#ffffff";
    const [red, green, blue] = hexToRgb(accent);
    return {
      selected,
      accent,
      accentSoft: mixHex(selected, "#ffffff", 0.86),
      onAccent,
      shadow: `rgba(${red}, ${green}, ${blue}, .18)`
    };
  }

  function normalizeSettings(settings = {}, profileEmojis = PROFILE_EMOJIS) {
    const fontIds = FONTS.map((font) => font.id);
    const legacyColor = normalizeHexColor(settings.appColor);
    const recentColors = normalizeRecentColors(
      settings.recentColors,
      settings.recentColors?.length ? "" : legacyColor
    );
    const appColor = normalizeHexColor(settings.appColor) || recentColors[0] || DEFAULT_APP_COLOR;
    const reminderTime = /^([01]\d|2[0-3]):[0-5]\d$/.test(settings.reminderTime || "")
      ? settings.reminderTime
      : "21:30";
    const profileEmoji = profileEmojis.includes(settings.profileEmoji) ? settings.profileEmoji : profileEmojis[0];
    const recentEmojis = normalizeRecentEmojis(
      settings.recentEmojis,
      settings.recentEmojis?.length ? "" : profileEmoji,
      profileEmojis
    );
    const googleCalendars = normalizeCalendarList(settings.googleCalendars);
    const googleCalendarIds = [...new Set(Array.isArray(settings.googleCalendarIds) ? settings.googleCalendarIds.map(String) : [])]
      .filter((id) => !googleCalendars.length || googleCalendars.some((calendar) => calendar.id === id));
    return {
      theme: settings.theme === "dark" ? "dark" : "light",
      appColor,
      recentColors: recentColors.length ? recentColors : [appColor],
      headingFont: fontIds.includes(settings.headingFont) ? settings.headingFont : "elegant-italic",
      bodyFont: fontIds.includes(settings.bodyFont) ? settings.bodyFont : "normal",
      textSize: normalizeTextSize(settings.textSize),
      profileEmoji,
      recentEmojis: recentEmojis.length ? recentEmojis : [profileEmoji],
      profilePhoto: typeof settings.profilePhoto === "string" && settings.profilePhoto.startsWith("data:image/")
        ? settings.profilePhoto
        : "",
      profileName: typeof settings.profileName === "string" ? settings.profileName.trim().slice(0, 60) : "",
      reminderEnabled: settings.reminderEnabled === true,
      reminderTime,
      reminderSnoozedUntil: typeof settings.reminderSnoozedUntil === "string" ? settings.reminderSnoozedUntil : "",
      googleClientId: typeof settings.googleClientId === "string" ? settings.googleClientId.trim().slice(0, 300) : "",
      googleConnected: settings.googleConnected === true,
      googleAutoRefresh: GOOGLE_AUTO_REFRESH_OPTIONS.some((option) => option.id === settings.googleAutoRefresh)
        ? settings.googleAutoRefresh
        : "manual",
      googleCalendars,
      googleCalendarIds,
      googleEvents: normalizeCalendarEvents(settings.googleEvents),
      googleLastSync: typeof settings.googleLastSync === "string" ? settings.googleLastSync : "",
      overlapDismissals: [...new Set(Array.isArray(settings.overlapDismissals) ? settings.overlapDismissals.map(String) : [])].slice(-200),
      taskOverlapDismissals: [...new Set(Array.isArray(settings.taskOverlapDismissals) ? settings.taskOverlapDismissals.map(String) : [])].slice(-200),
      whatsNewSeenVersion: typeof settings.whatsNewSeenVersion === "string" ? settings.whatsNewSeenVersion : ""
    };
  }

  function isDateKey(value) {
    return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
  }

  function normalizeTask(task = {}, todayKey = localDateKey()) {
    const keepForNextDay = task.keepForNextDay !== false;
    const legacyTimes = parseLegacyTimeRange(task.time || "");
    let startTime = isClockTime(task.startTime) ? task.startTime : legacyTimes.startTime;
    let endTime = isClockTime(task.endTime) ? task.endTime : legacyTimes.endTime;
    if (startTime && endTime && clockToMinutes(endTime) <= clockToMinutes(startTime)) endTime = "";
    const time = startTime && endTime ? formatTimeRange(startTime, endTime) : (task.time || formatTimeRange(startTime, endTime));
    return {
      id: task.id || `custom-${Date.now()}-${Math.random().toString(16).slice(2)}`,
      title: task.title || "Untitled task",
      time,
      startTime,
      endTime,
      description: task.description || "",
      symbols: normalizeSymbols(task.symbols),
      dueDate: isDateKey(task.dueDate) ? task.dueDate : "",
      keepForNextDay,
      oneDayDate: keepForNextDay ? "" : (isDateKey(task.oneDayDate) ? task.oneDayDate : todayKey)
    };
  }

  function rolloverPage(tasks, doneIds, previousDate, todayKey) {
    const keptTasks = (tasks || [])
      .map((task) => normalizeTask(task, previousDate || todayKey))
      .filter((task) => task.keepForNextDay || !task.oneDayDate || task.oneDayDate >= todayKey);
    const keptIds = new Set(keptTasks.map((task) => task.id));
    return {
      tasks: arrangeTasksByTime(keptTasks),
      // Kept tasks start the new day unticked on every page.
      doneIds: (doneIds || []).filter((id) => keptIds.has(id) && false)
    };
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

  function snapshotPage(items = [], doneIds = []) {
    const safeDoneIds = Array.isArray(doneIds) ? doneIds : [];
    const result = progress(items, safeDoneIds);
    return {
      tasks: (items || []).map((item) => ({
        id: item.id,
        title: item.title,
        time: item.time || formatTimeRange(item.startTime, item.endTime),
        startTime: isClockTime(item.startTime) ? item.startTime : "",
        endTime: isClockTime(item.endTime) ? item.endTime : "",
        description: item.description || "",
        symbols: normalizeSymbols(item.symbols),
        dueDate: isDateKey(item.dueDate) ? item.dueDate : "",
        keepForNextDay: item.keepForNextDay !== false,
        done: safeDoneIds.includes(item.id) || item.done === true
      })),
      doneIds: [...safeDoneIds],
      done: result.done,
      total: result.total,
      percent: result.percent
    };
  }

  function createSnapshot(dateKey, items, doneIds, savedAt = new Date().toISOString(), note = "") {
    const today = snapshotPage(items, doneIds);
    return {
      date: dateKey,
      tasks: today.tasks,
      doneIds: today.doneIds,
      done: today.done,
      total: today.total,
      percent: today.percent,
      pages: {
        today,
        study: snapshotPage([], []),
        outingPlan: snapshotPage([], [])
      },
      note,
      savedAt
    };
  }

  function createDaySnapshot(dateKey, pages = {}, savedAt = new Date().toISOString(), note = "") {
    const today = snapshotPage(pages.today?.tasks || [], pages.today?.doneIds || []);
    const study = snapshotPage(pages.study?.tasks || [], pages.study?.doneIds || []);
    const outingPlan = snapshotPage(pages.outingPlan?.tasks || [], pages.outingPlan?.doneIds || []);
    return {
      date: dateKey,
      tasks: today.tasks,
      doneIds: today.doneIds,
      done: today.done,
      total: today.total,
      percent: today.percent,
      pages: { today, study, outingPlan },
      note,
      savedAt
    };
  }

  function pageSnapshot(day, page = "today") {
    if (!day) return snapshotPage([], []);
    if (day.pages && day.pages[page]) {
      const saved = day.pages[page];
      return {
        tasks: Array.isArray(saved.tasks) ? saved.tasks : [],
        doneIds: Array.isArray(saved.doneIds) ? saved.doneIds : [],
        done: Number(saved.done || 0),
        total: Number(saved.total || 0),
        percent: Number(saved.percent || 0)
      };
    }
    if (page === "today") {
      return {
        tasks: Array.isArray(day.tasks) ? day.tasks : [],
        doneIds: Array.isArray(day.doneIds) ? day.doneIds : [],
        done: Number(day.done || 0),
        total: Number(day.total || 0),
        percent: Number(day.percent || 0)
      };
    }
    return snapshotPage([], []);
  }

  function recentDays(days, todayKey, range) {
    const startKey = addDays(todayKey, -(range - 1));
    return Object.values(days || {})
      .filter((day) => day.date >= startKey && day.date <= todayKey)
      .sort((a, b) => a.date.localeCompare(b.date));
  }

  function normalizeNotes(notes) {
    const seen = new Set();
    return (Array.isArray(notes) ? notes : [])
      .map((note, index) => {
        if (!note || typeof note !== "object") return null;
        const text = String(note.text || note.title || "").trim().slice(0, 240);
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

  function summarizeSummary(days, todayKey, range) {
    const entries = recentDays(days, todayKey, range);
    const average = entries.length
      ? Math.round(entries.reduce((sum, day) => sum + day.percent, 0) / entries.length)
      : 0;
    return { entries, average, savedDays: entries.length, range };
  }


  function summarizePageSummary(days, page, todayKey, currentProgress = null) {
    const entries = Object.values(days || {})
      .filter((day) => day.date <= todayKey)
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((day) => ({ date: day.date, note: day.note || "", ...pageSnapshot(day, page) }));
    const savedToday = entries.find((entry) => entry.date === todayKey);
    const daily = savedToday
      ? { percent: savedToday.percent, done: savedToday.done, total: savedToday.total, saved: true }
      : currentProgress
        ? { percent: Number(currentProgress.percent || 0), done: Number(currentProgress.done || 0), total: Number(currentProgress.total || 0), saved: false }
        : { percent: 0, done: 0, total: 0, saved: false };
    const average = (range) => {
      const startKey = addDays(todayKey, -(range - 1));
      const inRange = entries.filter((entry) => entry.date >= startKey && entry.date <= todayKey);
      const values = inRange.map((entry) => entry.percent);
      if (!savedToday && currentProgress) values.push(daily.percent);
      return {
        percent: values.length ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length) : 0,
        savedDays: inRange.length,
        includesCurrent: !savedToday && Boolean(currentProgress)
      };
    };
    return { daily, weekly: average(7), monthly: average(30), entries };
  }

  function averageForRange(days, startKey, endKey) {
    const entries = Object.values(days || {})
      .filter((day) => day.date >= startKey && day.date <= endKey)
      .sort((a, b) => a.date.localeCompare(b.date));
    return {
      entries,
      savedDays: entries.length,
      average: entries.length
        ? Math.round(entries.reduce((sum, day) => sum + Number(day.percent || 0), 0) / entries.length)
        : null
    };
  }

  function weeklyImprovement(days, todayKey) {
    const thisWeek = averageForRange(days, addDays(todayKey, -6), todayKey);
    const lastWeek = averageForRange(days, addDays(todayKey, -13), addDays(todayKey, -7));
    const hasComparison = thisWeek.average !== null && lastWeek.average !== null;
    return {
      thisWeek,
      lastWeek,
      difference: hasComparison ? thisWeek.average - lastWeek.average : null,
      hasComparison
    };
  }

  function dueDateLabel(dueDate, todayKey = localDateKey()) {
    if (!isDateKey(dueDate)) return "";
    if (dueDate === todayKey) return "Due Today";
    if (dueDate === addDays(todayKey, 1)) return "Due Tomorrow";
    if (dueDate < todayKey) {
      const start = new Date(`${dueDate}T00:00:00`);
      const end = new Date(`${todayKey}T00:00:00`);
      const overdueDays = Math.max(1, Math.round((end - start) / 86400000));
      return `Overdue · ${overdueDays} ${overdueDays === 1 ? "day" : "days"}`;
    }
    const label = new Date(`${dueDate}T00:00:00`).toLocaleDateString(undefined, {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
    return `Due ${label}`;
  }

  function symbolSearchText(symbols) {
    return normalizeSymbols(symbols).map((id) => {
      const symbol = SYMBOLS.find((item) => item.id === id);
      return symbol ? `${symbol.icon} ${symbol.label}` : id;
    }).join(" ");
  }

  function searchAll(state = {}, query = "", todayKey = localDateKey()) {
    const needle = String(query || "").trim().toLowerCase();
    const grouped = { today: [], study: [], outingPlan: [], summary: [] };
    if (!needle) return grouped;
    const pages = [
      ["today", state.tasks],
      ["study", state.studyTasks],
      ["outingPlan", state.outingPlanTasks]
    ];
    pages.forEach(([page, tasks]) => {
      (tasks || []).forEach((task) => {
        const haystack = [
          task.title,
          task.description,
          task.time,
          task.startTime,
          task.endTime,
          formatTimeRange(task.startTime, task.endTime),
          task.dueDate,
          dueDateLabel(task.dueDate, todayKey),
          symbolSearchText(task.symbols)
        ].join(" ").toLowerCase();
        if (haystack.includes(needle)) {
          grouped[page].push({
            page,
            id: task.id,
            title: task.title,
            detail: [task.time || formatTimeRange(task.startTime, task.endTime), dueDateLabel(task.dueDate, todayKey), task.description].filter(Boolean).join(" · ")
          });
        }
      });
    });
    Object.values(state.days || {})
      .sort((a, b) => b.date.localeCompare(a.date))
      .forEach((day) => {
        const dateLabel = new Date(`${day.date}T00:00:00`).toLocaleDateString(undefined, {
          weekday: "long", day: "numeric", month: "long", year: "numeric"
        });
        const taskText = ["today", "study", "outingPlan"].flatMap((page) => pageSnapshot(day, page).tasks).map((task) => [
          task.title, task.description, task.time, task.startTime, task.endTime, formatTimeRange(task.startTime, task.endTime), task.dueDate,
          dueDateLabel(task.dueDate, todayKey), symbolSearchText(task.symbols)
        ].join(" ")).join(" ");
        const haystack = [day.date, dateLabel, day.note, taskText].join(" ").toLowerCase();
        if (haystack.includes(needle)) {
          grouped.summary.push({
            page: "summary",
            date: day.date,
            title: dateLabel,
            detail: [day.note, `${day.percent}% (${day.done}/${day.total})`].filter(Boolean).join(" · ")
          });
        }
      });
    return grouped;
  }

  function shouldShowReminder(settings = {}, days = {}, todayKey = localDateKey(), now = new Date()) {
    if (!settings.reminderEnabled || days[todayKey]) return false;
    const [hours, minutes] = String(settings.reminderTime || "21:30").split(":").map(Number);
    if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return false;
    const due = new Date(now);
    due.setHours(hours, minutes, 0, 0);
    if (now < due) return false;
    if (settings.reminderSnoozedUntil && new Date(settings.reminderSnoozedUntil) > now) return false;
    return true;
  }

  function taskConsistency(items, days, todayKey, range = 7, page = "today") {
    const entries = recentDays(days, todayKey, range);
    return items.map((item) => {
      const done = entries.filter((day) =>
        pageSnapshot(day, page).tasks.some((task) => task.id === item.id && task.done)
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

  function excelRows(days, page) {
    const rows = [["Date", "Task", "Time", "Done", "Description", "Daily note"]];
    Object.values(days || {})
      .sort((a, b) => a.date.localeCompare(b.date))
      .forEach((day) => {
        pageSnapshot(day, page).tasks.forEach((task) => {
          rows.push([
            day.date,
            task.title || "",
            task.time || formatTimeRange(task.startTime, task.endTime),
            task.done ? "Yes" : "No",
            task.description || "",
            day.note || ""
          ]);
        });
      });
    return rows;
  }

  function xmlEscape(value) {
    return String(value ?? "")
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }

  function columnName(index) {
    let name = "";
    let value = index + 1;
    while (value > 0) {
      const remainder = (value - 1) % 26;
      name = String.fromCharCode(65 + remainder) + name;
      value = Math.floor((value - 1) / 26);
    }
    return name;
  }

  function worksheetXml(rows) {
    const body = rows.map((row, rowIndex) => {
      const cells = row.map((value, columnIndex) =>
        `<c r="${columnName(columnIndex)}${rowIndex + 1}" t="inlineStr"><is><t xml:space="preserve">${xmlEscape(value)}</t></is></c>`
      ).join("");
      return `<row r="${rowIndex + 1}">${cells}</row>`;
    }).join("");
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols><col min="1" max="1" width="13"/><col min="2" max="2" width="34"/><col min="3" max="3" width="18"/><col min="4" max="4" width="10"/><col min="5" max="5" width="42"/><col min="6" max="6" width="34"/></cols><sheetData>${body}</sheetData><autoFilter ref="A1:F${Math.max(1, rows.length)}"/></worksheet>`;
  }

  const CRC_TABLE = (() => {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n += 1) {
      let c = n;
      for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      table[n] = c >>> 0;
    }
    return table;
  })();

  function crc32(bytes) {
    let crc = 0xffffffff;
    for (const byte of bytes) crc = CRC_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);
    return (crc ^ 0xffffffff) >>> 0;
  }

  function zipStored(files) {
    const encoder = new TextEncoder();
    const chunks = [];
    const central = [];
    let offset = 0;
    const push = (bytes) => { chunks.push(bytes); offset += bytes.length; };
    files.forEach(({ name, contents }) => {
      const nameBytes = encoder.encode(name);
      const data = typeof contents === "string" ? encoder.encode(contents) : contents;
      const crc = crc32(data);
      const local = new DataView(new ArrayBuffer(30));
      local.setUint32(0, 0x04034b50, true);
      local.setUint16(4, 20, true);
      local.setUint16(6, 0x0800, true);
      local.setUint16(8, 0, true);
      local.setUint16(10, 0, true);
      local.setUint16(12, 0x21, true);
      local.setUint32(14, crc, true);
      local.setUint32(18, data.length, true);
      local.setUint32(22, data.length, true);
      local.setUint16(26, nameBytes.length, true);
      local.setUint16(28, 0, true);
      const localOffset = offset;
      push(new Uint8Array(local.buffer));
      push(nameBytes);
      push(data);

      const header = new DataView(new ArrayBuffer(46));
      header.setUint32(0, 0x02014b50, true);
      header.setUint16(4, 20, true);
      header.setUint16(6, 20, true);
      header.setUint16(8, 0x0800, true);
      header.setUint16(10, 0, true);
      header.setUint16(12, 0, true);
      header.setUint16(14, 0x21, true);
      header.setUint32(16, crc, true);
      header.setUint32(20, data.length, true);
      header.setUint32(24, data.length, true);
      header.setUint16(28, nameBytes.length, true);
      header.setUint32(42, localOffset, true);
      central.push(new Uint8Array(header.buffer), nameBytes);
    });
    const centralOffset = offset;
    central.forEach(push);
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true);
    end.setUint16(8, files.length, true);
    end.setUint16(10, files.length, true);
    end.setUint32(12, offset - centralOffset, true);
    end.setUint32(16, centralOffset, true);
    push(new Uint8Array(end.buffer));
    const result = new Uint8Array(offset);
    let position = 0;
    chunks.forEach((chunk) => { result.set(chunk, position); position += chunk.length; });
    return result;
  }

  function buildExcelWorkbook(days) {
    const sheets = [
      { name: "Today", page: "today" },
      { name: "Study", page: "study" },
      { name: "Outing plan", page: "outingPlan" }
    ];
    const workbookSheets = sheets.map((sheet, index) =>
      `<sheet name="${xmlEscape(sheet.name)}" sheetId="${index + 1}" r:id="rId${index + 1}"/>`
    ).join("");
    const workbookRels = sheets.map((sheet, index) =>
      `<Relationship Id="rId${index + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${index + 1}.xml"/>`
    ).join("");
    const contentTypes = sheets.map((sheet, index) =>
      `<Override PartName="/xl/worksheets/sheet${index + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`
    ).join("");
    return zipStored([
      {
        name: "[Content_Types].xml",
        contents: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>${contentTypes}</Types>`
      },
      {
        name: "_rels/.rels",
        contents: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`
      },
      {
        name: "xl/workbook.xml",
        contents: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${workbookSheets}</sheets></workbook>`
      },
      {
        name: "xl/_rels/workbook.xml.rels",
        contents: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${workbookRels}</Relationships>`
      },
      ...sheets.map((sheet, index) => ({
        name: `xl/worksheets/sheet${index + 1}.xml`,
        contents: worksheetXml(excelRows(days, sheet.page))
      }))
    ]);
  }

  return {
    APP_VERSION,
    VERSION_HISTORY,
    WHATS_NEW,
    GOOGLE_AUTO_REFRESH_OPTIONS,
    SYMBOLS,
    PROFILE_EMOJIS,
    FONTS,
    TEXT_SIZE_MIN,
    TEXT_SIZE_MAX,
    TEXT_SIZE_STEP,
    normalizeTextSize,
    DEFAULT_ITEMS,
    normalizeSymbols,
    normalizeHexColor,
    normalizeRecentColors,
    addRecentColor,
    normalizeRecentEmojis,
    addRecentEmoji,
    isValidProfileName,
    isClockTime,
    clockToMinutes,
    minutesToClock,
    formatClockTime,
    formatTimeRange,
    formatTaskTimeBracket,
    parseLegacyTimeRange,
    validateTaskTimes,
    normalizeCalendarList,
    normalizeCalendarEvent,
    normalizeCalendarEvents,
    findCalendarOverlaps,
    arrangeTasksByTime,
    findTaskOverlaps,
    readableColorTokens,
    normalizeSettings,
    normalizeTask,
    rolloverPage,
    weeklyImprovement,
    dueDateLabel,
    searchAll,
    shouldShowReminder,
    filterTasks,
    reorderByIds,
    progress,
    localDateKey,
    addDays,
    createSnapshot,
    createDaySnapshot,
    pageSnapshot,
    recentDays,
    summarizeSummary,
    summarizePageSummary,
    normalizeNotes,
    taskConsistency,
    streak,
    moveItem,
    excelRows,
    buildExcelWorkbook
  };
});
