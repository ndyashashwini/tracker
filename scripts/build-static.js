const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const dist = path.join(root, "dist");

const { renderPage } = require("../page-template");
const page = renderPage({
  assetBase: "./",
  footer: "Deployed with GitHub Actions to GitHub Pages. Your personal data stays in your chosen data folder or browser storage."
});

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
fs.writeFileSync(path.join(dist, "index.html"), page);

for (const file of [
  "styles.css",
  "app.js",
  "routine.js",
  "manifest.webmanifest",
  "service-worker.js"
]) {
  fs.copyFileSync(path.join(root, file), path.join(dist, file));
}

fs.cpSync(path.join(root, "icons"), path.join(dist, "icons"), { recursive: true });

console.log("Static site built in dist/");
