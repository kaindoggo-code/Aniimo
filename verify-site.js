#!/usr/bin/env node
/** Sanity checks for the built ./docs site. Exit code 1 when a check fails. */
const fs = require("fs");
const path = require("path");

const DOCS = path.join(__dirname, "docs");
let failed = 0;
const check = (ok, label, detail) => {
  console.log((ok ? "PASS " : "FAIL ") + label + (detail ? "  [" + detail + "]" : ""));
  if (!ok) failed++;
};

const walk = (dir, out = []) => {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    fs.statSync(p).isDirectory() ? walk(p, out) : out.push(p);
  }
  return out;
};

const textFiles = walk(DOCS).filter((p) => /\.(html|md|txt|json|js|css)$/.test(p));
const countIn = (re) => textFiles.reduce((n, p) => n + (fs.readFileSync(p, "utf8").match(re) || []).length, 0);

check(countIn(/\u2014/g) === 0, "no em dashes anywhere in docs/");
check(countIn(/file:\/\//g) === 0, "no file:// links");
check(countIn(/C:\\Users|fox_t|Desktop/g) === 0, "no local paths or Windows username");
check(countIn(/vf-[A-Za-z0-9_-]{8}/g) === 0, "no Companion box pet ids");

// lab.html inline scripts
const lab = fs.readFileSync(path.join(DOCS, "lab.html"), "utf8");
const scripts = [...lab.matchAll(/<script>\n([\s\S]*?)\n<\/script>/g)].map((m) => m[1]);
let syntaxErrors = 0;
scripts.forEach((s, i) => {
  try {
    new Function(s);
  } catch (e) {
    syntaxErrors++;
    console.log("  script " + (i + 1) + ": " + e.message);
  }
});
check(scripts.length >= 9 && syntaxErrors === 0, "lab.html inline scripts parse", scripts.length + " scripts, " + syntaxErrors + " errors");
check(!/data-src|<script src=/.test(lab), "lab.html has no external script/css dependencies");

// markdown rendering sanity
for (const f of ["mechanics.html", "icon-guide.html"]) {
  const h = fs.readFileSync(path.join(DOCS, f), "utf8");
  const ems = [...h.matchAll(/<em>([\s\S]*?)<\/em>/g)].map((m) => m[1]);
  check(!/\*\*/.test(h.replace(/<code>[\s\S]*?<\/code>/g, "")), f + " has no leftover ** markers");
  check(!/\u0001|\u0002/.test(h), f + " has no leaked placeholders");
  check(ems.every((e) => e.length < 300), f + " italics are short (no runaway emphasis)", ems.length + " spans");
}

// relative links resolve
let linkCount = 0;
const missing = [];
for (const f of ["index.html", "mechanics.html", "icon-guide.html", "lab.html", "element-chart.html", "404.html"]) {
  const h = fs.readFileSync(path.join(DOCS, f), "utf8");
  for (const m of h.matchAll(/(?:href|src)="([^"#]+)(?:#[^"]*)?"/g)) {
    const u = m[1];
    if (/^(https?:|mailto:|data:|javascript:)/.test(u)) continue;
    linkCount++;
    if (!fs.existsSync(path.join(DOCS, u))) missing.push(f + " -> " + u);
  }
}
check(missing.length === 0, "all relative links resolve", linkCount + " checked" + (missing.length ? ", missing: " + missing.join("; ") : ""));

// in-page anchors resolve on the doc pages
for (const f of ["mechanics.html", "icon-guide.html"]) {
  const h = fs.readFileSync(path.join(DOCS, f), "utf8");
  const ids = new Set([...h.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
  const bad = [...h.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]).filter((a) => !ids.has(a));
  check(bad.length === 0, f + " in-page anchors resolve", bad.length ? bad.slice(0, 3).join(", ") : "");
}

// json + llm files
try {
  const j = JSON.parse(fs.readFileSync(path.join(DOCS, "aniimo-data.json"), "utf8"));
  check(j.heldItems.length > 0 && j.pacts.length > 0 && j.skills.length > 0 && j.teamPresets.length > 0, "aniimo-data.json parses with data", Object.keys(j).length + " keys");
} catch (e) {
  check(false, "aniimo-data.json parses", e.message);
}
check(fs.readFileSync(path.join(DOCS, "llms.txt"), "utf8").startsWith("# Aniimo Research Hub"), "llms.txt has H1 header");
check(fs.existsSync(path.join(DOCS, ".nojekyll")), ".nojekyll present");
const big = walk(DOCS).filter((p) => fs.statSync(p).size > 50 * 1024 * 1024);
check(big.length === 0, "no file over 50 MB (GitHub limit is 100 MB)");

console.log(failed ? "\n" + failed + " check(s) FAILED" : "\nAll checks passed");
process.exit(failed ? 1 : 0);
