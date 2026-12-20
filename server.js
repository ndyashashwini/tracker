const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const port = Number(process.env.PORT || 8080);

const { renderPage } = require("./page-template");
const page = renderPage({
  assetBase: "/",
  footer: "Built for DevOps practice: run it locally, containerise it with Docker, then add CI with GitHub Actions."
});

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
  if (new URL(req.url, "http://localhost").pathname === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok" }));
    return;
  }

  const pathname = new URL(req.url, "http://localhost").pathname;
  if (pathname === "/" || pathname === "/index.html") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(page);
    return;
  }

  const file = staticFiles[pathname];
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
