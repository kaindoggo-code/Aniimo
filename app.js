(function () {
  const STORAGE_KEY = "aniimo_lab_v1";
  const DB = window.ANIIMO_DB || {};
  const CALC = window.ANIIMO_CALC;
  const CHARTS = window.ANIIMO_CHARTS;

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function getBucketBadgeClass(bucket) {
    const b = String(bucket || "").toLowerCase();
    if (b.includes("multiplicative") || b.includes("hidden")) return "badge-multiplicative";
    if (b.includes("crit")) return "badge-crit";
    if (b.includes("cdr")) return "badge-cdr";
    if (b.includes("break")) return "badge-break";
    if (b.includes("defensive")) return "badge-defensive";
    if (b.includes("elemental") || b.includes("summon")) return "badge-sky";
    return "badge-additive";
  }

  function defaultBuildState(presetId, itemId) {
    const preset = (DB.roster || []).find((r) => r.id === presetId) || DB.roster[0];
    return {
      rosterId: preset.id,
      role: preset.role,
      level: preset.level,
      baseAtk: preset.baseAtk,
      baseBreak: preset.baseBreak,
      baseRegen: preset.baseRegen || 680,
      atkPot: preset.atkPot,
      regenPot: preset.regenPot,
      breakPot: preset.breakPot,
      pdefPot: preset.pdefPot,
      mdefPot: preset.mdefPot,
      itemId: itemId || preset.defaultItemId,
      enhanceLevel: 15,
      currentEp: 100,
      targetHpPct: 100,
      hpLost: 7500,
      defStat: 375,
      activeClones: 3,
      critStacks: 6,
      luckStacks: 5,
      skillMight: 60,
      targetDef: 200,
      teamAmpPct: 20,
      traitSkillBoostPct: 0,
      resShredPct: 0,
      rvParkActive: true,
      hasStab: true,
      elementMult: 1.6,
      targetBroken: false,
      counterMarkActive: false,
      baseCritRatePct: 15,
      baseCritDmgBonusPct: 0
    };
  }

  function loadUserState() {
    const defaults = {
      customItems: [],
      customPacts: [],
      customSkills: [],
      customCharts: [],
      customToTest: [],
      toTestDone: {},
      toTestNotes: {},
      researchNotes: [
        {
          id: "seed-note-1",
          date: "2026-12-09",
          title: "Nova Umbral Breakpoint Audit",
          body: "Umbral Glynsera (18 ATK / 15 REGEN) hits 17 REGEN w/ Spirited Feather +10 (20% CDR), and Umbral Thunderstorm Sherro (15 ATK / 18 REGEN) hits 17 ATK w/ Ferocious Fang +10 (+40% total Amp)."
        },
        {
          id: "seed-note-2",
          date: "2026-12-09",
          title: "RO-Style Hidden Terms Confirmed",
          body: "Standard Supports use 7 × min(Level,60) + 0.3 × ATK, or ATK if higher (unconfirmed in game)*; Somniwing & Flamerion follow the same rule; Tromber/Luminelle/Eklue/Melloblum/Panpiota scale off ATK when it exceeds the level-based floor; RES shred folds into Elemental Type mult."
        },
        {
          id: "seed-note-3",
          date: "2026-12-10",
          title: "Anti-Meta: Glynsera + Omenbone Flute > Ferocious Fang",
          body: "At 80% HP, Umbral Glynsera w/ Omenbone Flute +15 hits 2020.2 (+35.8% over Ferocious Fang 1487.7, and beats 1-HP Supreme Elixir 1889.0). With Sugartini (+56% Ice) + Glacy (+15% Team Amp), hit output reaches 3489.2 (+134.5%)."
        },
        {
          id: "seed-note-4",
          date: "2026-12-10",
          title: "Anti-Meta: Standard Support Opener (Bypassing Level-Scaled ATK)",
          body: "Standard Supports use 7 × min(Level,60) + 0.3 × ATK, or ATK if higher (unconfirmed in game)*. EffATK varies by ATK investment. Supreme Elixir (717.6) and Ferocious Fang (+0.7 ATK/lvl) scale with the new formula. Vanguard's Whistle +15 (>90% HP Guaranteed Crit + 30% Final DMG) hits 1518.6 (+111.6%) and Omenbone Flute hits 1381.3 (+92.5%)."
        },
        {
          id: "seed-note-5",
          date: "2026-12-10",
          title: "Anti-Meta: Somniwing REGEN Scaling vs Tag Hijacks",
          body: "Somniwing + Spirited Feather +15 boosts EffATK 960 -> 1005.5 + 20% CDR (while Omenbone Flute hits 2132.5). Also: Gachapus Bubble Barrage (140 Might) & Overcharged Jaguaraun Thunder Rush Claw count as Basic Attack Damage -> Fission Needles (+50% 2x) applies!"
        },
        {
          id: "seed-note-6",
          date: "2026-12-11",
          title: "Live Video Confirmed: Gachapus Bubble Barrage + Fission Needles",
          body: "Verified in gahapustest.mp4 vs Lv.64 Tressix: Bubble Barrage triggers Fission Needles 2x procs (620 -> 1240 / 1860 crit, 1002 -> 2003 / 3004 crit, 1416 -> 2832 broken) and refills EP orbs (4 -> 7) mid-channel without contracting the item. Rigged Draw is locked out while channeling Bubble Barrage; Jaguaraun Overcharged Thunder Rush Claw remains unverified live."
        },
        {
          id: "seed-note-7",
          date: "2026-12-11",
          title: "Season 2 (Echoes of the Singing Sea): 17 Species & 55 Skills Live",
          body: "AniimoTools (/db/skills/ & /creatures/) confirmed 69 S2 forms = 17 new species + regional/Prismana variants (55 unique skills). Key loops: Tempestra (fixed 20% Crit Rate + 2s Time Stop / Break-timer pause + 35% True DMG), Malevsera 10% self-HP drain feeding Conchkid Victory Cry + Wavwal Cold Current (+36% EP & +42% shielded Ice), Tempelody Tidal Echo (+43.2 EP/cast), and Jargoyle/Stashix alternating-skill factory."
        }
      ],
      buildA: defaultBuildState("umbral-glynsera", "ferocious-fang"),
      buildB: defaultBuildState("umbral-glynsera", "explosive-gloves"),
      teamMode: "overworld",
      biniTier: "epic",
      teamSetup: clone((DB.teamPresets && DB.teamPresets[0]) || { id: "team-nova-umbrals", activeSlot: 0, slots: [] })
    };

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      let notes = Array.isArray(parsed.researchNotes) ? parsed.researchNotes : defaults.researchNotes;
      const existingIds = new Set(notes.map((n) => n.id));
      for (const seed of defaults.researchNotes) {
        if (!existingIds.has(seed.id)) notes = [...notes, seed];
      }
      return {
        customItems: Array.isArray(parsed.customItems) ? parsed.customItems : [],
        customPacts: Array.isArray(parsed.customPacts) ? parsed.customPacts : [],
        customSkills: Array.isArray(parsed.customSkills) ? parsed.customSkills : [],
        customCharts: Array.isArray(parsed.customCharts) ? parsed.customCharts : [],
        customToTest: Array.isArray(parsed.customToTest) ? parsed.customToTest : [],
        toTestDone: parsed.toTestDone && typeof parsed.toTestDone === "object" ? parsed.toTestDone : {},
        toTestNotes: parsed.toTestNotes && typeof parsed.toTestNotes === "object" ? parsed.toTestNotes : {},
        researchNotes: notes,
        buildA: Object.assign(defaults.buildA, parsed.buildA || {}),
        buildB: Object.assign(defaults.buildB, parsed.buildB || {}),
        teamMode: parsed.teamMode === "egg-heist" ? "egg-heist" : "overworld",
        biniTier: parsed.biniTier === "legendary" ? "legendary" : "epic",
        teamSetup: parsed.teamSetup && Array.isArray(parsed.teamSetup.slots) && parsed.teamSetup.slots.length === 4 ? parsed.teamSetup : defaults.teamSetup
      };
    } catch {
      return defaults;
    }
  }

  let userState = loadUserState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userState));
    } catch {
      // Ignore storage quota issues cleanly
    }
  }

  function getAllItems() {
    return [...(DB.heldItems || []), ...userState.customItems];
  }

  function getAllPacts() {
    return [...(DB.pacts || []), ...userState.customPacts];
  }

  function getAllSkills() {
    return [...(DB.skills || []), ...userState.customSkills];
  }

  function getAllCharts() {
    return [...(DB.chartPresets || []), ...userState.customCharts];
  }

  function getAllToTest() {
    return [...(DB.toTest || []), ...(userState.customToTest || [])];
  }

  // =========================================================
  // TAB NAVIGATION
  // =========================================================
  function initTabs() {
    const buttons = document.querySelectorAll(".tab-btn");
    const panels = document.querySelectorAll(".tab-panel");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tab;
        buttons.forEach((b) => b.classList.toggle("active", b === btn));
        panels.forEach((p) => p.classList.toggle("active", p.id === `tab-${target}`));
        if (target === "charts") drawStudioChart();
        if (target === "compare") renderComparator();
        if (target === "teams") renderTeamBuilder();
      });
    });
  }

  // =========================================================
  // TAB 1: CUSTOM CHARTS STUDIO
  // =========================================================
  let activeChartSpec = clone(getAllCharts()[0]);
  let activeChartId = activeChartSpec.id;

  function renderChartPresetPills() {
    const wrap = document.getElementById("chart-preset-pills");
    const charts = getAllCharts();
    wrap.innerHTML = charts
      .map(
        (c) =>
          `<button class="pill ${c.id === activeChartId ? "active" : ""}" data-chart-id="${escapeHtml(
            c.id
          )}">${escapeHtml(c.title.length > 34 ? c.title.slice(0, 32) + "..." : c.title)}</button>`
      )
      .join("");

    wrap.querySelectorAll(".pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        const found = getAllCharts().find((c) => c.id === pill.dataset.chartId);
        if (!found) return;
        activeChartId = found.id;
        activeChartSpec = clone(found);
        syncEditorFromSpec();
        const rowsEl = document.getElementById("chart-rows-editor");
        if (rowsEl) rowsEl.scrollTop = 0;
        renderChartPresetPills();
        drawStudioChart();
      });
    });
  }

  function syncEditorFromSpec() {
    document.getElementById("chart-title-input").value = activeChartSpec.title || "";
    document.getElementById("chart-subtitle-input").value = activeChartSpec.subtitle || "";
    document.getElementById("chart-type-select").value = activeChartSpec.type || "horizontalBar";
    document.getElementById("chart-unit-input").value = activeChartSpec.unit ?? "";
    document.getElementById("chart-sort-select").value = activeChartSpec.sort || "none";

    const hasRows = Array.isArray(activeChartSpec.rows);
    document.getElementById("chart-rows-section").style.display = hasRows ? "block" : "none";
    document.getElementById("chart-series-notice").style.display = hasRows ? "none" : "block";
    if (hasRows) renderChartRowsEditor();
  }

  function renderChartRowsEditor() {
    const container = document.getElementById("chart-rows-editor");
    const bucketOptions = Object.keys(DB.bucketColors || { Additive: "#f59e0b" });
    const rows = activeChartSpec.rows || [];

    container.innerHTML = rows
      .map(
        (r, idx) => `
      <div class="row-item" data-row-idx="${idx}">
        <input class="input row-label" type="text" aria-label="Row ${idx + 1} Label" value="${escapeHtml(r.label)}" placeholder="Label" />
        <input class="input row-val" type="number" step="0.1" aria-label="Row ${idx + 1} Value" value="${escapeHtml(r.value)}" placeholder="Value" />
        <select class="select row-bucket" aria-label="Row ${idx + 1} Bucket">
          ${bucketOptions
            .map((b) => `<option value="${escapeHtml(b)}" ${r.bucket === b ? "selected" : ""}>${escapeHtml(b)}</option>`)
            .join("")}
        </select>
        <input class="input row-note" type="text" aria-label="Row ${idx + 1} Note" value="${escapeHtml(r.note || "")}" placeholder="Note" />
        <button type="button" class="btn btn-sm btn-danger row-del" aria-label="Remove row ${idx + 1}" title="Remove row">&times;</button>
      </div>`
      )
      .join("");

    container.querySelectorAll(".row-item").forEach((el) => {
      const idx = Number(el.dataset.rowIdx);
      el.querySelector(".row-label").addEventListener("input", (e) => {
        activeChartSpec.rows[idx].label = e.target.value;
        drawStudioChart();
      });
      el.querySelector(".row-val").addEventListener("input", (e) => {
        activeChartSpec.rows[idx].value = Number(e.target.value) || 0;
        drawStudioChart();
      });
      el.querySelector(".row-bucket").addEventListener("change", (e) => {
        activeChartSpec.rows[idx].bucket = e.target.value;
        drawStudioChart();
      });
      el.querySelector(".row-note").addEventListener("input", (e) => {
        activeChartSpec.rows[idx].note = e.target.value;
        drawStudioChart();
      });
      el.querySelector(".row-del").addEventListener("click", () => {
        activeChartSpec.rows.splice(idx, 1);
        renderChartRowsEditor();
        drawStudioChart();
      });
    });
  }

  function drawStudioChart() {
    const canvas = document.getElementById("studio-canvas");
    CHARTS.renderChart(canvas, activeChartSpec);
  }

  function initChartsStudio() {
    renderChartPresetPills();
    syncEditorFromSpec();
    drawStudioChart();

    document.getElementById("chart-title-input").addEventListener("input", (e) => {
      activeChartSpec.title = e.target.value;
      drawStudioChart();
    });
    document.getElementById("chart-subtitle-input").addEventListener("input", (e) => {
      activeChartSpec.subtitle = e.target.value;
      drawStudioChart();
    });
    document.getElementById("chart-type-select").addEventListener("change", (e) => {
      activeChartSpec.type = e.target.value;
      if (!activeChartSpec.rows && (e.target.value === "horizontalBar" || e.target.value === "verticalBar")) {
        convertSeriesToRows();
      }
      syncEditorFromSpec();
      drawStudioChart();
    });
    document.getElementById("chart-unit-input").addEventListener("input", (e) => {
      activeChartSpec.unit = e.target.value;
      drawStudioChart();
    });
    document.getElementById("chart-sort-select").addEventListener("change", (e) => {
      activeChartSpec.sort = e.target.value;
      drawStudioChart();
    });

    document.getElementById("btn-add-chart-row").addEventListener("click", () => {
      if (!activeChartSpec.rows) activeChartSpec.rows = [];
      activeChartSpec.rows.push({ label: "New Mechanic", value: 25, bucket: "Additive", note: "" });
      renderChartRowsEditor();
      drawStudioChart();
    });

    document.getElementById("btn-clone-to-rows").addEventListener("click", () => {
      convertSeriesToRows();
      syncEditorFromSpec();
      drawStudioChart();
    });

    document.getElementById("btn-new-chart").addEventListener("click", () => {
      const id = `custom-chart-${Date.now()}`;
      activeChartId = id;
      activeChartSpec = {
        id,
        title: "Custom Aniimo Comparison",
        subtitle: "Recorded testing values",
        type: "horizontalBar",
        unit: "%",
        sort: "desc",
        rows: [
          { label: "Umbral Glynsera (Fang +15)", value: 40, bucket: "Additive", note: "ATK 20" },
          { label: "Explosive Gloves (+10, 100 EP)", value: 95, bucket: "Additive", note: "High EP" },
          { label: "Supreme Elixir (+15 Max)", value: 80, bucket: "Multiplicative", note: "1 HP Cap" }
        ]
      };
      syncEditorFromSpec();
      renderChartPresetPills();
      drawStudioChart();
    });

    document.getElementById("btn-save-chart").addEventListener("click", () => {
      const copy = clone(activeChartSpec);
      if (!copy.id || (DB.chartPresets || []).some((p) => p.id === copy.id)) {
        copy.id = `custom-chart-${Date.now()}`;
      }
      const existingIdx = userState.customCharts.findIndex((c) => c.id === copy.id);
      if (existingIdx >= 0) userState.customCharts[existingIdx] = copy;
      else userState.customCharts.push(copy);
      activeChartId = copy.id;
      saveState();
      renderChartPresetPills();
    });

    document.getElementById("btn-download-studio-png").addEventListener("click", () => {
      const slug = (activeChartSpec.title || "aniimo-chart")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      CHARTS.exportCanvasPNG(document.getElementById("studio-canvas"), `${slug || "aniimo-chart"}.png`);
    });
  }

  function convertSeriesToRows() {
    const rows = [];
    if (activeChartSpec.groups && activeChartSpec.series) {
      activeChartSpec.groups.forEach((g, gi) => {
        activeChartSpec.series.forEach((s) => {
          rows.push({
            label: `${g} (${s.name})`,
            value: Number((s.values || [])[gi]) || 0,
            bucket: "Additive",
            note: s.name
          });
        });
      });
    } else if (activeChartSpec.series) {
      activeChartSpec.series.forEach((s) => {
        (s.points || []).forEach((pt) => {
          rows.push({
            label: `${s.name} @ ${pt.x}`,
            value: Number(pt.y) || 0,
            bucket: "Multiplicative",
            note: ""
          });
        });
      });
    }
    delete activeChartSpec.series;
    delete activeChartSpec.groups;
    activeChartSpec.type = "horizontalBar";
    activeChartSpec.rows = rows.length ? rows : [{ label: "Item A", value: 30, bucket: "Additive", note: "" }];
  }

  // =========================================================
  // TAB 2: HELD ITEMS & SECRETS
  // =========================================================
  let itemBucketFilter = "All";

  function renderHeldItems() {
    const items = getAllItems();
    const buckets = ["All", ...new Set(items.map((i) => i.bucket))];
    const pillsEl = document.getElementById("item-bucket-filters");
    pillsEl.innerHTML = buckets
      .map(
        (b) => `<button class="pill ${b === itemBucketFilter ? "active" : ""}" data-bucket="${escapeHtml(b)}">${escapeHtml(b)}</button>`
      )
      .join("");

    pillsEl.querySelectorAll(".pill").forEach((p) => {
      p.addEventListener("click", () => {
        itemBucketFilter = p.dataset.bucket;
        renderHeldItems();
      });
    });

    const query = (document.getElementById("item-search").value || "").trim().toLowerCase();
    const filtered = items.filter((item) => {
      if (itemBucketFilter !== "All" && item.bucket !== itemBucketFilter) return false;
      if (!query) return true;
      const hay = [
        item.name,
        item.role,
        item.bucket,
        item.coreEffect,
        item.tier1Plus10,
        item.tier2Plus15,
        ...(item.hiddenSecrets || [])
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(query);
    });

    const grid = document.getElementById("held-items-grid");
    grid.innerHTML = filtered
      .map(
        (item) => `
      <article class="card">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
          <div>
            <h3 class="card-title">${escapeHtml(item.name)}</h3>
            <p class="card-sub" style="margin-bottom:8px;">${escapeHtml(item.role)} &bull; ${escapeHtml(item.maxCapLabel)}</p>
          </div>
          <span class="badge ${getBucketBadgeClass(item.bucket)}">${escapeHtml(item.bucket)}</span>
        </div>
        <div class="tier-box">
          <div class="tier-line"><span class="tier-tag">Base:</span>${escapeHtml(item.baseStat)}</div>
          <div class="tier-line"><span class="tier-tag">Core:</span>${escapeHtml(item.coreEffect)}</div>
          <div class="tier-line"><span class="tier-tag">+10 Tier 1:</span>${escapeHtml(item.tier1Plus10)}</div>
          <div class="tier-line"><span class="tier-tag">+15 Tier 2:</span>${escapeHtml(item.tier2Plus15)}</div>
        </div>
        ${
          item.tooltipClaim || item.engineReality
            ? `<div class="tier-box">
                ${item.tooltipClaim ? `<div class="tier-line"><span class="tier-tag">Tooltip Says:</span>${escapeHtml(item.tooltipClaim)}</div>` : ""}
                ${item.engineReality ? `<div class="tier-line"><span class="tier-tag">Engine Script:</span>${escapeHtml(item.engineReality)}</div>` : ""}
              </div>`
            : ""
        }
        ${
          (item.hiddenSecrets || []).length
            ? `<ul class="secret-list">${item.hiddenSecrets.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>`
            : ""
        }
      </article>`
      )
      .join("");
  }

  function initHeldItemsTab() {
    renderHeldItems();
    document.getElementById("item-search").addEventListener("input", renderHeldItems);
    const formCard = document.getElementById("add-item-form-card");
    document.getElementById("btn-toggle-add-item").addEventListener("click", () => formCard.classList.toggle("open"));
    document.getElementById("btn-cancel-add-item").addEventListener("click", () => formCard.classList.remove("open"));
    document.getElementById("add-item-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const secrets = String(fd.get("hiddenSecrets") || "")
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean);
      userState.customItems.push({
        id: `custom-item-${Date.now()}`,
        name: fd.get("name"),
        role: fd.get("role") || "Custom",
        bucket: fd.get("bucket") || "Additive",
        maxCapPct: Number(fd.get("maxCapPct")) || 0,
        maxCapLabel: fd.get("maxCapLabel") || "Custom Cap",
        baseStat: fd.get("baseStat") || "Custom Base",
        coreEffect: fd.get("coreEffect"),
        tier1Plus10: fd.get("tier1Plus10") || "N/A",
        tier2Plus15: fd.get("tier2Plus15") || "N/A",
        tooltipClaim: fd.get("tooltipClaim") || "",
        engineReality: fd.get("engineReality") || "",
        hiddenSecrets: secrets
      });
      saveState();
      e.target.reset();
      formCard.classList.remove("open");
      renderHeldItems();
    });
  }

  // =========================================================
  // TAB 3: BONDED PACTS (+15)
  // =========================================================
  let pactFilter = "all";

  function renderPacts() {
    document.getElementById("pact-rules-summary").textContent = (DB.pactRules && DB.pactRules.ruleSummary) || "";
    const query = (document.getElementById("pact-search").value || "").trim().toLowerCase();
    const pacts = getAllPacts().filter((p) => {
      if (pactFilter === "featured" && !p.featured) return false;
      if ((pactFilter === "DPS" || pactFilter === "Break") && p.role !== pactFilter) return false;
      if (!query) return true;
      return [p.family, p.role, p.recommendedItem, p.signatureSkill, p.effect, p.notes]
        .join(" ")
        .toLowerCase()
        .includes(query);
    });

    document.getElementById("pacts-grid").innerHTML = pacts
      .map(
        (p) => `
      <article class="card">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
          <div>
            <h3 class="card-title">${escapeHtml(p.family)}</h3>
            <p class="card-sub" style="margin-bottom:8px;">${escapeHtml(p.signatureSkill)} &bull; ${escapeHtml(p.recommendedItem)}</p>
          </div>
          <div style="display:flex; gap:4px; flex-wrap:wrap; justify-content:flex-end;">
            ${p.featured ? '<span class="badge badge-pass">My Squad</span>' : ""}
            <span class="badge ${p.role === "Break" ? "badge-break" : "badge-multiplicative"}">${escapeHtml(p.role)}</span>
          </div>
        </div>
        <div class="tier-box">
          <div class="tier-line"><span class="tier-tag">+15 Pact Effect:</span>${escapeHtml(p.effect)}</div>
          ${p.notes ? `<div class="tier-line" style="color:var(--text-muted);">${escapeHtml(p.notes)}</div>` : ""}
        </div>
      </article>`
      )
      .join("");
  }

  function initPactsTab() {
    renderPacts();
    document.querySelectorAll("#pact-role-filters .pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        pactFilter = pill.dataset.pactFilter;
        document.querySelectorAll("#pact-role-filters .pill").forEach((p) => p.classList.toggle("active", p === pill));
        renderPacts();
      });
    });
    document.getElementById("pact-search").addEventListener("input", renderPacts);
    const formCard = document.getElementById("add-pact-form-card");
    document.getElementById("btn-toggle-add-pact").addEventListener("click", () => formCard.classList.toggle("open"));
    document.getElementById("btn-cancel-add-pact").addEventListener("click", () => formCard.classList.remove("open"));
    document.getElementById("add-pact-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      userState.customPacts.push({
        id: `custom-pact-${Date.now()}`,
        family: fd.get("family"),
        role: fd.get("role"),
        featured: false,
        recommendedItem: fd.get("recommendedItem") || "Legendary +15",
        signatureSkill: fd.get("signatureSkill") || "Signature Skill",
        effect: fd.get("effect"),
        notes: fd.get("notes") || ""
      });
      saveState();
      e.target.reset();
      formCard.classList.remove("open");
      renderPacts();
    });
  }

  // =========================================================
  // TAB 4: BUILD & BUCKET COMPARATOR
  // =========================================================
  function renderBuildCard(key, label, state) {
    const roster = DB.roster || [];
    const items = getAllItems();
    const out = CALC.calcCombatOutput(state);
    const dbl = out.itemRes.doublingCheck;
    const scan = typeof CALC.analyzeBuildSynergiesAndConflicts === "function"
      ? CALC.analyzeBuildSynergiesAndConflicts(state, out)
      : { increases: [], synergies: [], conflicts: [] };

    return `
      <div class="card" data-build-key="${key}">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px; min-height:28px;">
          <h2 class="card-title" style="margin:0;">${escapeHtml(label)}</h2>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            ${
              dbl
                ? `<span class="badge ${dbl.cleared ? "badge-pass" : "badge-warn"}">${
                    dbl.cleared ? `CLEARS >15 (${dbl.effectivePot})` : `<=15 (${dbl.effectivePot})`
                  }</span>`
                : ""
            }
            ${out.atkCheck.breakTriggered ? '<span class="badge badge-break">Break: ATK + 0.42 × (BREAK − ATK/2)*</span>' : ""}
            ${out.critCapped ? '<span class="badge badge-danger">CRIT 300% CAPPED</span>' : ""}
          </div>
        </div>

        <div class="form-grid">
          <div class="field" style="grid-column:span 2;">
            <label for="b-${key}-roster">Roster Quick-Fill</label>
            <select class="select b-roster" id="b-${key}-roster">
              ${(() => {
                const presets = roster.filter((r) => r.group !== "vilefox-box");
                const synced = roster.filter((r) => r.group === "vilefox-box");
                const opt = (r) => `<option value="${escapeHtml(r.id)}" ${state.rosterId === r.id ? "selected" : ""}>${escapeHtml(r.name)}</option>`;
                if (!synced.length) return presets.map(opt).join("");
                return `<optgroup label="Templates & Presets">${presets.map(opt).join("")}</optgroup><optgroup label="Vilefox Synced Box (Aniimo Companion)">${synced.map(opt).join("")}</optgroup>`;
              })()}
            </select>
          </div>
          <div class="field">
            <label for="b-${key}-role">Scaling Role</label>
            <select class="select b-field" id="b-${key}-role" data-prop="role">
              <option value="DPS" ${state.role === "DPS" ? "selected" : ""}>DPS (ATK)</option>
              <option value="Break" ${state.role === "Break" ? "selected" : ""}>Break (ATK + 0.42 × (BREAK − ATK/2), ≤ 2.2×ATK)*</option>
              <option value="Support" ${state.role === "Support" ? "selected" : ""}>Support (7 × lvl (max 60) + 0.3 × ATK, or ATK if higher)*</option>
              <option value="RegenScaler" ${state.role === "RegenScaler" ? "selected" : ""}>REGEN Scaler (Somniwing/Flamerion) (Support formula)*</option>
              <option value="SupportAtk" ${state.role === "SupportAtk" ? "selected" : ""}>Support ATK Exception (ATK if higher)*</option>
            </select>
          </div>
          <div class="field">
            <label for="b-${key}-itemId">Held Item</label>
            <select class="select b-field" id="b-${key}-itemId" data-prop="itemId">
              ${items
                .map((it) => `<option value="${escapeHtml(it.id)}" ${state.itemId === it.id ? "selected" : ""}>${escapeHtml(it.name)}</option>`)
                .join("")}
            </select>
          </div>
          <div class="field">
            <label for="b-${key}-enhanceLevel">Enhance Level</label>
            <select class="select b-field" id="b-${key}-enhanceLevel" data-prop="enhanceLevel" data-num="1">
              <option value="0" ${state.enhanceLevel === 0 ? "selected" : ""}>+0 Base</option>
              <option value="5" ${state.enhanceLevel === 5 ? "selected" : ""}>+5 (Rare Max)</option>
              <option value="10" ${state.enhanceLevel === 10 ? "selected" : ""}>+10 (Tier 1 / +2 Pot)</option>
              <option value="15" ${state.enhanceLevel === 15 ? "selected" : ""}>+15 (Tier 2 / Pact)</option>
            </select>
          </div>
          <div class="field"><label for="b-${key}-level">Level</label><input class="input b-field" id="b-${key}-level" data-prop="level" data-num="1" type="number" value="${state.level}" /></div>
          <div class="field"><label for="b-${key}-baseAtk">Base ATK</label><input class="input b-field" id="b-${key}-baseAtk" data-prop="baseAtk" data-num="1" type="number" value="${state.baseAtk}" /></div>
          <div class="field"><label for="b-${key}-baseBreak">Base BREAK</label><input class="input b-field" id="b-${key}-baseBreak" data-prop="baseBreak" data-num="1" type="number" value="${state.baseBreak}" /></div>
          <div class="field"><label for="b-${key}-baseRegen">Base REGEN</label><input class="input b-field" id="b-${key}-baseRegen" data-prop="baseRegen" data-num="1" type="number" value="${state.baseRegen}" /></div>
          <div class="field"><label for="b-${key}-atkPot">ATK Pot</label><input class="input b-field" id="b-${key}-atkPot" data-prop="atkPot" data-num="1" type="number" value="${state.atkPot}" /></div>
          <div class="field"><label for="b-${key}-regenPot">REGEN Pot</label><input class="input b-field" id="b-${key}-regenPot" data-prop="regenPot" data-num="1" type="number" value="${state.regenPot}" /></div>
          <div class="field"><label for="b-${key}-breakPot">BREAK Pot</label><input class="input b-field" id="b-${key}-breakPot" data-prop="breakPot" data-num="1" type="number" value="${state.breakPot}" /></div>
          <div class="field"><label for="b-${key}-currentEp">Held EP (0-100)</label><input class="input b-field" id="b-${key}-currentEp" data-prop="currentEp" data-num="1" type="number" value="${state.currentEp}" /></div>
          <div class="field"><label for="b-${key}-targetHpPct">Target HP %</label><input class="input b-field" id="b-${key}-targetHpPct" data-prop="targetHpPct" data-num="1" type="number" value="${state.targetHpPct}" /></div>
          <div class="field"><label for="b-${key}-teamAmpPct">Team Additive Amp %</label><input class="input b-field" id="b-${key}-teamAmpPct" data-prop="teamAmpPct" data-num="1" type="number" value="${state.teamAmpPct}" /></div>
          <div class="field"><label for="b-${key}-traitSkillBoostPct">Trait/Skill Final Boost %</label><input class="input b-field" id="b-${key}-traitSkillBoostPct" data-prop="traitSkillBoostPct" data-num="1" type="number" value="${state.traitSkillBoostPct}" /></div>
          <div class="field"><label for="b-${key}-resShredPct">RES Shred % (Elem)</label><input class="input b-field" id="b-${key}-resShredPct" data-prop="resShredPct" data-num="1" type="number" value="${state.resShredPct}" /></div>
          <div class="field"><label for="b-${key}-skillMight">Skill Might</label><input class="input b-field" id="b-${key}-skillMight" data-prop="skillMight" data-num="1" type="number" value="${state.skillMight}" /></div>
          <div class="field"><label for="b-${key}-targetDef">Target DEF</label><input class="input b-field" id="b-${key}-targetDef" data-prop="targetDef" data-num="1" type="number" value="${state.targetDef}" /></div>
          <div class="field">
            <label for="b-${key}-elementMult">Element Matchup</label>
            <select class="select b-field" id="b-${key}-elementMult" data-prop="elementMult" data-num="1">
              <option value="0.625" ${state.elementMult === 0.625 ? "selected" : ""}>0.625x Resistant</option>
              <option value="1" ${state.elementMult === 1 ? "selected" : ""}>1.0x Neutral</option>
              <option value="1.6" ${state.elementMult === 1.6 ? "selected" : ""}>1.6x Super-Effective</option>
              <option value="2.56" ${state.elementMult === 2.56 ? "selected" : ""}>2.56x Double Weakness</option>
            </select>
          </div>
          <div class="field"><label for="b-${key}-baseCritRatePct">Base Crit Rate %</label><input class="input b-field" id="b-${key}-baseCritRatePct" data-prop="baseCritRatePct" data-num="1" type="number" value="${state.baseCritRatePct}" /></div>
          <div class="field"><label for="b-${key}-baseCritDmgBonusPct">Extra Crit DMG %</label><input class="input b-field" id="b-${key}-baseCritDmgBonusPct" data-prop="baseCritDmgBonusPct" data-num="1" type="number" value="${state.baseCritDmgBonusPct}" /></div>
          <label class="checkbox-row"><input type="checkbox" class="b-check" data-prop="rvParkActive" ${state.rvParkActive ? "checked" : ""} /> RV Park +7%</label>
          <label class="checkbox-row"><input type="checkbox" class="b-check" data-prop="hasStab" ${state.hasStab ? "checked" : ""} /> Unlisted STAB 1.1x</label>
          <label class="checkbox-row"><input type="checkbox" class="b-check" data-prop="targetBroken" ${state.targetBroken ? "checked" : ""} /> Target Broken (2.5x)</label>
          <label class="checkbox-row"><input type="checkbox" class="b-check" data-prop="counterMarkActive" ${state.counterMarkActive ? "checked" : ""} /> Counter Mark active (simulated +30% BREAK stat)</label>
          <div class="field note" style="font-size:12px; color:var(--text-muted); margin-top:2px;">Simulation only: incoming-hit triggering, one-use mark consumption, and the +15 EP proc are not modeled. Actual game behavior is unverified.</div>
        </div>

        <div class="tier-box" style="margin-top:12px;">
          <div class="stat-row"><span>Effective ATK Formula</span><strong>${escapeHtml(out.atkCheck.formulaUsed)} &rarr; ${out.atkCheck.effectiveAtk.toFixed(1)}</strong></div>
          <div class="stat-row"><span>After DEF (10% floor)</span><strong>${out.afterDef.toFixed(1)} ${out.defFloorHit ? "(FLOOR HIT)" : ""}</strong></div>
          <div class="stat-row"><span>Additive Bucket (Item + Team)</span><strong>${out.additiveBucket.toFixed(2)}x (+${out.totalAdditivePct.toFixed(1)}%)</strong></div>
          <div class="stat-row"><span>Final Item &times; Trait/Skill Bucket</span><strong>${out.finalDmgBucket.toFixed(2)}x &times; ${out.traitSkillBucket.toFixed(2)}x</strong></div>
          <div class="stat-row"><span>Crit (Rate ${out.effectiveCritRatePct}% &bull; Mult)</span><strong>${out.critMult.toFixed(2)}x ${out.critCapped ? "(Capped from " + out.rawCritMult.toFixed(2) + "x)" : ""}</strong></div>
          <div class="stat-row"><span>CDR / BREAK% / DR</span><strong>${out.itemRes.cdrPct}% CDR / +${out.itemRes.breakPct}% BRK / ${out.itemRes.drPhysPct}% DR</strong></div>
          <div class="stat-row" style="font-size:14.5px; color:var(--accent-sky);"><span>Expected Hit Damage</span><strong>${out.expectedDamage.toFixed(1)} (Crit: ${out.critDamage.toFixed(1)})</strong></div>
          ${
            out.itemRes.notes.length
              ? `<ul class="secret-list">${out.itemRes.notes.map((n) => `<li>${escapeHtml(n)}</li>`).join("")}</ul>`
              : ""
          }
        </div>

        <div class="tier-box" style="margin-top:10px;">
          <div class="tier-line"><span class="tier-tag">What This Increases:</span>${escapeHtml(scan.increases.length ? scan.increases.join(" | ") : "Base stats only")}</div>
          ${
            scan.synergies.length
              ? scan.synergies.map((s) => `<div class="tier-line"><span class="badge badge-pass">SYNERGY</span> ${escapeHtml(s)}</div>`).join("")
              : ""
          }
          ${
            scan.conflicts.length
              ? scan.conflicts.map((c) => `<div class="tier-line"><span class="badge badge-danger">CONFLICT</span> ${escapeHtml(c)}</div>`).join("")
              : `<div class="tier-line"><span class="badge badge-sky">NO CONFLICTS DETECTED</span></div>`
          }
        </div>
      </div>
    `;
  }

  function renderComparator() {
    const outA = CALC.calcCombatOutput(userState.buildA);
    const outB = CALC.calcCombatOutput(userState.buildB);
    const diffPct = outA.expectedDamage > 0 ? ((outB.expectedDamage - outA.expectedDamage) / outA.expectedDamage) * 100 : 0;
    const winner =
      Math.abs(diffPct) < 0.1
        ? "Tie between Build A and Build B"
        : diffPct > 0
          ? `Build B leads by +${diffPct.toFixed(1)}% Expected Damage`
          : `Build A leads by +${Math.abs(diffPct).toFixed(1)}% Expected Damage`;

    document.getElementById("compare-verdict-banner").innerHTML = `
      <div>
        <strong style="font-size:15px;">${escapeHtml(winner)}</strong>
        <div style="font-size:12.5px; color:var(--text-muted);">
          Build A Expected: <strong>${outA.expectedDamage.toFixed(1)}</strong> &nbsp;|&nbsp; Build B Expected: <strong>${outB.expectedDamage.toFixed(1)}</strong>
        </div>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        <span class="badge badge-additive">A Add: ${outA.additiveBucket.toFixed(2)}x | B Add: ${outB.additiveBucket.toFixed(2)}x</span>
        <span class="badge badge-multiplicative">A Final: ${outA.finalDmgBucket.toFixed(2)}x | B Final: ${outB.finalDmgBucket.toFixed(2)}x</span>
      </div>
    `;

    const container = document.getElementById("compare-builds-container");
    container.innerHTML =
      renderBuildCard("buildA", "Build A", userState.buildA) +
      renderBuildCard("buildB", "Build B", userState.buildB);

    container.querySelectorAll("[data-build-key]").forEach((card) => {
      const key = card.dataset.buildKey;
      card.querySelector(".b-roster").addEventListener("change", (e) => {
        const preset = (DB.roster || []).find((r) => r.id === e.target.value);
        if (!preset) return;
        userState[key] = Object.assign(userState[key], {
          rosterId: preset.id,
          role: preset.role,
          level: preset.level,
          baseAtk: preset.baseAtk,
          baseBreak: preset.baseBreak,
          baseRegen: preset.baseRegen || 680,
          atkPot: preset.atkPot,
          regenPot: preset.regenPot,
          breakPot: preset.breakPot,
          pdefPot: preset.pdefPot,
          mdefPot: preset.mdefPot,
          itemId: preset.defaultItemId
        });
        saveState();
        renderComparator();
      });

      card.querySelectorAll(".b-field").forEach((inp) => {
        const evt = inp.tagName === "SELECT" ? "change" : "input";
        inp.addEventListener(evt, (e) => {
          const prop = inp.dataset.prop;
          userState[key][prop] = inp.dataset.num ? Number(e.target.value) || 0 : e.target.value;
          saveState();
          renderComparator();
        });
      });

      card.querySelectorAll(".b-check").forEach((chk) => {
        chk.addEventListener("change", (e) => {
          userState[key][chk.dataset.prop] = Boolean(e.target.checked);
          saveState();
          renderComparator();
        });
      });
    });

    const multSpec = {
      title: "Build A vs. Build B — Bucket Multipliers (%)",
      subtitle: "100% = 1.0x baseline across Additive, Final Item, Trait/Skill, Crit & Total Multiplier",
      type: "groupedBar",
      unit: "%",
      groups: ["Additive", "Final Item", "Trait/Skill", "Crit Mult", "Total Mult"],
      series: [
        {
          name: "Build A",
          color: "#38bdf8",
          values: [
            +(outA.additiveBucket * 100).toFixed(1),
            +(outA.finalDmgBucket * 100).toFixed(1),
            +(outA.traitSkillBucket * 100).toFixed(1),
            +(outA.critMult * 100).toFixed(1),
            +(outA.totalEffectiveMult * 100).toFixed(1)
          ]
        },
        {
          name: "Build B",
          color: "#a855f7",
          values: [
            +(outB.additiveBucket * 100).toFixed(1),
            +(outB.finalDmgBucket * 100).toFixed(1),
            +(outB.traitSkillBucket * 100).toFixed(1),
            +(outB.critMult * 100).toFixed(1),
            +(outB.totalEffectiveMult * 100).toFixed(1)
          ]
        }
      ]
    };
    const dmgSpec = {
      title: "Build A vs. Build B — Hit Output (Damage)",
      subtitle: "Non-Crit, Expected, and Crit Hit Damage",
      type: "groupedBar",
      unit: "",
      groups: ["Non-Crit DMG", "Expected DMG", "Crit DMG"],
      series: [
        {
          name: "Build A",
          color: "#38bdf8",
          values: [
            +outA.nonCritDamage.toFixed(1),
            +outA.expectedDamage.toFixed(1),
            +outA.critDamage.toFixed(1)
          ]
        },
        {
          name: "Build B",
          color: "#a855f7",
          values: [
            +outB.nonCritDamage.toFixed(1),
            +outB.expectedDamage.toFixed(1),
            +outB.critDamage.toFixed(1)
          ]
        }
      ]
    };
    CHARTS.renderChart(document.getElementById("compare-mult-canvas"), multSpec, { height: 370 });
    CHARTS.renderChart(document.getElementById("compare-dmg-canvas"), dmgSpec, { height: 370 });
    renderAllItemsRanking();
    renderCompareMatchupPills();
  }

  const ANTI_META_MATCHUPS = [
    {
      id: "matchup-glynsera-flute",
      label: "Glynsera: Fang vs Omenbone",
      rosterId: "umbral-glynsera",
      itemA: "ferocious-fang",
      itemB: "omenbone-flute",
      targetHpPct: 80,
      elementMult: 1.6,
      rvParkActive: true,
      hasStab: true,
      skillMight: 100
    },
    {
      id: "matchup-support-elixir",
      label: "Support: Elixir 0% vs Whistle",
      rosterId: "generic-support",
      itemA: "supreme-elixir",
      itemB: "vanguards-whistle",
      targetHpPct: 95,
      elementMult: 1.0,
      rvParkActive: false,
      hasStab: true,
      skillMight: 100
    },
    {
      id: "matchup-somniwing-regen",
      label: "Somniwing: Fang vs Feather",
      rosterId: "somniwing-regen-scaler",
      itemA: "ferocious-fang",
      itemB: "spirited-feather",
      targetHpPct: 80,
      elementMult: 1.6,
      rvParkActive: true,
      hasStab: true,
      skillMight: 100
    },
    {
      id: "matchup-sherro-15to17",
      label: "Sherro: 15->17 ATK Doubling",
      rosterId: "umbral-thunderstorm-sherro",
      itemA: "vanguards-whistle",
      itemB: "ferocious-fang",
      targetHpPct: 80,
      elementMult: 1.6,
      rvParkActive: true,
      hasStab: true,
      skillMight: 100
    }
  ];

  function renderCompareMatchupPills() {
    const container = document.getElementById("compare-matchup-pills");
    if (!container) return;
    container.innerHTML = ANTI_META_MATCHUPS.map(
      (m) =>
        `<button type="button" class="pill ${userState.activeMatchupId === m.id ? "active" : ""}" data-matchup-id="${escapeHtml(
          m.id
        )}">${escapeHtml(m.label)}</button>`
    ).join("");

    container.querySelectorAll(".pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        const m = ANTI_META_MATCHUPS.find((x) => x.id === pill.dataset.matchupId);
        const preset = (DB.roster || []).find((r) => r.id === (m && m.rosterId));
        if (!m || !preset) return;
        const baseSnap = {
          rosterId: preset.id,
          role: preset.role,
          level: preset.level,
          baseAtk: preset.baseAtk,
          baseBreak: preset.baseBreak,
          baseRegen: preset.baseRegen || 680,
          atkPot: preset.atkPot,
          regenPot: preset.regenPot,
          breakPot: preset.breakPot,
          pdefPot: preset.pdefPot,
          mdefPot: preset.mdefPot,
          enhanceLevel: 15,
          targetHpPct: m.targetHpPct,
          elementMult: m.elementMult,
          rvParkActive: m.rvParkActive,
          hasStab: m.hasStab,
          skillMight: m.skillMight,
          teamAmpPct: 0,
          traitSkillBoostPct: 0,
          resShredPct: 0,
          baseCritRatePct: 20,
          baseCritDmgBonusPct: 0
        };
        userState.buildA = Object.assign({}, userState.buildA, baseSnap, { itemId: m.itemA });
        userState.buildB = Object.assign({}, userState.buildB, baseSnap, { itemId: m.itemB });
        userState.activeMatchupId = m.id;
        saveState();
        renderComparator();
      });
    });
  }

  function renderAllItemsRanking() {
    const tbody = document.getElementById("compare-rank-table-body");
    if (!tbody || typeof CALC.rankAllItemsAt15 !== "function") return;
    const ranked = CALC.rankAllItemsAt15(userState.buildA, getAllItems());
    tbody.innerHTML = ranked
      .map((row, idx) => {
        const perks = [];
        if (row.doublingCleared === true) perks.push('<span class="badge badge-pass">CLEARS &gt;15</span>');
        if (row.cdrPct > 0) perks.push(`<span class="badge badge-cdr">${row.cdrPct}% CDR</span>`);
        if (row.breakPct > 0) perks.push(`<span class="badge badge-break">+${row.breakPct}% BRK</span>`);
        if (row.drPhysPct > 0) perks.push(`<span class="badge badge-defensive">${row.drPhysPct}% DR</span>`);
        if (row.trapReason) perks.push(`<span class="badge badge-danger">${escapeHtml(row.trapReason)}</span>`);
        const gainStr = `${row.gainVsEmptyPct >= 0 ? "+" : ""}${row.gainVsEmptyPct.toFixed(1)}%`;
        return `
        <tr>
          <td><strong>#${idx + 1}</strong></td>
          <td><strong>${escapeHtml(row.name)}</strong></td>
          <td><span class="badge ${getBucketBadgeClass(row.bucket)}">${escapeHtml(row.bucket)}</span></td>
          <td><strong>${row.expectedDamage.toFixed(1)}</strong> <span style="color:var(--text-muted); font-size:11.5px;">(Crit ${row.critDamage.toFixed(1)})</span></td>
          <td><strong>${gainStr}</strong></td>
          <td><div class="flex-row">${perks.length ? perks.join("") : '<span style="color:var(--text-muted); font-size:12px;">Standard Scaling</span>'}</div></td>
          <td><button type="button" class="btn btn-sm rank-load-b" data-item-id="${escapeHtml(row.id)}">Set Build B</button></td>
        </tr>`;
      })
      .join("");

    tbody.querySelectorAll(".rank-load-b").forEach((btn) => {
      btn.addEventListener("click", () => {
        userState.buildB.itemId = btn.dataset.itemId;
        userState.buildB.enhanceLevel = 15;
        saveState();
        renderComparator();
      });
    });
  }

  function initComparator() {
    renderComparator();
    document.getElementById("btn-download-compare-mult-png").addEventListener("click", () => {
      CHARTS.exportCanvasPNG(document.getElementById("compare-mult-canvas"), "aniimo-bucket-multipliers.png");
    });
    document.getElementById("btn-download-compare-dmg-png").addEventListener("click", () => {
      CHARTS.exportCanvasPNG(document.getElementById("compare-dmg-canvas"), "aniimo-hit-output.png");
    });
  }

  // =========================================================
  // TAB 5: TEAM BUILDER (4-SLOT ANALYZER)
  // =========================================================
  function renderTeamBuilder() {
    const isEggHeist = userState.teamMode === "egg-heist";
    const presets = isEggHeist ? DB.eggHeistPresets || [] : DB.teamPresets || [];
    const units = DB.teamUnits || [];
    const items = getAllItems();

    document.querySelectorAll("#team-mode-pills .pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.teamMode === (isEggHeist ? "egg-heist" : "overworld"));
    });
    const biniWrap = document.getElementById("eh-bini-wrap");
    const biniSelect = document.getElementById("eh-bini-select");
    if (biniWrap) biniWrap.classList.toggle("is-hidden", !isEggHeist);
    if (biniSelect) biniSelect.value = userState.biniTier === "legendary" ? "legendary" : "epic";

    if (!userState.teamSetup || !Array.isArray(userState.teamSetup.slots) || userState.teamSetup.slots.length !== 4) {
      userState.teamSetup = clone(presets[0] || { id: "custom-team", activeSlot: 0, slots: [] });
    } else if (isEggHeist && !String(userState.teamSetup.id || "").startsWith("eh-") && userState.teamSetup.id !== "custom-team") {
      userState.teamSetup = clone(presets[0] || userState.teamSetup);
    } else if (!isEggHeist && String(userState.teamSetup.id || "").startsWith("eh-")) {
      userState.teamSetup = clone(presets[0] || userState.teamSetup);
    }
    if (isEggHeist) userState.teamSetup.activeSlot = 0;

    const pillsEl = document.getElementById("team-preset-pills");
    pillsEl.innerHTML = presets
      .map(
        (p) =>
          `<button type="button" class="pill ${userState.teamSetup.id === p.id ? "active" : ""}" data-team-id="${escapeHtml(
            p.id
          )}">${escapeHtml(p.name)}</button>`
      )
      .join("");

    pillsEl.querySelectorAll(".pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        const found = presets.find((p) => p.id === pill.dataset.teamId);
        if (!found) return;
        userState.teamSetup = clone(found);
        saveState();
        renderTeamBuilder();
      });
    });

    const analysis = CALC.analyzeTeamSetup(userState.teamSetup, units, items, userState.teamMode || "overworld", {
      biniTier: userState.biniTier || "epic"
    });
    const activePreset = presets.find((p) => p.id === userState.teamSetup.id);

    document.getElementById("team-summary-banner").innerHTML = `
      <div>
        <strong style="font-size:15px;">${escapeHtml(activePreset ? activePreset.name : isEggHeist ? "Custom Egg Heist Loadout" : "Custom 4-Aniimo Squad")}</strong>
        <div style="font-size:12.5px; color:var(--text-muted);">
          ${
            isEggHeist
              ? `Twined Main (Slot 1): <strong>${escapeHtml(analysis.activeNote)}</strong> &bull; Lv.60 Normalized (Flat Item Stats Off, Legendary Passives On) &bull; Untwined Dig AI: <strong>Attack/Kill &bull; Catch &bull; Passive Follow</strong>`
              : `Active On-Field (REGEN): <strong>${escapeHtml(analysis.activeNote)}</strong>`
          }
        </div>
      </div>
      <div class="flex-row">
        ${isEggHeist ? `<span class="badge badge-multiplicative">${userState.biniTier === "legendary" ? "BINI #9 Gold Lv.4" : "BINI #9 Purple Lv.3"}</span>` : ""}
        <span class="badge badge-pass">${analysis.synergies.length} Synergies</span>
        <span class="badge ${analysis.conflicts.length ? "badge-danger" : "badge-sky"}">${analysis.conflicts.length} Conflicts</span>
        <span class="badge ${analysis.critDmgCapped ? "badge-danger" : "badge-crit"}">Peak Crit Mult: ${analysis.peakCritDmgMult.toFixed(2)}x ${analysis.critDmgCapped ? "(CAPPED 3.00x)" : ""}</span>
      </div>
    `;

    const slotsGrid = document.getElementById("team-slots-grid");
    slotsGrid.innerHTML = analysis.slotSummaries
      .map(
        (s) => `
      <article class="card" data-slot-idx="${s.slotIndex}" style="${s.isActive ? "border-color: var(--accent-sky);" : ""}">
        <div class="flex-row-between mb-8">
          <strong style="font-size:14px;">Slot ${s.slotIndex + 1}</strong>
          ${
            isEggHeist
              ? s.slotIndex === 0
                ? `<span class="badge badge-sky">Twined Main (Full Kit)</span>`
                : `<span class="badge badge-multiplicative">Core Assist Only</span>`
              : `<button type="button" class="btn btn-sm ${s.isActive ? "btn-primary" : ""} team-set-active" data-slot-idx="${s.slotIndex}">
                  ${s.isActive ? "Active On-Field" : "Set On-Field"}
                </button>`
          }
        </div>
        <div class="field mb-8">
          <label for="team-unit-${s.slotIndex}">Aniimo</label>
          <select class="select team-unit-select" id="team-unit-${s.slotIndex}" title="Slot ${s.slotIndex + 1} Aniimo">
            ${units
              .map(
                (u) =>
                  `<option value="${escapeHtml(u.id)}" ${s.unit && s.unit.id === u.id ? "selected" : ""}>${escapeHtml(u.name)} (${escapeHtml(u.element)} / ${escapeHtml(u.role)})</option>`
              )
              .join("")}
          </select>
        </div>
        <div class="field mb-8">
          <label for="team-item-${s.slotIndex}">${isEggHeist ? "Held Item (Legendary Passive)" : "+15 Held Item"}</label>
          <select class="select team-item-select" id="team-item-${s.slotIndex}" title="Slot ${s.slotIndex + 1} Held Item">
            ${items
              .map(
                (it) =>
                  `<option value="${escapeHtml(it.id)}" ${s.item && s.item.id === it.id ? "selected" : ""}>${escapeHtml(it.name)}</option>`
              )
              .join("")}
          </select>
        </div>
        ${
          s.unit
            ? `<div class="tier-box">
                <div class="flex-row mb-8">
                  <span class="badge badge-sky">${escapeHtml(s.unit.element)}</span>
                  <span class="badge badge-multiplicative">${escapeHtml(s.unit.role)}</span>
                </div>
                ${
                  isEggHeist && s.slotIndex > 0
                    ? `<div class="tier-line" style="font-size:12px; color:var(--text-secondary);"><span class="tier-tag">Gold-Border Core:</span><strong>${escapeHtml(s.coreSkill || "")}</strong> &mdash; ${escapeHtml(s.coreEffect || "")}</div>
                       ${s.blockedUlt ? `<div class="tier-line mt-8"><span class="badge badge-additive">ULT BLOCKED IN ASSIST</span> ${escapeHtml(s.blockedUlt)}</div>` : ""}`
                    : `<div class="tier-line" style="font-size:12px; color:var(--text-secondary);">${escapeHtml(s.unit.keyMechanic)}</div>`
                }
                ${
                  s.warnings.length
                    ? s.warnings.map((w) => `<div class="tier-line mt-8"><span class="badge badge-danger">${escapeHtml(w)}</span></div>`).join("")
                    : ""
                }
              </div>`
            : ""
        }
      </article>`
      )
      .join("");

    slotsGrid.querySelectorAll(".team-set-active").forEach((btn) => {
      btn.addEventListener("click", () => {
        userState.teamSetup.activeSlot = Number(btn.dataset.slotIdx);
        saveState();
        renderTeamBuilder();
      });
    });

    slotsGrid.querySelectorAll("[data-slot-idx]").forEach((card) => {
      const idx = Number(card.dataset.slotIdx);
      const uSel = card.querySelector(".team-unit-select");
      const iSel = card.querySelector(".team-item-select");
      if (uSel) {
        uSel.addEventListener("change", (e) => {
          userState.teamSetup.id = "custom-team";
          userState.teamSetup.slots[idx].unitId = e.target.value;
          saveState();
          renderTeamBuilder();
        });
      }
      if (iSel) {
        iSel.addEventListener("change", (e) => {
          userState.teamSetup.id = "custom-team";
          userState.teamSetup.slots[idx].itemId = e.target.value;
          saveState();
          renderTeamBuilder();
        });
      }
    });

    const elemStr = Object.keys(analysis.elemBoosts).length
      ? Object.entries(analysis.elemBoosts)
          .map(([k, v]) => `${k} +${v}%`)
          .join(", ")
      : "None";
    const shredStr = Object.keys(analysis.resShred).length
      ? Object.entries(analysis.resShred)
          .map(([k, v]) => `${k} -${v}%`)
          .join(", ")
      : "None";

    document.getElementById("team-buckets-box").innerHTML = `
      ${
        isEggHeist
          ? `<div class="stat-row"><span>BINI #9 Frame (${userState.biniTier === "legendary" ? "Gold Legendary" : "Purple Epic"})</span><strong>${
              userState.biniTier === "legendary"
                ? "Lv.4 Amp / -90% DR (+5 DEF, 120 Dur, 3 Chips)"
                : "Lv.3 Amp / -70% DR (+4 DEF, 100 Dur, 2-3 Chips)"
            }</strong></div>
             <div class="stat-row"><span>Egg Heist Engine Rules</span><strong>Lv.60 Norm &bull; Basics/Ults = 0 Dur Drain &bull; RV Park +7%</strong></div>`
          : ""
      }
      <div class="stat-row"><span>Team Additive Damage Amp</span><strong>+${analysis.totalTeamAmpPct}%</strong></div>
      <div class="stat-row"><span>Elemental Damage Boosts</span><strong>${escapeHtml(elemStr)}</strong></div>
      <div class="stat-row"><span>Enemy Elemental RES Shred</span><strong>${escapeHtml(shredStr)}</strong></div>
      <div class="stat-row"><span>Basic Attack / BREAK Efficiency</span><strong>+${analysis.basicAtkDmgPct}% Basic / +${analysis.breakEffPct}% BRK</strong></div>
      <div class="stat-row"><span>Team Crit Rate / Crit DMG</span><strong>+${analysis.teamCritRatePct}% Rate / +${analysis.teamCritDmgPct}% DMG (Peak ${analysis.peakCritDmgMult.toFixed(2)}x)</strong></div>
      <div class="stat-row"><span>CRIT RES Shred / Sleep Vuln</span><strong>-${analysis.critResShredPct}% CRIT RES / +${analysis.sleepVulnPct}% Sleep Vuln</strong></div>
      <div class="stat-row"><span>Team EP Recovery Buff</span><strong>+${analysis.epRecoveryPct}%</strong></div>
    `;

    const reasoning =
      (activePreset && activePreset.bustedReasoning) || (userState.teamSetup && userState.teamSetup.bustedReasoning) || "";
    document.getElementById("team-scanner-box").innerHTML = `
      ${
        reasoning
          ? `<div class="tier-line mb-8"><span class="badge badge-multiplicative">WHY THIS SQUAD IS BUSTED</span> ${escapeHtml(
              reasoning
            )}</div>`
          : ""
      }
      ${
        analysis.synergies.length
          ? analysis.synergies.map((s) => `<div class="tier-line"><span class="badge badge-pass">SYNERGY</span> ${escapeHtml(s)}</div>`).join("")
          : `<div class="tier-line" style="color:var(--text-muted);">No cross-unit synergies triggered yet.</div>`
      }
      ${
        analysis.conflicts.length
          ? analysis.conflicts.map((c) => `<div class="tier-line"><span class="badge badge-danger">CONFLICT</span> ${escapeHtml(c)}</div>`).join("")
          : `<div class="tier-line mt-8"><span class="badge badge-sky">NO CONFLICTS DETECTED</span></div>`
      }
    `;
  }

  function initTeamBuilder() {
    document.querySelectorAll("#team-mode-pills .pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        const nextMode = pill.dataset.teamMode === "egg-heist" ? "egg-heist" : "overworld";
        if (userState.teamMode === nextMode) return;
        userState.teamMode = nextMode;
        const targetPresets = nextMode === "egg-heist" ? DB.eggHeistPresets || [] : DB.teamPresets || [];
        if (targetPresets.length) {
          userState.teamSetup = clone(targetPresets[0]);
        }
        saveState();
        renderTeamBuilder();
      });
    });

    const biniSelect = document.getElementById("eh-bini-select");
    if (biniSelect) {
      biniSelect.addEventListener("change", (e) => {
        userState.biniTier = e.target.value === "legendary" ? "legendary" : "epic";
        saveState();
        renderTeamBuilder();
      });
    }

    renderTeamBuilder();
    const simBtn = document.getElementById("btn-team-to-compare");
    if (simBtn) {
      simBtn.addEventListener("click", () => {
        const items = getAllItems();
        const units = DB.teamUnits || [];
        const mode = userState.teamMode || "overworld";
        const analysis = CALC.analyzeTeamSetup(userState.teamSetup, units, items, mode, {
          biniTier: userState.biniTier || "epic"
        });
        const slotIdx = mode === "egg-heist" ? 0 : Number(userState.teamSetup && userState.teamSetup.activeSlot) || 0;
        const slotObj = analysis.slotSummaries[slotIdx] || analysis.slotSummaries[0];
        if (!slotObj || !slotObj.unit) return;

        const u = slotObj.unit;
        const roleLower = String(u.role || "DPS").toLowerCase();
        const rosterList = DB.roster || [];
        const matchedRoster =
          rosterList.find((r) => r.id === u.id) ||
          rosterList.find((r) => String(r.role || "").toLowerCase() === roleLower) ||
          rosterList[0];

        const elemBoost = (analysis.elemBoosts && analysis.elemBoosts[u.element]) || 0;
        const resShred = (analysis.resShred && analysis.resShred[u.element]) || 0;
        const sleepBoost = analysis.sleepVulnPct || 0;
        const itemA = (slotObj.item && slotObj.item.id) || userState.buildA.itemId;
        const simPatch = {
          rosterId: matchedRoster ? matchedRoster.id : userState.buildA.rosterId,
          role: u.role || (matchedRoster ? matchedRoster.role : "DPS"),
          level: mode === "egg-heist" ? 60 : matchedRoster ? matchedRoster.level : 65,
          baseAtk: matchedRoster ? matchedRoster.baseAtk : 1000,
          baseBreak: matchedRoster ? matchedRoster.baseBreak : 800,
          baseRegen: matchedRoster ? matchedRoster.baseRegen || 700 : 700,
          atkPot: matchedRoster ? matchedRoster.atkPot : 15,
          regenPot: matchedRoster ? matchedRoster.regenPot : 15,
          breakPot: matchedRoster ? matchedRoster.breakPot : 15,
          pdefPot: matchedRoster ? matchedRoster.pdefPot : 14,
          mdefPot: matchedRoster ? matchedRoster.mdefPot : 14,
          enhanceLevel: 15,
          teamAmpPct: analysis.totalTeamAmpPct || 0,
          traitSkillBoostPct: elemBoost + sleepBoost,
          resShredPct: resShred,
          baseCritRatePct: 20 + (analysis.teamCritRatePct || 0),
          baseCritDmgBonusPct: analysis.teamCritDmgPct || 0
        };

        userState.buildA = Object.assign({}, userState.buildA, simPatch, { itemId: itemA });
        userState.buildB = Object.assign({}, userState.buildB, simPatch, {
          itemId: itemA === "ferocious-fang" ? "supreme-elixir" : "ferocious-fang"
        });
        userState.activeMatchupId = "";
        saveState();
        const compareTabBtn = document.querySelector('.tab-btn[data-tab="compare"]');
        if (compareTabBtn) compareTabBtn.click();
      });
    }
  }

  // =========================================================
  // TAB 6: HIDDEN TERMS, CAPS, SKILLS & LOG
  // =========================================================
  function renderMechanicsTab() {
    document.getElementById("hidden-terms-grid").innerHTML = (DB.hiddenTerms || [])
      .map(
        (h) => `
      <article class="card" style="background:var(--bg-elevated);">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
          <h3 class="card-title">${escapeHtml(h.term)}</h3>
          <span class="badge badge-multiplicative">${escapeHtml(h.category)}</span>
        </div>
        <div class="tier-box" style="background:var(--bg-card);">
          <div class="tier-line"><span class="tier-tag">Tooltip Trap:</span>${escapeHtml(h.tooltipTrap)}</div>
          <div class="tier-line"><span class="tier-tag">Real Mechanic:</span>${escapeHtml(h.realMechanic)}</div>
          <div class="tier-line"><span class="tier-tag">Affected:</span>${escapeHtml(h.affectedUnits)}</div>
        </div>
      </article>`
      )
      .join("");

    renderCapsTable();

    document.getElementById("formulas-grid").innerHTML = (DB.formulas || [])
      .map(
        (f) => `
      <article class="card" style="background:var(--bg-elevated);">
        <h3 class="card-title">${escapeHtml(f.title)}</h3>
        <div class="mono" style="margin:8px 0;">${escapeHtml(f.formula)}</div>
        <ul class="secret-list">${f.details.map((d) => `<li>${escapeHtml(d)}</li>`).join("")}</ul>
      </article>`
      )
      .join("");

    document.getElementById("roster-grid").innerHTML = (DB.roster || [])
      .map(
        (r) => `
      <article class="card" style="background:var(--bg-elevated);">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
          <div>
            <h3 class="card-title">${escapeHtml(r.name)}</h3>
            <p class="card-sub" style="margin-bottom:6px;">${escapeHtml(r.stage)} &bull; ${escapeHtml(r.element)} &bull; Role: ${escapeHtml(r.role)}</p>
          </div>
          <span class="badge badge-sky">ATK ${r.atkPot} / REG ${r.regenPot}</span>
        </div>
        <p style="font-size:12.5px; color:var(--text-secondary); margin:0;">${escapeHtml(r.notes)}</p>
      </article>`
      )
      .join("");

    document.getElementById("skills-grid").innerHTML = getAllSkills()
      .map(
        (s) => `
      <article class="card" style="background:var(--bg-elevated);">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
          <div>
            <h3 class="card-title">${escapeHtml(s.name)}</h3>
            <p class="card-sub" style="margin-bottom:6px;">${escapeHtml(s.aniimo)} &bull; ${escapeHtml(s.category)}</p>
          </div>
          <span class="badge badge-additive">${escapeHtml(s.scaling)}</span>
        </div>
        <div class="tier-box" style="background:var(--bg-card);">
          <div class="tier-line"><span class="tier-tag">Stats:</span>Might ${escapeHtml(s.might)} &bull; EP ${escapeHtml(s.epCost)} &bull; CD ${escapeHtml(s.cooldownSec)}s</div>
          <div class="tier-line"><span class="tier-tag">Behavior:</span>${escapeHtml(s.description)}</div>
          ${s.pactBonus ? `<div class="tier-line"><span class="tier-tag">Pact Synergy:</span>${escapeHtml(s.pactBonus)}</div>` : ""}
        </div>
      </article>`
      )
      .join("");

    renderToTest();
    renderResearchNotes();
    renderTenacityOutput();
  }

  function renderToTest() {
    const grid = document.getElementById("to-test-grid");
    const badge = document.getElementById("totest-progress-badge");
    if (!grid) return;
    const list = getAllToTest();
    const doneMap = userState.toTestDone || {};
    const notesMap = userState.toTestNotes || {};
    const doneCount = list.filter((t) => Boolean(doneMap[t.id])).length;
    if (badge) badge.textContent = `${doneCount} / ${list.length} Tested`;

    grid.innerHTML = list
      .map((t, idx) => {
        const isDone = Boolean(doneMap[t.id]);
        const obs = notesMap[t.id] || "";
        return `
      <article class="card" style="background:var(--bg-elevated); ${isDone ? "border-color: var(--accent-mint);" : ""}" data-test-id="${escapeHtml(t.id)}">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; margin-bottom:8px;">
          <div>
            <h3 class="card-title">${escapeHtml(t.title)}</h3>
            <span class="badge badge-multiplicative">${escapeHtml(t.category || "Hypothesis")}</span>
          </div>
          <span class="badge ${isDone ? "badge-pass" : "badge-additive"}">${isDone ? "TESTED" : "TO TEST"}</span>
        </div>
        <div class="tier-box" style="background:var(--bg-card); margin-top:6px;">
          <div class="tier-line"><span class="tier-tag">Bring:</span>${escapeHtml(t.setup)}</div>
          <div class="tier-line"><span class="tier-tag">Check:</span>${escapeHtml(t.question)}</div>
        </div>
        <div class="flex-row-between mt-10" style="gap:8px; flex-wrap:wrap;">
          <label class="checkbox-row" for="tt-done-${idx}" style="margin:0;">
            <input type="checkbox" class="tt-done-check" id="tt-done-${idx}" data-test-id="${escapeHtml(t.id)}" ${isDone ? "checked" : ""} />
            Mark Tested
          </label>
          <div class="flex-row" style="flex:1; min-width:200px;">
            <input type="text" class="input tt-obs-input" id="tt-obs-${idx}" data-test-id="${escapeHtml(t.id)}" value="${escapeHtml(obs)}" aria-label="Observed result for ${escapeHtml(t.title)}" placeholder="Type observed result..." style="flex:1;" autocomplete="off" />
            <button type="button" class="btn btn-sm btn-primary tt-log-btn" data-test-id="${escapeHtml(t.id)}">Log &rarr;</button>
          </div>
        </div>
      </article>`;
      })
      .join("");

    grid.querySelectorAll(".tt-done-check").forEach((chk) => {
      chk.addEventListener("change", () => {
        const id = chk.dataset.testId;
        if (!userState.toTestDone) userState.toTestDone = {};
        userState.toTestDone[id] = Boolean(chk.checked);
        saveState();
        renderToTest();
      });
    });

    grid.querySelectorAll(".tt-obs-input").forEach((inp) => {
      inp.addEventListener("input", () => {
        const id = inp.dataset.testId;
        if (!userState.toTestNotes) userState.toTestNotes = {};
        userState.toTestNotes[id] = inp.value;
        saveState();
      });
    });

    grid.querySelectorAll(".tt-log-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.testId;
        const item = getAllToTest().find((x) => x.id === id);
        if (!item) return;
        const obsText = (userState.toTestNotes && userState.toTestNotes[id] || "").trim();
        if (!userState.toTestDone) userState.toTestDone = {};
        userState.toTestDone[id] = true;
        userState.researchNotes.unshift({
          id: `note-${Date.now()}`,
          date: new Date().toISOString().slice(0, 10),
          title: `Tested: ${item.title}`,
          body: obsText || `Verified (${item.setup})`
        });
        saveState();
        renderToTest();
        renderResearchNotes();
      });
    });
  }

  function renderTenacityOutput() {
    const outEl = document.getElementById("tenacity-output");
    if (!outEl || typeof CALC.calcTenacityBudget !== "function") return;
    const pct = Number(document.getElementById("tenacity-pct-input").value);
    const attempts = Number(document.getElementById("tenacity-attempts-input").value) || 0;
    const res = CALC.calcTenacityBudget({ probabilityPct: pct, plannedAttempts: attempts });

    if (res.isZero) {
      outEl.innerHTML = `
        <div class="tier-line">
          <span class="badge badge-danger">TRUE 0% WALL — TENACITY CANNOT FORCE THIS</span>
        </div>
        <div class="tier-line" style="color:var(--text-secondary);">
          Examples in Aniimo: form-changing an Umbral, keeping Umbral coat after evolving, Supreme Elixir on Support, or flat ATK gear on a 7 × min(Level,60) + 0.3 × ATK Support (unconfirmed in game)*.
        </div>`;
      return;
    }

    outEl.innerHTML = `
      <div class="stat-row"><span>Chance per Attempt</span><strong>${res.probabilityPct.toFixed(4)}% (1 in ${Math.round(100 / res.probabilityPct).toLocaleString()})</strong></div>
      <div class="stat-row"><span>Expected Attempts (Average 1/p)</span><strong>${res.expectedAttempts.toLocaleString()} attempts</strong></div>
      <div class="stat-row"><span>50% / 90% / 99% Confidence Budgets</span><strong>${res.attempts50Pct.toLocaleString()} / ${res.attempts90Pct.toLocaleString()} / ${res.attempts99Pct.toLocaleString()} attempts</strong></div>
      <div class="stat-row" style="color:var(--accent-sky);"><span>Cumulative Hit Odds in ${attempts.toLocaleString()} Planned Attempts</span><strong>${res.chanceAtPlannedPct.toFixed(2)}%</strong></div>
    `;
  }

  function renderCapsTable() {
    const query = (document.getElementById("caps-search").value || "").trim().toLowerCase();
    const rows = (DB.capsTable || []).filter((r) => {
      if (!query) return true;
      return [r.source, r.hardCap, r.bucket, r.condition].join(" ").toLowerCase().includes(query);
    });
    document.getElementById("caps-table-body").innerHTML = rows
      .map(
        (r) => `
      <tr>
        <td><strong>${escapeHtml(r.source)}</strong></td>
        <td>${escapeHtml(r.hardCap)}</td>
        <td><span class="badge ${getBucketBadgeClass(r.bucket)}">${escapeHtml(r.bucket)}</span></td>
        <td style="color:var(--text-secondary);">${escapeHtml(r.condition)}</td>
      </tr>`
      )
      .join("");
  }

  function renderResearchNotes() {
    const el = document.getElementById("research-notes-list");
    el.innerHTML = userState.researchNotes
      .map(
        (n, idx) => `
      <div class="tier-box" style="display:flex; justify-content:space-between; gap:10px; align-items:flex-start; margin-top:0;">
        <div>
          <div class="tier-line"><span class="tier-tag">${escapeHtml(n.date)} — ${escapeHtml(n.title)}:</span>${escapeHtml(n.body)}</div>
        </div>
        <button type="button" class="btn btn-sm btn-danger note-del" data-note-idx="${idx}">&times;</button>
      </div>`
      )
      .join("");

    el.querySelectorAll(".note-del").forEach((btn) => {
      btn.addEventListener("click", () => {
        userState.researchNotes.splice(Number(btn.dataset.noteIdx), 1);
        saveState();
        renderResearchNotes();
      });
    });
  }

  function initMechanicsTab() {
    renderMechanicsTab();
    document.getElementById("caps-search").addEventListener("input", renderCapsTable);

    const skillCard = document.getElementById("add-skill-form-card");
    document.getElementById("btn-toggle-add-skill").addEventListener("click", () => skillCard.classList.toggle("open"));
    document.getElementById("btn-cancel-add-skill").addEventListener("click", () => skillCard.classList.remove("open"));
    document.getElementById("add-skill-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      userState.customSkills.push({
        id: `custom-skill-${Date.now()}`,
        aniimo: fd.get("aniimo"),
        name: fd.get("name"),
        category: fd.get("category") || "Custom",
        scaling: fd.get("scaling") || "Unknown",
        might: fd.get("might") || "—",
        epCost: fd.get("epCost") || "—",
        cooldownSec: "—",
        description: fd.get("description"),
        pactBonus: ""
      });
      saveState();
      e.target.reset();
      skillCard.classList.remove("open");
      renderMechanicsTab();
    });

    document.getElementById("add-note-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const titleInp = document.getElementById("note-title-input");
      const bodyInp = document.getElementById("note-body-input");
      userState.researchNotes.unshift({
        id: `note-${Date.now()}`,
        date: new Date().toISOString().slice(0, 10),
        title: titleInp.value.trim(),
        body: bodyInp.value.trim()
      });
      saveState();
      titleInp.value = "";
      bodyInp.value = "";
      renderResearchNotes();
    });

    const testCard = document.getElementById("add-test-form-card");
    const btnToggleTest = document.getElementById("btn-toggle-add-test");
    const btnCancelTest = document.getElementById("btn-cancel-add-test");
    const addTestForm = document.getElementById("add-test-form");
    if (btnToggleTest && testCard) {
      btnToggleTest.addEventListener("click", () => testCard.classList.toggle("open"));
    }
    if (btnCancelTest && testCard) {
      btnCancelTest.addEventListener("click", () => testCard.classList.remove("open"));
    }
    if (addTestForm && testCard) {
      addTestForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        if (!userState.customToTest) userState.customToTest = [];
        userState.customToTest.unshift({
          id: `custom-test-${Date.now()}`,
          category: "Custom Test",
          title: String(fd.get("title") || "").trim(),
          setup: String(fd.get("setup") || "").trim(),
          question: String(fd.get("question") || "").trim()
        });
        saveState();
        e.target.reset();
        testCard.classList.remove("open");
        renderToTest();
      });
    }

    const pctInp = document.getElementById("tenacity-pct-input");
    const oneInInp = document.getElementById("tenacity-onein-input");
    const attInp = document.getElementById("tenacity-attempts-input");

    pctInp.addEventListener("input", () => {
      const v = Number(pctInp.value) || 0;
      oneInInp.value = v > 0 ? Math.round(100 / v) : 0;
      renderTenacityOutput();
    });
    oneInInp.addEventListener("input", () => {
      const n = Number(oneInInp.value) || 0;
      pctInp.value = n > 0 ? +(100 / n).toFixed(6) : 0;
      renderTenacityOutput();
    });
    attInp.addEventListener("input", renderTenacityOutput);

    document.querySelectorAll("#tenacity-presets .pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll("#tenacity-presets .pill").forEach((p) => p.classList.toggle("active", p === pill));
        if (pill.dataset.onein) {
          const n = Number(pill.dataset.onein);
          oneInInp.value = n;
          pctInp.value = +(100 / n).toFixed(6);
        } else {
          const p = Number(pill.dataset.pct) || 0;
          pctInp.value = p;
          oneInInp.value = p > 0 ? Math.round(100 / p) : 0;
        }
        attInp.value = Number(pill.dataset.attempts) || 100;
        renderTenacityOutput();
      });
    });
  }

  // =========================================================
  // EXPORT / IMPORT / RESET
  // =========================================================
  function initWorkspaceActions() {
    document.getElementById("btn-export-json").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(userState, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `aniimo-mechanics-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });

    const importInput = document.getElementById("import-json-input");
    document.getElementById("btn-import-json").addEventListener("click", () => importInput.click());
    importInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
          userState = loadUserState();
          renderChartPresetPills();
          renderHeldItems();
          renderPacts();
          renderComparator();
          renderTeamBuilder();
          renderMechanicsTab();
        } catch {
          alert("Invalid JSON workspace file.");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    document.getElementById("btn-reset-data").addEventListener("click", () => {
      if (!confirm("Reset custom recorded items, pacts, charts, and research notes back to defaults?")) return;
      localStorage.removeItem(STORAGE_KEY);
      userState = loadUserState();
      activeChartSpec = clone(getAllCharts()[0]);
      activeChartId = activeChartSpec.id;
      syncEditorFromSpec();
      renderChartPresetPills();
      drawStudioChart();
      renderHeldItems();
      renderPacts();
      renderComparator();
      renderTeamBuilder();
      renderMechanicsTab();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTabs();
    initChartsStudio();
    initHeldItemsTab();
    initPactsTab();
    initComparator();
    initTeamBuilder();
    initMechanicsTab();
    initWorkspaceActions();
  });
})();
