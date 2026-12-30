#!/usr/bin/env node
/**
 * Builds the public Aniimo Research Hub into ./docs (GitHub Pages friendly).
 *
 *   node build-site.js              -> public build (personal Companion box is NOT included)
 *   node build-site.js --with-box   -> also bundles data/vilefox-box.js into the lab
 *   SITE_URL=https://example.com/Aniimo node build-site.js
 *
 * Output (all static, zero dependencies):
 *   docs/index.html            landing page + "use with an LLM" section
 *   docs/lab.html              self-contained Aniimo Mechanics Lab
 *   docs/mechanics.html        ANIIMO_MECHANICS.md rendered
 *   docs/icon-guide.html       ANIIDEX_ICON_GUIDE.md rendered
 *   docs/element-chart.html    Aniimo-Element-Chart.html
 *   docs/*.pdf                 Busted Builds + Broken Teams PDFs
 *   docs/raw/*.md              sanitized markdown for LLMs
 *   docs/aniimo-data.json      structured data (held items, pacts, skills, teams ...)
 *   docs/llms.txt, llms-full.txt
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = __dirname;
const OUT = path.join(ROOT, "docs");
const SITE_URL = (process.env.SITE_URL || "https://kaindoggo-code.github.io/Aniimo").replace(/\/+$/, "");
const WITH_BOX = process.argv.includes("--with-box");
const BUILD_DATE = new Date().toISOString().slice(0, 10);

const warnings = [];
const warn = (m) => {
  warnings.push(m);
  console.warn("WARN: " + m);
};

/* ---------------------------------------------------------------- helpers */

const EM_DASH_RE = /\s*\u2014\s*/g;
const noEmDash = (s) => s.replace(EM_DASH_RE, " - ");

function read(rel) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) throw new Error("Missing required file: " + rel);
  return fs.readFileSync(full, "utf8");
}

function write(rel, content) {
  const full = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, "utf8");
}

function copy(relFrom, relTo) {
  const from = path.join(ROOT, relFrom);
  if (!fs.existsSync(from)) {
    warn("Skipped missing file: " + relFrom);
    return false;
  }
  const to = path.join(OUT, relTo);
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
  return true;
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function slug(s) {
  return String(s)
    .replace(/<[^>]+>/g, "")
    .replace(/[`*_]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/* ------------------------------------------------- local link -> site link */

const LOCAL_TARGETS = {
  "index.html": "lab.html",
  "aniimo-mechanics-lab-portable.html": "lab.html",
  "aniidex_icon_guide.md": "icon-guide.html",
  "aniimo_mechanics.md": "mechanics.html",
  "aniimo-element-chart.html": "element-chart.html",
  "aniimo-10-busted-builds-guide.pdf": "Aniimo-10-Busted-Builds-Guide.pdf",
  "aniimo-broken-teams-playbook.pdf": "Aniimo-Broken-Teams-Playbook.pdf"
};

/** Returns a safe href for a markdown link target, or null when it should become plain text. */
function mapHref(url, absolute) {
  if (/^file:\/\//i.test(url)) {
    let decoded = url;
    try {
      decoded = decodeURIComponent(url);
    } catch (e) {
      /* keep raw */
    }
    const base = decoded.split(/[\\/]/).pop().split("#")[0].toLowerCase();
    const target = LOCAL_TARGETS[base];
    if (!target) return null;
    return absolute ? SITE_URL + "/" + target : target;
  }
  return url;
}

/** Sanitizes raw markdown for LLM consumption (no local paths, no em dashes). */
function sanitizeMarkdown(md) {
  const linkRe = /\[((?:[^\[\]]|\[[^\]]*\])+)\]\(((?:[^()\s]|\([^()]*\))+)\)/g;
  md = md.replace(linkRe, (m, text, url) => {
    const href = mapHref(url, true);
    return href ? "[" + text + "](" + href + ")" : text;
  });
  md = md.replace(/<(file:\/\/[^>]+)>/g, "");
  return noEmDash(md).replace(/\r\n/g, "\n");
}

/* ------------------------------------------------------- markdown renderer */

function inline(text) {
  const stash = [];
  const keep = (html) => {
    stash.push(html);
    return "\u0001" + (stash.length - 1) + "\u0002";
  };

  text = text.replace(/`([^`]+)`/g, (m, c) => keep("<code>" + esc(c) + "</code>"));

  text = text.replace(/<(https?:\/\/[^>\s]+)>/g, (m, u) =>
    keep('<a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(u) + "</a>")
  );

  text = text.replace(/\[((?:[^\[\]]|\[[^\]]*\])+)\]\(((?:[^()\s]|\([^()]*\))+)\)/g, (m, label, url) => {
    const href = mapHref(url, false);
    const inner = inline(label);
    if (!href) return keep(inner);
    const external = /^https?:\/\//i.test(href);
    return keep(
      '<a href="' + esc(href) + '"' + (external ? ' target="_blank" rel="noopener"' : "") + ">" + inner + "</a>"
    );
  });

  text = esc(text);
  text = text.replace(/\*\*(?=\S)([\s\S]+?)(?<=\S)\*\*/g, "<strong>$1</strong>");
  text = text.replace(/(^|[\s(\[>])\*(?=[^\s*])([^*]+?)(?<=[^\s*])\*(?![*\w])/g, "$1<em>$2</em>");

  let guard = 0;
  while (/\u0001\d+\u0002/.test(text) && guard++ < 10) {
    text = text.replace(/\u0001(\d+)\u0002/g, (m, i) => stash[Number(i)]);
  }
  return text;
}

function splitRow(line, naive) {
  line = line.trim();
  if (line.startsWith("|")) line = line.slice(1);
  if (line.endsWith("|") && !line.endsWith("\\|")) line = line.slice(0, -1);
  const cells = [];
  let cur = "";
  let tick = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === "`" && !naive) tick = !tick;
    if (ch === "|" && !tick) {
      cells.push(cur.trim());
      cur = "";
    } else {
      cur += ch;
    }
  }
  cells.push(cur.trim());
  return cells;
}

const LIST_RE = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/;
const SEP_RE = /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/;

function renderList(lines) {
  const stack = [];
  let root = null;
  let last = null;
  for (const raw of lines) {
    const m = raw.match(LIST_RE);
    if (!m) {
      if (last) last.text += " " + raw.trim();
      continue;
    }
    const indent = m[1].replace(/\t/g, "    ").length;
    const type = /\d/.test(m[2]) ? "ol" : "ul";
    const item = { text: m[3], subs: [] };
    while (stack.length && stack[stack.length - 1].indent > indent) stack.pop();
    if (!stack.length) {
      if (!root) {
        root = { indent, type, items: [] };
        stack.push(root);
      } else {
        root.indent = Math.min(root.indent, indent);
        stack.push(root);
      }
    } else if (stack[stack.length - 1].indent < indent) {
      const node = { indent, type, items: [] };
      if (last) last.subs.push(node);
      else root.items.push({ text: "", subs: [node] });
      stack.push(node);
    }
    stack[stack.length - 1].items.push(item);
    last = item;
  }
  const html = (node) =>
    "<" + node.type + ">" +
    node.items
      .map((it) => {
        let t = it.text;
        let box = "";
        const cb = t.match(/^\[( |x|X)\]\s+(.*)$/);
        if (cb) {
          box = '<input type="checkbox" disabled' + (cb[1] === " " ? "" : " checked") + "> ";
          t = cb[2];
        }
        return "<li>" + box + inline(t) + it.subs.map(html).join("") + "</li>";
      })
      .join("") +
    "</" + node.type + ">";
  return root ? html(root) : "";
}

function renderMarkdown(md) {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  const toc = [];
  const usedIds = new Map();
  let para = [];
  let tableWarnings = 0;

  const flushPara = () => {
    if (para.length) {
      out.push("<p>" + inline(para.join(" ")) + "</p>");
      para = [];
    }
  };

  const uniqueId = (text) => {
    let id = slug(text) || "section";
    const n = usedIds.get(id) || 0;
    usedIds.set(id, n + 1);
    return n ? id + "-" + n : id;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (/^```/.test(line)) {
      flushPara();
      const code = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) code.push(lines[i++]);
      out.push("<pre><code>" + esc(code.join("\n")) + "</code></pre>");
      continue;
    }

    if (!line.trim()) {
      flushPara();
      continue;
    }

    if (/^\s*(---+|\*\*\*+|___+)\s*$/.test(line)) {
      flushPara();
      out.push("<hr>");
      continue;
    }

    const h = line.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/);
    if (h) {
      flushPara();
      const level = h[1].length;
      const id = uniqueId(h[2]);
      if (level === 2) toc.push({ id, text: h[2].replace(/[`*]/g, "") });
      out.push("<h" + level + ' id="' + id + '">' + inline(h[2]) + '<a class="anchor" href="#' + id + '" aria-label="Link to this section">#</a></h' + level + ">");
      continue;
    }

    if (/^\s*>/.test(line)) {
      flushPara();
      const q = [];
      while (i < lines.length && /^\s*>/.test(lines[i])) q.push(lines[i++].replace(/^\s*>\s?/, ""));
      i--;
      out.push("<blockquote><p>" + inline(q.join(" ")) + "</p></blockquote>");
      continue;
    }

    if (/^\s*\|/.test(line) && i + 1 < lines.length && SEP_RE.test(lines[i + 1])) {
      flushPara();
      const header = splitRow(line);
      const aligns = splitRow(lines[i + 1]).map((c) => (/^:-+:$/.test(c) ? "center" : /-+:$/.test(c) ? "right" : ""));
      i += 2;
      const rows = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) {
        let cells = splitRow(lines[i]);
        if (cells.length !== header.length) {
          const naive = splitRow(lines[i], true);
          if (naive.length === header.length) cells = naive;
          else tableWarnings++;
        }
        rows.push(cells);
        i++;
      }
      i--;
      const cell = (tag, c, idx) =>
        "<" + tag + (aligns[idx] ? ' style="text-align:' + aligns[idx] + '"' : "") + ">" + inline(c || "") + "</" + tag + ">";
      out.push(
        '<div class="table-wrap"><table><thead><tr>' +
          header.map((c, idx) => cell("th", c, idx)).join("") +
          "</tr></thead><tbody>" +
          rows
            .map((r) => {
              const padded = r.slice(0, header.length);
              while (padded.length < header.length) padded.push("");
              return "<tr>" + padded.map((c, idx) => cell("td", c, idx)).join("") + "</tr>";
            })
            .join("") +
          "</tbody></table></div>"
      );
      continue;
    }

    if (LIST_RE.test(line)) {
      flushPara();
      const block = [];
      while (i < lines.length) {
        const l = lines[i];
        if (LIST_RE.test(l)) {
          block.push(l);
          i++;
        } else if (/^\s{2,}\S/.test(l) && !/^\s*\|/.test(l)) {
          block.push(l);
          i++;
        } else if (!l.trim()) {
          let j = i + 1;
          while (j < lines.length && !lines[j].trim()) j++;
          if (j < lines.length && LIST_RE.test(lines[j])) i = j;
          else break;
        } else {
          break;
        }
      }
      i--;
      out.push(renderList(block));
      continue;
    }

    para.push(line.trim());
  }
  flushPara();
  if (tableWarnings) warn(tableWarnings + " table row(s) had a cell-count mismatch (padded or trimmed).");
  return { html: out.join("\n"), toc };
}

/* ------------------------------------------------------------- page chrome */

const NAV = [
  ["index.html", "Home"],
  ["lab.html", "Mechanics Lab"],
  ["mechanics.html", "Mechanics"],
  ["icon-guide.html", "Icon Guide"],
  ["element-chart.html", "Element Chart"],
  ["index.html#downloads", "PDFs"],
  ["index.html#llm", "For LLMs"]
];

function shell({ title, desc, file, body, wide }) {
  const nav = NAV.map(([href, label]) => {
    const active = href === file ? ' class="active"' : "";
    return '<a href="' + href + '"' + active + ">" + esc(label) + "</a>";
  }).join("");
  return (
    '<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    "<title>" + esc(title) + "</title>\n" +
    '<meta name="description" content="' + esc(desc) + '">\n' +
    '<meta property="og:type" content="website">\n' +
    '<meta property="og:title" content="' + esc(title) + '">\n' +
    '<meta property="og:description" content="' + esc(desc) + '">\n' +
    '<meta property="og:image" content="' + SITE_URL + '/assets/banner.jpg">\n' +
    '<meta name="twitter:card" content="summary_large_image">\n' +
    '<link rel="alternate" type="text/plain" href="llms.txt" title="llms.txt">\n' +
    '<link rel="stylesheet" href="style.css">\n' +
    "</head>\n<body" + (wide ? ' class="wide"' : "") + ">\n" +
    '<header class="topbar"><div class="topbar-inner"><a class="brand" href="index.html">Aniimo Research Hub</a><nav>' + nav + "</nav></div></header>\n" +
    body +
    '\n<footer class="footer"><p>Fan-made research for the game Aniimo. Not affiliated with the game developers. Values marked <em>unconfirmed in game</em> are modeled estimates. Site built ' + BUILD_DATE + ".</p></footer>\n" +
    '<script src="site.js"></script>\n</body>\n</html>\n'
  );
}

function docPage({ file, title, desc, md }) {
  const { html, toc } = renderMarkdown(md);
  const tocHtml = toc.length
    ? '<aside class="toc"><p class="toc-title">On this page</p><nav>' +
      toc.map((t) => '<a href="#' + t.id + '">' + esc(t.text) + "</a>").join("") +
      "</nav></aside>"
    : "";
  const body =
    '<div class="doc-layout">' + tocHtml +
    '<main class="md" id="doc">' +
    '<div class="doc-tools"><input id="doc-search" type="search" placeholder="Filter rows and bullets (try: Tempestra, Fang, Break...)" aria-label="Filter this page"><span id="doc-count" class="muted"></span></div>' +
    html +
    "</main></div>";
  write(file, shell({ title, desc, file, body, wide: true }));
}

/* ----------------------------------------------------------------- data */

function loadDb() {
  const ctx = { console };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  ["held-items", "pacts", "skills-and-roster", "mechanics", "charts", "teams"].forEach((f) => {
    vm.runInContext(read("data/" + f + ".js"), ctx, { filename: f + ".js" });
  });
  return ctx.ANIIMO_DB;
}

/* ------------------------------------------------------------------ lab */

const BOX_STUB =
  '(function (global) { const DB = (global.ANIIMO_DB = global.ANIIMO_DB || {}); DB.roster = DB.roster || []; DB.vilefoxBox = []; })(typeof window !== "undefined" ? window : globalThis);';

function buildLab() {
  let html = read("index.html");
  html = html.replace(/<link\s+rel="stylesheet"\s+href="([^"]+)"\s*\/?>/gi, (m, href) => "<style>\n" + read(href) + "\n</style>");
  html = html.replace(/<script\s+src="([^"]+)"><\/script>/gi, (m, src) => {
    let js = src === "data/vilefox-box.js" && !WITH_BOX ? BOX_STUB : read(src);
    js = js.replace(/<\/script>/gi, "<\\/script>");
    return "<script>\n" + js + "\n</script>";
  });

  if (!WITH_BOX) {
    const before = html;
    html = html.replace(
      /<optgroup label="Vilefox Synced Box[^"]*">\$\{synced\.map\(opt\)\.join\(""\)\}<\/optgroup>/,
      '${synced.length ? `<optgroup label="Synced Box (Aniimo Companion)">${synced.map(opt).join("")}</optgroup>` : ""}'
    );
    if (html === before) warn("Could not hide the empty synced-box optgroup in lab.html (cosmetic only).");
  }

  html = noEmDash(html);
  write("lab.html", html);
  return Buffer.byteLength(html);
}

/* -------------------------------------------------------------- landing */

function landing(db, sizes) {
  const stats = [
    [db.heldItems.length, "held items documented"],
    [db.pacts.length + " / " + db.pactRules.totalFamilies, "pact families written up"],
    [db.skills.length, "skills with Might and EP data"],
    [db.capsTable.length, "caps and breakpoints"],
    [db.hiddenTerms.length, "hidden terms"],
    [db.teamPresets.length + db.eggHeistPresets.length, "team and Egg Heist presets"]
  ];

  const prompt =
    "You are helping me with the game Aniimo. Before answering, read this reference: " + SITE_URL + "/llms-full.txt\n" +
    "Rules: use its formulas and caps for damage math, treat anything marked 'unconfirmed in game' as an estimate, " +
    "and say when something is not covered by the reference. Structured data (held items, pacts, skills, teams) is at " +
    SITE_URL + "/aniimo-data.json.";

  const card = (href, tag, title, text, extra) =>
    '<a class="card" href="' + href + '"' + (extra || "") + '><span class="tag">' + esc(tag) + "</span><h3>" + esc(title) + "</h3><p>" + esc(text) + "</p></a>";

  const body = `
<main class="home">
  <section class="hero">
    <div class="hero-text">
      <p class="eyebrow">Season 2 &middot; Echoes of the Singing Sea</p>
      <h1>Aniimo Research Hub</h1>
      <p class="lead">Hidden damage mechanics, held items and pacts, busted team builds, Egg Heist rules, and a damage lab you can run in your browser. Fan research by Vilefox, written to be read by people and by LLMs.</p>
      <div class="cta">
        <a class="btn primary" href="lab.html">Open the Mechanics Lab</a>
        <a class="btn" href="mechanics.html">Read the Mechanics</a>
        <a class="btn ghost" href="#llm">Use with an LLM</a>
      </div>
    </div>
  </section>

  <section class="stats" aria-label="Contents at a glance">
    ${stats.map((s) => '<div class="stat"><strong>' + esc(s[0]) + "</strong><span>" + esc(s[1]) + "</span></div>").join("")}
  </section>

  <section>
    <h2>Start here</h2>
    <div class="cards">
      ${card("lab.html", "Interactive", "Aniimo Mechanics Lab", "Damage calculator and build comparator with held items, pacts, caps tables, and team presets. Runs fully in your browser (" + Math.round(sizes.lab / 1024) + " KB, no install).")}
      ${card("mechanics.html", "Reference", "Mechanics Compendium", "Hidden terms, role scaling rules, caps and breakpoints, Egg Heist rules, patch notes, and the build writeups. Filterable.")}
      ${card("icon-guide.html", "Reference", "Portrait and Held Item Icon Guide", "Identify Aniimo by their box portraits and decode the purple pact badges in the held item bag.")}
      ${card("element-chart.html", "Tool", "Element Chart", "Type matchup chart for quick lookups.")}
    </div>
  </section>

  <section id="downloads">
    <h2>Guides (PDF)</h2>
    <div class="cards">
      <a class="card card-art" href="Aniimo-10-Busted-Builds-Guide.pdf">
        ${sizes.banner ? '<img src="assets/banner.jpg" alt="10 Busted Builds, Broken Teams, Broken Metas" loading="lazy">' : ""}
        <span class="tag">PDF &middot; ${Math.round(sizes.bustedPdf / 1024)} KB</span>
        <h3>10 Busted Builds</h3>
        <p>Ten team builds with schemas to recreate them and a step by step battle flow for each.</p>
      </a>
      ${card("Aniimo-Broken-Teams-Playbook.pdf", "PDF \u00b7 " + Math.round(sizes.teamsPdf / 1024) + " KB", "Broken Teams Playbook", "Earlier playbook of strong team combinations and why they work.")}
    </div>
  </section>

  <section id="llm">
    <h2>Use this with another LLM</h2>
    <p>Everything here is plain text on purpose. Pick the option that fits the chat tool you are using.</p>
    <div class="llm-grid">
      <div class="panel">
        <h3>1. Paste a prompt (tools that can open links)</h3>
        <pre id="prompt-box">${esc(prompt)}</pre>
        <button class="btn small" data-copy="prompt-box">Copy prompt</button>
      </div>
      <div class="panel">
        <h3>2. Upload files (tools that cannot browse)</h3>
        <ul class="files">
          <li><a href="llms-full.txt">llms-full.txt</a> <span class="muted">everything in one text file (${Math.round(sizes.full / 1024)} KB)</span></li>
          <li><a href="raw/ANIIMO_MECHANICS.md">raw/ANIIMO_MECHANICS.md</a> <span class="muted">mechanics compendium</span></li>
          <li><a href="raw/ANIIDEX_ICON_GUIDE.md">raw/ANIIDEX_ICON_GUIDE.md</a> <span class="muted">portrait and icon guide</span></li>
          <li><a href="aniimo-data.json">aniimo-data.json</a> <span class="muted">structured data (${Math.round(sizes.json / 1024)} KB)</span></li>
          <li><a href="llms.txt">llms.txt</a> <span class="muted">index for crawlers and agents</span></li>
        </ul>
      </div>
    </div>
    <p class="muted">Tip: ask the model to quote the section it used. If it cannot find a rule in these files, treat its answer as a guess.</p>
  </section>

  <section class="notes">
    <h2>About the numbers</h2>
    <ul>
      <li>Rules and values tagged <em>unconfirmed in game</em> are modeled from live tests and community data, not confirmed by the developers.</li>
      <li>Creature and item reference data is cross-checked against the community databases <a href="https://aniidex.com/aniimo/" target="_blank" rel="noopener">aniidex.com</a> and <a href="https://aniimotools.dev/creatures/" target="_blank" rel="noopener">aniimotools.dev</a>.</li>
      <li>This is an unofficial fan project and is not affiliated with the Aniimo developers or publisher.</li>
    </ul>
  </section>
</main>`;

  write(
    "index.html",
    shell({
      title: "Aniimo Research Hub: mechanics, builds, and damage lab",
      desc: "Fan research for Aniimo Season 2: hidden damage mechanics, held items and pacts, busted team builds, Egg Heist rules, and an in-browser damage lab. LLM friendly.",
      file: "index.html",
      body
    })
  );
}

/* ------------------------------------------------------------- text files */

function buildLlmFiles(mechanicsMd, iconMd) {
  const link = (p) => SITE_URL + "/" + p;
  const txt = `# Aniimo Research Hub

> Fan-made research on the game Aniimo (Season 2, Echoes of the Singing Sea): hidden damage mechanics and role scaling, held items and pacts, team builds, Egg Heist rules, and patch notes. Anything marked "unconfirmed in game" is a modeled estimate. Not affiliated with the developers.

## Core documents
- [Mechanics compendium (markdown)](${link("raw/ANIIMO_MECHANICS.md")}): hidden terms, damage formulas, caps and breakpoints, Egg Heist rules, build writeups, patch notes
- [Portrait and held item icon guide (markdown)](${link("raw/ANIIDEX_ICON_GUIDE.md")}): identify Aniimo from box portraits, decode pact badges, full Aniidex directory
- [Structured data (JSON)](${link("aniimo-data.json")}): held items, pacts, skills, caps table, hidden terms, formulas, team units, team presets, Egg Heist presets

## Everything in one file
- [llms-full.txt](${link("llms-full.txt")}): mechanics compendium followed by the icon guide

## For humans
- [Mechanics Lab (interactive calculator)](${link("lab.html")})
- [Mechanics compendium (web)](${link("mechanics.html")})
- [Icon guide (web)](${link("icon-guide.html")})
- [Element chart](${link("element-chart.html")})

## Optional
- [10 Busted Builds guide (PDF)](${link("Aniimo-10-Busted-Builds-Guide.pdf")})
- [Broken Teams playbook (PDF)](${link("Aniimo-Broken-Teams-Playbook.pdf")})
`;
  write("llms.txt", txt);

  const full =
    "# Aniimo Research Hub: full text\n\n" +
    "Source: " + SITE_URL + "/ (built " + BUILD_DATE + "). Fan research, unofficial. Values marked \"unconfirmed in game\" are estimates.\n\n" +
    "=====\n\n" +
    sanitizeMarkdown(mechanicsMd) +
    "\n\n=====\n\n" +
    sanitizeMarkdown(iconMd) +
    "\n";
  write("llms-full.txt", full);
  return Buffer.byteLength(full);
}

/* ------------------------------------------------------------------- css/js */

const CSS = `:root{--bg:#0b0a14;--bg2:#121022;--panel:#16132b;--line:#2b2750;--text:#e8e6f5;--muted:#9a96b8;--purple:#a855f7;--cyan:#22d3ee;--gold:#fbbf24;--radius:14px}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;background:radial-gradient(1200px 600px at 80% -10%,#2a1457 0%,transparent 60%),radial-gradient(900px 500px at -10% 10%,#0e2a45 0%,transparent 55%),var(--bg);color:var(--text);font:16px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
a{color:var(--cyan);text-decoration:none}a:hover{text-decoration:underline}
code{background:#1d1938;border:1px solid var(--line);border-radius:6px;padding:.05em .35em;font-size:.88em;color:#f3e8ff}
pre{background:#0f0d20;border:1px solid var(--line);border-radius:10px;padding:14px;overflow:auto;white-space:pre-wrap}
pre code{background:none;border:0;padding:0}
.muted{color:var(--muted);font-size:.92em}
.topbar{position:sticky;top:0;z-index:20;background:rgba(11,10,20,.85);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
.topbar-inner{max-width:1200px;margin:0 auto;padding:10px 20px;display:flex;gap:18px;align-items:center;flex-wrap:wrap}
.brand{font-weight:800;letter-spacing:.2px;color:#fff;background:linear-gradient(90deg,var(--gold),var(--purple),var(--cyan));-webkit-background-clip:text;background-clip:text;color:transparent}
.topbar nav{display:flex;gap:4px;flex-wrap:wrap}
.topbar nav a{color:var(--muted);padding:6px 10px;border-radius:8px;font-size:.93rem}
.topbar nav a:hover,.topbar nav a.active{color:#fff;background:var(--panel);text-decoration:none}
.home{max-width:1100px;margin:0 auto;padding:30px 20px 10px}
.hero{padding:34px 0 10px}
.eyebrow{color:var(--gold);text-transform:uppercase;letter-spacing:.14em;font-size:.78rem;font-weight:700;margin:0 0 8px}
h1{font-size:clamp(2rem,5vw,3.4rem);line-height:1.1;margin:.1em 0 .3em;background:linear-gradient(90deg,#fff,#d8b4fe 55%,#67e8f9);-webkit-background-clip:text;background-clip:text;color:transparent}
.lead{font-size:1.15rem;max-width:760px;color:#cfcbe8}
.cta{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}
.btn{display:inline-block;border:1px solid var(--line);background:var(--panel);color:var(--text);padding:10px 16px;border-radius:10px;font-weight:600;cursor:pointer;font-size:.95rem}
.btn:hover{border-color:var(--purple);text-decoration:none}
.btn.primary{background:linear-gradient(90deg,#7c3aed,#06b6d4);border-color:transparent;color:#fff}
.btn.ghost{background:transparent}.btn.small{padding:6px 12px;font-size:.85rem}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:26px 0}
.stat{background:var(--panel);border:1px solid var(--line);border-radius:var(--radius);padding:14px}
.stat strong{display:block;font-size:1.7rem;color:var(--gold)}.stat span{color:var(--muted);font-size:.88rem}
h2{font-size:1.5rem;margin:34px 0 12px}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:14px}
.card{display:block;background:var(--panel);border:1px solid var(--line);border-radius:var(--radius);padding:16px;color:var(--text);transition:transform .15s,border-color .15s}
.card:hover{transform:translateY(-3px);border-color:var(--purple);text-decoration:none}
.card h3{margin:.35em 0 .3em}.card p{margin:0;color:var(--muted);font-size:.95rem}
.card img{width:100%;border-radius:10px;margin-bottom:8px;display:block}
.tag{font-size:.72rem;text-transform:uppercase;letter-spacing:.1em;color:var(--cyan);font-weight:700}
.llm-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:14px}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:var(--radius);padding:16px}
.panel h3{margin-top:0}.files{padding-left:18px}.files li{margin:6px 0}
.notes ul{color:#cfcbe8}
.footer{max-width:1100px;margin:30px auto 0;padding:22px 20px 40px;color:var(--muted);font-size:.88rem;border-top:1px solid var(--line)}
.doc-layout{max-width:1300px;margin:0 auto;padding:20px;display:grid;grid-template-columns:240px minmax(0,1fr);gap:28px}
.toc{position:sticky;top:64px;align-self:start;max-height:calc(100vh - 84px);overflow:auto;border-right:1px solid var(--line);padding-right:12px}
.toc-title{margin:0 0 6px;color:var(--gold);font-weight:700;font-size:.8rem;text-transform:uppercase;letter-spacing:.1em}
.toc nav{display:flex;flex-direction:column}.toc a{color:var(--muted);padding:5px 6px;border-radius:6px;font-size:.88rem}
.toc a:hover{color:#fff;background:var(--panel);text-decoration:none}
.md h1{font-size:2rem}.md h2{margin-top:2.2rem;border-bottom:1px solid var(--line);padding-bottom:6px}
.md h3{margin-top:1.6rem;color:#e9d5ff}
.md .anchor{opacity:0;margin-left:8px;color:var(--muted);font-weight:400}.md h1:hover .anchor,.md h2:hover .anchor,.md h3:hover .anchor,.md h4:hover .anchor{opacity:1}
.md blockquote{margin:14px 0;padding:6px 16px;border-left:4px solid var(--purple);background:var(--bg2);border-radius:0 10px 10px 0;color:#cfcbe8}
.md hr{border:0;border-top:1px solid var(--line);margin:26px 0}
.table-wrap{overflow-x:auto;margin:14px 0;border:1px solid var(--line);border-radius:10px}
table{border-collapse:collapse;width:100%;font-size:.88rem}
th,td{padding:8px 10px;border-bottom:1px solid var(--line);vertical-align:top;text-align:left}
th{background:#1c1840;color:#e9d5ff;position:sticky;top:0;white-space:nowrap}
tbody tr:nth-child(even){background:rgba(255,255,255,.02)}tbody tr:hover{background:rgba(168,85,247,.09)}
.doc-tools{display:flex;gap:12px;align-items:center;margin-bottom:14px;position:sticky;top:56px;z-index:5;padding:8px 0;background:linear-gradient(var(--bg) 70%,transparent)}
#doc-search{flex:1;max-width:520px;padding:10px 14px;border-radius:10px;border:1px solid var(--line);background:var(--panel);color:var(--text);font-size:.95rem}
#doc-search:focus{outline:2px solid var(--purple)}
.md li{margin:3px 0}.hidden-by-filter{display:none!important}
@media (max-width:900px){.doc-layout{grid-template-columns:1fr}.toc{position:static;max-height:none;border-right:0;border-bottom:1px solid var(--line);padding:0 0 10px}}
`;

const JS = `(function(){
  var input=document.getElementById('doc-search');
  if(input){
    var root=document.getElementById('doc'),count=document.getElementById('doc-count');
    var items=root.querySelectorAll('tbody tr, li');
    input.addEventListener('input',function(){
      var q=input.value.trim().toLowerCase(),shown=0,total=0;
      items.forEach(function(el){
        total++;
        var hit=!q||el.textContent.toLowerCase().indexOf(q)!==-1;
        el.classList.toggle('hidden-by-filter',!hit);
        if(hit)shown++;
      });
      count.textContent=q?(shown+' of '+total+' rows and bullets match'):'';
    });
  }
  document.querySelectorAll('[data-copy]').forEach(function(btn){
    btn.addEventListener('click',function(){
      var el=document.getElementById(btn.getAttribute('data-copy'));
      var text=el.textContent;
      var done=function(){var old=btn.textContent;btn.textContent='Copied';setTimeout(function(){btn.textContent=old;},1500);};
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done);}
      else{var r=document.createRange();r.selectNodeContents(el);var s=window.getSelection();s.removeAllRanges();s.addRange(r);document.execCommand('copy');done();}
    });
  });
})();
`;

/* -------------------------------------------------------------------- main */

function main() {
  if (fs.existsSync(OUT)) {
    if (!fs.existsSync(path.join(OUT, ".nojekyll"))) {
      throw new Error("Refusing to overwrite docs/: it was not created by build-site.js (no .nojekyll marker).");
    }
    fs.rmSync(OUT, { recursive: true, force: true });
  }
  fs.mkdirSync(OUT, { recursive: true });
  write(".nojekyll", "");

  const db = loadDb();
  const json = noEmDash(
    JSON.stringify(
      {
        _about: "Aniimo Research Hub structured data. Fan research; values tagged 'unconfirmed in game' are estimates.",
        _built: BUILD_DATE,
        _source: SITE_URL + "/",
        ...db
      },
      null,
      1
    )
  );
  write("aniimo-data.json", json);

  const labBytes = buildLab();

  const mechanicsMd = read("ANIIMO_MECHANICS.md");
  const iconMd = read("ANIIDEX_ICON_GUIDE.md");
  docPage({
    file: "mechanics.html",
    title: "Aniimo Mechanics Compendium: hidden terms, caps, builds",
    desc: "Hidden terms, role scaling exceptions, caps and breakpoints, Egg Heist rules, patch notes, and busted build writeups for Aniimo Season 2.",
    md: noEmDash(mechanicsMd)
  });
  docPage({
    file: "icon-guide.html",
    title: "Aniimo Portrait and Held Item Icon Guide",
    desc: "Identify Aniimo from box portraits, decode held item pact badges, and browse the full Aniidex directory.",
    md: noEmDash(iconMd)
  });

  write("raw/ANIIMO_MECHANICS.md", sanitizeMarkdown(mechanicsMd));
  write("raw/ANIIDEX_ICON_GUIDE.md", sanitizeMarkdown(iconMd));
  const fullBytes = buildLlmFiles(mechanicsMd, iconMd);

  // Element chart (self-contained page copy)
  if (fs.existsSync(path.join(ROOT, "Aniimo-Element-Chart.html"))) {
    write("element-chart.html", noEmDash(read("Aniimo-Element-Chart.html")));
  } else {
    warn("Aniimo-Element-Chart.html missing, element-chart.html not built.");
  }

  const bustedOk = copy("Aniimo-10-Busted-Builds-Guide.pdf", "Aniimo-10-Busted-Builds-Guide.pdf");
  const teamsOk = copy("Aniimo-Broken-Teams-Playbook.pdf", "Aniimo-Broken-Teams-Playbook.pdf");
  const bannerOk = copy("site-assets/busted-builds-banner.jpg", "assets/banner.jpg");

  landing(db, {
    lab: labBytes,
    full: fullBytes,
    json: Buffer.byteLength(json),
    bustedPdf: bustedOk ? fs.statSync(path.join(OUT, "Aniimo-10-Busted-Builds-Guide.pdf")).size : 0,
    teamsPdf: teamsOk ? fs.statSync(path.join(OUT, "Aniimo-Broken-Teams-Playbook.pdf")).size : 0,
    banner: bannerOk
  });

  write("style.css", CSS);
  write("site.js", JS);
  write(
    "404.html",
    shell({
      title: "Page not found | Aniimo Research Hub",
      desc: "Page not found.",
      file: "",
      body: '<main class="home"><h1>Page not found</h1><p class="lead">That page does not exist. <a href="index.html">Back to the hub</a>.</p></main>'
    })
  );

  const files = [];
  (function walk(dir) {
    for (const f of fs.readdirSync(dir)) {
      const p = path.join(dir, f);
      if (fs.statSync(p).isDirectory()) walk(p);
      else files.push([path.relative(OUT, p).replace(/\\/g, "/"), fs.statSync(p).size]);
    }
  })(OUT);
  console.log("Built docs/ (" + files.length + " files, box " + (WITH_BOX ? "INCLUDED" : "excluded") + ", SITE_URL " + SITE_URL + ")");
  files.forEach(([n, s]) => console.log("  " + n.padEnd(42) + (s / 1024).toFixed(1).padStart(9) + " KB"));
  if (warnings.length) console.log(warnings.length + " warning(s) above.");
}

main();
