
const express = require("express");
const next = require("next");
const https = require("https");
const fs = require("fs");
const path = require("path");
const os = require("os"); // Add this to get home directory

const dev = process.env.NODE_ENV !== "production";
const app = next({ dev });
const handle = app.getRequestHandler();

// Dynamically reference certs in ~/ssl folder
const homeDir = os.homedir();
const sslPath = path.join(homeDir, "ssl");
const httpsOptions = {
  key: fs.readFileSync(path.join(sslPath, "mkcert.key")),
  cert: fs.readFileSync(path.join(sslPath, "mkcert.crt")),
};

app.prepare().then(() => {
  https
    .createServer(httpsOptions, express().use((req, res) => handle(req, res)))
    .listen(3000, () => {
      console.log("🚀 Next.js is running on HTTPS at https://localhost:3000 or via your IP!");
    });
});
