/**
 * Bundles index.html, styles.css, data/*.js, calc.js, chart-engine.js, and app.js
 * into a single self-contained HTML file (Aniimo-Mechanics-Lab-Portable.html)
 * that can be shared on Discord and opened directly in any browser.
 */
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const INDEX_PATH = path.join(ROOT, "index.html");
const OUT_PATH = path.join(ROOT, "Aniimo-Mechanics-Lab-Portable.html");

function readUtf8(relPath) {
  const full = path.join(ROOT, relPath);
  if (!fs.existsSync(full)) {
    throw new Error(`Missing required asset: ${relPath}`);
  }
  return fs.readFileSync(full, "utf8");
}

function buildPortable() {
  let html = readUtf8("index.html");

  html = html.replace(
    /<link\s+rel="stylesheet"\s+href="([^"]+)"\s*\/?>/gi,
    (_, href) => {
      const css = readUtf8(href);
      return `<style>\n${css}\n</style>`;
    }
  );

  html = html.replace(
    /<script\s+src="([^"]+)"><\/script>/gi,
    (_, src) => {
      const js = readUtf8(src).replace(/<\/script>/gi, "<\\/script>");
      return `<script>\n${js}\n</script>`;
    }
  );

  fs.writeFileSync(OUT_PATH, html, "utf8");
  const sizeKb = (fs.statSync(OUT_PATH).size / 1024).toFixed(1);
  console.log(`Built ${path.basename(OUT_PATH)} (${sizeKb} KB)`);
}

buildPortable();
