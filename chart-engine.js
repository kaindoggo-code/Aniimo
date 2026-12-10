(function (global) {
  const DEFAULT_BUCKET_COLORS = {
    Additive: "#f59e0b",
    Multiplicative: "#a855f7",
    "Crit Scaling": "#f43f5e",
    CDR: "#06b6d4",
    Break: "#fb923c",
    Defensive: "#10b981",
    "Elemental / RV Park": "#38bdf8",
    "Summon / Clone": "#818cf8",
    "Energy / Utility": "#eab308",
    "Combat Cap": "#ec4899"
  };

  function getBucketColor(bucket) {
    const dbColors = (global.ANIIMO_DB && global.ANIIMO_DB.bucketColors) || DEFAULT_BUCKET_COLORS;
    return dbColors[bucket] || "#94a3b8";
  }

  function roundRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function breakWordToFit(ctx, word, maxWidth) {
    if (ctx.measureText(word).width <= maxWidth) return [word];
    const chunks = [];
    let chunk = "";
    for (const ch of word) {
      if (chunk && ctx.measureText(chunk + ch).width > maxWidth) {
        chunks.push(chunk);
        chunk = ch;
      } else {
        chunk += ch;
      }
    }
    if (chunk) chunks.push(chunk);
    return chunks;
  }

  function wrapWords(ctx, text, maxWidth, maxLines) {
    const words = String(text || "").split(/\s+/);
    const expanded = [];
    for (const w of words) {
      for (const part of breakWordToFit(ctx, w, maxWidth)) {
        expanded.push(part);
      }
    }
    const lines = [];
    let current = "";
    for (const word of expanded) {
      const candidate = current ? current + " " + word : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
    if (!lines.length) return [""];

    if (maxLines && lines.length > maxLines) {
      const clipped = lines.slice(0, maxLines);
      let last = clipped[maxLines - 1];
      while (last.length > 1 && ctx.measureText(last + "…").width > maxWidth) {
        last = last.slice(0, -1);
      }
      clipped[maxLines - 1] = last.trimEnd() + "…";
      return clipped;
    }
    return lines;
  }

  function getNiceTickCount(niceMax) {
    if (niceMax > 0 && niceMax % 5 === 0 && niceMax / 5 >= 1) return 5;
    return 4;
  }

  function getNiceMax(maxVal) {
    if (maxVal <= 0) return 10;
    const exp = Math.floor(Math.log10(maxVal));
    const base = Math.pow(10, exp);
    const norm = maxVal / base;
    let niceNorm = 10;
    if (norm <= 1.2) niceNorm = 1.2;
    else if (norm <= 1.5) niceNorm = 1.5;
    else if (norm <= 2) niceNorm = 2;
    else if (norm <= 2.5) niceNorm = 2.5;
    else if (norm <= 3) niceNorm = 3;
    else if (norm <= 4) niceNorm = 4;
    else if (norm <= 5) niceNorm = 5;
    else if (norm <= 6) niceNorm = 6;
    else if (norm <= 8) niceNorm = 8;
    return niceNorm * base;
  }

  function drawHeader(ctx, width, spec, legendItems) {
    ctx.fillStyle = "#f8fafc";
    ctx.font = "700 20px 'Segoe UI', system-ui, -apple-system, sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(spec.title || "Aniimo Custom Chart", 32, 24);

    if (spec.subtitle) {
      ctx.fillStyle = "#94a3b8";
      ctx.font = "400 13px 'Segoe UI', system-ui, -apple-system, sans-serif";
      ctx.fillText(spec.subtitle, 32, 50);
    }

    let cursorX = 32;
    let cursorY = spec.subtitle ? 76 : 56;
    ctx.font = "600 11.5px 'Segoe UI', system-ui, -apple-system, sans-serif";
    for (const item of legendItems) {
      const labelW = ctx.measureText(item.name).width;
      const pillW = labelW + 24;
      if (cursorX + pillW > width - 32) {
        cursorX = 32;
        cursorY += 24;
      }
      ctx.fillStyle = "rgba(255,255,255,0.05)";
      roundRect(ctx, cursorX, cursorY, pillW, 20, 10);
      ctx.fill();

      ctx.fillStyle = item.color;
      ctx.beginPath();
      ctx.arc(cursorX + 10, cursorY + 10, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#e2e8f0";
      ctx.textBaseline = "middle";
      ctx.fillText(item.name, cursorX + 18, cursorY + 10.5);
      cursorX += pillW + 8;
    }

    return legendItems.length ? cursorY + 34 : spec.subtitle ? 84 : 64;
  }

  function renderHorizontalBar(ctx, width, height, spec) {
    const unit = spec.unit || "";
    let rows = (spec.rows || []).slice();
    if (spec.sort === "desc") rows.sort((a, b) => b.value - a.value);
    else if (spec.sort === "asc") rows.sort((a, b) => a.value - b.value);

    const uniqueBuckets = [];
    const seen = new Set();
    for (const r of rows) {
      const b = r.bucket || "Additive";
      if (!seen.has(b)) {
        seen.add(b);
        uniqueBuckets.push({ name: b, color: r.color || getBucketColor(b) });
      }
    }

    const topY = drawHeader(ctx, width, spec, uniqueBuckets);
    const bottomPad = 42;

    ctx.font = "600 13px 'Segoe UI', system-ui, -apple-system, sans-serif";
    let longestLabel = 140;
    for (const r of rows) {
      longestLabel = Math.max(longestLabel, ctx.measureText(r.label || "").width);
    }

    let maxRightText = 90;
    for (const r of rows) {
      ctx.font = "700 12.5px 'Segoe UI', system-ui, -apple-system, sans-serif";
      const vw = ctx.measureText(`${Number(r.value) || 0}${unit}`).width;
      ctx.font = "400 11.5px 'Segoe UI', system-ui, -apple-system, sans-serif";
      const nw = r.note ? ctx.measureText(` (${r.note})`).width : 0;
      maxRightText = Math.max(maxRightText, vw + nw);
    }

    const rightPad = Math.min(Math.max(148, maxRightText + 38), width * 0.3);
    const leftPad = Math.min(Math.max(170, longestLabel + 44), width * 0.44);
    const chartW = Math.max(180, width - leftPad - rightPad);
    const availH = Math.max(160, height - topY - bottomPad);

    const maxRaw = Math.max(10, ...rows.map((r) => Number(r.value) || 0));
    const niceMax = getNiceMax(maxRaw);

    // Vertical gridlines
    const ticks = getNiceTickCount(niceMax);
    ctx.lineWidth = 1;
    for (let i = 0; i <= ticks; i++) {
      const val = (niceMax / ticks) * i;
      const gx = leftPad + (val / niceMax) * chartW;
      ctx.strokeStyle = i === 0 ? "#334155" : "rgba(148, 163, 184, 0.14)";
      ctx.beginPath();
      ctx.moveTo(gx, topY);
      ctx.lineTo(gx, topY + availH);
      ctx.stroke();

      ctx.fillStyle = "#64748b";
      ctx.font = "500 11.5px 'Segoe UI', system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(`${Number.isInteger(val) ? val : val.toFixed(1)}${unit}`, gx, topY + availH + 8);
    }

    if (!rows.length) return;
    const stepH = availH / rows.length;
    const barH = Math.min(24, Math.max(12, stepH * 0.62));

    rows.forEach((row, idx) => {
      const cy = topY + idx * stepH + stepH / 2;
      const val = Math.max(0, Number(row.value) || 0);
      const barW = Math.max(3, (val / niceMax) * chartW);
      const color = row.color || getBucketColor(row.bucket);

      // Subtle hover/row guide
      if (idx % 2 === 0) {
        ctx.fillStyle = "rgba(255,255,255,0.018)";
        ctx.fillRect(24, cy - stepH / 2 + 1, width - 48, stepH - 2);
      }

      // Label (never truncated!)
      ctx.fillStyle = "#e2e8f0";
      ctx.font = "600 12.5px 'Segoe UI', system-ui, -apple-system, sans-serif";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      const labelLines = wrapWords(ctx, row.label || "", leftPad - 40);
      if (labelLines.length === 1) {
        ctx.fillText(labelLines[0], leftPad - 14, cy);
      } else {
        ctx.fillText(labelLines[0], leftPad - 14, cy - 7);
        ctx.fillText(labelLines.slice(1).join(" "), leftPad - 14, cy + 8);
      }

      // Bar
      ctx.fillStyle = color;
      roundRect(ctx, leftPad, cy - barH / 2, barW, barH, 6);
      ctx.fill();

      // Value + Note on right
      ctx.textAlign = "left";
      ctx.fillStyle = "#f8fafc";
      ctx.font = "700 12.5px 'Segoe UI', system-ui, -apple-system, sans-serif";
      const valStr = `${val}${unit}`;
      ctx.fillText(valStr, leftPad + barW + 10, cy);

      if (row.note) {
        const vw = ctx.measureText(valStr).width;
        ctx.fillStyle = "#94a3b8";
        ctx.font = "400 11.5px 'Segoe UI', system-ui, -apple-system, sans-serif";
        ctx.fillText(`(${row.note})`, leftPad + barW + 16 + vw, cy);
      }
    });
  }

  function renderVerticalBar(ctx, width, height, spec) {
    const unit = spec.unit || "";
    let rows = (spec.rows || []).slice();
    if (spec.sort === "desc") rows.sort((a, b) => b.value - a.value);
    else if (spec.sort === "asc") rows.sort((a, b) => a.value - b.value);

    const uniqueBuckets = [];
    const seen = new Set();
    for (const r of rows) {
      const b = r.bucket || "Additive";
      if (!seen.has(b)) {
        seen.add(b);
        uniqueBuckets.push({ name: b, color: r.color || getBucketColor(b) });
      }
    }

    const topY = drawHeader(ctx, width, spec, uniqueBuckets) + 12;
    const leftPad = 60;
    const rightPad = 28;
    const bottomPad = 82;
    const chartW = Math.max(200, width - leftPad - rightPad);
    const chartH = Math.max(160, height - topY - bottomPad);

    const maxRaw = Math.max(10, ...rows.map((r) => Number(r.value) || 0));
    const niceMax = getNiceMax(maxRaw);

    // Horizontal gridlines
    const ticks = getNiceTickCount(niceMax);
    for (let i = 0; i <= ticks; i++) {
      const val = (niceMax / ticks) * i;
      const gy = topY + chartH - (val / niceMax) * chartH;
      ctx.strokeStyle = i === 0 ? "#334155" : "rgba(148, 163, 184, 0.14)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(leftPad, gy);
      ctx.lineTo(leftPad + chartW, gy);
      ctx.stroke();

      ctx.fillStyle = "#64748b";
      ctx.font = "500 11.5px 'Segoe UI', system-ui, -apple-system, sans-serif";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(`${Number.isInteger(val) ? val : val.toFixed(1)}${unit}`, leftPad - 10, gy);
    }

    if (!rows.length) return;
    const slotW = chartW / rows.length;
    const barW = Math.min(34, Math.max(10, slotW * 0.56));

    rows.forEach((row, idx) => {
      const cx = leftPad + idx * slotW + slotW / 2;
      const val = Math.max(0, Number(row.value) || 0);
      const barH = Math.max(3, (val / niceMax) * chartH);
      const bx = cx - barW / 2;
      const by = topY + chartH - barH;
      const color = row.color || getBucketColor(row.bucket);

      ctx.fillStyle = color;
      roundRect(ctx, bx, by, barW, barH, 6);
      ctx.fill();

      // Value above bar
      ctx.fillStyle = "#f8fafc";
      ctx.font = "700 11.5px 'Segoe UI', system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.fillText(`${val}${unit}`, cx, by - 4);

      // Word-wrapped x-axis label with ellipsis on overflow
      ctx.fillStyle = "#cbd5e1";
      const labelFontSize = rows.length > 9 ? 10.5 : 11;
      ctx.font = `500 ${labelFontSize}px 'Segoe UI', system-ui, -apple-system, sans-serif`;
      ctx.textBaseline = "top";
      const lines = wrapWords(ctx, row.label || "", Math.max(38, slotW - 10), 3);
      lines.forEach((line, li) => {
        ctx.fillText(line, cx, topY + chartH + 8 + li * 14);
      });
    });
  }

  function renderGroupedBar(ctx, width, height, spec) {
    const unit = spec.unit || "";
    const groups = spec.groups || [];
    const series = spec.series || [];

    const topY = drawHeader(
      ctx,
      width,
      spec,
      series.map((s) => ({ name: s.name, color: s.color || "#38bdf8" }))
    ) + 12;

    const leftPad = 60;
    const rightPad = 28;
    const bottomPad = 56;
    const chartW = Math.max(200, width - leftPad - rightPad);
    const chartH = Math.max(160, height - topY - bottomPad);

    const allVals = series.flatMap((s) => s.values || []).map((v) => Number(v) || 0);
    const niceMax = getNiceMax(Math.max(10, ...allVals));

    const ticks = getNiceTickCount(niceMax);
    for (let i = 0; i <= ticks; i++) {
      const val = (niceMax / ticks) * i;
      const gy = topY + chartH - (val / niceMax) * chartH;
      ctx.strokeStyle = i === 0 ? "#334155" : "rgba(148, 163, 184, 0.14)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(leftPad, gy);
      ctx.lineTo(leftPad + chartW, gy);
      ctx.stroke();

      ctx.fillStyle = "#64748b";
      ctx.font = "500 11.5px 'Segoe UI', system-ui, -apple-system, sans-serif";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(`${Number.isInteger(val) ? val : val.toFixed(1)}${unit}`, leftPad - 10, gy);
    }

    if (!groups.length || !series.length) return;
    const groupW = chartW / groups.length;
    const innerW = groupW * 0.74;
    const barW = Math.min(36, Math.max(10, (innerW - (series.length - 1) * 6) / series.length));

    groups.forEach((groupName, gIdx) => {
      const gCenter = leftPad + gIdx * groupW + groupW / 2;
      const totalClusterW = series.length * barW + (series.length - 1) * 6;
      const startX = gCenter - totalClusterW / 2;

      series.forEach((s, sIdx) => {
        const val = Math.max(0, Number((s.values || [])[gIdx]) || 0);
        const barH = Math.max(2, (val / niceMax) * chartH);
        const bx = startX + sIdx * (barW + 6);
        const by = topY + chartH - barH;

        ctx.fillStyle = s.color || "#38bdf8";
        roundRect(ctx, bx, by, barW, barH, 5);
        ctx.fill();

        ctx.fillStyle = "#f8fafc";
        ctx.font = "700 11px 'Segoe UI', system-ui, -apple-system, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "bottom";
        const formatted = Number.isInteger(val) ? String(val) : val.toFixed(1);
        ctx.fillText(`${formatted}${unit}`, bx + barW / 2, by - 4);
      });

      ctx.fillStyle = "#e2e8f0";
      ctx.font = "600 12px 'Segoe UI', system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      const lines = wrapWords(ctx, groupName, groupW - 10, 2);
      lines.forEach((line, li) => {
        ctx.fillText(line, gCenter, topY + chartH + 10 + li * 15);
      });
    });
  }

  function renderLine(ctx, width, height, spec) {
    const unit = spec.unit || "";
    // Support both explicit `series` and custom `rows` (where x = label/index, y = value)
    let series = spec.series;
    if (!series && spec.rows) {
      series = [
        {
          name: spec.title || "Series",
          color: "#38bdf8",
          points: spec.rows.map((r, i) => ({
            x: isNaN(Number(r.label)) ? i : Number(r.label),
            label: r.label,
            y: Number(r.value) || 0
          }))
        }
      ];
    }
    series = series || [];

    const topY = drawHeader(
      ctx,
      width,
      spec,
      series.map((s) => ({ name: s.name, color: s.color || "#38bdf8" }))
    ) + 12;

    const leftPad = 62;
    const rightPad = 36;
    const bottomPad = 56;
    const chartW = Math.max(200, width - leftPad - rightPad);
    const chartH = Math.max(160, height - topY - bottomPad);

    const allPts = series.flatMap((s) => s.points || []);
    if (!allPts.length) return;

    const minX = Math.min(...allPts.map((p) => Number(p.x) || 0));
    const maxX = Math.max(...allPts.map((p) => Number(p.x) || 0));
    const maxY = Math.max(10, ...allPts.map((p) => Number(p.y) || 0));
    const niceMaxY = getNiceMax(maxY);

    // Horizontal gridlines
    const ticks = getNiceTickCount(niceMaxY);
    for (let i = 0; i <= ticks; i++) {
      const val = (niceMaxY / ticks) * i;
      const gy = topY + chartH - (val / niceMaxY) * chartH;
      ctx.strokeStyle = i === 0 ? "#334155" : "rgba(148, 163, 184, 0.14)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(leftPad, gy);
      ctx.lineTo(leftPad + chartW, gy);
      ctx.stroke();

      ctx.fillStyle = "#64748b";
      ctx.font = "500 11.5px 'Segoe UI', system-ui, -apple-system, sans-serif";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(`${Number.isInteger(val) ? val : val.toFixed(1)}${unit}`, leftPad - 10, gy);
    }

    const spanX = maxX - minX || 1;
    const firstPts = series[0].points || [];
    firstPts.forEach((pt) => {
      const px = leftPad + (((Number(pt.x) || 0) - minX) / spanX) * chartW;
      ctx.strokeStyle = "rgba(148, 163, 184, 0.08)";
      ctx.beginPath();
      ctx.moveTo(px, topY);
      ctx.lineTo(px, topY + chartH);
      ctx.stroke();

      ctx.fillStyle = "#94a3b8";
      ctx.font = "500 11.5px 'Segoe UI', system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(pt.label !== undefined ? String(pt.label) : String(pt.x), px, topY + chartH + 8);
    });

    if (spec.xLabel) {
      ctx.fillStyle = "#64748b";
      ctx.font = "600 11.5px 'Segoe UI', system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(spec.xLabel, leftPad + chartW / 2, topY + chartH + 28);
    }

    series.forEach((s) => {
      const pts = s.points || [];
      if (!pts.length) return;
      const color = s.color || "#38bdf8";

      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.beginPath();
      pts.forEach((pt, idx) => {
        const px = leftPad + (((Number(pt.x) || 0) - minX) / spanX) * chartW;
        const py = topY + chartH - ((Number(pt.y) || 0) / niceMaxY) * chartH;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      pts.forEach((pt, idx) => {
        const px = leftPad + (((Number(pt.x) || 0) - minX) / spanX) * chartW;
        const py = topY + chartH - ((Number(pt.y) || 0) / niceMaxY) * chartH;
        ctx.fillStyle = "#14161c";
        ctx.beginPath();
        ctx.arc(px, py, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(px, py, 3.5, 0, Math.PI * 2);
        ctx.fill();

        if (idx === 0 || idx === pts.length - 1 || pts.length <= 6) {
          ctx.fillStyle = "#e2e8f0";
          ctx.font = "600 10.5px 'Segoe UI', system-ui, -apple-system, sans-serif";
          let labelX = px;
          if (idx === 0) {
            ctx.textAlign = "left";
            labelX = px + 8;
          } else if (idx === pts.length - 1) {
            ctx.textAlign = "right";
            labelX = px - 8;
          } else {
            ctx.textAlign = "center";
          }
          ctx.textBaseline = "bottom";
          ctx.fillText(`${pt.y}${unit}`, labelX, py - 8);
        }
      });
    });
  }

  function renderChart(canvas, spec, opts = {}) {
    if (!canvas || !spec) return;
    const width = opts.width || Math.max(640, canvas.clientWidth || 860);
    const rowCount = (spec.rows && spec.rows.length) || 6;
    const autoHeight =
      spec.type === "horizontalBar" ? Math.max(380, 140 + rowCount * 36) : 440;
    const height = opts.height || autoHeight;
    const dpr = opts.dpr || 2;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = "100%";
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Obsidian card background
    ctx.fillStyle = "#14161c";
    roundRect(ctx, 0, 0, width, height, 18);
    ctx.fill();

    ctx.strokeStyle = "#262b38";
    ctx.lineWidth = 1.5;
    roundRect(ctx, 0.75, 0.75, width - 1.5, height - 1.5, 18);
    ctx.stroke();

    if (spec.type === "verticalBar") {
      renderVerticalBar(ctx, width, height, spec);
    } else if (spec.type === "groupedBar") {
      renderGroupedBar(ctx, width, height, spec);
    } else if (spec.type === "line") {
      renderLine(ctx, width, height, spec);
    } else {
      renderHorizontalBar(ctx, width, height, spec);
    }
  }

  function exportCanvasPNG(canvas, filename) {
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = filename || "aniimo-chart.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  global.ANIIMO_CHARTS = {
    renderChart,
    exportCanvasPNG,
    getBucketColor
  };
})(typeof window !== "undefined" ? window : globalThis);
