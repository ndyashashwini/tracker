function renderPage({ assetBase = "./", assetVersion = "20261221-10", footer = "" } = {}) {
  const asset = (file) => `${assetBase}${file}?v=${assetVersion}`;
  return `<!DOCTYPE html>
<html lang="en" data-theme="light">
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
</head>
<body>
  <main class="app">
    <header class="app-header">
      <div class="header-row">
        <div>
          <p class="eyebrow" id="today"></p>
          <h1>Tracker</h1>
        </div>
        <button id="profileBtn" class="profile-btn" type="button" aria-label="Open My Profile and Settings" hidden>
          <span id="profileAvatar">🌸</span>
        </button>
      </div>
      <div class="progress-wrap" aria-label="Daily progress">
        <div class="progress-bar"><div id="progressFill"></div></div>
        <strong id="progressText">0 of 0 done</strong>
      </div>
      <button id="installBtn" class="install-btn" type="button" hidden>Install app</button>
      <p id="installStatus" class="install-status" hidden>✓ Tracker is already installed on this device.</p>
    </header>

    <nav class="page-tabs" aria-label="Tracker pages">
      <button type="button" class="page-tab is-active" data-page="today" aria-pressed="true">🏠 Today</button>
      <button type="button" class="page-tab" data-page="study" aria-pressed="false">📚 Study</button>
      <button type="button" class="page-tab" data-page="life" aria-pressed="false">🛒 Life</button>
      <button type="button" class="page-tab" data-page="history" aria-pressed="false">📈 History</button>
    </nav>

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
        <button id="saveDayBtn" type="button">Save day</button>
      </div>
      <div id="filterBar" class="filter-bar" aria-label="Task filters"></div>
      <ul id="checklist" class="checklist"></ul>
      <p id="emptyTasks" class="muted empty-tasks" hidden></p>
      <p id="storageStatus" class="storage-status" role="status"></p>
    </section>

    <section id="addSection" class="card page-panel">
      <h2 id="addTitle">Add an item</h2>
      <form id="addForm" class="task-form">
        <input id="newTitle" type="text" placeholder="e.g. Read 10 pages" required />
        <input id="newTime" type="text" placeholder="Time (optional)" />
        <textarea id="newDescription" placeholder="Description (optional)" rows="2"></textarea>
        <fieldset class="symbol-picker">
          <legend>Symbols (choose up to 2)</legend>
          <div id="newSymbols" class="symbol-options"></div>
        </fieldset>
        <button type="submit">Add</button>
      </form>
    </section>

    <section id="historyPage" class="card page-panel" hidden>
      <div class="toolbar">
        <h2>History</h2>
        <span id="streakText" class="streak"></span>
      </div>
      <div id="historySummary" class="history-summary"></div>
      <div id="historyList" class="history-list"></div>
      <h3>Task consistency</h3>
      <div id="consistencyList" class="consistency-list"></div>
      <div class="button-row export-row">
        <button id="exportCsvBtn" class="secondary" type="button">Export CSV</button>
        <button id="exportJsonBtn" class="secondary" type="button">Export JSON</button>
        <label class="import-label secondary" for="importJsonInput">Import JSON</label>
        <input id="importJsonInput" type="file" accept="application/json,.json" hidden />
      </div>
      <p id="historyStorageStatus" class="storage-status" role="status"></p>
    </section>

    <footer>${footer}</footer>
  </main>

  <div id="settingsOverlay" class="settings-overlay" hidden>
    <section class="settings-panel" role="dialog" aria-modal="true" aria-labelledby="settingsTitle">
      <div class="settings-header">
        <div class="profile-summary">
          <span id="settingsAvatar" class="settings-avatar">🌸</span>
          <div>
            <h2 id="settingsTitle">My Profile</h2>
            <p class="muted">Emoji or profile photo</p>
          </div>
        </div>
        <button id="closeSettingsBtn" class="plain-btn" type="button" aria-label="Close settings">✕</button>
      </div>

      <div class="settings-section">
        <h3>Profile</h3>
        <div id="emojiOptions" class="emoji-options" aria-label="Choose profile emoji"></div>
        <div class="button-row">
          <label class="import-label secondary" for="profilePhotoInput">Upload photo</label>
          <input id="profilePhotoInput" type="file" accept="image/*" hidden />
          <button id="removePhotoBtn" class="secondary" type="button">Use emoji</button>
        </div>
      </div>

      <div class="settings-section theme-row">
        <span>☀ Light&nbsp;&nbsp;☾ Dark</span>
        <button id="themeSwitch" class="theme-switch" type="button" role="switch" aria-checked="false" aria-label="Dark mode">
          <span class="theme-switch-thumb"></span>
        </button>
      </div>

      <div class="settings-section">
        <h3>App colour</h3>
        <div id="appColorOptions" class="color-options" aria-label="Choose app colour"></div>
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
        <button id="updateAppBtn" class="update-btn" type="button" disabled>Update app</button>
        <p id="updateStatus" class="update-status" role="status">No update available.</p>
      </div>

      <div class="settings-section uninstall-section">
        <button id="uninstallBtn" class="uninstall-btn" type="button">Uninstall Tracker <span>›</span></button>
        <div id="uninstallHelp" class="uninstall-help" hidden>
          <p>Tracker cannot uninstall itself directly. On your Mac, open Finder → Applications → Chrome Apps, right-click Tracker, and choose the uninstall/remove option shown by Chrome.</p>
          <p>Your chosen TrackerData folder will remain safe unless you delete it yourself.</p>
        </div>
      </div>
    </section>
  </div>

  <script src="${asset("routine.js")}"></script>
  <script src="${asset("app.js")}"></script>
</body>
</html>`;
}

module.exports = { renderPage };
