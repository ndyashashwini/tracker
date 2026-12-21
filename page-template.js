function renderPage({ assetBase = "./", assetVersion = "20261221-26", footer = "" } = {}) {
  const asset = (file) => `${assetBase}${file}?v=${assetVersion}`;
  return `<!DOCTYPE html>
<html lang="en" data-theme="light" data-app-version="${assetVersion}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="theme-color" content="#2f7d5b" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-title" content="Tracker" />
  <meta name="apple-mobile-web-app-status-bar-style" content="default" />
  <title>Tracker</title>
  <link rel="manifest" href="${assetBase}manifest.webmanifest" />
  <link rel="icon" type="image/png" sizes="64x64" href="${assetBase}icons/favicon.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="${assetBase}icons/apple-touch-icon.png" />
  <link rel="stylesheet" href="${asset("styles.css")}" />
  <script>
    (function () {
      var standalone = window.matchMedia("(display-mode: standalone)").matches ||
        window.matchMedia("(display-mode: fullscreen)").matches ||
        window.matchMedia("(display-mode: minimal-ui)").matches ||
        window.navigator.standalone === true;
      var localDev = ["localhost", "127.0.0.1", "::1"].indexOf(window.location.hostname) !== -1 ||
        window.location.protocol === "file:";
      document.documentElement.dataset.surface = standalone || localDev ? "app" : "landing";
    })();
  </script>
</head>
<body>
  <main id="landingPage" class="landing" aria-label="About Tracker">
    <header class="landing-hero">
      <img class="landing-icon" src="${assetBase}icons/icon-192.png" alt="" width="72" height="72" />
      <p class="eyebrow">Your calm daily companion</p>
      <h1>Tracker 🌸</h1>
      <p class="landing-summary">Daily routine, study, outing plan tasks, calendar calls, and improvement summary in one calm app. This website is only for information — the full Tracker app opens from its installed icon, so your tasks and personal data never show here.</p>
      <div class="landing-install">
        <button id="installBtn" class="install-btn" type="button" hidden>Install Tracker</button>
        <p id="installStatus" class="install-status" hidden>✓ Tracker is already installed on this device.</p>
        <p id="openAppGuidance" class="open-app-guidance" hidden>Open Tracker from its installed icon: on Mac look in Finder → Applications → Chrome Apps or your Dock; on iPhone tap the Tracker icon on your Home Screen.</p>
        <p id="landingInstallNote" class="muted">Install Tracker once, then use it from its icon like a normal app — no address bar, and your data stays inside the app.</p>
      </div>
    </header>

    <section aria-labelledby="landingPicturesTitle">
      <h2 id="landingPicturesTitle">See Tracker</h2>
      <div class="landing-pictures">
        <article class="landing-picture"><h3>📅 Today</h3><div class="mock-screen"><span>✓ Morning class</span><span>○ Cook before 11</span><span>○ Workout</span></div><p>Routine bubbles, round checks, drag and place.</p></article>
        <article class="landing-picture"><h3>📚 Study</h3><div class="mock-screen"><span>○ Practice</span><span>○ Assignment</span><span class="mock-accent">Due Tomorrow</span></div><p>Class practice, symbols, and due dates.</p></article>
        <article class="landing-picture"><h3><svg class="outing-plan-icon" viewBox="0 0 100 92" aria-hidden="true" focusable="false"><path class="outing-plan-map" d="M16 42 L37 36 L57 42 L82 36 L82 64 L57 70 L37 64 L16 70 Z"/><path class="outing-plan-drop" d="M27 14 C27 -5 73 -5 73 19 C73 36 50 50 50 60 C50 50 27 36 27 19Z"/><circle class="outing-plan-drop-center" cx="50" cy="20" r="8"/></svg>Outing plan</h3><div class="mock-screen"><span>○ Buy vegetables</span><span>○ Doctor visit</span><span>○ Pay bill</span></div><p>Shopping, outing, and deadline tasks.</p></article>
        <article class="landing-picture landing-picture-dark"><h3><svg class="summary-icon" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><rect class="summary-bar summary-bar-one" x="6" y="26" width="7" height="14" rx="2"/><rect class="summary-bar summary-bar-two" x="17" y="18" width="7" height="22" rx="2"/><rect class="summary-bar summary-bar-three" x="28" y="10" width="7" height="30" rx="2"/><path class="summary-axis" d="M5 42 H43"/></svg>Summary</h3><div class="mock-screen"><strong class="mock-percent">72%</strong><span>This week · +8%</span><span>🔥 5 day streak</span></div><p>Weekly improvement, consistency, and streak.</p></article>
        <article class="landing-picture"><h3>📅 Calendar</h3><div class="mock-screen"><span>10:00 Team call</span><span>⚠️ Overlap warning</span><span>Move / Keep both</span></div><p>Read-only Google schedule with overlap help.</p></article>
        <article class="landing-picture"><h3>🌸 Profile</h3><div class="mock-screen"><span>Emoji / photo</span><span>Colour · fonts</span><span>Light / Dark</span></div><p>Make Tracker yours, inside the installed app.</p></article>
      </div>
      <p class="muted landing-example-note">Pictures use clean example tasks only — never your personal data.</p>
    </section>

    <section class="landing-card" aria-labelledby="landingUsesTitle">
      <h2 id="landingUsesTitle">What Tracker helps with</h2>
      <ul class="landing-uses">
        <li>Follow your morning class, cooking before 11, practice, workout, evening discussion, and dinner routine.</li>
        <li>Keep study and outing plan tasks separate, with symbols, filters, due dates, and common search.</li>
        <li>Save each day and watch Summary, streak, consistency, and weekly improvement grow.</li>
        <li>Timed tasks arrange by start time, tasks without time keep your drag place, and overlap over 15 minutes warns with Move / Keep both.</li>
        <li>Keep data in your chosen TrackerData folder, with backup, export, and restore.</li>
      </ul>
    </section>

    <section class="landing-card" aria-labelledby="landingInstallTitle">
      <h2 id="landingInstallTitle">How to install</h2>
      <div class="landing-install-steps">
        <div><h3>Mac · Chrome</h3><ol><li>Tap <strong>Install Tracker</strong> above if it is shown.</li><li>If it is not shown, use Chrome’s install icon in the address bar.</li><li>Open Tracker from Finder → Applications → Chrome Apps, or pin it to your Dock.</li></ol></div>
        <div><h3>iPhone · Safari</h3><ol><li>Open this page in Safari.</li><li>Tap <strong>Share</strong>, then <strong>Add to Home Screen</strong>.</li><li>Name it Tracker, tap Add, and open it from the Home Screen icon.</li></ol></div>
      </div>
    </section>

    <section class="landing-card" aria-labelledby="landingVersionsTitle">
      <h2 id="landingVersionsTitle">Version history</h2>
      <p class="muted">Latest version <strong>20261221-26</strong>. Tap a version to open or close what changed.</p>
      <div id="landingVersionHistory" class="version-history"></div>
    </section>
  </main>

  <main id="trackerApp" class="app">
    <header class="app-header">
      <div class="header-row">
        <div>
          <p class="eyebrow" id="today"></p>
          <h1>Tracker</h1>
        </div>
        <div class="header-actions">
          <button id="searchBtn" class="search-btn" type="button" aria-label="Search all Tracker tabs" aria-expanded="false">🔎</button>
          <button id="profileBtn" class="profile-btn" type="button" aria-label="Open My Profile and Settings" hidden>
            <span id="profileAvatar">🌸</span>
          </button>
        </div>
      </div>
      <div class="progress-wrap" aria-label="Daily progress">
        <div class="progress-bar"><div id="progressFill"></div></div>
        <strong id="progressText">0 of 0 done</strong>
      </div>
      <p id="lastSavedStatus" class="last-saved-status" role="status"></p>
      <div id="reminderBanner" class="reminder-banner" hidden>
        <span>🌙 Save your day?</span>
        <span class="reminder-actions">
          <button id="reminderSaveBtn" type="button">Save day</button>
          <button id="reminderLaterBtn" class="secondary" type="button">Later</button>
        </span>
      </div>
    </header>

    <nav class="page-tabs" aria-label="Tracker pages">
      <button type="button" class="page-tab is-active" data-page="today" aria-pressed="true">📅 Today</button>
      <button type="button" class="page-tab" data-page="study" aria-pressed="false">📚 Study</button>
      <button type="button" class="page-tab" data-page="outingPlan" aria-pressed="false"><svg class="outing-plan-icon" viewBox="0 0 100 92" aria-hidden="true" focusable="false"><path class="outing-plan-map" d="M16 42 L37 36 L57 42 L82 36 L82 64 L57 70 L37 64 L16 70 Z"/><path class="outing-plan-drop" d="M27 14 C27 -5 73 -5 73 19 C73 36 50 50 50 60 C50 50 27 36 27 19Z"/><circle class="outing-plan-drop-center" cx="50" cy="20" r="8"/></svg>Outing plan</button>
      <button type="button" class="page-tab" data-page="summary" aria-pressed="false"><svg class="summary-icon" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><rect class="summary-bar summary-bar-one" x="6" y="26" width="7" height="14" rx="2"/><rect class="summary-bar summary-bar-two" x="17" y="18" width="7" height="22" rx="2"/><rect class="summary-bar summary-bar-three" x="28" y="10" width="7" height="30" rx="2"/><path class="summary-axis" d="M5 42 H43"/></svg>Summary</button>
    </nav>

    <section id="searchPanel" class="search-panel" hidden aria-label="Search all Tracker tabs">
      <div class="search-line">
        <span aria-hidden="true">🔎</span>
        <input id="searchInput" type="search" placeholder="Search Today, Study, Outing plan, Summary" aria-label="Search Today, Study, Outing plan, and Summary" />
        <button id="closeSearchBtn" class="plain-btn" type="button" aria-label="Close search">✕</button>
      </div>
      <div id="searchResults" class="search-results"></div>
    </section>

    <section id="storageSetup" class="card storage-setup" hidden>
      <h2>Choose your Tracker data folder</h2>
      <p>Choose a folder once, for example <strong>Documents/TrackerData</strong> or a folder in iCloud Drive. Tracker will create <code>tracker-data.json</code> and a <code>backups</code> folder there automatically. Clearing browser history will not delete that folder.</p>
      <div class="button-row">
        <button id="chooseFolderBtn" type="button">Choose data folder</button>
        <button id="useBrowserStorageBtn" class="secondary" type="button">Use browser storage for now</button>
      </div>
      <p id="storageSetupNote" class="muted"></p>
    </section>

    <section id="taskPage" class="card page-panel">
      <div class="toolbar">
        <h2 id="pageTitle">Today</h2>
        <span class="toolbar-actions">
          <button id="budgetAppBtn" class="secondary budget-app-btn" type="button" disabled aria-disabled="true" title="Budget app link coming later" hidden>Budget app ↗</button>
          <button id="saveDayBtn" type="button">Save day</button>
        </span>
      </div>
      <section id="scheduleSection" class="schedule-section" hidden aria-label="Today's schedule">
        <h3>📅 Today’s schedule</h3>
        <div id="scheduleList" class="schedule-list"></div>
        <div id="overlapList" class="overlap-list"></div>
      </section>
      <div id="taskOverlapList" class="overlap-list task-overlap-list" hidden></div>
      <div id="filterBar" class="filter-bar" aria-label="Task filters"></div>
      <ul id="checklist" class="checklist"></ul>
      <p id="emptyTasks" class="muted empty-tasks" hidden></p>
      <label id="dailyNoteWrap" class="daily-note-wrap">
        <span>📝 Daily note</span>
        <input id="dailyNoteInput" type="text" maxlength="140" placeholder="What improved today? (optional)" />
      </label>
    </section>

    <section id="addSection" class="card page-panel">
      <h2 id="addTitle">Add an item</h2>
      <form id="addForm" class="task-form">
        <input id="newTitle" type="text" placeholder="Title e.g. Workout" required />
        <input id="newTime" type="text" placeholder="Time label (optional)" />
        <div class="time-fields">
          <div class="time-field"><span>Start time</span><input id="newStartTime" type="hidden" /><button class="clock-time-btn" type="button" data-clock-target="newStartTime" data-clock-label="Task start time" aria-haspopup="dialog">🕘 Choose time</button></div>
          <div class="time-field"><span>End time</span><input id="newEndTime" type="hidden" /><button class="clock-time-btn" type="button" data-clock-target="newEndTime" data-clock-label="Task end time" aria-haspopup="dialog">🕘 Choose time</button></div>
        </div>
        <p id="newTimeError" class="form-error" role="alert" hidden></p>
        <textarea id="newDescription" placeholder="Description (optional)" rows="2"></textarea>
        <label id="newDueDateWrap" class="due-date-wrap" hidden>
          <span>Due date (optional)</span>
          <input id="newDueDate" type="date" />
        </label>
        <fieldset class="symbol-picker">
          <legend>Symbols (choose up to 2)</legend>
          <div id="newSymbols" class="symbol-options"></div>
        </fieldset>
        <label class="keep-next-day">
          <input id="newKeepForNextDay" class="round-checkbox-input" type="checkbox" checked />
          <span class="round-checkbox" aria-hidden="true"></span>
          <span>Keep for next day</span>
        </label>
        <button type="submit">Add</button>
      </form>
    </section>

    <section id="summaryPage" class="card page-panel" hidden>
      <div class="toolbar">
        <h2><svg class="summary-icon" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><rect class="summary-bar summary-bar-one" x="6" y="26" width="7" height="14" rx="2"/><rect class="summary-bar summary-bar-two" x="17" y="18" width="7" height="22" rx="2"/><rect class="summary-bar summary-bar-three" x="28" y="10" width="7" height="30" rx="2"/><path class="summary-axis" d="M5 42 H43"/></svg>Summary</h2>
        <span id="streakText" class="streak"></span>
      </div>
      <div id="summaryAccordion" class="summary-accordion"></div>
    </section>

    <footer>${footer}</footer>
  </main>

  <div id="settingsOverlay" class="settings-overlay" hidden>
    <section class="settings-panel settings-popup" role="dialog" aria-modal="true" aria-labelledby="settingsTitle">
      <div class="settings-header">
        <div class="profile-summary">
          <button id="settingsAvatarBtn" class="settings-avatar-btn" type="button" aria-label="Choose profile emoji or photo" aria-expanded="false"><span id="settingsAvatar" class="settings-avatar">🌸</span></button>
          <div>
            <h2 id="settingsTitle">My Profile</h2>
            <p id="profileNameDisplay" class="muted">Profile name required</p>
          </div>
        </div>
        <div class="settings-header-actions">
          <button id="saveProfileBtn" class="save-profile-btn" type="button">Save</button>
          <button id="closeSettingsBtn" class="plain-btn" type="button" aria-label="Close settings">✕</button>
        </div>
      </div>

      <div class="settings-layout">
        <nav class="settings-nav" aria-label="Settings sections">
          <button type="button" class="settings-nav-btn is-active" data-settings-section="profile" aria-pressed="true">🌸 Profile</button>
          <button type="button" class="settings-nav-btn" data-settings-section="appearance" aria-pressed="false">🎨 Appearance</button>
          <button type="button" class="settings-nav-btn" data-settings-section="reminder" aria-pressed="false">🔔 Reminder</button>
          <button type="button" class="settings-nav-btn" data-settings-section="calendar" aria-pressed="false">📅 Calendar</button>
          <button type="button" class="settings-nav-btn" data-settings-section="data" aria-pressed="false">💾 Data &amp; Backup</button>
          <button type="button" class="settings-nav-btn" data-settings-section="app" aria-pressed="false">🧾 App &amp; Version</button>
          <button type="button" class="settings-nav-btn settings-nav-danger" data-settings-section="uninstall" aria-pressed="false">🗑 Uninstall</button>
          <button type="button" class="settings-nav-btn" data-settings-section="notes" aria-pressed="false">📝 Notes</button>
        </nav>
        <div class="settings-panels">
      <div class="settings-panel-section is-active" data-settings-panel="profile">
      <div class="settings-section">
        <h3>Profile</h3>
        <label class="settings-field">
          <span>Profile name <span class="required-mark" aria-hidden="true">*</span></span>
          <input id="profileNameInput" type="text" maxlength="60" placeholder="Your name" required aria-required="true" autocomplete="name" />
        </label>
        <p id="profileNameError" class="form-error" role="alert" hidden>Profile name is required. Please enter your name.</p>
        <div id="emojiPicker" class="emoji-picker" hidden>
          <h4>Recent emojis</h4>
          <div id="recentEmojiOptions" class="emoji-options" aria-label="Recent profile emojis"></div>
          <h4>All emojis</h4>
          <div id="emojiOptions" class="emoji-options" aria-label="Choose profile emoji"></div>
        </div>
        <div class="button-row">
          <label class="import-label secondary" for="profilePhotoInput">Upload photo</label>
          <input id="profilePhotoInput" type="file" accept="image/*" hidden />
          <button id="removePhotoBtn" class="secondary" type="button">Use emoji</button>
        </div>
      </div>

      </div>
      <div class="settings-panel-section" data-settings-panel="appearance" hidden>
      <div class="settings-section theme-row">
        <span>☀ Light&nbsp;&nbsp;☾ Dark</span>
        <button id="themeSwitch" class="theme-switch" type="button" role="switch" aria-checked="false" aria-label="Dark mode">
          <span class="theme-switch-thumb"></span>
        </button>
      </div>

      <div class="settings-section">
        <h3>App colour</h3>
        <p class="muted settings-note">Recent colours</p>
        <div id="appColorOptions" class="color-options" aria-label="Recent app colours"></div>
        <label class="custom-colour">
          <span>Custom colour</span>
          <input id="customColorInput" type="color" value="#2f7d5b" aria-label="Choose custom app colour" />
        </label>
        <p id="appColorNote" class="muted settings-note">Only your last 4 selected colours are kept.</p>
      </div>

      <div class="settings-section">
        <h3>Heading font</h3>
        <div id="headingFontOptions" class="font-options" aria-label="Choose heading font"></div>
      </div>

      <div class="settings-section">
        <h3>Task / body font</h3>
        <div id="bodyFontOptions" class="font-options" aria-label="Choose task and body font"></div>
      </div>

      <div class="settings-section">
        <h3>Text size</h3>
        <div class="text-size-control">
          <span class="text-size-a text-size-a-small" aria-hidden="true">A</span>
          <input id="textSizeSlider" type="range" min="85" max="125" step="5" value="100" aria-label="Whole app text size" aria-valuetext="100%" />
          <span class="text-size-a text-size-a-large" aria-hidden="true">A</span>
        </div>
        <div class="text-size-row">
          <span id="textSizeValue" aria-live="polite">100%</span>
          <button id="textSizeResetBtn" class="plain-btn" type="button">Reset to 100%</button>
        </div>
        <p class="muted settings-note">Drag to change whole-app text. Description stays a little smaller than the task title.</p>
      </div>

      </div>
      <div class="settings-panel-section" data-settings-panel="reminder" hidden>
      <div class="settings-section">
        <h3>Save-day reminder</h3>
        <div class="reminder-row">
          <span>Remind me to save the day</span>
          <span id="reminderBell" aria-hidden="true">🔕</span>
          <label class="small-switch">
            <input id="reminderEnabledInput" type="checkbox" role="switch" aria-label="Remind me to save the day" />
            <span class="small-switch-track" aria-hidden="true"><span class="small-switch-thumb"></span></span>
          </label>
        </div>
        <div class="settings-field">
          <span>Reminder time</span>
          <input id="reminderTimeInput" type="hidden" value="21:30" />
          <button class="clock-time-btn" type="button" data-clock-target="reminderTimeInput" data-clock-label="Reminder time" data-clock-clear="false" aria-haspopup="dialog">🕘 9:30 PM</button>
        </div>
        <p id="reminderStatus" class="muted settings-note">Switch ON asks for notification permission if needed. Switch OFF sends no reminder notification. Tracker shows an in-app reminder when it is open; a browser notification may not arrive if Tracker or the browser is closed.</p>
      </div>

      </div>
      <div class="settings-panel-section" data-settings-panel="calendar" hidden>
      <div class="settings-section">
        <h3>Google Calendar</h3>
        <p class="muted settings-note">Read-only: Tracker pulls scheduled calls and important days. It cannot edit or delete calendar events.</p>
        <label class="settings-field">
          <span>Google OAuth Client ID</span>
          <input id="googleClientIdInput" type="text" placeholder="Paste Client ID from Google Cloud" autocomplete="off" spellcheck="false" />
        </label>
        <div class="button-row">
          <button id="googleConnectBtn" type="button">Connect Google Calendar</button>
          <button id="googleNotesBtn" class="notes-symbol-btn" type="button" aria-label="Open notes: how to connect Google Calendar" title="Notes: how to connect">📝</button>
          <button id="googleRefreshBtn" class="secondary" type="button" disabled>Refresh schedule</button>
          <button id="googleDisconnectBtn" class="secondary" type="button" disabled>Disconnect</button>
        </div>
        <p id="googleCalendarStatus" class="muted settings-note" role="status">Not connected. Add your Google OAuth Client ID, then connect.</p>
        <h4 class="settings-subheading">Auto-refresh</h4>
        <div id="googleAutoRefreshOptions" class="font-options" aria-label="Choose calendar auto-refresh">
          <button type="button" class="font-option" data-google-auto-refresh="manual" aria-pressed="true" disabled>Manual</button>
          <button type="button" class="font-option" data-google-auto-refresh="open" aria-pressed="false" disabled>On app open</button>
          <button type="button" class="font-option" data-google-auto-refresh="hourly" aria-pressed="false" disabled>Every hour</button>
        </div>
        <p class="muted settings-note">Auto-refresh works while Tracker is open and Google permission is still valid. If Google asks again, tap Reconnect.</p>
        <div id="googleCalendarChoices" class="calendar-choices" aria-label="Choose calendars to pull"></div>
      </div>

      </div>
      <div class="settings-panel-section" data-settings-panel="data" hidden>
      <div class="settings-section">
        <h3>Data &amp; Backup</h3>
        <p class="muted settings-note">Your TrackerData folder, Save day summary, and last saved status stay as they are. Download data.xlsx has Today, Study, and Outing plan sheets. Backup and download controls are here only.</p>
        <h4 class="settings-subheading">Database folder</h4>
        <p id="folderLocationStatus" class="muted settings-note" role="status">📁 Folder location: <strong id="folderLocationName">Not chosen</strong> · <span id="folderLocationState">Not chosen</span></p>
        <p id="folderLocationNote" class="muted settings-note">Tracker can show the folder name only, not the full path. Updating the location copies current data to the new folder; the old folder stays untouched.</p>
        <div class="button-row">
          <button id="updateFolderLocationBtn" class="secondary" type="button">Update folder location</button>
        </div>
        <h4 class="settings-subheading">Backup before sync</h4>
        <p class="muted settings-note">Make a backup before future Firebase sync. Backup data downloads data.json and also saves a dated folder backup if your TrackerData folder is connected.</p>
        <div class="button-row">
          <button class="secondary backup-data-btn" type="button">Backup data</button>
          <label class="import-label secondary" for="importJsonInput">Restore data</label>
          <button id="downloadExcelBtn" class="secondary" type="button">Download data.xlsx</button>
          <button id="downloadJsonBtn" class="secondary" type="button">Download data.json</button>
          <input id="importJsonInput" type="file" accept="application/json,.json" hidden />
        </div>
      </div>

      </div>
      <div class="settings-panel-section" data-settings-panel="app" hidden>
      <div class="settings-section">
        <h3>App &amp; Version</h3>
        <div class="button-row update-actions">
          <button id="checkUpdateBtn" class="secondary" type="button">⟳ Check for update</button>
          <button id="updateAppBtn" class="update-btn" type="button" disabled>Update app</button>
        </div>
        <p id="updateStatus" class="update-status" role="status">Checking for updates…</p>
        <p id="updateLastChecked" class="muted settings-note"></p>
        <p class="muted settings-note">Tracker also checks automatically when the app opens, when you return to it, and when you are back online. It does not keep checking periodically.</p>
        <p class="muted settings-note">Tracker version <span id="appVersion">20261221-26</span></p>
        <h4 class="settings-subheading">Version history</h4>
        <div id="settingsVersionHistory" class="version-history version-history-compact"></div>
      </div>

      </div>
      <div class="settings-panel-section" data-settings-panel="uninstall" hidden>
      <div class="settings-section uninstall-section">
        <h3>Uninstall</h3>
        <button id="uninstallBtn" class="uninstall-btn" type="button">Uninstall Tracker <span>›</span></button>
        <div id="uninstallHelp" class="uninstall-help" hidden>
          <p>Tracker cannot uninstall itself directly. On your Mac, open Finder → Applications → Chrome Apps, right-click Tracker, and choose the uninstall/remove option shown by Chrome.</p>
          <p>Your chosen TrackerData folder will remain safe unless you delete it yourself.</p>
        </div>
      </div>
      </div>
      <div class="settings-panel-section" data-settings-panel="notes" hidden>
      <div class="settings-section notes-section">
        <h3>📝 Notes</h3>
        <p class="muted settings-note">Future updates you want. Write them here and check with Buddy later when you have time.</p>
        <form id="notesForm" class="notes-form">
          <input id="newNoteInput" type="text" maxlength="240" placeholder="Write future update idea…" aria-label="Future update idea" />
          <button type="submit">Add note</button>
        </form>
        <script>
          // Emergency Notes guard: this runs before routine.js/app.js.
          // Even if a cached/mixed app file fails before its own listener
          // registers, Add note can never submit/reload back to Today.
          (function () {
            var form = document.querySelector("#notesForm");
            if (!form || form.dataset.notesGuard === "true") return;
            form.dataset.notesGuard = "true";
            form.addEventListener("submit", function (event) {
              event.preventDefault();
              if (window.__trackerNotesReady) return;
              var input = document.querySelector("#newNoteInput");
              var text = input ? input.value.trim().slice(0, 240) : "";
              if (!text) return;
              var note = {
                id: "note-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),
                text: text,
                done: false,
                createdAt: new Date().toISOString()
              };
              var pending = Array.isArray(window.__trackerPendingNotes) ? window.__trackerPendingNotes : [];
              pending.push(note);
              window.__trackerPendingNotes = pending;
              try { localStorage.setItem("tracker-pending-notes", JSON.stringify(pending)); } catch (error) {}
              var list = document.querySelector("#notesList");
              if (list) {
                var item = document.createElement("li");
                item.className = "note-item";
                item.dataset.noteId = note.id;
                item.textContent = note.text;
                list.appendChild(item);
              }
              var empty = document.querySelector("#emptyNotes");
              if (empty) empty.hidden = true;
              if (input) { input.value = ""; input.focus(); }
            }, true);
          })();
        </script>
        <ul id="notesList" class="notes-list"></ul>
        <p id="emptyNotes" class="muted empty-notes">No notes yet. Add your first future update idea above.</p>
      </div>
      </div>
        </div>
      </div>
    </section>
  </div>

  <div id="updatePopupOverlay" class="settings-overlay update-popup-overlay" hidden>
    <section class="settings-panel update-popup-panel" role="dialog" aria-modal="true" aria-labelledby="updatePopupTitle" aria-describedby="updatePopupText">
      <h2 id="updatePopupTitle">✨ New version available</h2>
      <p id="updatePopupText">Update Tracker now?</p>
      <div class="button-row update-popup-actions">
        <button id="updateNowBtn" type="button">Update now</button>
        <button id="updateLaterBtn" class="secondary" type="button">Later</button>
      </div>
    </section>
  </div>

  <div id="folderRequiredOverlay" class="settings-overlay update-popup-overlay" hidden>
    <section class="settings-panel update-popup-panel" role="dialog" aria-modal="true" aria-labelledby="folderRequiredTitle" aria-describedby="folderRequiredText">
      <h2 id="folderRequiredTitle">📁 Choose data folder</h2>
      <p id="folderRequiredText">Can’t save data without database folder.</p>
      <div class="button-row update-popup-actions">
        <button id="folderRequiredChooseBtn" type="button">Choose folder</button>
        <button id="folderRequiredCancelBtn" class="secondary" type="button">Cancel</button>
      </div>
    </section>
  </div>

  <div id="whatsNewOverlay" class="settings-overlay" hidden>
    <section class="settings-panel whats-new-panel" role="dialog" aria-modal="true" aria-labelledby="whatsNewTitle">
      <h2 id="whatsNewTitle">🧾 What's new</h2>
      <ul id="whatsNewList" class="whats-new-list"></ul>
      <button id="whatsNewGotItBtn" type="button">Got it</button>
    </section>
  </div>

  <div id="googleNotesOverlay" class="settings-overlay" hidden>
    <section class="settings-panel google-notes-panel" role="dialog" aria-modal="true" aria-labelledby="googleNotesTitle">
      <h2 id="googleNotesTitle">📝 How to connect Google Calendar</h2>
      <p class="muted settings-note">Free for personal use on the Standard Tier. Do not enable billing, do not add a card, and do not activate the $300 trial.</p>
      <ol class="google-notes-list">
        <li>Open <a href="https://console.cloud.google.com/" target="_blank" rel="noopener noreferrer">Google Cloud Console</a> and sign in with the same Google account as your Google Calendar.</li>
        <li>Create a project named Tracker, or select your existing Tracker project from the top bar. Location: No organization, if shown.</li>
        <li>Open APIs &amp; Services → Library, search Google Calendar API, and enable it.</li>
        <li>Open Google Auth platform → Branding. App name: Tracker. User support email and contact email: your Gmail.</li>
        <li>Open Google Auth platform → Audience. Choose External if asked. Under Test users, add your Gmail and save.</li>
        <li>Open Google Auth platform → Clients → Create Client. Application type: Web application. Name: Tracker Web.</li>
        <li>Under Authorized JavaScript origins, add exactly: <code>https://ndyashashwini.github.io</code></li>
        <li>Leave Authorized redirect URIs empty. Tracker does not need a redirect URI.</li>
        <li>Click Create and copy the Client ID only. It ends with .apps.googleusercontent.com. Never paste the Client Secret in Tracker.</li>
        <li>Come back to Tracker → Profile/Settings → Google Calendar. Paste the Client ID, tap Connect, choose your Google account, allow read-only access, and choose which calendars to pull.</li>
        <li>Refresh pulls today's schedule again. Disconnect removes calendar events from Tracker only; your Google Calendar stays safe, and you can reconnect anytime with the same Client ID.</li>
      </ol>
      <div class="google-notes-actions">
        <button id="googleNotesOkBtn" type="button">OK</button>
      </div>
    </section>
  </div>

  <div id="clockPickerOverlay" class="settings-overlay clock-picker-overlay" hidden>
    <section class="settings-panel clock-picker-panel" role="dialog" aria-modal="true" aria-labelledby="clockPickerTitle">
      <div class="clock-picker-header"><h2 id="clockPickerTitle">Choose time</h2><strong id="clockPickerValue" aria-live="polite"></strong></div>
      <div class="clock-picker-main">
        <div class="clock-face" role="group" aria-label="Choose hour"><button class="clock-hour" type="button" data-clock-hour="1" style="--angle:30deg" aria-label="1 o'clock" aria-pressed="false">1</button><button class="clock-hour" type="button" data-clock-hour="2" style="--angle:60deg" aria-label="2 o'clock" aria-pressed="false">2</button><button class="clock-hour" type="button" data-clock-hour="3" style="--angle:90deg" aria-label="3 o'clock" aria-pressed="false">3</button><button class="clock-hour" type="button" data-clock-hour="4" style="--angle:120deg" aria-label="4 o'clock" aria-pressed="false">4</button><button class="clock-hour" type="button" data-clock-hour="5" style="--angle:150deg" aria-label="5 o'clock" aria-pressed="false">5</button><button class="clock-hour" type="button" data-clock-hour="6" style="--angle:180deg" aria-label="6 o'clock" aria-pressed="false">6</button><button class="clock-hour" type="button" data-clock-hour="7" style="--angle:210deg" aria-label="7 o'clock" aria-pressed="false">7</button><button class="clock-hour" type="button" data-clock-hour="8" style="--angle:240deg" aria-label="8 o'clock" aria-pressed="false">8</button><button class="clock-hour" type="button" data-clock-hour="9" style="--angle:270deg" aria-label="9 o'clock" aria-pressed="false">9</button><button class="clock-hour" type="button" data-clock-hour="10" style="--angle:300deg" aria-label="10 o'clock" aria-pressed="false">10</button><button class="clock-hour" type="button" data-clock-hour="11" style="--angle:330deg" aria-label="11 o'clock" aria-pressed="false">11</button><button class="clock-hour" type="button" data-clock-hour="12" style="--angle:0deg" aria-label="12 o'clock" aria-pressed="false">12</button><span class="clock-hand" id="clockHand" aria-hidden="true"></span><span class="clock-center" aria-hidden="true"></span></div>
        <div class="clock-period" role="group" aria-label="Choose AM or PM">
          <button type="button" data-clock-period="AM" aria-pressed="false">AM</button>
          <button type="button" data-clock-period="PM" aria-pressed="false">PM</button>
        </div>
      </div>
      <div class="clock-minutes" role="group" aria-label="Choose minutes">
        <button type="button" data-clock-minute="0" aria-pressed="false">:00</button>
        <button type="button" data-clock-minute="15" aria-pressed="false">:15</button>
        <button type="button" data-clock-minute="30" aria-pressed="false">:30</button>
        <button type="button" data-clock-minute="45" aria-pressed="false">:45</button>
        <label class="clock-custom-minute"><span>Custom min</span><input id="clockMinuteInput" type="number" min="0" max="59" step="1" inputmode="numeric" aria-label="Custom minute, 0 to 59" /></label>
      </div>
      <div class="clock-picker-actions">
        <button id="clockClearBtn" class="secondary" type="button">Clear</button>
        <button id="clockCancelBtn" class="secondary" type="button">Cancel</button>
        <button id="clockDoneBtn" type="button">Done</button>
      </div>
    </section>
  </div>

  <div id="undoToast" class="undo-toast" hidden role="status">
    <span>Task deleted</span>
    <button id="undoDeleteBtn" type="button">Undo</button>
  </div>

  <script src="${asset("routine.js")}"></script>
  <script src="${asset("app.js")}"></script>
</body>
</html>`;
}

module.exports = { renderPage };
