const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");

test("app can be installed and opens without browser address bar", () => {
  const manifest = JSON.parse(
    fs.readFileSync(path.join(root, "manifest.webmanifest"), "utf8")
  );

  assert.equal(manifest.name, "Tracker");
  assert.equal(manifest.short_name, "Tracker");
  assert.equal(manifest.display, "standalone");
  assert.equal(manifest.start_url, "./");
  assert.ok(manifest.icons.some((icon) => icon.sizes === "192x192"));
  assert.ok(manifest.icons.some((icon) => icon.sizes === "512x512"));

  for (const icon of manifest.icons) {
    assert.ok(fs.existsSync(path.join(root, icon.src)), `${icon.src} should exist`);
  }

  assert.ok(fs.existsSync(path.join(root, "service-worker.js")));
  assert.equal(manifest.prefer_related_applications, false);
  assert.ok(
    manifest.related_applications.some(
      (app) =>
        app.platform === "webapp" &&
        app.url === "https://ndyashashwini.github.io/tracker/manifest.webmanifest"
    )
  );

  const buildScript = fs.readFileSync(
    path.join(root, "page-template.js"),
    "utf8"
  );
  const appScript = fs.readFileSync(path.join(root, "app.js"), "utf8");
  assert.match(buildScript, /Tracker is already installed on this device/);
  assert.match(appScript, /getInstalledRelatedApps/);
  // Standalone detection runs inline in the template before first paint,
  // so the browser URL shows the landing page and the installed icon
  // shows the full app with no flash of personal data.
  assert.match(buildScript, /display-mode: standalone/);
  assert.match(buildScript, /navigator\.standalone/);
  assert.match(appScript, /dataset\.surface === "landing"/);
});
