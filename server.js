const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const port = Number(process.env.PORT || 8080);

const page = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="theme-color" content="#2f7d5b" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-title" content="Tracker" />
  <meta name="apple-mobile-web-app-status-bar-style" content="default" />
  <title>Tracker</title>
  <link rel="manifest" href="/manifest.webmanifest" />
  <link rel="icon" type="image/png" sizes="64x64" href="/icons/favicon.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="/icons/apple-touch-icon.png" />
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  <main class="app">
    <header>
      <p class="eyebrow" id="today"></p>
      <h1>Tracker</h1>
      <div class="progress-wrap" aria-label="Daily progress">
        <div class="progress-bar"><div id="progressFill"></div></div>
        <strong id="progressText">0 of 0 done</strong>
      </div>
      <button id="installBtn" class="install-btn" type="button" hidden>Install app</button>
      <p id="installStatus" class="install-status" hidden>✓ Tracker is already installed on this device.</p>
      <div class="app-actions">
        <button id="updateAppBtn" class="secondary" type="button">Check for update</button>
        <button id="themeBtn" class="secondary" type="button">Dark mode</button>
      </div>
      <p id="updateStatus" class="update-status" role="status"></p>
    </header>

    <section id="storageSetup" class="card storage-setup" hidden>
      <h2>Choose your Tracker data folder</h2>
      <p>Choose a folder once, for example <strong>Documents/TrackerData</strong> or a folder in iCloud Drive. Tracker will create <code>tracker-data.json</code> and a <code>backups</code> folder there automatically. Clearing browser history will not delete that folder.</p>
      <div class="button-row">
        <button id="chooseFolderBtn" type="button">Choose data folder</button>
        <button id="useBrowserStorageBtn" class="secondary" type="button">Use browser storage for now</button>
      </div>
      <p id="storageSetupNote" class="muted"></p>
    </section>

    <section class="card">
      <div class="toolbar">
        <h2>Today</h2>
        <button id="saveDayBtn" type="button">Save day</button>
      </div>
      <ul id="checklist" class="checklist"></ul>
      <p id="storageStatus" class="storage-status" role="status"></p>
    </section>

    <section class="card">
      <h2>Add an item</h2>
      <form id="addForm">
        <input id="newTitle" type="text" placeholder="e.g. Read 10 pages" required />
        <input id="newTime" type="text" placeholder="Time (optional)" />
        <textarea id="newDescription" placeholder="Description (optional)" rows="2"></textarea>
        <button type="submit">Add</button>
      </form>
    </section>

    <section class="card">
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
    </section>

    <footer>Built for DevOps practice: run it locally, containerise it with Docker, then add CI with GitHub Actions.</footer>
  </main>

  <script src="/routine.js"></script>
  <script src="/app.js"></script>
</body>
</html>`;

const staticFiles = {
  "/styles.css": ["styles.css", "text/css; charset=utf-8"],
  "/app.js": ["app.js", "text/javascript; charset=utf-8"],
  "/routine.js": ["routine.js", "text/javascript; charset=utf-8"],
  "/manifest.webmanifest": ["manifest.webmanifest", "application/manifest+json; charset=utf-8"],
  "/service-worker.js": ["service-worker.js", "text/javascript; charset=utf-8"],
  "/icons/icon-192.png": ["icons/icon-192.png", "image/png"],
  "/icons/icon-512.png": ["icons/icon-512.png", "image/png"],
  "/icons/maskable-icon-512.png": ["icons/maskable-icon-512.png", "image/png"],
  "/icons/apple-touch-icon.png": ["icons/apple-touch-icon.png", "image/png"],
  "/icons/favicon.png": ["icons/favicon.png", "image/png"]
};

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok" }));
    return;
  }

  if (req.url === "/" || req.url === "/index.html") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(page);
    return;
  }

  const file = staticFiles[req.url];
  if (file) {
    fs.readFile(path.join(__dirname, file[0]), (error, content) => {
      if (error) {
        res.writeHead(500, { "Content-Type": "text/plain" });
        res.end("Server error");
        return;
      }
      res.writeHead(200, { "Content-Type": file[1] });
      res.end(content);
    });
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("Not found");
});

if (require.main === module) {
  server.listen(port, () => {
    console.log(`Tracker running at http://localhost:${port}`);
  });
}

module.exports = server;
