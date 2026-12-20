const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const dist = path.join(root, "dist");

const page = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Everyday Life Checklist</title>
  <link rel="stylesheet" href="./styles.css" />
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

    <footer>Deployed with GitHub Actions to GitHub Pages. Your ticks are saved in this browser.</footer>
  </main>

  <script src="./routine.js"></script>
  <script src="./app.js"></script>
</body>
</html>
`;

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
fs.writeFileSync(path.join(dist, "index.html"), page);

for (const file of ["styles.css", "app.js", "routine.js"]) {
  fs.copyFileSync(path.join(root, file), path.join(dist, file));
}

console.log("Static site built in dist/");
