/* InsightsLake v0.5.1 - Interactive Modules for Multi-Source Die Shots, Multi-Backend CPU PPA, GPU & Silicon IP, and Articles */
(function () {
  const getLang = () => (window.InsightsLakeApp ? window.InsightsLakeApp.getLang() : localStorage.getItem("insightslake-language") || "en");
  const isZh = () => getLang() === "zh";
  const esc = (v) =>
    String(v ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  const fmt = (v, d = 1) =>
    Number.isFinite(v)
      ? Number(v).toLocaleString(isZh() ? "zh-CN" : "en-US", { minimumFractionDigits: d, maximumFractionDigits: d })
      : "--";
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

  const VENDOR_COLORS = {
    Apple: "#38bdf8",
    AMD: "#f97316",
    Intel: "#60a5fa",
    Qualcomm: "#a78bfa",
    ARM: "#2dd4bf",
    NVIDIA: "#4ade80",
    Xiaomi: "#fb7185",
    Samsung: "#818cf8",
    MediaTek: "#34d399",
    Huawei: "#f43f5e",
    Loongson: "#fbbf24",
    "UCIe Consortium": "#2dd4bf",
  };

  const REGION_COLORS = {
    cpu: { fill: "rgba(45, 212, 191, 0.24)", stroke: "#2dd4bf" },
    ecore: { fill: "rgba(56, 189, 248, 0.24)", stroke: "#38bdf8" },
    gpu: { fill: "rgba(74, 222, 128, 0.24)", stroke: "#4ade80" },
    npu: { fill: "rgba(167, 139, 250, 0.26)", stroke: "#a78bfa" },
    cache: { fill: "rgba(251, 191, 36, 0.26)", stroke: "#fbbf24" },
    io: { fill: "rgba(251, 113, 133, 0.24)", stroke: "#fb7185" },
  };

  /* =========================================================================
   * 1. MULTI-SOURCE DIE SHOT GALLERY & INTERACTIVE PIXEL-TO-MM2 RULER
   * ========================================================================= */
  const dieState = {
    vendor: "__all",
    category: "__all",
    artist: "__all",
    search: "",
    activeShot: null,
    activeImg: null,
    zoom: 1,
    panX: 0,
    panY: 0,
    mode: "measure",
    showOverlay: true,
    dragging: false,
    dragStart: null,
    measureRect: null,
    panStart: null,
    lastDrawBox: null,
  };

  function initDieShotsPage() {
    const grid = document.getElementById("dieshotGrid");
    if (!grid || !window.INSIGHTS_SILICON?.dieshots) return;

    const vendorSel = document.getElementById("dieVendorFilter");
    const catSel = document.getElementById("dieCategoryFilter");
    const artistSel = document.getElementById("dieArtistFilter");
    const searchInput = document.getElementById("dieSearchInput");

    const vendors = [...new Set(window.INSIGHTS_SILICON.dieshots.map((d) => d.vendor))].sort();
    const artists = [...new Set(window.INSIGHTS_SILICON.dieshots.map((d) => d.artistGroup || d.artist))].sort();

    const fillDieFilters = () => {
      const zh = isZh();
      if (vendorSel) {
        const cur = vendorSel.value || "__all";
        vendorSel.innerHTML = [
          `<option value="__all">${zh ? "全部厂商" : "All vendors"}</option>`,
          ...vendors.map((v) => `<option value="${esc(v)}">${esc(v)}</option>`),
        ].join("");
        vendorSel.value = cur;
      }
      if (catSel) {
        const cur = catSel.value || "__all";
        const cats = [
          ["__all", zh ? "全部分类" : "All categories"],
          ["cpu", zh ? "CPU / 移动 SoC" : "CPU & SoC"],
          ["gpu", zh ? "独立 GPU / AI 芯片" : "GPU & AI Accelerators"],
          ["apu", zh ? "主机 / 掌机 APU" : "Console & Handheld APU"],
          ["io", zh ? "I/O Die 与封装瓦片" : "I/O Die & Tiles"],
          ["classic", zh ? "经典架构 / 微控制器" : "Historic & MCU Silicon"],
        ];
        catSel.innerHTML = cats.map(([k, label]) => `<option value="${k}">${esc(label)}</option>`).join("");
        catSel.value = cur;
      }
      if (artistSel) {
        const cur = artistSel.value || "__all";
        artistSel.innerHTML = [
          `<option value="__all">${zh ? "全部图源 / 摄影师" : "All sources / creators"}</option>`,
          ...artists.map((a) => `<option value="${esc(a)}">${esc(a)}</option>`),
        ].join("");
        artistSel.value = cur;
      }
      if (searchInput) {
        searchInput.placeholder = zh ? "搜索芯片、工艺、架构或摄影师..." : "Search chip, process, arch, artist...";
      }
    };

    const renderGallery = () => {
      const zh = isZh();
      const allShots = window.INSIGHTS_SILICON.dieshots;
      const groupCounts = allShots.reduce((acc, s) => {
        if (s.chipGroup) acc[s.chipGroup] = (acc[s.chipGroup] || 0) + 1;
        return acc;
      }, {});

      const shots = allShots.filter((d) => {
        if (dieState.vendor !== "__all" && d.vendor !== dieState.vendor) return false;
        if (dieState.category !== "__all" && d.category !== dieState.category) return false;
        if (dieState.artist !== "__all" && (d.artistGroup || d.artist) !== dieState.artist) return false;
        if (dieState.search) {
          const hay = `${d.name} ${d.nameZh} ${d.vendor} ${d.architecture} ${d.processNode} ${d.artist} ${d.chipGroup || ""} ${d.summaryEn} ${d.summaryZh}`.toLowerCase();
          if (!hay.includes(dieState.search)) return false;
        }
        return true;
      });

      const countEl = document.getElementById("dieshotCount");
      if (countEl) {
        countEl.textContent = zh
          ? `显示 ${shots.length} / 共 ${allShots.length} 张经人工审核实拍 Die Shot`
          : `Showing ${shots.length} of ${allShots.length} visually audited die shots`;
      }

      if (!shots.length) {
        grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">${zh ? "没有匹配的 Die Shot" : "No matching die shots"}</div>`;
        return;
      }

      grid.innerHTML = shots
        .map((shot) => {
          const title = zh ? shot.nameZh : shot.name;
          const areaLabel = Number.isFinite(shot.dieAreaMm2) ? `${fmt(shot.dieAreaMm2, 1)} mm2` : shot.shotType;
          const altCount = shot.chipGroup ? (groupCounts[shot.chipGroup] || 1) : 1;
          const tagText =
            altCount > 1
              ? zh
                ? `${altCount} 源对比`
                : `${altCount} sources`
              : Array.isArray(shot.regions) && shot.regions.length
                ? zh
                  ? "含区划标注"
                  : "Annotated"
                : shot.shotType;
          return `
            <article class="dieshot-card" data-die-slug="${esc(shot.slug)}" tabindex="0">
              <div class="dieshot-thumb">
                <img src="${esc(shot.image)}" alt="${esc(title)}" loading="lazy" />
              </div>
              <div class="dieshot-body">
                <div class="dieshot-top">
                  <span>${esc(shot.vendor)} | ${esc(shot.processNode)}</span>
                  <span>${esc(areaLabel)}</span>
                </div>
                <h3>${esc(title)}</h3>
                <div class="dieshot-specs">${esc(shot.architecture)}</div>
                <div class="dieshot-credit">
                  <span>${esc(shot.artist)}</span>
                  <span>${esc(tagText)}</span>
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      grid.querySelectorAll("[data-die-slug]").forEach((card) => {
        const open = () => openDieInspector(card.dataset.dieSlug);
        card.addEventListener("click", open);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        });
      });
    };

    vendorSel?.addEventListener("change", () => {
      dieState.vendor = vendorSel.value;
      renderGallery();
    });
    catSel?.addEventListener("change", () => {
      dieState.category = catSel.value;
      renderGallery();
    });
    artistSel?.addEventListener("change", () => {
      dieState.artist = artistSel.value;
      renderGallery();
    });
    searchInput?.addEventListener("input", () => {
      dieState.search = searchInput.value.trim().toLowerCase();
      renderGallery();
    });

    setupDieInspectorControls();
    fillDieFilters();
    renderGallery();

    window.addEventListener("insightslake:langchange", () => {
      fillDieFilters();
      renderGallery();
      if (dieState.activeShot) {
        renderInspectorSidebar(dieState.activeShot);
        drawInspectorCanvas();
      }
    });

    const hashSlug = location.hash.replace(/^#/, "");
    if (hashSlug) {
      openDieInspector(hashSlug);
    }
  }

  function setupDieInspectorControls() {
    const modal = document.getElementById("dieInspectorModal");
    const canvas = document.getElementById("dieInspectorCanvas");
    if (!modal || !canvas) return;

    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.closest("[data-modal-close]")) {
        modal.classList.remove("open");
        if (location.hash) history.replaceState(null, "", location.pathname);
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) {
        modal.classList.remove("open");
      }
    });

    document.getElementById("dieZoomIn")?.addEventListener("click", () => {
      dieState.zoom = clamp(dieState.zoom * 1.35, 1, 5);
      drawInspectorCanvas();
    });
    document.getElementById("dieZoomOut")?.addEventListener("click", () => {
      dieState.zoom = clamp(dieState.zoom / 1.35, 1, 5);
      if (dieState.zoom <= 1.01) {
        dieState.panX = 0;
        dieState.panY = 0;
      }
      drawInspectorCanvas();
    });
    document.getElementById("dieZoomReset")?.addEventListener("click", () => {
      dieState.zoom = 1;
      dieState.panX = 0;
      dieState.panY = 0;
      dieState.measureRect = null;
      updateRulerReadout();
      drawInspectorCanvas();
    });

    const overlayToggle = document.getElementById("dieOverlayToggle");
    overlayToggle?.addEventListener("change", () => {
      dieState.showOverlay = overlayToggle.checked;
      drawInspectorCanvas();
    });

    document.querySelectorAll("[data-die-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        dieState.mode = btn.dataset.dieMode;
        document.querySelectorAll("[data-die-mode]").forEach((b) => b.classList.toggle("active", b === btn));
        canvas.style.cursor = dieState.mode === "pan" ? "grab" : "crosshair";
      });
    });

    const pointerToNorm = (evt) => {
      const rect = canvas.getBoundingClientRect();
      const cx = ((evt.clientX - rect.left) / rect.width) * canvas.width;
      const cy = ((evt.clientY - rect.top) / rect.height) * canvas.height;
      const box = dieState.lastDrawBox;
      if (!box) return null;
      return {
        nx: clamp((cx - box.dx) / box.dw, 0, 1),
        ny: clamp((cy - box.dy) / box.dh, 0, 1),
      };
    };

    canvas.addEventListener("pointerdown", (evt) => {
      const pt = pointerToNorm(evt);
      if (!pt) return;
      canvas.setPointerCapture(evt.pointerId);
      dieState.dragging = true;
      if (dieState.mode === "pan") {
        dieState.panStart = { x: evt.clientX, y: evt.clientY, ox: dieState.panX, oy: dieState.panY };
        canvas.style.cursor = "grabbing";
      } else {
        dieState.dragStart = pt;
        dieState.measureRect = { x1: pt.nx, y1: pt.ny, x2: pt.nx, y2: pt.ny };
        drawInspectorCanvas();
      }
    });

    canvas.addEventListener("pointermove", (evt) => {
      if (!dieState.dragging) return;
      if (dieState.mode === "pan" && dieState.panStart) {
        const rect = canvas.getBoundingClientRect();
        const scale = canvas.width / Math.max(1, rect.width);
        dieState.panX = dieState.panStart.ox + (evt.clientX - dieState.panStart.x) * scale;
        dieState.panY = dieState.panStart.oy + (evt.clientY - dieState.panStart.y) * scale;
        drawInspectorCanvas();
      } else if (dieState.dragStart) {
        const pt = pointerToNorm(evt);
        if (!pt) return;
        dieState.measureRect = {
          x1: Math.min(dieState.dragStart.nx, pt.nx),
          y1: Math.min(dieState.dragStart.ny, pt.ny),
          x2: Math.max(dieState.dragStart.nx, pt.nx),
          y2: Math.max(dieState.dragStart.ny, pt.ny),
        };
        updateRulerReadout();
        drawInspectorCanvas();
      }
    });

    const endDrag = () => {
      dieState.dragging = false;
      if (dieState.mode === "pan") canvas.style.cursor = "grab";
    };
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);

    canvas.addEventListener(
      "wheel",
      (evt) => {
        evt.preventDefault();
        const factor = evt.deltaY < 0 ? 1.15 : 1 / 1.15;
        dieState.zoom = clamp(dieState.zoom * factor, 1, 5);
        if (dieState.zoom <= 1.01) {
          dieState.panX = 0;
          dieState.panY = 0;
        }
        drawInspectorCanvas();
      },
      { passive: false },
    );
  }

  function openDieInspector(slug) {
    const shot = window.INSIGHTS_SILICON?.dieshots?.find((d) => d.slug === slug);
    const modal = document.getElementById("dieInspectorModal");
    if (!shot || !modal) return;

    dieState.activeShot = shot;
    dieState.zoom = 1;
    dieState.panX = 0;
    dieState.panY = 0;
    dieState.measureRect = null;
    dieState.showOverlay = Array.isArray(shot.regions) && shot.regions.length > 0;
    const overlayToggle = document.getElementById("dieOverlayToggle");
    if (overlayToggle) {
      overlayToggle.checked = dieState.showOverlay;
      overlayToggle.disabled = !dieState.showOverlay;
    }

    renderInspectorSidebar(shot);
    updateRulerReadout();
    modal.classList.add("open");

    const img = new Image();
    img.onload = () => {
      dieState.activeImg = img;
      drawInspectorCanvas();
    };
    img.src = shot.image;
  }

  function renderInspectorSidebar(shot) {
    const zh = isZh();
    const titleEl = document.getElementById("dieInspectorTitle");
    const sideEl = document.getElementById("dieInspectorSidebar");
    if (titleEl) titleEl.textContent = zh ? shot.nameZh : shot.name;
    if (!sideEl) return;

    const dims =
      Number.isFinite(shot.dieWidthMm) && Number.isFinite(shot.dieHeightMm)
        ? `${fmt(shot.dieWidthMm, 2)} x ${fmt(shot.dieHeightMm, 2)} mm`
        : "--";

    // Find sibling captures of the same chip from other creators/layers
    const siblings = shot.chipGroup
      ? window.INSIGHTS_SILICON.dieshots.filter((d) => d.chipGroup === shot.chipGroup && d.slug !== shot.slug)
      : [];
    const siblingsHtml = siblings.length
      ? `
        <div style="margin:12px 0;padding:10px 12px;border-radius:var(--radius-md);background:var(--bg-subtle);border:1px solid var(--accent-border)">
          <div style="font-size:12px;font-weight:600;color:var(--accent)">${zh ? "同芯片其他来源 / 视角切换" : "Compare Other Sources / Views of This Chip"}</div>
          <div class="alt-sources-list">
            ${siblings
              .map(
                (s) =>
                  `<button type="button" class="btn btn-sm" data-switch-die="${esc(s.slug)}">${esc(s.artistGroup || s.artist)} (${esc(s.shotType)})</button>`,
              )
              .join("")}
          </div>
        </div>
      `
      : "";

    const regionsHtml =
      Array.isArray(shot.regions) && shot.regions.length
        ? `
          <h4 style="margin:12px 0 6px;font-size:13px">${zh ? "已标定功能区块" : "Calibrated Floorplan Regions"}</h4>
          <div class="region-list">
            ${shot.regions
              .map((r) => {
                const c = (REGION_COLORS[r.type] || REGION_COLORS.cpu).stroke;
                return `<div class="region-row"><span><span class="swatch" style="background:${c};margin-right:6px"></span>${esc(zh ? r.labelZh : r.label)}</span><strong class="mono">${fmt(r.areaMm2, 1)} mm2</strong></div>`;
              })
              .join("")}
          </div>
        `
        : "";

    sideEl.innerHTML = `
      <div class="spec-list">
        <div class="spec-item"><span>${zh ? "厂商 / 制程" : "Vendor / Node"}</span><strong>${esc(shot.vendor)} / ${esc(shot.processNode)}</strong></div>
        <div class="spec-item"><span>${zh ? "芯片面积" : "Die Area"}</span><strong>${Number.isFinite(shot.dieAreaMm2) ? `${fmt(shot.dieAreaMm2, 1)} mm2` : "--"}</strong></div>
        <div class="spec-item"><span>${zh ? "标定尺寸" : "Calibrated Dim"}</span><strong>${esc(dims)}</strong></div>
        <div class="spec-item"><span>${zh ? "拍摄类型" : "Capture Type"}</span><strong>${esc(shot.shotType)}</strong></div>
      </div>
      <p style="font-size:13.5px;color:var(--text-secondary);margin-bottom:8px">${esc(zh ? shot.summaryZh : shot.summaryEn)}</p>
      ${siblingsHtml}
      ${regionsHtml}
      <div class="attribution-box">
        <div style="font-weight:600;color:var(--text);margin-bottom:4px">${zh ? "图像出处与版权署名" : "Source Attribution & Credit"}</div>
        <div>${zh ? "摄影师 / 来源：" : "Creator / Source: "}<strong>${esc(shot.artist)}</strong></div>
        <div>${zh ? "许可 / 说明：" : "License / Terms: "}<span class="mono">${esc(shot.license)}</span></div>
        <div>${zh ? "发布平台：" : "Platform: "}${esc(shot.sourcePlatform)}</div>
        <div style="margin-top:8px">
          <a class="btn btn-sm btn-primary" href="${esc(shot.sourceUrl)}" target="_blank" rel="noopener noreferrer">${zh ? "访问原始发布页" : "View Original Source"}</a>
        </div>
      </div>
    `;

    sideEl.querySelectorAll("[data-switch-die]").forEach((btn) => {
      btn.addEventListener("click", () => openDieInspector(btn.dataset.switchDie));
    });
  }

  function updateRulerReadout() {
    const out = document.getElementById("dieRulerReadout");
    if (!out || !dieState.activeShot) return;
    const zh = isZh();
    const shot = dieState.activeShot;
    const hasCal = Number.isFinite(shot.dieWidthMm) && Number.isFinite(shot.dieHeightMm) && Number.isFinite(shot.dieAreaMm2);

    if (!dieState.measureRect) {
      out.textContent = hasCal
        ? zh
          ? `标尺已就绪 (${fmt(shot.dieWidthMm, 2)} x ${fmt(shot.dieHeightMm, 2)} mm)：在图像上按住鼠标左键拖选任意矩形即可实时测算 mm2 面积。`
          : `Ruler calibrated (${fmt(shot.dieWidthMm, 2)} x ${fmt(shot.dieHeightMm, 2)} mm): drag any rectangle on the die image to measure real mm2 area.`
        : zh
          ? "该图未提供绝对物理宽长标定；仍可框选查看相对像素占比 (%)。"
          : "No linear mm calibration bound; drag to inspect relative area share (%).";
      return;
    }

    const r = dieState.measureRect;
    const fracW = Math.max(0, r.x2 - r.x1);
    const fracH = Math.max(0, r.y2 - r.y1);
    const pctArea = fracW * fracH * 100;
    if (hasCal) {
      const wMm = fracW * shot.dieWidthMm;
      const hMm = fracH * shot.dieHeightMm;
      const areaMm2 = wMm * hMm;
      const diePct = (areaMm2 / shot.dieAreaMm2) * 100;
      out.textContent = zh
        ? `实测选区：${fmt(wMm, 2)} mm x ${fmt(hMm, 2)} mm = ${fmt(areaMm2, 2)} mm2（约占全芯片 ${fmt(diePct, 1)}%）`
        : `Selection: ${fmt(wMm, 2)} mm x ${fmt(hMm, 2)} mm = ${fmt(areaMm2, 2)} mm2 (${fmt(diePct, 1)}% of die area)`;
    } else {
      out.textContent = zh
        ? `选区占画面比例：宽 ${fmt(fracW * 100, 1)}% x 高 ${fmt(fracH * 100, 1)}% = 占画面面积 ${fmt(pctArea, 1)}%`
        : `Frame share: ${fmt(fracW * 100, 1)}% W x ${fmt(fracH * 100, 1)}% H = ${fmt(pctArea, 1)}% of image`;
    }
  }

  function drawInspectorCanvas() {
    const canvas = document.getElementById("dieInspectorCanvas");
    if (!canvas || !dieState.activeImg || !dieState.activeShot) return;
    const ctx = canvas.getContext("2d");
    const cw = canvas.width;
    const ch = canvas.height;
    const img = dieState.activeImg;

    ctx.fillStyle = "#060a0f";
    ctx.fillRect(0, 0, cw, ch);

    const baseScale = Math.min((cw - 24) / img.naturalWidth, (ch - 24) / img.naturalHeight);
    const scale = baseScale * dieState.zoom;
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    const dx = (cw - dw) / 2 + dieState.panX;
    const dy = (ch - dh) / 2 + dieState.panY;
    dieState.lastDrawBox = { dx, dy, dw, dh };

    ctx.drawImage(img, dx, dy, dw, dh);

    const shot = dieState.activeShot;
    if (dieState.showOverlay && Array.isArray(shot.regions) && shot.regions.length) {
      const zh = isZh();
      shot.regions.forEach((r) => {
        const style = REGION_COLORS[r.type] || REGION_COLORS.cpu;
        const rx = dx + r.x * dw;
        const ry = dy + r.y * dh;
        const rw = r.w * dw;
        const rh = r.h * dh;
        ctx.fillStyle = style.fill;
        ctx.fillRect(rx, ry, rw, rh);
        ctx.strokeStyle = style.stroke;
        ctx.lineWidth = 2;
        ctx.strokeRect(rx, ry, rw, rh);

        const text = `${zh ? r.labelZh : r.label} (${fmt(r.areaMm2, 1)} mm2)`;
        ctx.font = "600 12px 'Plus Jakarta Sans', sans-serif";
        const tw = ctx.measureText(text).width + 10;
        ctx.fillStyle = "rgba(6, 10, 15, 0.84)";
        ctx.fillRect(rx + 2, ry + 2, Math.min(tw, rw - 4), 20);
        ctx.fillStyle = "#eef2f6";
        ctx.fillText(text, rx + 7, ry + 16, Math.max(20, rw - 12));
      });
    }

    if (dieState.measureRect) {
      const r = dieState.measureRect;
      const rx = dx + r.x1 * dw;
      const ry = dy + r.y1 * dh;
      const rw = (r.x2 - r.x1) * dw;
      const rh = (r.y2 - r.y1) * dh;
      ctx.fillStyle = "rgba(45, 212, 191, 0.22)";
      ctx.fillRect(rx, ry, rw, rh);
      ctx.save();
      ctx.setLineDash([6, 4]);
      ctx.strokeStyle = "#2dd4bf";
      ctx.lineWidth = 2.2;
      ctx.strokeRect(rx, ry, rw, rh);
      ctx.restore();
    }

    const zoomBadge = document.getElementById("dieZoomLabel");
    if (zoomBadge) zoomBadge.textContent = `${fmt(dieState.zoom, 1)}x`;
  }

  /* =========================================================================
   * 2. CPU SINGLE-CORE AREA & PPA LAB (ALL BACKEND/CACHE VARIANTS + BEST-IN-CLASS CHART + ZERO-OCCLUSION HOVER)
   * ========================================================================= */
  const ppaState = {
    boundary: "onlyL1",
    normalizeMode: "raw",
    chartScope: "bestArch", // "bestArch" | "bestVendor" | "all"
    targetNodeDensity: 215.6,
    metric: "specInt2017",
    chartMode: "areaVsPerf",
    vendor: "__all",
    coreType: "__all",
    sortKey: "perfPerMm2",
    sortAsc: false,
    plottedPoints: [],
    hoveredId: null,
    pinnedId: null,
    lastPlotMeta: null,
  };

  function computeCoreMetrics(rawCore) {
    const core = {
      coreId: rawCore.core_id || rawCore.coreId,
      vendor: rawCore.vendor,
      archGroup: rawCore.arch_group || rawCore.archGroup || rawCore.microarch,
      implementer: rawCore.implementer || rawCore.reference_chip || rawCore.vendor,
      microarch: rawCore.microarch,
      coreType: rawCore.core_type || rawCore.coreType,
      referenceChip: rawCore.reference_chip || rawCore.referenceChip,
      processNode: rawCore.process_node || rawCore.processNode,
      nodeLogicDensity: Number(rawCore.node_logic_density ?? rawCore.nodeLogicDensity),
      clockGhz: Number(rawCore.clock_ghz ?? rawCore.clockGhz),
      specInt2017: Number(rawCore.specint2017_1t ?? rawCore.specInt2017),
      specFp2017: Number(rawCore.specfp2017_1t ?? rawCore.specFp2017),
      corePowerW: Number(rawCore.core_power_w ?? rawCore.corePowerW),
      areaOnlyL1Mm2: Number(rawCore.area_only_l1_mm2 ?? rawCore.areaOnlyL1Mm2),
      areaWithL2Mm2: Number(rawCore.area_with_l2_mm2 ?? rawCore.areaWithL2Mm2),
      areaWithL3Mm2: Number(rawCore.area_with_l3_mm2 ?? rawCore.areaWithL3Mm2),
      cacheConfig: rawCore.cache_config || `${rawCore.l2_topology || ""} / ${rawCore.l3_per_core_mb || 0}MB L3/c`,
      isBestForArch: rawCore.is_best_for_arch !== undefined ? Boolean(rawCore.is_best_for_arch) : true,
      isBestForVendor: rawCore.is_best_for_vendor !== undefined ? Boolean(rawCore.is_best_for_vendor) : true,
      notesEn: rawCore.notes_en || rawCore.notesEn || "",
      notesZh: rawCore.notes_zh || rawCore.notesZh || "",
    };
    const rawArea =
      ppaState.boundary === "withL3"
        ? core.areaWithL3Mm2
        : ppaState.boundary === "withL2"
          ? core.areaWithL2Mm2
          : core.areaOnlyL1Mm2;
    const scaleFactor = ppaState.normalizeMode === "iso" ? core.nodeLogicDensity / ppaState.targetNodeDensity : 1;
    const effArea = rawArea * scaleFactor;
    const ipcInt = core.specInt2017 / core.clockGhz;
    const score =
      ppaState.metric === "specFp2017"
        ? core.specFp2017
        : ppaState.metric === "ipcInt"
          ? ipcInt
          : core.specInt2017;
    const perfPerMm2 = effArea > 0 ? score / effArea : 0;
    const perfPerW = core.corePowerW > 0 ? core.specInt2017 / core.corePowerW : 0;
    return {
      ...core,
      rawArea,
      effArea,
      ipcInt,
      score,
      perfPerMm2,
      perfPerW,
    };
  }

  function selectChartRows(allFiltered) {
    if (ppaState.chartScope === "all") return allFiltered;
    if (ppaState.chartScope === "bestVendor") {
      // Pick the single strongest representative per (vendor, coreType) for current metric
      const buckets = new Map();
      for (const row of allFiltered) {
        const key = `${row.vendor}::${row.coreType}`;
        const prev = buckets.get(key);
        if (!prev || row.score > prev.score) {
          buckets.set(key, row);
        }
      }
      return [...buckets.values()];
    }
    // Default: Best per Microarchitecture (dynamically uses isBestForArch or highest score in archGroup)
    const buckets = new Map();
    for (const row of allFiltered) {
      const key = row.archGroup;
      const prev = buckets.get(key);
      if (!prev) {
        buckets.set(key, row);
      } else if (row.isBestForArch && !prev.isBestForArch) {
        buckets.set(key, row);
      } else if (row.isBestForArch === prev.isBestForArch && row.score > prev.score) {
        buckets.set(key, row);
      }
    }
    return [...buckets.values()];
  }

  function initPpaPage() {
    const canvas = document.getElementById("ppaScatterCanvas");
    if (!canvas || !window.INSIGHTS_SILICON?.cpuPpa) return;

    const vendorSel = document.getElementById("ppaVendorFilter");
    const typeSel = document.getElementById("ppaTypeFilter");
    const metricSel = document.getElementById("ppaMetricSelect");
    const chartSel = document.getElementById("ppaChartMode");
    const targetSel = document.getElementById("ppaTargetNode");

    const vendors = [...new Set(window.INSIGHTS_SILICON.cpuPpa.map((c) => c.vendor))].sort();
    const fillPpaFilters = () => {
      const zh = isZh();
      if (vendorSel) {
        const cur = vendorSel.value || "__all";
        vendorSel.innerHTML = [
          `<option value="__all">${zh ? "全部厂商" : "All vendors"}</option>`,
          ...vendors.map((v) => `<option value="${esc(v)}">${esc(v)}</option>`),
        ].join("");
        vendorSel.value = cur;
      }
      if (typeSel) {
        const cur = typeSel.value || "__all";
        typeSel.innerHTML = [
          `<option value="__all">${zh ? "全部核心类型" : "All core types"}</option>`,
          `<option value="P-Core">P-Core (${zh ? "大核" : "Performance"})</option>`,
          `<option value="E-Core">E-Core (${zh ? "能效小核" : "Efficiency"})</option>`,
          `<option value="Dense">Dense (${zh ? "高密核心 Zen 4c/5c" : "Dense Zen 4c/5c"})</option>`,
        ].join("");
        typeSel.value = cur;
      }
    };

    const renderAll = () => {
      const zh = isZh();
      if (targetSel) targetSel.disabled = ppaState.normalizeMode !== "iso";

      const allFiltered = window.INSIGHTS_SILICON.cpuPpa
        .map(computeCoreMetrics)
        .filter((c) => ppaState.vendor === "__all" || c.vendor === ppaState.vendor)
        .filter((c) => ppaState.coreType === "__all" || c.coreType === ppaState.coreType);

      const chartRows = selectChartRows(allFiltered);

      renderPpaKpis(chartRows, allFiltered, zh);
      drawPpaScatter(canvas, chartRows, zh);
      renderPpaHoverBar(chartRows, zh);
      renderStackedCacheBars(chartRows, zh);
      renderPpaTable(allFiltered, chartRows, zh);
      renderCustomPpaCalc(zh);
    };

    document.querySelectorAll("[data-ppa-boundary]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ppaState.boundary = btn.dataset.ppaBoundary;
        document.querySelectorAll("[data-ppa-boundary]").forEach((b) => b.classList.toggle("active", b === btn));
        renderAll();
      });
    });

    document.querySelectorAll("[data-ppa-norm]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ppaState.normalizeMode = btn.dataset.ppaNorm;
        document.querySelectorAll("[data-ppa-norm]").forEach((b) => b.classList.toggle("active", b === btn));
        renderAll();
      });
    });

    document.querySelectorAll("[data-ppa-scope]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ppaState.chartScope = btn.dataset.ppaScope;
        document.querySelectorAll("[data-ppa-scope]").forEach((b) => b.classList.toggle("active", b === btn));
        ppaState.hoveredId = null;
        ppaState.pinnedId = null;
        renderAll();
      });
    });

    vendorSel?.addEventListener("change", () => {
      ppaState.vendor = vendorSel.value;
      renderAll();
    });
    typeSel?.addEventListener("change", () => {
      ppaState.coreType = typeSel.value;
      renderAll();
    });
    metricSel?.addEventListener("change", () => {
      ppaState.metric = metricSel.value;
      renderAll();
    });
    chartSel?.addEventListener("change", () => {
      ppaState.chartMode = chartSel.value;
      renderAll();
    });
    targetSel?.addEventListener("change", () => {
      ppaState.targetNodeDensity = Number(targetSel.value) || 215.6;
      renderAll();
    });

    document.querySelectorAll("[data-ppa-sort]").forEach((th) => {
      th.addEventListener("click", () => {
        const key = th.dataset.ppaSort;
        if (ppaState.sortKey === key) {
          ppaState.sortAsc = !ppaState.sortAsc;
        } else {
          ppaState.sortKey = key;
          ppaState.sortAsc = key === "microarch" || key === "effArea" || key === "corePowerW";
        }
        renderAll();
      });
    });

    ["customL1", "customL2", "customL3", "customSpec", "customPower", "customNodeDensity"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", () => renderCustomPpaCalc(isZh()));
    });

    setupPpaInteraction(canvas, renderAll);
    fillPpaFilters();
    renderAll();

    window.addEventListener("insightslake:langchange", () => {
      fillPpaFilters();
      renderAll();
    });
    window.addEventListener("resize", () => renderAll());
  }

  function boundaryLabel(zh) {
    if (ppaState.boundary === "withL3") return zh ? "With L3 (含 L3)" : "With L3";
    if (ppaState.boundary === "withL2") return zh ? "With L2 (含 L2)" : "With L2";
    return zh ? "Only L1 (纯核+L1)" : "Only L1";
  }

  function renderPpaKpis(chartRows, allFiltered, zh) {
    const bestScore = chartRows.reduce((a, b) => (b.score > (a?.score ?? -1) ? b : a), null);
    const bestAreaEff = chartRows.reduce((a, b) => (b.perfPerMm2 > (a?.perfPerMm2 ?? -1) ? b : a), null);
    const bestPowerEff = chartRows.reduce((a, b) => (b.perfPerW > (a?.perfPerW ?? -1) ? b : a), null);
    const smallest = chartRows.reduce((a, b) => (b.effArea < (a?.effArea ?? Infinity) ? b : a), null);

    const set = (id, v) => {
      const el = document.getElementById(id);
      if (el) el.textContent = v;
    };
    set("ppaKpiTopScore", bestScore ? fmt(bestScore.score, 2) : "--");
    set("ppaKpiTopScoreSub", bestScore ? `${bestScore.microarch} (${bestScore.processNode})` : "--");
    set("ppaKpiAreaEff", bestAreaEff ? `${fmt(bestAreaEff.perfPerMm2, 2)}` : "--");
    set("ppaKpiAreaEffSub", bestAreaEff ? `${bestAreaEff.microarch} | ${boundaryLabel(zh)}` : "--");
    set("ppaKpiPowerEff", bestPowerEff ? `${fmt(bestPowerEff.perfPerW, 2)}` : "--");
    set("ppaKpiPowerEffSub", bestPowerEff ? `${bestPowerEff.microarch} (${fmt(bestPowerEff.corePowerW, 1)}W)` : "--");
    set("ppaKpiSmallest", smallest ? `${fmt(smallest.effArea, 2)} mm2` : "--");
    set(
      "ppaKpiSmallestSub",
      smallest ? `${smallest.microarch} (${ppaState.normalizeMode === "iso" ? (zh ? "归一化" : "Iso-node") : zh ? "原始面积" : "Raw"})` : "--",
    );

    const countEl = document.getElementById("ppaMatrixCount");
    if (countEl) {
      countEl.textContent = zh
        ? `图表展示 ${chartRows.length} 款代表 | 下表全量计算 ${allFiltered.length} 款芯片变体`
        : `${chartRows.length} plotted in chart | ${allFiltered.length} total backend & cache variants computed`;
    }
  }

  function drawPpaScatter(canvas, rows, zh) {
    const parentW = Math.max(320, Math.floor((canvas.parentElement?.clientWidth || 900) - 24));
    const width = clamp(parentW, 320, 1080);
    const height = width < 560 ? 360 : 460;
    const dpr = window.devicePixelRatio || 1;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.fillStyle = "#060a0f";
    ctx.fillRect(0, 0, width, height);

    const pad = { top: 28, right: 36, bottom: 52, left: 66 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    if (!rows.length) {
      ctx.fillStyle = "#94a3b8";
      ctx.font = "14px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(zh ? "当前筛选条件无匹配核心" : "No cores match current filters", width / 2 - 90, height / 2);
      ppaState.plottedPoints = [];
      return;
    }

    const metricName =
      ppaState.metric === "specFp2017"
        ? "SPECfp2017 1T"
        : ppaState.metric === "ipcInt"
          ? "SPECint / GHz"
          : "SPECint2017 1T";

    let xLabel = "";
    let yLabel = "";
    let getX = (r) => r.effArea;
    let getY = (r) => r.score;
    if (ppaState.chartMode === "powerVsPerf") {
      xLabel = zh ? "单核估算功耗 (W)" : "Estimated Single-Core Power (W)";
      yLabel = metricName;
      getX = (r) => r.corePowerW;
      getY = (r) => r.score;
    } else if (ppaState.chartMode === "efficiency") {
      xLabel = zh ? "每瓦性能 (SPECint / W)" : "Power Efficiency (SPECint / W)";
      yLabel = zh ? `每平方毫米性能 (${metricName} / mm2)` : `Area Efficiency (${metricName} / mm2)`;
      getX = (r) => r.perfPerW;
      getY = (r) => r.perfPerMm2;
    } else {
      xLabel = `${boundaryLabel(zh)} ${ppaState.normalizeMode === "iso" ? (zh ? "同工艺等效面积 (mm2)" : "Iso-Node Area (mm2)") : zh ? "原始硅片面积 (mm2)" : "Raw Silicon Area (mm2)"}`;
      yLabel = metricName;
    }

    const maxX = Math.max(...rows.map(getX)) * 1.12;
    const maxY = Math.max(...rows.map(getY)) * 1.12;
    const sx = (v) => pad.left + (v / maxX) * plotW;
    const sy = (v) => pad.top + plotH - (v / maxY) * plotH;
    ppaState.lastPlotMeta = { pad, plotW, plotH, maxX, maxY, getX, getY };

    // Gridlines
    ctx.strokeStyle = "rgba(148, 163, 184, 0.14)";
    ctx.lineWidth = 1;
    ctx.font = "11px 'JetBrains Mono', monospace";
    ctx.fillStyle = "#8b9bb0";
    for (let i = 0; i <= 5; i += 1) {
      const gx = (maxX * i) / 5;
      const px = sx(gx);
      ctx.beginPath();
      ctx.moveTo(px, pad.top);
      ctx.lineTo(px, pad.top + plotH);
      ctx.stroke();
      ctx.fillText(fmt(gx, maxX < 10 ? 1 : 0), px - 10, pad.top + plotH + 18);

      const gy = (maxY * i) / 5;
      const py = sy(gy);
      ctx.beginPath();
      ctx.moveTo(pad.left, py);
      ctx.lineTo(pad.left + plotW, py);
      ctx.stroke();
      ctx.fillText(fmt(gy, maxY < 10 ? 1 : 0), 10, py + 4);
    }

    // Diagonal iso-efficiency guidelines
    if (ppaState.chartMode === "areaVsPerf" && ppaState.metric !== "ipcInt") {
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = "rgba(45, 212, 191, 0.22)";
      [2, 4, 6].forEach((slope) => {
        const endX = Math.min(maxX, maxY / slope);
        const endY = endX * slope;
        ctx.beginPath();
        ctx.moveTo(sx(0), sy(0));
        ctx.lineTo(sx(endX), sy(endY));
        ctx.stroke();
        ctx.fillStyle = "rgba(45, 212, 191, 0.65)";
        ctx.fillText(`${slope}/mm2`, sx(endX) - 34, sy(endY) + 12);
      });
      ctx.restore();
    }

    // Axes
    ctx.strokeStyle = "rgba(148, 163, 184, 0.42)";
    ctx.beginPath();
    ctx.moveTo(pad.left, pad.top);
    ctx.lineTo(pad.left, pad.top + plotH);
    ctx.lineTo(pad.left + plotW, pad.top + plotH);
    ctx.stroke();

    ctx.fillStyle = "#c1ccd9";
    ctx.font = "600 12px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(xLabel, pad.left + plotW / 2 - ctx.measureText(xLabel).width / 2, height - 12);
    ctx.save();
    ctx.translate(16, pad.top + plotH / 2 + ctx.measureText(yLabel).width / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(yLabel, 0, 0);
    ctx.restore();

    const activeId = ppaState.hoveredId || ppaState.pinnedId;
    const activeRow = rows.find((r) => r.coreId === activeId);

    // Subtle non-blocking crosshair lines to axes for the active hovered/pinned point
    if (activeRow) {
      const ax = sx(getX(activeRow));
      const ay = sy(getY(activeRow));
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = "rgba(45, 212, 191, 0.55)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(ax, pad.top + plotH);
      ctx.lineTo(ax, ay);
      ctx.lineTo(pad.left, ay);
      ctx.stroke();
      ctx.restore();

      // Clean opaque pill badges on axes (never touching points or overlapping axis title)
      ctx.save();
      ctx.font = "600 11px 'JetBrains Mono', monospace";
      const xTxt = fmt(getX(activeRow), 2);
      const yTxt = fmt(getY(activeRow), 2);
      const xBx = clamp(ax - 20, pad.left, width - 52);
      ctx.fillStyle = "#0b1a20";
      ctx.fillRect(xBx - 4, pad.top + plotH + 22, ctx.measureText(xTxt).width + 8, 16);
      ctx.fillStyle = "#2dd4bf";
      ctx.fillText(xTxt, xBx, pad.top + plotH + 34);
      const yBy = clamp(ay - 8, pad.top, pad.top + plotH - 16);
      ctx.fillStyle = "#0b1a20";
      ctx.fillRect(pad.left - 44, yBy, 40, 16);
      ctx.fillStyle = "#2dd4bf";
      ctx.fillText(yTxt, pad.left - 40, yBy + 12);
      ctx.restore();
    }

    // Points + clean non-overlapping labels
    const placedLabels = [];
    ppaState.plottedPoints = rows.map((row) => {
      const px = sx(getX(row));
      const py = sy(getY(row));
      const color = VENDOR_COLORS[row.vendor] || "#2dd4bf";
      const isActive = row.coreId === activeId;

      if (isActive) {
        ctx.save();
        ctx.strokeStyle = "#2dd4bf";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(px, py, 11.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      ctx.fillStyle = color;
      ctx.strokeStyle = isActive ? "#ffffff" : "#060a0f";
      ctx.lineWidth = isActive ? 2 : 1.6;
      if (row.coreType === "E-Core") {
        ctx.beginPath();
        ctx.moveTo(px, py - 7);
        ctx.lineTo(px + 7, py);
        ctx.lineTo(px, py + 7);
        ctx.lineTo(px - 7, py);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else if (row.coreType === "Dense") {
        ctx.fillRect(px - 6, py - 6, 12, 12);
        ctx.strokeRect(px - 6, py - 6, 12, 12);
      } else {
        ctx.beginPath();
        ctx.arc(px, py, isActive ? 7.2 : 6.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      const shortName =
        ppaState.chartScope === "all"
          ? row.microarch.replace("Apple ", "").replace("Intel ", "").replace("AMD ", "").replace("Qualcomm ", "").replace("ARM ", "")
          : row.archGroup.replace("Apple ", "").replace("Intel ", "").replace("AMD ", "").replace("Qualcomm ", "").replace("ARM ", "");
      ctx.font = isActive ? "700 11.5px 'Plus Jakarta Sans', sans-serif" : "500 11px 'Plus Jakarta Sans', sans-serif";
      const lw = ctx.measureText(shortName).width + 6;
      const lh = 15;
      const candidates = [
        { x: px + 10, y: py + 4 },
        { x: px - 10 - lw, y: py + 4 },
        { x: px - lw / 2, y: py - 11 },
        { x: px - lw / 2, y: py + 18 },
      ];
      for (const pos of candidates) {
        if (pos.x < pad.left + 2 || pos.x + lw > width - 8 || pos.y - lh < pad.top || pos.y > pad.top + plotH) continue;
        const collides = placedLabels.some((b) => !(pos.x + lw < b.x || pos.x > b.x + b.w || pos.y - lh > b.y || pos.y < b.y - lh));
        if (!collides || isActive) {
          placedLabels.push({ x: pos.x, y: pos.y, w: lw });
          ctx.fillStyle = isActive ? "#ffffff" : "rgba(238, 242, 246, 0.88)";
          ctx.fillText(shortName, pos.x, pos.y);
          break;
        }
      }

      return { px, py, row };
    });
  }

  function renderPpaHoverBar(chartRows, zh) {
    const bar = document.getElementById("ppaHoverBar");
    if (!bar) return;
    const activeId = ppaState.hoveredId || ppaState.pinnedId;
    const row = chartRows.find((r) => r.coreId === activeId) || chartRows[0];
    if (!row) {
      bar.innerHTML = `<span class="muted-note">${zh ? "暂无数据点" : "No plotted cores"}</span>`;
      return;
    }
    const statusBadge =
      ppaState.pinnedId === row.coreId
        ? zh
          ? "已锁定 (点击空白取消)"
          : "Pinned (click empty area to clear)"
        : ppaState.hoveredId === row.coreId
          ? zh
            ? "当前悬停"
            : "Hovering"
          : zh
            ? "移动鼠标至任意散点查看详情（零遮挡）"
            : "Hover or click any point above to inspect (zero chart occlusion)";

    bar.innerHTML = `
      <div class="ppa-hover-main">
        <strong>${esc(row.microarch)} <span class="badge badge-accent" style="margin-left:6px">${esc(row.implementer)}</span></strong>
        <span>${esc(row.processNode)} | ${fmt(row.clockGhz, 2)} GHz | ${esc(row.cacheConfig)} | ${esc(statusBadge)}</span>
      </div>
      <div class="ppa-hover-metrics">
        <div><small>Only L1 / L2 / L3</small><strong>${fmt(row.areaOnlyL1Mm2, 2)} / ${fmt(row.areaWithL2Mm2, 2)} / ${fmt(row.areaWithL3Mm2, 2)} mm2</strong></div>
        <div><small>SPECint / IPC</small><strong>${fmt(row.specInt2017, 2)} (${fmt(row.ipcInt, 2)}/GHz)</strong></div>
        <div><small>${zh ? "面积效率" : "Perf / mm2"}</small><strong style="color:var(--accent)">${fmt(row.perfPerMm2, 2)}</strong></div>
        <div><small>${zh ? "能效" : "SPECint / W"}</small><strong>${fmt(row.perfPerW, 2)} (${fmt(row.corePowerW, 1)}W)</strong></div>
      </div>
    `;
  }

  function setupPpaInteraction(canvas, rerender) {
    const findNearest = (evt) => {
      const rect = canvas.getBoundingClientRect();
      const mx = evt.clientX - rect.left;
      const my = evt.clientY - rect.top;
      let hit = null;
      let bestDist = 20;
      for (const pt of ppaState.plottedPoints) {
        const d = Math.hypot(pt.px - mx, pt.py - my);
        if (d < bestDist) {
          bestDist = d;
          hit = pt;
        }
      }
      return hit;
    };

    canvas.addEventListener("pointermove", (evt) => {
      const hit = findNearest(evt);
      const nextId = hit ? hit.row.coreId : null;
      canvas.style.cursor = hit ? "pointer" : "default";
      if (nextId !== ppaState.hoveredId) {
        ppaState.hoveredId = nextId;
        rerender();
      }
    });

    canvas.addEventListener("pointerleave", () => {
      if (ppaState.hoveredId !== null) {
        ppaState.hoveredId = null;
        rerender();
      }
    });

    canvas.addEventListener("click", (evt) => {
      const hit = findNearest(evt);
      ppaState.pinnedId = hit ? (ppaState.pinnedId === hit.row.coreId ? null : hit.row.coreId) : null;
      rerender();
    });
  }

  function renderStackedCacheBars(rows, zh) {
    const wrap = document.getElementById("ppaStackedBars");
    if (!wrap) return;
    const sorted = [...rows].sort((a, b) => b.areaWithL3Mm2 - a.areaWithL3Mm2).slice(0, 14);
    const maxTotal = Math.max(...sorted.map((r) => r.areaWithL3Mm2), 1);

    wrap.innerHTML = sorted
      .map((r) => {
        const l1 = r.areaOnlyL1Mm2;
        const l2Delta = Math.max(0, r.areaWithL2Mm2 - r.areaOnlyL1Mm2);
        const l3Delta = Math.max(0, r.areaWithL3Mm2 - r.areaWithL2Mm2);
        const w1 = (l1 / maxTotal) * 100;
        const w2 = (l2Delta / maxTotal) * 100;
        const w3 = (l3Delta / maxTotal) * 100;
        return `
          <div class="stacked-row">
            <span title="${esc(r.microarch)} (${esc(r.processNode)})" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(r.archGroup)}</span>
            <div class="stacked-track" title="Only L1: ${fmt(l1, 2)} | +L2: ${fmt(l2Delta, 2)} | +L3: ${fmt(l3Delta, 2)} mm2">
              <div class="seg-l1" style="width:${w1}%"></div>
              <div class="seg-l2" style="width:${w2}%"></div>
              <div class="seg-l3" style="width:${w3}%"></div>
            </div>
            <span class="mono" style="text-align:right">${fmt(r.areaWithL3Mm2, 2)} mm2</span>
          </div>
        `;
      })
      .join("");
  }

  function renderPpaTable(allFiltered, chartRows, zh) {
    const tbody = document.getElementById("ppaTableBody");
    if (!tbody) return;
    const plottedSet = new Set(chartRows.map((r) => r.coreId));
    const sorted = [...allFiltered].sort((a, b) => {
      const av = a[ppaState.sortKey];
      const bv = b[ppaState.sortKey];
      const diff = typeof av === "number" ? av - bv : String(av || "").localeCompare(String(bv || ""));
      return ppaState.sortAsc ? diff : -diff;
    });

    document.querySelectorAll("[data-ppa-sort]").forEach((th) => {
      th.classList.toggle("sort-active", th.dataset.ppaSort === ppaState.sortKey);
    });

    tbody.innerHTML = sorted
      .map((r) => {
        const plottedTag = plottedSet.has(r.coreId)
          ? `<span class="badge badge-accent" style="margin-left:6px">${zh ? "图表代表" : "Plotted"}</span>`
          : "";
        return `
        <tr>
          <td>
            <strong>${esc(r.microarch)}</strong>${plottedTag}
            <div style="font-size:11.5px;color:var(--muted)">${esc(r.implementer)} | ${esc(r.processNode)} | ${fmt(r.clockGhz, 2)} GHz | ${esc(r.cacheConfig)}</div>
          </td>
          <td class="numeric">${fmt(r.areaOnlyL1Mm2, 2)}</td>
          <td class="numeric">${fmt(r.areaWithL2Mm2, 2)}</td>
          <td class="numeric">${fmt(r.areaWithL3Mm2, 2)}</td>
          <td class="numeric"><strong>${fmt(r.effArea, 2)}</strong></td>
          <td class="numeric">${fmt(r.specInt2017, 2)}</td>
          <td class="numeric">${fmt(r.ipcInt, 2)}</td>
          <td class="numeric">${fmt(r.corePowerW, 1)}</td>
          <td class="numeric"><span class="badge badge-accent">${fmt(r.perfPerMm2, 2)}</span></td>
          <td class="numeric">${fmt(r.perfPerW, 2)}</td>
          <td style="font-size:12px;color:var(--text-secondary);min-width:210px">${esc(zh ? r.notesZh : r.notesEn)}</td>
        </tr>
      `;
      })
      .join("");
  }

  function renderCustomPpaCalc(zh) {
    const out = document.getElementById("customPpaResult");
    if (!out) return;
    const l1 = Math.max(0.1, Number(document.getElementById("customL1")?.value) || 2.0);
    const l2 = Math.max(0, Number(document.getElementById("customL2")?.value) || 1.0);
    const l3 = Math.max(0, Number(document.getElementById("customL3")?.value) || 1.2);
    const spec = Math.max(0.5, Number(document.getElementById("customSpec")?.value) || 13.0);
    const pwr = Math.max(0.2, Number(document.getElementById("customPower")?.value) || 6.0);
    const nodeDen = Math.max(10, Number(document.getElementById("customNodeDensity")?.value) || 215.6);

    const aL1 = l1;
    const aL2 = l1 + l2;
    const aL3 = l1 + l2 + l3;
    const isoL1 = aL1 * (nodeDen / 215.6);

    const nearest = window.INSIGHTS_SILICON.cpuPpa
      .map(computeCoreMetrics)
      .filter((c) => c.isBestForArch)
      .reduce((best, core) => {
        const dist = Math.abs(core.specInt2017 / core.areaOnlyL1Mm2 - spec / aL1);
        return !best || dist < best.dist ? { core, dist } : best;
      }, null);

    out.innerHTML = `
      <div class="spec-list">
        <div class="spec-item"><span>Only L1 / With L2 / With L3</span><strong>${fmt(aL1, 2)} / ${fmt(aL2, 2)} / ${fmt(aL3, 2)} mm2</strong></div>
        <div class="spec-item"><span>${zh ? "Only-L1 面积效率" : "Only-L1 Perf/mm2"}</span><strong>${fmt(spec / aL1, 2)} SPECint/mm2</strong></div>
        <div class="spec-item"><span>${zh ? "With-L3 面积效率" : "With-L3 Perf/mm2"}</span><strong>${fmt(spec / aL3, 2)} SPECint/mm2</strong></div>
        <div class="spec-item"><span>${zh ? "N3E 同工艺等效 Only-L1" : "Iso-N3E Only-L1 Eff"}</span><strong>${fmt(spec / isoL1, 2)} SPECint/mm2</strong></div>
        <div class="spec-item"><span>${zh ? "每瓦性能" : "Power Efficiency"}</span><strong>${fmt(spec / pwr, 2)} SPECint/W</strong></div>
        <div class="spec-item"><span>${zh ? "最接近的实测核心" : "Closest Real Core"}</span><strong>${nearest ? esc(nearest.core.microarch) : "--"}</strong></div>
      </div>
    `;
  }

  /* =========================================================================
   * 3. GPU COMPUTE UNITS & HIGH-SPEED SILICON IP PAGE
   * ========================================================================= */
  const ipState = {
    category: "all",
    search: "",
  };

  function normalizeIp(raw) {
    return {
      id: raw.id,
      category: raw.category,
      chip: raw.chip,
      vendor: raw.vendor,
      block: raw.block,
      blockZh: raw.blockZh || raw.block,
      processNode: raw.process_node || raw.processNode || "",
      areaMm2: Number(raw.area_mm2 ?? raw.areaMm2),
      unitMetric: raw.unit_metric || raw.unitMetric || "",
      normalizedMetric: Number(raw.normalized_metric ?? raw.normalizedMetric),
      normalizedLabel: raw.normalized_label || raw.normalizedLabel || "",
      bandwidthOrScale: raw.bandwidth_or_scale || raw.bandwidthOrScale || "",
      source: raw.source || "",
      notesEn: raw.notes_en || raw.notesEn || "",
      notesZh: raw.notes_zh || raw.notesZh || "",
    };
  }

  function initSiliconPage() {
    const tbody = document.getElementById("siliconTableBody");
    if (!tbody || !window.INSIGHTS_SILICON?.siliconIp) return;

    const searchInput = document.getElementById("siliconSearch");
    const render = () => {
      const zh = isZh();
      const all = window.INSIGHTS_SILICON.siliconIp.map(normalizeIp);
      const filtered = all.filter((item) => {
        if (ipState.category === "d2d_ai") {
          if (item.category !== "d2d_phy" && item.category !== "ai_npu") return false;
        } else if (ipState.category !== "all" && item.category !== ipState.category) {
          return false;
        }
        if (ipState.search) {
          const hay = `${item.chip} ${item.vendor} ${item.block} ${item.blockZh} ${item.processNode} ${item.notesEn} ${item.notesZh}`.toLowerCase();
          if (!hay.includes(ipState.search)) return false;
        }
        return true;
      });

      renderSiliconChart(filtered, zh);
      renderSiliconTable(tbody, filtered, zh);
    };

    document.querySelectorAll("[data-ip-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ipState.category = btn.dataset.ipCat;
        document.querySelectorAll("[data-ip-cat]").forEach((b) => b.classList.toggle("active", b === btn));
        render();
      });
    });

    searchInput?.addEventListener("input", () => {
      ipState.search = searchInput.value.trim().toLowerCase();
      render();
    });

    const hashCat = location.hash.replace(/^#/, "");
    if (hashCat === "gpu") {
      ipState.category = "gpu_unit";
      document.querySelectorAll("[data-ip-cat]").forEach((b) => b.classList.toggle("active", b.dataset.ipCat === "gpu_unit"));
    }

    render();
    window.addEventListener("insightslake:langchange", render);
  }

  function renderSiliconChart(items, zh) {
    const wrap = document.getElementById("siliconChartList");
    const titleEl = document.getElementById("siliconChartTitle");
    if (!wrap) return;

    let chartItems = [];
    let getVal = (i) => i.areaMm2;
    let unit = "mm2";
    let heading = zh ? "单模块面积对比 (mm2)" : "Block Area Comparison (mm2)";

    if (ipState.category === "memory_phy" || ipState.category === "all") {
      chartItems = items.filter((i) => i.category === "memory_phy");
      getVal = (i) => i.normalizedMetric;
      unit = "mm2 / bit";
      heading = zh ? "内存 / 显存 PHY 每 bit 面积对比 (越低越高效，HBM3 领先近 10 倍)" : "Memory & VRAM PHY Area per Data Bit (Lower is denser; HBM3 is ~10x denser)";
    } else if (ipState.category === "pcie_phy") {
      chartItems = items;
      getVal = (i) => i.normalizedMetric;
      unit = "mm2 / lane";
      heading = zh ? "PCIe 4.0 / 5.0 每通道面积对比 (mm2 / lane)" : "PCIe 4.0 / 5.0 Area per Lane (mm2 / lane)";
    } else if (ipState.category === "gpu_unit") {
      chartItems = items;
      getVal = (i) => i.areaMm2;
      unit = "mm2 / unit";
      heading = zh ? "GPU 单计算单元面积对比 (SM / WGP / Xe2 / Apple Core)" : "GPU Single Compute Unit Footprint (SM / WGP / Xe2 / Apple Core)";
    } else {
      chartItems = items.filter((i) => i.category === "d2d_phy");
      getVal = (i) => i.normalizedMetric;
      unit = "mm2 / Tbps";
      heading = zh ? "芯片间互连 D2D 单位带宽面积开销 (mm2 / Tbps，越低越密)" : "Die-to-Die Interconnect Area per Tbps (Lower is denser)";
    }

    if (titleEl) titleEl.textContent = heading;
    const sorted = [...chartItems].sort((a, b) => getVal(b) - getVal(a));
    const max = Math.max(...sorted.map(getVal), 0.01);

    wrap.innerHTML = sorted
      .map((item, idx) => {
        const val = getVal(item);
        const pct = clamp((val / max) * 100, 4, 100);
        const decimals = val < 0.2 ? 3 : 2;
        return `
          <article class="rank-row" style="cursor:default">
            <div class="rank-index">#${idx + 1}</div>
            <div class="rank-main">
              <strong>${esc(item.chip)} | ${esc(zh ? item.blockZh : item.block)}</strong>
              <span>${esc(item.processNode)} | ${esc(item.bandwidthOrScale)}</span>
            </div>
            <div class="rank-value">
              <strong>${fmt(val, decimals)}</strong>
              <small>${esc(unit)}</small>
            </div>
            <div class="rank-bar"><span style="width:${pct}%"></span></div>
          </article>
        `;
      })
      .join("");
  }

  function renderSiliconTable(tbody, items, zh) {
    const countEl = document.getElementById("siliconCount");
    if (countEl) countEl.textContent = zh ? `${items.length} 项实测记录` : `${items.length} measured blocks`;

    if (!items.length) {
      tbody.innerHTML = `<tr><td colspan="7">${zh ? "没有匹配的硅片 IP 记录" : "No matching IP records"}</td></tr>`;
      return;
    }

    const catMap = {
      gpu_unit: zh ? "GPU 单元" : "GPU Unit",
      ai_npu: "AI / NPU",
      pcie_phy: "PCIe PHY",
      memory_phy: zh ? "内存 / 显存 PHY" : "Memory PHY",
      d2d_phy: zh ? "D2D 互连" : "D2D Link",
    };

    tbody.innerHTML = items
      .map(
        (i) => `
        <tr>
          <td><span class="badge">${esc(catMap[i.category] || i.category)}</span></td>
          <td><strong>${esc(i.chip)}</strong><div style="font-size:11.5px;color:var(--muted)">${esc(i.processNode)}</div></td>
          <td>${esc(zh ? i.blockZh : i.block)}</td>
          <td class="numeric"><strong>${fmt(i.areaMm2, 2)}</strong></td>
          <td class="numeric"><span class="badge badge-accent">${esc(i.unitMetric)}</span></td>
          <td style="font-size:12.5px" class="mono">${esc(i.bandwidthOrScale)}</td>
          <td style="font-size:12.5px;color:var(--text-secondary);min-width:220px">
            ${esc(zh ? i.notesZh : i.notesEn)}
            <div style="font-size:11px;color:var(--muted);margin-top:3px">${esc(i.source)}</div>
          </td>
        </tr>
      `,
      )
      .join("");
  }

  /* =========================================================================
   * 4. RESEARCH ARTICLES HUB & EDITORIAL READER
   * ========================================================================= */
  const articleState = {
    category: "all",
    activeSlug: "",
  };

  function initArticlesPage() {
    const root = document.getElementById("articlesRoot");
    if (!root || !Array.isArray(window.INSIGHTS_ARTICLES)) return;

    const render = () => {
      const hash = location.hash.replace(/^#/, "");
      const found = window.INSIGHTS_ARTICLES.find((a) => a.slug === hash);
      articleState.activeSlug = found ? found.slug : "";
      if (found) {
        renderArticleReader(root, found);
      } else {
        renderArticleIndex(root);
      }
    };

    window.addEventListener("hashchange", render);
    window.addEventListener("insightslake:langchange", render);
    render();
  }

  function renderArticleIndex(root) {
    const zh = isZh();
    const cats = [
      ["all", zh ? "全部专栏 (5)" : "All Essays (5)"],
      ["ppa", zh ? "CPU PPA" : "CPU PPA"],
      ["ip", zh ? "高速 IP 与互连" : "Silicon IP"],
      ["process", zh ? "先进制程" : "Process"],
      ["gpu", zh ? "GPU 架构" : "GPU"],
      ["yield", zh ? "良率与 3D" : "Yield & 3D"],
    ];

    const list = window.INSIGHTS_ARTICLES.filter((a) => articleState.category === "all" || a.category === articleState.category);

    root.innerHTML = `
      <div style="margin-bottom:20px">
        <div class="segmented" role="tablist">
          ${cats
            .map(
              ([key, label]) =>
                `<button type="button" class="${articleState.category === key ? "active" : ""}" data-art-cat="${key}">${esc(label)}</button>`,
            )
            .join("")}
        </div>
      </div>
      <div class="articles-grid">
        ${list
          .map(
            (a) => `
          <article class="article-card" data-art-slug="${esc(a.slug)}" tabindex="0">
            <div class="article-card-media">
              <img src="${esc(a.coverImage)}" alt="${esc(zh ? a.titleZh : a.titleEn)}" loading="lazy" />
            </div>
            <div class="article-card-body">
              <div class="article-meta">
                <span>${esc(zh ? a.categoryLabelZh : a.categoryLabelEn)}</span>
                <span>${esc(a.date)} | ${a.readTimeMin} ${zh ? "分钟" : "min"}</span>
              </div>
              <h3>${esc(zh ? a.titleZh : a.titleEn)}</h3>
              <p>${esc(zh ? a.excerptZh : a.excerptEn)}</p>
              <span class="module-link">${zh ? "阅读全文" : "Read essay"}</span>
            </div>
          </article>
        `,
          )
          .join("")}
      </div>
    `;

    root.querySelectorAll("[data-art-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        articleState.category = btn.dataset.artCat;
        renderArticleIndex(root);
      });
    });

    root.querySelectorAll("[data-art-slug]").forEach((card) => {
      const go = () => {
        location.hash = card.dataset.artSlug;
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
      card.addEventListener("click", go);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          go();
        }
      });
    });
  }

  function renderArticleReader(root, article) {
    const zh = isZh();
    const sectionsHtml = article.sections
      .map((sec) => {
        const paras = (zh ? sec.paragraphsZh : sec.paragraphsEn).map((p) => `<p>${esc(p)}</p>`).join("");
        const tableHtml = sec.table
          ? `
            <div class="table-wrap" style="margin:18px 0">
              <table class="data-table">
                <thead><tr>${(zh ? sec.table.headersZh : sec.table.headersEn).map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
                <tbody>${(zh ? sec.table.rowsZh : sec.table.rowsEn)
                  .map((row) => `<tr>${row.map((cell, ci) => `<td${ci === 0 ? ' style="font-weight:600"' : ""}>${esc(cell)}</td>`).join("")}</tr>`)
                  .join("")}</tbody>
              </table>
            </div>
          `
          : "";
        const figHtml = sec.figure
          ? `
            <figure class="article-hero-figure" style="margin:20px 0">
              <img src="${esc(sec.figure.image)}" alt="${esc(zh ? sec.figure.captionZh : sec.figure.captionEn)}" loading="lazy" />
              <figcaption>${esc(zh ? sec.figure.captionZh : sec.figure.captionEn)}</figcaption>
            </figure>
          `
          : "";
        const calloutHtml = sec.callout
          ? `
            <div class="callout-box">
              <strong>${esc(zh ? sec.callout.titleZh : sec.callout.titleEn)}</strong>
              <p>${esc(zh ? sec.callout.bodyZh : sec.callout.bodyEn)}</p>
            </div>
          `
          : "";
        return `
          <section class="article-section">
            <h2>${esc(zh ? sec.headingZh : sec.headingEn)}</h2>
            ${paras}
            ${tableHtml}
            ${figHtml}
            ${calloutHtml}
          </section>
        `;
      })
      .join("");

    const linksHtml = (article.relatedLinks || [])
      .map((l) => `<a class="btn btn-primary btn-sm" href="${esc(l.href)}">${esc(zh ? l.labelZh : l.labelEn)}</a>`)
      .join("");

    root.innerHTML = `
      <article class="article-reader">
        <div style="margin-bottom:16px">
          <a class="btn btn-sm" href="#all" id="backToArticles">${zh ? "返回专栏列表" : "Back to all articles"}</a>
        </div>
        <header class="article-reader-header">
          <div class="article-meta">
            <span>${esc(zh ? article.categoryLabelZh : article.categoryLabelEn)}</span>
            <span>${esc(article.date)} | ${article.readTimeMin} ${zh ? "分钟阅读" : "min read"}</span>
          </div>
          <h1>${esc(zh ? article.titleZh : article.titleEn)}</h1>
          <p style="color:var(--text-secondary);font-size:15.5px;margin-bottom:0">${esc(zh ? article.excerptZh : article.excerptEn)}</p>
        </header>

        <figure class="article-hero-figure">
          <img src="${esc(article.coverImage)}" alt="${esc(zh ? article.titleZh : article.titleEn)}" />
          <figcaption>${zh ? "题图来源：" : "Cover die shot credit: "}${esc(article.coverCredit)}</figcaption>
        </figure>

        ${sectionsHtml}

        <div class="panel" style="margin-top:32px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
          <strong>${zh ? "延伸交互工具与原图测绘" : "Explore the Interactive Tools Behind This Essay"}</strong>
          <div class="btn-group">${linksHtml}</div>
        </div>
      </article>
    `;

    document.getElementById("backToArticles")?.addEventListener("click", (e) => {
      e.preventDefault();
      history.pushState(null, "", location.pathname);
      renderArticleIndex(root);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initDieShotsPage();
    initPpaPage();
    initSiliconPage();
    initArticlesPage();
  });
})();
