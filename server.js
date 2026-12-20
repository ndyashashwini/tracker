const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const port = Number(process.env.PORT || 8080);

const page = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Everyday Life Checklist</title>
  <link rel="stylesheet" href="/styles.css" />
</head>
<body>
  <main class="app">
    <header>
      <p class="eyebrow" id="today"></p>
      <h1>Everyday Life Checklist</h1>
      <p class="subtitle">Morning class, cooking before 11, practice, workout, evening discussion, dinner after class.</p>
      <div class="progress-wrap" aria-label="Daily progress">
        <div class="progress-bar"><div id="progressFill"></div></div>
        <strong id="progressText">0 of 0 done</strong>
      </div>
    </header>

    <section class="card">
      <div class="toolbar">
        <h2>Today</h2>
        <button id="resetBtn" type="button">Reset today</button>
      </div>
      <ul id="checklist" class="checklist"></ul>
    </section>

    <section class="card">
      <h2>Add an item</h2>
      <form id="addForm">
        <input id="newTitle" type="text" placeholder="e.g. Read 10 pages" required />
        <input id="newTime" type="text" placeholder="Time (optional)" />
        <button type="submit">Add</button>
      </form>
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
  "/routine.js": ["routine.js", "text/javascript; charset=utf-8"]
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
    console.log(`Everyday Life Checklist running at http://localhost:${port}`);
  });
}

module.exports = server;
