/* InsightsLake v0.6.0 - Multi-Source Die Shots (Vendor Logo Sidebar), Multi-SPEC (2006/2017/2026) CPU PPA with Logic+SRAM Iso-Node Balancing, GPU & Silicon IP, and Articles */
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
    NVIDIA: "#76b900",
    Xiaomi: "#ff6900",
    Samsung: "#6366f1",
    MediaTek: "#10b981",
    Huawei: "#f43f5e",
    Google: "#4285f4",
    Loongson: "#fbbf24",
    Tesla: "#ef4444",
    Ampere: "#f97316",
    Phytium: "#0ea5e9",
    MooreThreads: "#fb923c",
    XPENG: "#38bdf8",
    Rockchip: "#22c55e",
    Xilinx: "#ec4899",
    Micron: "#0ea5e9",
    Sanyo: "#f43f5e",
    Cypress: "#22d3ee",
    "UCIe Consortium": "#2dd4bf",
    Infineon: "#38bdf8",
    Broadcom: "#ef4444",
    Altera: "#60a5fa",
    Unisoc: "#22d3ee",
    Canon: "#f43f5e",
    Nikon: "#fbbf24",
    Microsoft: "#22c55e",
    Allwinner: "#a78bfa",
  };

  /* Standardized nm-tier grouping metadata (familiar node generations) */
  const NM_TIERS = [
    {
      key: "2nm",
      labelEn: "2nm",
      labelZh: "2nm 级",
      tipEn: "2nm class: TSMC N2/N2P/A16, Samsung SF2, Intel 18A/14A",
      tipZh: "2nm 级节点：TSMC N2/N2P、Samsung SF2、Intel 18A",
    },
    {
      key: "3nm",
      labelEn: "3nm",
      labelZh: "3nm 级",
      tipEn: "3nm class: TSMC N3P/N3E/N3B, Samsung SF3/3GAE",
      tipZh: "3nm 级节点：TSMC N3P/N3E/N3B、Samsung SF3",
    },
    {
      key: "4/5nm",
      labelEn: "4/5nm",
      labelZh: "4/5nm 级",
      tipEn: "4/5nm class: TSMC N4P/N4/4N/N5, Intel 4/3, Samsung SF4/5LPE",
      tipZh: "4/5nm 级节点：TSMC N4P/N4/4N/N5、Intel 4/3、Samsung SF4",
    },
    {
      key: "7nm",
      labelEn: "7nm",
      labelZh: "7nm 级",
      tipEn: "7nm class: Intel 7/10nm, TSMC N7/N6, SMIC N+1/N+2/N+3, Samsung 7LPP/8N",
      tipZh: "7nm 级节点：Intel 7/10nm、TSMC N7/N6、SMIC N+2/N+3、Samsung 8N",
    },
    {
      key: "12/14nm",
      labelEn: "12/14nm",
      labelZh: "12/14nm 级",
      tipEn: "12/14nm class: Intel 14nm/+/++, GF 14LPP/12LP, TSMC 16FF/12FFN",
      tipZh: "12/14nm 级节点：Intel 14nm 系列、GF 14LPP/12LP、TSMC 16FF/12FFN",
    },
    {
      key: "22-32nm",
      labelEn: "22-32nm",
      labelZh: "22-32nm",
      tipEn: "22-32nm class: Intel 22nm/32nm, GF 28/32nm SOI, TSMC 20/28nm, 20nm DRAM",
      tipZh: "22-32nm 节点：Intel 22/32nm、GF 28/32nm、TSMC 20/28nm、20nm DRAM",
    },
    {
      key: "classic",
      labelEn: "Classic",
      labelZh: "经典 45nm+",
      tipEn: "Classic silicon: 45nm down to 5um historic CPUs, GPUs & DRAM",
      tipZh: "经典制程：45nm 至 5um 历史 CPU/GPU/DRAM 硅片",
    },
  ];

  function foundryBucket(foundryStr) {
    const s = String(foundryStr || "").toLowerCase();
    if (s.includes("tsmc")) return "TSMC";
    if (s.includes("intel")) return "Intel Foundry";
    if (s.includes("samsung")) return "Samsung Foundry";
    return "SMIC / Mature";
  }

  function toggleSetValue(setObj, val) {
    if (setObj.has(val)) setObj.delete(val);
    else setObj.add(val);
  }

  function shapeToPoints(b) {
    if (Array.isArray(b?.points) && b.points.length >= 3) return b.points;
    const x = Number(b?.x) || 0;
    const y = Number(b?.y) || 0;
    const w = Number(b?.w) || 0;
    const h = Number(b?.h) || 0;
    return [
      [x, y],
      [x + w, y],
      [x + w, y + h],
      [x, y + h],
    ];
  }

  function polygonAreaNorm(pts) {
    if (!Array.isArray(pts) || pts.length < 3) return 0;
    let sum = 0;
    for (let i = 0; i < pts.length; i += 1) {
      const [x1, y1] = pts[i];
      const [x2, y2] = pts[(i + 1) % pts.length];
      sum += x1 * y2 - x2 * y1;
    }
    return Math.abs(sum) * 0.5;
  }

  function shapeBounds(pts) {
    let minX = 1;
    let minY = 1;
    let maxX = 0;
    let maxY = 0;
    for (const [x, y] of pts) {
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
    return { minX, minY, maxX, maxY, w: Math.max(0, maxX - minX), h: Math.max(0, maxY - minY) };
  }

  function drawUserPolygonOverlay(ctx, pts, closed, box) {
    if (!Array.isArray(pts) || pts.length === 0 || !box) return;
    const { dx, dy, dw, dh } = box;
    ctx.save();
    ctx.beginPath();
    pts.forEach(([px, py], i) => {
      const cx = dx + px * dw;
      const cy = dy + py * dh;
      if (i === 0) ctx.moveTo(cx, cy);
      else ctx.lineTo(cx, cy);
    });
    if (pts.length >= 3) {
      if (closed) ctx.closePath();
      ctx.fillStyle = "rgba(34, 211, 238, 0.22)";
      ctx.fill();
    }
    ctx.setLineDash([6, 4]);
    ctx.strokeStyle = "#22d3ee";
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.setLineDash([]);
    pts.forEach(([px, py], i) => {
      const cx = dx + px * dw;
      const cy = dy + py * dh;
      ctx.beginPath();
      ctx.arc(cx, cy, i === 0 ? 5.2 : 3.8, 0, Math.PI * 2);
      ctx.fillStyle = i === 0 ? "#fbbf24" : "#22d3ee";
      ctx.fill();
      ctx.strokeStyle = "#070708";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });
    ctx.restore();
  }

  /* Crisp geometric SVG vendor logo marks for Kurnal-style sidebar & PPA filter pills */
  const VENDOR_LOGOS = {
    __all: '<svg viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="2.5" width="7" height="6" rx="1.2"/><rect x="14" y="2.5" width="7" height="6" rx="1.2"/><rect x="3" y="11.5" width="7" height="6" rx="1.2"/><rect x="14" y="11.5" width="7" height="6" rx="1.2"/></svg>',
    Intel: '<svg viewBox="0 0 28 20" fill="currentColor"><rect x="2.5" y="3" width="3" height="3" rx="0.5"/><rect x="2.5" y="7.5" width="3" height="9.5" rx="0.6"/><path d="M8.5 7.5h2.6v1.4c.7-1 1.8-1.6 3.2-1.6 2.3 0 3.7 1.4 3.7 3.8v5.9h-2.7v-5.3c0-1.3-.7-2.1-1.9-2.1-1.2 0-2.2.8-2.2 2.2v5.2H8.5V7.5z"/><rect x="20.5" y="3" width="2.7" height="14" rx="0.6"/></svg>',
    AMD: '<svg viewBox="0 0 24 20" fill="currentColor"><path d="M5 3h14v14l-4.2-4.2V7.2H9.2L5 3zm0 14v-6.2l4.2-4.2v6.2h6.2L11.2 17H5z"/></svg>',
    NVIDIA: '<svg viewBox="0 0 26 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 10.5C5.5 5 11 3.5 16.5 5.5c3.5 1.3 6 4.2 7 5-2 2.8-6 5.5-11.5 5-4.3-.4-7.5-2.6-9.5-5z"/><path d="M7.5 10.5c1.8-2.4 5-3.2 8.2-2 1.8.7 3 1.8 3.5 2.2-1.5 1.6-4.2 2.6-7 2.2-2-.3-3.5-1.2-4.7-2.4z"/><circle cx="13.5" cy="10.2" r="1.4" fill="currentColor" stroke="none"/></svg>',
    Apple: '<svg viewBox="0 0 24 20" fill="currentColor"><path d="M14.7 3.8c.7-.9 1.1-2 .9-3.1-1 .1-2.2.7-2.9 1.5-.6.7-1.1 1.9-1 3 1.1.1 2.3-.5 3-1.4zM16.9 10.7c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.7-1.3-.1-2.5.8-3.2.8-.7 0-1.7-.8-2.8-.8-1.4 0-2.7.8-3.5 2.1-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.2 2.7 2.1 1.1 0 1.5-.7 2.8-.7 1.3 0 1.7.7 2.8.7 1.2 0 1.9-1 2.6-2.1.8-1.2 1.2-2.4 1.2-2.4-.1 0-2.5-1-2.5-3.4z"/></svg>',
    Qualcomm: '<svg viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="11.5" cy="9.5" r="6.2"/><path d="M13.5 12l5 5.2"/></svg>',
    Huawei: '<svg viewBox="0 0 24 20" fill="currentColor"><path d="M12 3.2c.8 2.8 1.2 5.4.6 8.3h-1.2c-.6-2.9-.2-5.5.6-8.3zm-4.5 1c1.7 2.3 2.9 4.7 3.2 7.5l-1.1.4C7.9 9.7 7 7.2 7.5 4.2zm9 0c.5 3-.4 5.5-2.1 7.9l-1.1-.4c.3-2.8 1.5-5.2 3.2-7.5zM3.6 7.8c2.6 1 4.6 2.4 5.9 4.5l-.8.9c-2.2-1.1-4-2.8-5.1-5.4zm16.8 0c-1.1 2.6-2.9 4.3-5.1 5.4l-.8-.9c1.3-2.1 3.3-3.5 5.9-4.5zM3.4 13.5c2.6-.3 4.8.2 6.5 1.4l-.4 1.1c-2.3.2-4.4-.5-6.1-2.5zm17.2 0c-1.7 2-3.8 2.7-6.1 2.5l-.4-1.1c1.7-1.2 3.9-1.7 6.5-1.4z"/></svg>',
    MediaTek: '<svg viewBox="0 0 26 20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16V4l6 8 6-8v12"/><path d="M18.5 4v12m0-6.5L23.5 4m-5 5.5L23.5 16"/></svg>',
    Samsung: '<svg viewBox="0 0 28 20" fill="none" stroke="currentColor" stroke-width="1.6"><ellipse cx="14" cy="10" rx="11.5" ry="6.2" transform="rotate(-10 14 10)"/><text x="14" y="13" text-anchor="middle" font-size="8.2" font-weight="800" fill="currentColor" stroke="none" font-family="sans-serif">S</text></svg>',
    Xiaomi: '<svg viewBox="0 0 24 20" fill="none"><rect x="3" y="2" width="18" height="16" rx="5" fill="currentColor"/><path d="M7.2 14V7.8h5.2c1.2 0 1.9.7 1.9 1.9V14h-1.8V9.8c0-.4-.2-.6-.6-.6H9v4.8H7.2zm3.2-3.2h1.5V14h-1.5v-3.2zm5.1-3h1.8V14h-1.8V7.8z" fill="#0b1219"/></svg>',
    Google: '<svg viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18.5 10.2c0 3.7-2.6 6.3-6.4 6.3a6.5 6.5 0 1 1 4.5-11.2"/><path d="M12.5 10.2h6"/></svg>',
    Loongson: '<svg viewBox="0 0 26 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15.5V4.5l4.5 3.5V14h5"/><path d="M14.5 14c2.8 0 6.5-1.4 6.5-4.4 0-2.8-2.8-4.6-6-4.6h-2.5"/></svg>',
    ARM: '<svg viewBox="0 0 28 20" fill="currentColor"><text x="14" y="13.8" text-anchor="middle" font-size="10.5" font-weight="800" letter-spacing="-0.4" font-family="sans-serif">arm</text></svg>',
    Tesla: '<svg viewBox="0 0 24 20" fill="currentColor"><path d="M3.5 5.2c3-1.2 14-1.2 17 0l-1 1.9c-2.5-.8-4.5-.9-5.8-.9L12 17.5 10.3 6.2c-1.3 0-3.3.1-5.8.9l-1-1.9zM4.2 3.4c4.2-1.1 11.4-1.1 15.6 0l-.5 1c-3.8-.9-10.8-.9-14.6 0l-.5-1z"/></svg>',
    Ampere: '<svg viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 16.5L12 3.5l7 13"/><path d="M8 12.2h8"/></svg>',
    Xilinx: '<svg viewBox="0 0 24 20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M5 4l14 12M19 4L5 16"/><path d="M12 4v12" stroke-width="1.2" opacity="0.55"/></svg>',
    Micron: '<svg viewBox="0 0 26 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="13" cy="10" rx="10.5" ry="5.5" transform="rotate(-14 13 10)" opacity="0.55"/><path d="M6.5 14.5V6l4.2 5.2L15 6v8.5"/></svg>',
  };

  function getVendorLogoHtml(vendor) {
    const color = VENDOR_COLORS[vendor] || "#2dd4bf";
    let svg = VENDOR_LOGOS[vendor];
    if (!svg) {
      const code = vendor === "__all" ? "ALL" : String(vendor).replace(/[^A-Za-z0-9]/g, "").slice(0, 2).toUpperCase() || "IC";
      svg = `<svg viewBox="0 0 26 20" fill="none"><rect x="2" y="2.5" width="22" height="15" rx="3" stroke="currentColor" stroke-width="1.4" opacity="0.65"/><text x="13" y="13" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">${esc(code)}</text></svg>`;
    }
    return `<span class="vendor-logo-box" style="--vendor-accent:${color}" aria-hidden="true">${svg}</span>`;
  }

  function processJumpUrl(query, page = "density.html") {
    return `${page}?node=${encodeURIComponent(query || "")}`;
  }

  /* Bright, well-separated hues: these are only ever drawn on top of photographs. */
  const REGION_COLORS = {
    cpu: "#2dd4bf",
    ecore: "#38bdf8",
    gpu: "#4ade80",
    npu: "#c084fc",
    cache: "#fbbf24",
    mem: "#fb923c",
    io: "#fb7185",
    other: "#cbd5e1",
  };
  const regionColor = (type) => REGION_COLORS[type] || REGION_COLORS.other;

  /* mm2 represented by the full photo frame. Photos can include margin around the die, so the
   * calibration uses the die outline (dieBox) instead of assuming the frame equals the die. */
  function frameMm2(shot) {
    if (!Number.isFinite(shot?.dieAreaMm2)) return null;
    const [x0, y0, x1, y1] = shot.dieBox || [0, 0, 1, 1];
    return shot.dieAreaMm2 / ((x1 - x0) * (y1 - y0));
  }

  const areaDigits = (v) => (v < 10 ? 2 : 1);
  const prefersReducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const easeOut = (t) => 1 - (1 - t) ** 3;

  /* One running tween per inspector: camera moves and contour tracing share it. */
  function tween(state, ms, step) {
    cancelAnimationFrame(state.raf);
    if (prefersReducedMotion()) {
      step(1);
      return;
    }
    const t0 = performance.now();
    const tick = (now) => {
      const t = clamp((now - t0) / ms, 0, 1);
      step(t);
      if (t < 1) state.raf = requestAnimationFrame(tick);
    };
    state.raf = requestAnimationFrame(tick);
  }

  function stopMotion(state) {
    cancelAnimationFrame(state.raf);
    clearTimeout(state.introTimer);
    state.traceT = 1;
  }

  function fitScale(cw, ch, img) {
    return Math.min((cw - 24) / img.naturalWidth, (ch - 24) / img.naturalHeight);
  }

  /* Glide the view so `bounds` fills most of the canvas (or back to the whole die). */
  function flyTo(state, canvas, img, bounds, draw, fill = 0.6) {
    if (!canvas || !img) return;
    const { width: cw, height: ch } = canvas.getBoundingClientRect();
    const base = fitScale(cw, ch, img);
    const iw = img.naturalWidth * base;
    const ih = img.naturalHeight * base;
    let zoom = 1;
    let panX = 0;
    let panY = 0;
    if (bounds) {
      zoom = clamp(Math.min((cw * fill) / (bounds.w * iw), (ch * fill) / (bounds.h * ih)), 1, 10);
      panX = (0.5 - (bounds.minX + bounds.maxX) / 2) * iw * zoom;
      panY = (0.5 - (bounds.minY + bounds.maxY) / 2) * ih * zoom;
      /* never glide past the photo's own edge */
      const limX = Math.max(0, (iw * zoom - cw) / 2 + 24);
      const limY = Math.max(0, (ih * zoom - ch) / 2 + 24);
      panX = clamp(panX, -limX, limX);
      panY = clamp(panY, -limY, limY);
    }
    const from = { zoom: state.zoom, panX: state.panX, panY: state.panY };
    const traceFrom = state.traceT ?? 1;
    tween(state, 620, (t) => {
      const e = easeOut(t);
      /* interpolate zoom geometrically and keep the focus point on a straight path */
      state.zoom = from.zoom * (zoom / from.zoom) ** e;
      const k = Math.abs(zoom - from.zoom) < 1e-3 ? e : (state.zoom - from.zoom) / (zoom - from.zoom);
      state.panX = from.panX + (panX - from.panX) * k;
      state.panY = from.panY + (panY - from.panY) * k;
      state.traceT = traceFrom + (1 - traceFrom) * t;
      draw();
    });
  }

  /* Draw contours over the photo. Lines are thin and centred on the edge so they can be checked
   * against the silicon; t < 1 draws them partially (trace animation). */
  function drawContours(ctx, items, box, { focus = -1, hover = -1, t = 1 } = {}) {
    const n = items.length;
    items.forEach((it, idx) => {
      const local = clamp(t * (1 + 0.6) - (n > 1 ? (idx / (n - 1)) * 0.6 : 0), 0, 1);
      if (local <= 0) return;
      const p = easeOut(local);
      const strong = focus === idx || hover === idx;
      const path = new Path2D();
      let len = 0;
      it.pts.forEach(([px, py], i) => {
        const x = box.dx + px * box.dw;
        const y = box.dy + py * box.dh;
        if (i === 0) path.moveTo(x, y);
        else path.lineTo(x, y);
        const [qx, qy] = it.pts[(i + 1) % it.pts.length];
        len += Math.hypot((qx - px) * box.dw, (qy - py) * box.dh);
      });
      path.closePath();
      ctx.save();
      ctx.globalAlpha = focus >= 0 && !strong ? 0.3 : 1;
      ctx.fillStyle = it.color;
      const alpha = ctx.globalAlpha;
      ctx.globalAlpha = alpha * p * (strong ? (hover === idx && focus !== idx ? 0.3 : 0.1) : 0.15);
      ctx.fill(path);
      ctx.globalAlpha = alpha;
      ctx.lineJoin = "miter";
      if (p < 1) ctx.setLineDash([len * p, len]);
      ctx.strokeStyle = "rgba(0, 0, 0, 0.7)";
      ctx.lineWidth = strong ? 4 : 3;
      ctx.stroke(path);
      ctx.strokeStyle = it.color;
      ctx.lineWidth = strong ? 2.2 : 1.4;
      ctx.stroke(path);
      ctx.restore();
    });
  }

  function drawTag(ctx, text, x, y, w, color) {
    ctx.fillStyle = "rgba(7, 7, 8, 0.86)";
    ctx.fillRect(x, y, w, 20);
    ctx.fillStyle = color;
    ctx.fillRect(x, y, 3, 20);
    ctx.fillStyle = "#f4f4f2";
    ctx.fillText(text, x + 9, y + 14.5);
  }

  function hitContour(items, nx, ny) {
    let best = -1;
    let bestArea = Infinity;
    items.forEach((it, idx) => {
      let inside = false;
      for (let i = 0, j = it.pts.length - 1; i < it.pts.length; j = i, i += 1) {
        const [xi, yi] = it.pts[i];
        const [xj, yj] = it.pts[j];
        if (yi > ny !== yj > ny && nx < ((xj - xi) * (ny - yi)) / (yj - yi) + xi) inside = !inside;
      }
      const a = inside ? polygonAreaNorm(it.pts) : Infinity;
      if (a < bestArea) {
        bestArea = a;
        best = idx;
      }
    });
    return best;
  }

  /* =========================================================================
   * 1. MULTI-SOURCE DIE SHOT GALLERY WITH COMPACT MULTI-SELECT VENDOR SIDEBAR
   * ========================================================================= */
  const dieState = {
    vendors: new Set(),
    nmTiers: new Set(),
    moreVendorsOpen: false,
    category: "__all",
    artist: "__all",
    search: "",
    activeShot: null,
    activeImg: null,
    zoom: 1,
    panX: 0,
    panY: 0,
    mode: "pan",
    showOverlay: false,
    activeRegionIdx: -1,
    hoverIdx: -1,
    traceT: 1,
    raf: 0,
    dragging: false,
    dragStart: null,
    measureRect: null,
    measurePoly: [],
    measurePolyClosed: false,
    panStart: null,
    lastDrawBox: null,
  };

  function initDieShotsPage() {
    const grid = document.getElementById("dieshotGrid");
    if (!grid || !window.INSIGHTS_SILICON?.dieshots) return;

    const sidebarEl = document.getElementById("dieVendorSidebar");
    const totalBadgeEl = document.getElementById("vendorTotalBadge");
    const resetVendBtn = document.getElementById("dieVendorReset");
    const nmStripEl = document.getElementById("dieNmTierChips");
    const catSel = document.getElementById("dieCategoryFilter");
    const artistSel = document.getElementById("dieArtistFilter");
    const searchInput = document.getElementById("dieSearchInput");

    const allShots = window.INSIGHTS_SILICON.dieshots;
    const totalByVendor = allShots.reduce((acc, d) => {
      acc[d.vendor] = (acc[d.vendor] || 0) + 1;
      return acc;
    }, {});
    const vendors = Object.keys(totalByVendor).sort((a, b) => totalByVendor[b] - totalByVendor[a] || a.localeCompare(b));
    const majorVendors = vendors.filter((v) => totalByVendor[v] >= 2);
    const minorVendors = vendors.filter((v) => totalByVendor[v] < 2);
    const artists = [...new Set(allShots.map((d) => d.artistGroup || d.artist))].sort();

    if (totalBadgeEl) totalBadgeEl.textContent = String(allShots.length);

    const matchesCommonFilters = (d, opts = {}) => {
      if (!opts.skipVendor && dieState.vendors.size > 0 && !dieState.vendors.has(d.vendor)) return false;
      if (!opts.skipTier && dieState.nmTiers.size > 0 && !dieState.nmTiers.has(d.nmTier || "classic")) return false;
      if (dieState.category !== "__all" && d.category !== dieState.category) return false;
      if (dieState.artist !== "__all" && (d.artistGroup || d.artist) !== dieState.artist) return false;
      if (dieState.search) {
        const hay = `${d.name} ${d.nameZh} ${d.vendor} ${d.architecture} ${d.processNode} ${d.nmTier || ""} ${d.artist} ${d.chipGroup || ""} ${d.summaryEn} ${d.summaryZh}`.toLowerCase();
        if (!hay.includes(dieState.search)) return false;
      }
      return true;
    };

    const renderVendorRow = (key, label, count, active) => {
      const empty = key !== "__all" && count === 0;
      return `
        <button type="button" class="vendor-nav-item${active ? " active" : ""}${empty ? " empty-vendor" : ""}" data-die-vendor="${esc(key)}" aria-pressed="${active ? "true" : "false"}">
          ${getVendorLogoHtml(key)}
          <span class="vendor-nav-name">${esc(label)}</span>
          <span class="vendor-nav-count">${count}</span>
        </button>
      `;
    };

    const renderVendorSidebar = () => {
      if (!sidebarEl) return;
      const zh = isZh();
      const baseFiltered = allShots.filter((d) => matchesCommonFilters(d, { skipVendor: true }));
      const filteredCounts = baseFiltered.reduce((acc, d) => {
        acc[d.vendor] = (acc[d.vendor] || 0) + 1;
        return acc;
      }, {});

      const allSelected = dieState.vendors.size === 0;
      if (resetVendBtn) {
        resetVendBtn.style.display = allSelected ? "none" : "inline-block";
      }
      if (totalBadgeEl) {
        totalBadgeEl.textContent = allSelected ? String(baseFiltered.length) : `${dieState.vendors.size} sel`;
      }

      const activeMinorCount = minorVendors.filter((v) => dieState.vendors.has(v)).length;
      const majorHtml = [
        renderVendorRow("__all", zh ? "全部厂商" : "All Vendors", baseFiltered.length, allSelected),
        ...majorVendors.map((v) => renderVendorRow(v, v, filteredCounts[v] || 0, dieState.vendors.has(v))),
      ].join("");

      const minorHtml = minorVendors.length
        ? `
          <button type="button" class="vendor-more-toggle" id="dieMoreVendorsBtn" aria-expanded="${dieState.moreVendorsOpen ? "true" : "false"}">
            <span>${zh ? `更多单芯厂商 (+${minorVendors.length})` : `More Vendors (+${minorVendors.length})`}${activeMinorCount ? ` [${activeMinorCount}]` : ""}</span>
            <span>${dieState.moreVendorsOpen ? "▲" : "▼"}</span>
          </button>
          <div class="vendor-more-drawer${dieState.moreVendorsOpen ? " open" : ""}" id="dieMoreVendorsDrawer">
            ${minorVendors.map((v) => renderVendorRow(v, v, filteredCounts[v] || 0, dieState.vendors.has(v))).join("")}
          </div>
        `
        : "";

      sidebarEl.innerHTML = majorHtml + minorHtml;

      sidebarEl.querySelectorAll("[data-die-vendor]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.dataset.dieVendor;
          if (key === "__all") {
            dieState.vendors.clear();
          } else {
            toggleSetValue(dieState.vendors, key);
          }
          renderVendorSidebar();
          renderNmTierStrip();
          renderGallery();
        });
      });

      document.getElementById("dieMoreVendorsBtn")?.addEventListener("click", () => {
        dieState.moreVendorsOpen = !dieState.moreVendorsOpen;
        renderVendorSidebar();
      });
    };

    const renderNmTierStrip = () => {
      if (!nmStripEl) return;
      const zh = isZh();
      const baseFiltered = allShots.filter((d) => matchesCommonFilters(d, { skipTier: true }));
      const counts = baseFiltered.reduce((acc, d) => {
        const t = d.nmTier || "classic";
        acc[t] = (acc[t] || 0) + 1;
        return acc;
      }, {});
      const allActive = dieState.nmTiers.size === 0;
      const html = [
        `<button type="button" class="filter-chip${allActive ? " active" : ""}" data-die-tier="__all">${zh ? "全部节点" : "All"} <span class="chip-cnt">${baseFiltered.length}</span></button>`,
        ...NM_TIERS.map((t) => {
          const cnt = counts[t.key] || 0;
          const active = dieState.nmTiers.has(t.key);
          return `<button type="button" class="filter-chip${active ? " active" : ""}" data-die-tier="${t.key}" title="${esc(zh ? t.tipZh : t.tipEn)}">${esc(zh ? t.labelZh : t.labelEn)} <span class="chip-cnt">${cnt}</span></button>`;
        }),
      ].join("");
      nmStripEl.innerHTML = html;

      nmStripEl.querySelectorAll("[data-die-tier]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.dataset.dieTier;
          if (key === "__all") {
            dieState.nmTiers.clear();
          } else {
            toggleSetValue(dieState.nmTiers, key);
          }
          renderNmTierStrip();
          renderVendorSidebar();
          renderGallery();
        });
      });
    };

    const fillDieFilters = () => {
      const zh = isZh();
      if (catSel) {
        const cur = catSel.value || "__all";
        const cats = [
          ["__all", zh ? "全部分类" : "All categories"],
          ["cpu", zh ? "CPU / 移动 SoC" : "CPU & SoC"],
          ["gpu", zh ? "GPU / AI 芯片 / FPGA" : "GPU, AI & FPGA"],
          ["apu", zh ? "主机 / 掌机 APU" : "Console & Handheld APU"],
          ["memory", zh ? "内存 / DRAM / HMC / SRAM 芯片" : "Memory / DRAM / HMC / SRAM"],
          ["io", zh ? "I/O 模块 / 芯片组 / 网络 / 射频" : "I/O Tiles, Chipsets, Network & RF"],
          ["classic", zh ? "经典架构 / 微控制器 / 功率器件" : "Historic, MCU & Power Silicon"],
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
        searchInput.placeholder = zh ? "搜索芯片、工艺、架构、内存或摄影师..." : "Search chip, process, arch, memory, artist...";
      }
    };

    const renderGallery = () => {
      const zh = isZh();
      const groupCounts = allShots.reduce((acc, s) => {
        if (s.chipGroup) acc[s.chipGroup] = (acc[s.chipGroup] || 0) + 1;
        return acc;
      }, {});

      const shots = allShots.filter((d) => matchesCommonFilters(d));

      const countEl = document.getElementById("dieshotCount");
      if (countEl) {
        const parts = [];
        if (dieState.vendors.size > 0) parts.push([...dieState.vendors].join(" + "));
        if (dieState.nmTiers.size > 0) parts.push([...dieState.nmTiers].join(" + "));
        const prefix = parts.length ? `${parts.join(" | ")} | ` : "";
        countEl.textContent = zh
          ? `${prefix}显示 ${shots.length} / 共 ${allShots.length} 张人工审核实拍 Die Shot`
          : `${prefix}Showing ${shots.length} of ${allShots.length} visually audited die shots`;
      }

      if (!shots.length) {
        grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">${zh ? "没有匹配的 Die Shot，可点击“全部厂商 / 全部节点”重置筛选" : "No matching die shots. Click All Vendors / All Tiers to reset."}</div>`;
        return;
      }

      grid.innerHTML = shots
        .map((shot) => {
          const title = zh ? shot.nameZh : shot.name;
          const areaLabel = Number.isFinite(shot.dieAreaMm2) ? `${fmt(shot.dieAreaMm2, 1)} mm2` : shot.shotType;
          const altCount = shot.chipGroup ? (groupCounts[shot.chipGroup] || 1) : 1;
          const hasAnn = Array.isArray(shot.regions) && shot.regions.length > 0;
          const tagText =
            altCount > 1
              ? zh
                ? hasAnn
                  ? `${altCount} 源 | 含标注`
                  : `${altCount} 源对比`
                : hasAnn
                  ? `${altCount} src | Annotated`
                  : `${altCount} sources`
              : hasAnn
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
        const thumb = card.querySelector(".dieshot-thumb");
        const reveal = () => {
          if (thumb.querySelector(".floorplan")) return;
          const shot = allShots.find((d) => d.slug === card.dataset.dieSlug);
          thumb.insertAdjacentHTML("beforeend", floorplanSvg(shot, thumb.clientWidth, thumb.clientHeight));
        };
        const conceal = () => thumb.querySelector(".floorplan")?.remove();
        card.addEventListener("pointerenter", (e) => e.pointerType !== "touch" && reveal());
        card.addEventListener("pointerleave", conceal);
        card.addEventListener("focus", () => card.matches(":focus-visible") && reveal());
        card.addEventListener("blur", conceal);
        card.addEventListener("click", open);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        });
      });
    };

    resetVendBtn?.addEventListener("click", () => {
      dieState.vendors.clear();
      renderVendorSidebar();
      renderNmTierStrip();
      renderGallery();
    });

    catSel?.addEventListener("change", () => {
      dieState.category = catSel.value;
      renderVendorSidebar();
      renderNmTierStrip();
      renderGallery();
    });
    artistSel?.addEventListener("change", () => {
      dieState.artist = artistSel.value;
      renderVendorSidebar();
      renderNmTierStrip();
      renderGallery();
    });
    searchInput?.addEventListener("input", () => {
      dieState.search = searchInput.value.trim().toLowerCase();
      renderVendorSidebar();
      renderNmTierStrip();
      renderGallery();
    });

    setupDieInspectorControls();
    fillDieFilters();
    renderVendorSidebar();
    renderNmTierStrip();
    renderGallery();

    window.addEventListener("insightslake:langchange", () => {
      fillDieFilters();
      renderVendorSidebar();
      renderNmTierStrip();
      renderGallery();
      if (dieState.activeShot) {
        renderInspectorSidebar(dieState.activeShot);
        drawInspectorCanvas();
      }
    });

    const openHashShot = () => {
      const hashSlug = location.hash.replace(/^#/, "");
      if (hashSlug) openDieInspector(hashSlug);
    };
    window.addEventListener("hashchange", openHashShot);
    openHashShot();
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

    const zoomBy = (factor) => {
      const from = { zoom: dieState.zoom, panX: dieState.panX, panY: dieState.panY };
      const target = clamp(from.zoom * factor, 1, 10);
      const recentre = target <= 1.01;
      dieState.traceT = 1;
      clearTimeout(dieState.introTimer);
      tween(dieState, 260, (t) => {
        const e = easeOut(t);
        dieState.zoom = from.zoom * (target / from.zoom) ** e;
        const r = dieState.zoom / from.zoom;
        dieState.panX = recentre ? from.panX * (1 - e) : from.panX * r;
        dieState.panY = recentre ? from.panY * (1 - e) : from.panY * r;
        drawInspectorCanvas();
      });
    };
    document.getElementById("dieZoomIn")?.addEventListener("click", () => zoomBy(1.5));
    document.getElementById("dieZoomOut")?.addEventListener("click", () => zoomBy(1 / 1.5));
    document.getElementById("dieZoomReset")?.addEventListener("click", () => {
      dieState.measureRect = null;
      dieState.measurePoly = [];
      dieState.measurePolyClosed = false;
      if (dieState.activeRegionIdx >= 0) {
        dieState.activeRegionIdx = -1;
        renderInspectorSidebar(dieState.activeShot);
      }
      updateRulerReadout();
      flyTo(dieState, canvas, dieState.activeImg, null, drawInspectorCanvas);
    });

    const overlayToggle = document.getElementById("dieOverlayToggle");
    overlayToggle?.addEventListener("change", () => {
      dieState.showOverlay = overlayToggle.checked;
      if (!dieState.showOverlay) dieState.activeRegionIdx = -1;
      if (dieState.activeShot) renderInspectorSidebar(dieState.activeShot);
      if (dieState.showOverlay) traceDieOverlay();
      else drawInspectorCanvas();
    });

    document.querySelectorAll("[data-die-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        dieState.mode = btn.dataset.dieMode;
        document.querySelectorAll("[data-die-mode]").forEach((b) => b.classList.toggle("active", b === btn));
        canvas.style.cursor = dieState.mode === "pan" ? "grab" : "crosshair";
        updateRulerReadout();
        drawInspectorCanvas();
      });
    });

    const pointerToNorm = (evt, strict = false) => {
      const rect = canvas.getBoundingClientRect();
      const cx = evt.clientX - rect.left;
      const cy = evt.clientY - rect.top;
      const box = dieState.lastDrawBox;
      if (!box) return null;
      if (strict && (cx < box.dx || cy < box.dy || cx > box.dx + box.dw || cy > box.dy + box.dh)) return null;
      return {
        nx: clamp((cx - box.dx) / box.dw, 0, 1),
        ny: clamp((cy - box.dy) / box.dh, 0, 1),
      };
    };

    canvas.addEventListener("pointerdown", (evt) => {
      const pt = pointerToNorm(evt);
      if (!pt) return;
      if (dieState.mode === "polygon") {
        if (evt.button === 2) return;
        dieState.measureRect = null;
        if (dieState.measurePolyClosed) {
          dieState.measurePoly = [];
          dieState.measurePolyClosed = false;
        }
        if (dieState.measurePoly.length >= 3) {
          const [fx, fy] = dieState.measurePoly[0];
          const box = dieState.lastDrawBox;
          const distPx = Math.hypot((pt.nx - fx) * box.dw, (pt.ny - fy) * box.dh);
          if (distPx < 14) {
            dieState.measurePolyClosed = true;
            updateRulerReadout();
            drawInspectorCanvas();
            return;
          }
        }
        dieState.measurePoly.push([pt.nx, pt.ny]);
        updateRulerReadout();
        drawInspectorCanvas();
        return;
      }
      stopMotion(dieState);
      canvas.setPointerCapture(evt.pointerId);
      dieState.dragging = true;
      if (dieState.mode === "pan") {
        dieState.panStart = { x: evt.clientX, y: evt.clientY, ox: dieState.panX, oy: dieState.panY };
        canvas.style.cursor = "grabbing";
      } else {
        dieState.measurePoly = [];
        dieState.measurePolyClosed = false;
        dieState.dragStart = pt;
        dieState.measureRect = { x1: pt.nx, y1: pt.ny, x2: pt.nx, y2: pt.ny };
        drawInspectorCanvas();
      }
    });

    canvas.addEventListener("dblclick", () => {
      if (dieState.mode === "polygon" && dieState.measurePoly.length >= 3) {
        dieState.measurePolyClosed = true;
        updateRulerReadout();
        drawInspectorCanvas();
      }
    });

    canvas.addEventListener("contextmenu", (evt) => {
      if (dieState.mode === "polygon" && dieState.measurePoly.length > 0) {
        evt.preventDefault();
        dieState.measurePoly.pop();
        dieState.measurePolyClosed = false;
        updateRulerReadout();
        drawInspectorCanvas();
      }
    });

    canvas.addEventListener("pointermove", (evt) => {
      if (!dieState.dragging) {
        const at = pointerToNorm(evt, true);
        const next = at ? hitContour(dieState.showOverlay && dieState.activeShot ? dieItems(dieState.activeShot) : [], at.nx, at.ny) : -1;
        if (next !== dieState.hoverIdx) {
          dieState.hoverIdx = next;
          drawInspectorCanvas();
        }
        return;
      }
      if (dieState.mode === "pan" && dieState.panStart) {
        dieState.panX = dieState.panStart.ox + (evt.clientX - dieState.panStart.x);
        dieState.panY = dieState.panStart.oy + (evt.clientY - dieState.panStart.y);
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
        const rect = canvas.getBoundingClientRect();
        const mx = evt.clientX - rect.left;
        const my = evt.clientY - rect.top;
        const factor = evt.deltaY < 0 ? 1.18 : 1 / 1.18;
        stopMotion(dieState);
        const prevZoom = dieState.zoom;
        const nextZoom = clamp(prevZoom * factor, 1, 10);
        const ratio = nextZoom / prevZoom;
        dieState.panX = (mx - rect.width / 2) * (1 - ratio) + dieState.panX * ratio;
        dieState.panY = (my - rect.height / 2) * (1 - ratio) + dieState.panY * ratio;
        dieState.zoom = nextZoom;
        if (dieState.zoom <= 1.01) {
          dieState.panX = 0;
          dieState.panY = 0;
        }
        drawInspectorCanvas();
      },
      { passive: false },
    );

    window.addEventListener("resize", () => {
      if (modal.classList.contains("open") && dieState.activeImg) {
        drawInspectorCanvas();
      }
    });
  }

  function openDieInspector(slug) {
    const shot = window.INSIGHTS_SILICON?.dieshots?.find((d) => d.slug === slug);
    const modal = document.getElementById("dieInspectorModal");
    if (!shot || !modal) return;

    dieState.activeShot = shot;
    dieState.activeImg = null;
    dieState.zoom = 1;
    dieState.panX = 0;
    dieState.panY = 0;
    dieState.mode = "pan";
    document.querySelectorAll("[data-die-mode]").forEach((b) => b.classList.toggle("active", b.dataset.dieMode === "pan"));
    dieState.measureRect = null;
    dieState.measurePoly = [];
    dieState.measurePolyClosed = false;
    const hasRegions = Array.isArray(shot.regions) && shot.regions.length > 0;
    dieState.showOverlay = false;
    dieState.activeRegionIdx = -1;
    const overlayToggle = document.getElementById("dieOverlayToggle");
    if (overlayToggle) {
      overlayToggle.checked = false;
      overlayToggle.disabled = !hasRegions;
    }

    dieState.hoverIdx = -1;
    cancelAnimationFrame(dieState.raf);
    renderInspectorSidebar(shot);
    updateRulerReadout();
    const canvas = document.getElementById("dieInspectorCanvas");
    if (canvas) canvas.style.cursor = dieState.mode === "pan" ? "grab" : "crosshair";
    modal.classList.add("open");

    const img = new Image();
    img.onload = () => {
      if (dieState.activeShot !== shot) return;
      dieState.activeImg = img;
      renderInspectorSidebar(shot);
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
        <div style="margin:12px 0;padding:10px 12px;border-radius:var(--radius-md);background:var(--bg-subtle)">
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
          <div class="region-header-row">
            <h4>${zh ? `功能分区标注 (${shot.regions.length})` : `Floorplan Regions (${shot.regions.length})`}</h4>
            <button type="button" class="btn btn-sm ${dieState.showOverlay ? "btn-primary" : ""}" data-toggle-die-overlay>
              ${dieState.showOverlay ? (zh ? "隐藏标注" : "Hide Overlay") : (zh ? "显示标注" : "Show Overlay")}
            </button>
          </div>
          <div style="font-size:11.5px;color:var(--muted);margin-bottom:4px">
            ${zh ? "默认展示无遮挡原图，点击上方按钮或任意分区即可显示并高亮对应轮廓。" : "Clean raw die shown by default. Click the toggle or any region below to reveal and spotlight."}
          </div>
          <div class="region-list">
            ${shot.regions
              .map((r, idx) => {
                const c = regionColor(r.type);
                const active = dieState.showOverlay && dieState.activeRegionIdx === idx;
                return `<button type="button" class="region-row${active ? " active" : ""}" data-region-idx="${idx}"><span><span class="swatch" style="background:${c};margin-right:6px"></span>${esc(zh ? r.labelZh : r.label)}</span><strong class="mono">${Number.isFinite(r.areaMm2) ? `${fmt(r.areaMm2, areaDigits(r.areaMm2))} mm2` : ""}</strong></button>`;
              })
              .join("")}
          </div>
        `
        : "";

    const resTxt =
      dieState.activeImg && dieState.activeImg.naturalWidth
        ? `${dieState.activeImg.naturalWidth} x ${dieState.activeImg.naturalHeight} px`
        : "--";

    sideEl.innerHTML = `
      <div class="spec-list">
        <div class="spec-item"><span>${zh ? "厂商 / 制程" : "Vendor / Node"}</span><strong>${esc(shot.vendor)} / <a class="node-jump-link" href="${processJumpUrl(shot.processNode)}" title="${zh ? "跳转到密度计算器查看该制程" : "Inspect node in Density Calculator"}">${esc(shot.processNode)} ↗</a></strong></div>
        <div class="spec-item"><span>${zh ? "芯片面积" : "Die Area"}</span><strong>${Number.isFinite(shot.dieAreaMm2) ? `${fmt(shot.dieAreaMm2, 1)} mm2` : "--"}</strong></div>
        <div class="spec-item"><span>${zh ? "标定尺寸" : "Calibrated Dim"}</span><strong>${esc(dims)}</strong></div>
        <div class="spec-item"><span>${zh ? "原图分辨率" : "Resolution"}</span><strong class="mono">${esc(resTxt)}</strong></div>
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
    const quickToggle = sideEl.querySelector("[data-toggle-die-overlay]");
    if (quickToggle) {
      quickToggle.addEventListener("click", () => {
        dieState.showOverlay = !dieState.showOverlay;
        if (!dieState.showOverlay) dieState.activeRegionIdx = -1;
        const cb = document.getElementById("dieOverlayToggle");
        if (cb) cb.checked = dieState.showOverlay;
        renderInspectorSidebar(shot);
        if (dieState.showOverlay) traceDieOverlay();
        else drawInspectorCanvas();
      });
    }
    sideEl.querySelectorAll("[data-region-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        focusRegion(Number(btn.dataset.regionIdx));
      });
    });
  }

  function updateRulerReadout() {
    const out = document.getElementById("dieRulerReadout");
    if (!out || !dieState.activeShot) return;
    const zh = isZh();
    const shot = dieState.activeShot;
    const hasCal = Number.isFinite(shot.dieAreaMm2);

    if (dieState.measurePoly.length > 0) {
      const n = dieState.measurePoly.length;
      if (n < 3) {
        out.textContent = zh
          ? `多边形描边中（已点选 ${n} 个顶点）：继续左键点选轮廓顶点（至少 3 点自动计算鞋带面积，右键撤销，点起点或双击闭合）。`
          : `Tracing polygon (${n} vertex${n > 1 ? "es" : ""}): click >=3 vertices along any L/U-shaped block (right-click undo, click start or double-click to close).`;
        return;
      }
      const normArea = polygonAreaNorm(dieState.measurePoly);
      if (hasCal) {
        const areaMm2 = normArea * frameMm2(shot);
        const diePct = (areaMm2 / shot.dieAreaMm2) * 100;
        out.textContent = zh
          ? `多边形实测 (${n} 顶点${dieState.measurePolyClosed ? "已闭合" : ""})：鞋带面积 = ${fmt(areaMm2, 2)} mm2（占全芯片 ${fmt(diePct, 1)}%，右键撤销 / Reset 清空）`
          : `Polygon measure (${n} vertices${dieState.measurePolyClosed ? ", closed" : ""}): Shoelace area = ${fmt(areaMm2, 2)} mm2 (${fmt(diePct, 1)}% of die; right-click undo)`;
      } else {
        out.textContent = zh
          ? `多边形选区 (${n} 顶点)：占画面面积 ${fmt(normArea * 100, 1)}%`
          : `Polygon frame share (${n} vertices): ${fmt(normArea * 100, 1)}% of image`;
      }
      return;
    }

    if (!dieState.measureRect) {
      if (dieState.mode === "pan") {
        out.textContent = zh
          ? "拖动视图已就绪：滚轮缩放、左键拖动画布；切换到「多边形描边」可点击顶点按鞋带公式实测任意不规则 mm2 面积。"
          : "Pan View ready: scroll to zoom, drag to pan; switch to Polygon mm2 to trace irregular boundaries and compute Shoelace area.";
        return;
      }
      if (dieState.mode === "polygon") {
        out.textContent = zh
          ? "多边形标尺已就绪：沿任意非矩形核心/IP 轮廓依次左键点选顶点，自动按鞋带公式计算 mm2 面积（右键撤销，双击闭合）。"
          : "Polygon ruler ready: click vertices around any L-shaped or irregular core/IP to compute exact Shoelace mm2 area (right-click undo, double-click close).";
        return;
      }
      out.textContent = hasCal
        ? zh
          ? `标尺已就绪 (${fmt(shot.dieWidthMm, 2)} x ${fmt(shot.dieHeightMm, 2)} mm)：在图像上按住左键拖选矩形，或切换到“多边形标尺”描边非矩形区域。`
          : `Ruler calibrated (${fmt(shot.dieWidthMm, 2)} x ${fmt(shot.dieHeightMm, 2)} mm): drag a rectangle or switch to Polygon mm2 to trace irregular blocks.`
        : zh
          ? "该图未提供绝对物理宽长标定；仍可框选或描边查看相对面积占比 (%)。"
          : "No linear mm calibration bound; drag rect or trace polygon to inspect relative share (%).";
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

  function syncHiDpiCanvas(canvas, fallbackW = 900, fallbackH = 620) {
    const dpr = clamp(window.devicePixelRatio || 1, 1, 2.5);
    const rect = canvas.getBoundingClientRect();
    const cw = Math.max(320, Math.round(rect.width) || fallbackW);
    const ch = Math.max(260, Math.round(rect.height) || fallbackH);
    const bufW = Math.round(cw * dpr);
    const bufH = Math.round(ch * dpr);
    if (canvas.width !== bufW || canvas.height !== bufH) {
      canvas.width = bufW;
      canvas.height = bufH;
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    return { ctx, cw, ch, dpr };
  }

  const dieItems = (shot) => shot.regions.map((r) => ({ pts: shapeToPoints(r), color: regionColor(r.type) }));

  function traceDieOverlay() {
    dieState.traceT = 0;
    tween(dieState, 950, (t) => {
      dieState.traceT = t;
      drawInspectorCanvas();
    });
  }

  /* Select a region: reveal the overlay if needed and glide to it. Selecting it again zooms back out. */
  function focusRegion(idx) {
    const shot = dieState.activeShot;
    if (!shot) return;
    const wasHidden = !dieState.showOverlay;
    dieState.showOverlay = true;
    dieState.activeRegionIdx = !wasHidden && dieState.activeRegionIdx === idx ? -1 : idx;
    if (wasHidden) dieState.traceT = 0;
    const cb = document.getElementById("dieOverlayToggle");
    if (cb) cb.checked = true;
    renderInspectorSidebar(shot);
    const sel = dieState.activeRegionIdx;
    flyTo(
      dieState,
      document.getElementById("dieInspectorCanvas"),
      dieState.activeImg,
      sel >= 0 ? shapeBounds(shapeToPoints(shot.regions[sel])) : null,
      drawInspectorCanvas,
      0.5,
    );
  }

  function drawInspectorCanvas() {
    const canvas = document.getElementById("dieInspectorCanvas");
    if (!canvas || !dieState.activeImg || !dieState.activeShot) return;
    const { ctx, cw, ch } = syncHiDpiCanvas(canvas, 900, 620);
    const img = dieState.activeImg;

    ctx.fillStyle = "#070708";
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
      const items = dieItems(shot);
      drawContours(ctx, items, dieState.lastDrawBox, {
        focus: dieState.activeRegionIdx,
        hover: dieState.hoverIdx,
        t: dieState.traceT,
      });

      /* Name a block only where the tag fits inside it; the hovered or selected one is always named. */
      const placedLabels = [];
      ctx.font = "600 12px Archivo, 'Segoe UI', sans-serif";
      const order = items.map((_, i) => i).sort((a, b) => (b === dieState.hoverIdx) - (a === dieState.hoverIdx) || (b === dieState.activeRegionIdx) - (a === dieState.activeRegionIdx));
      order.forEach((idx) => {
        const it = items[idx];
        const r = shot.regions[idx];
        const forced = idx === dieState.hoverIdx || idx === dieState.activeRegionIdx;
        if (!forced && (dieState.activeRegionIdx >= 0 || dieState.traceT < 1)) return;
        const b = shapeBounds(it.pts);
        const x0 = Math.max(dx + b.minX * dw, 0);
        const y0 = Math.max(dy + b.minY * dh, 0);
        const x1 = Math.min(dx + b.maxX * dw, cw);
        const y1 = Math.min(dy + b.maxY * dh, ch);
        const name = zh ? r.labelZh : r.label;
        const withArea = Number.isFinite(r.areaMm2) ? `${name}  ${fmt(r.areaMm2, areaDigits(r.areaMm2))} mm2` : name;
        const width = (s) => ctx.measureText(s).width + 17;
        let text = withArea;
        if (!forced && width(text) > x1 - x0 - 8) text = name;
        const tw = width(text);
        if (!forced && (tw > x1 - x0 - 8 || y1 - y0 < 28)) return;
        /* anchor to the first vertex row so the tag sits inside stepped shapes */
        const topY = Math.min(...it.pts.map((q) => q[1]));
        const topX = Math.min(...it.pts.filter((q) => q[1] - topY < 0.002).map((q) => q[0]));
        let lx = clamp(Math.max(dx + topX * dw, 0) + 4, 4, Math.max(4, cw - tw - 4));
        let ly = clamp(y0 + 4, 4, ch - 24);
        if (forced && y1 - y0 < 28) ly = clamp(y0 - 24, 4, ch - 24);
        const overlaps = () => placedLabels.some((q) => lx < q.x + q.w + 2 && lx + tw + 2 > q.x && ly < q.y + 22 && ly + 22 > q.y);
        let tries = 0;
        while (overlaps() && tries < 6) {
          ly += 23;
          tries += 1;
        }
        if (!forced && (overlaps() || ly + 20 > y1)) return;
        placedLabels.push({ x: lx, y: ly, w: tw });
        drawTag(ctx, text, lx, ly, tw, it.color);
      });
    }

    if (dieState.measureRect) {
      const r = dieState.measureRect;
      const rx = dx + r.x1 * dw;
      const ry = dy + r.y1 * dh;
      const rw = (r.x2 - r.x1) * dw;
      const rh = (r.y2 - r.y1) * dh;
      ctx.fillStyle = "rgba(151, 166, 255, 0.22)";
      ctx.fillRect(rx, ry, rw, rh);
      ctx.save();
      ctx.setLineDash([6, 4]);
      ctx.strokeStyle = "#2dd4bf";
      ctx.lineWidth = 2.2;
      ctx.strokeRect(rx, ry, rw, rh);
      ctx.restore();
    }

    if (dieState.measurePoly.length > 0) {
      drawUserPolygonOverlay(ctx, dieState.measurePoly, dieState.measurePolyClosed, dieState.lastDrawBox);
    }

    const zoomBadge = document.getElementById("dieZoomLabel");
    if (zoomBadge) zoomBadge.textContent = `${fmt(dieState.zoom, 1)}x`;
  }

  /* =========================================================================
   * 1B. SHARED INTERACTIVE POLYGON & BOX VERIFICATION MODAL (SILICON IP + CPU PPA)
   * ========================================================================= */
  const bboxState = {
    initialized: false,
    payload: null,
    shot: null,
    img: null,
    zoom: 1,
    panX: 0,
    panY: 0,
    mode: "pan",
    showBoxes: true,
    hoverIdx: -1,
    traceT: 1,
    raf: 0,
    dragging: false,
    dragStart: null,
    measureRect: null,
    measurePoly: [],
    measurePolyClosed: false,
    panStart: null,
    lastDrawBox: null,
  };

  function setupBboxVerifierControls() {
    if (bboxState.initialized) return;
    const modal = document.getElementById("bboxVerifierModal");
    const canvas = document.getElementById("bboxVerifierCanvas");
    if (!modal || !canvas) return;
    bboxState.initialized = true;

    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.closest("[data-bbox-close]")) {
        modal.classList.remove("open");
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) {
        modal.classList.remove("open");
      }
    });

    const zoomBy = (factor) => {
      const from = { zoom: bboxState.zoom, panX: bboxState.panX, panY: bboxState.panY };
      const target = clamp(from.zoom * factor, 1, 10);
      const recentre = target <= 1.01;
      bboxState.traceT = 1;
      clearTimeout(bboxState.introTimer);
      tween(bboxState, 260, (t) => {
        const e = easeOut(t);
        bboxState.zoom = from.zoom * (target / from.zoom) ** e;
        const r = bboxState.zoom / from.zoom;
        bboxState.panX = recentre ? from.panX * (1 - e) : from.panX * r;
        bboxState.panY = recentre ? from.panY * (1 - e) : from.panY * r;
        drawBboxCanvas();
      });
    };
    document.getElementById("bboxZoomIn")?.addEventListener("click", () => zoomBy(1.5));
    document.getElementById("bboxZoomOut")?.addEventListener("click", () => zoomBy(1 / 1.5));
    document.getElementById("bboxZoomReset")?.addEventListener("click", () => {
      bboxState.measureRect = null;
      bboxState.measurePoly = [];
      bboxState.measurePolyClosed = false;
      updateBboxRulerReadout();
      flyTo(bboxState, canvas, bboxState.img, null, drawBboxCanvas);
    });

    const overlayToggle = document.getElementById("bboxOverlayToggle");
    overlayToggle?.addEventListener("change", () => {
      bboxState.showBoxes = overlayToggle.checked;
      drawBboxCanvas();
    });

    document.querySelectorAll("[data-bbox-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        bboxState.mode = btn.dataset.bboxMode;
        document.querySelectorAll("[data-bbox-mode]").forEach((b) => b.classList.toggle("active", b === btn));
        canvas.style.cursor = bboxState.mode === "pan" ? "grab" : "crosshair";
        updateBboxRulerReadout();
        drawBboxCanvas();
      });
    });

    const pointerToNorm = (evt, strict = false) => {
      const rect = canvas.getBoundingClientRect();
      const cx = evt.clientX - rect.left;
      const cy = evt.clientY - rect.top;
      const box = bboxState.lastDrawBox;
      if (!box) return null;
      if (strict && (cx < box.dx || cy < box.dy || cx > box.dx + box.dw || cy > box.dy + box.dh)) return null;
      return {
        nx: clamp((cx - box.dx) / box.dw, 0, 1),
        ny: clamp((cy - box.dy) / box.dh, 0, 1),
      };
    };

    canvas.addEventListener("pointerdown", (evt) => {
      const pt = pointerToNorm(evt);
      if (!pt) return;
      if (bboxState.mode === "polygon") {
        if (evt.button === 2) return;
        bboxState.measureRect = null;
        if (bboxState.measurePolyClosed) {
          bboxState.measurePoly = [];
          bboxState.measurePolyClosed = false;
        }
        if (bboxState.measurePoly.length >= 3) {
          const [fx, fy] = bboxState.measurePoly[0];
          const box = bboxState.lastDrawBox;
          const distPx = Math.hypot((pt.nx - fx) * box.dw, (pt.ny - fy) * box.dh);
          if (distPx < 14) {
            bboxState.measurePolyClosed = true;
            updateBboxRulerReadout();
            drawBboxCanvas();
            return;
          }
        }
        bboxState.measurePoly.push([pt.nx, pt.ny]);
        updateBboxRulerReadout();
        drawBboxCanvas();
        return;
      }
      stopMotion(bboxState);
      canvas.setPointerCapture(evt.pointerId);
      bboxState.dragging = true;
      if (bboxState.mode === "pan") {
        bboxState.panStart = { x: evt.clientX, y: evt.clientY, ox: bboxState.panX, oy: bboxState.panY };
        canvas.style.cursor = "grabbing";
      } else {
        bboxState.measurePoly = [];
        bboxState.measurePolyClosed = false;
        bboxState.dragStart = pt;
        bboxState.measureRect = { x1: pt.nx, y1: pt.ny, x2: pt.nx, y2: pt.ny };
        drawBboxCanvas();
      }
    });

    canvas.addEventListener("dblclick", () => {
      if (bboxState.mode === "polygon" && bboxState.measurePoly.length >= 3) {
        bboxState.measurePolyClosed = true;
        updateBboxRulerReadout();
        drawBboxCanvas();
      }
    });

    canvas.addEventListener("contextmenu", (evt) => {
      if (bboxState.mode === "polygon" && bboxState.measurePoly.length > 0) {
        evt.preventDefault();
        bboxState.measurePoly.pop();
        bboxState.measurePolyClosed = false;
        updateBboxRulerReadout();
        drawBboxCanvas();
      }
    });

    canvas.addEventListener("pointermove", (evt) => {
      if (!bboxState.dragging) {
        const at = pointerToNorm(evt, true);
        const next = at ? hitContour(bboxState.showBoxes && bboxState.payload ? bboxItems(bboxState.payload) : [], at.nx, at.ny) : -1;
        if (next !== bboxState.hoverIdx) {
          bboxState.hoverIdx = next;
          drawBboxCanvas();
        }
        return;
      }
      if (bboxState.mode === "pan" && bboxState.panStart) {
        bboxState.panX = bboxState.panStart.ox + (evt.clientX - bboxState.panStart.x);
        bboxState.panY = bboxState.panStart.oy + (evt.clientY - bboxState.panStart.y);
        drawBboxCanvas();
      } else if (bboxState.dragStart) {
        const pt = pointerToNorm(evt);
        if (!pt) return;
        bboxState.measureRect = {
          x1: Math.min(bboxState.dragStart.nx, pt.nx),
          y1: Math.min(bboxState.dragStart.ny, pt.ny),
          x2: Math.max(bboxState.dragStart.nx, pt.nx),
          y2: Math.max(bboxState.dragStart.ny, pt.ny),
        };
        updateBboxRulerReadout();
        drawBboxCanvas();
      }
    });

    const endDrag = () => {
      bboxState.dragging = false;
      if (bboxState.mode === "pan") canvas.style.cursor = "grab";
    };
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);

    canvas.addEventListener(
      "wheel",
      (evt) => {
        evt.preventDefault();
        const rect = canvas.getBoundingClientRect();
        const mx = evt.clientX - rect.left;
        const my = evt.clientY - rect.top;
        const factor = evt.deltaY < 0 ? 1.18 : 1 / 1.18;
        stopMotion(bboxState);
        const prevZoom = bboxState.zoom;
        const nextZoom = clamp(prevZoom * factor, 1, 10);
        const ratio = nextZoom / prevZoom;
        bboxState.panX = (mx - rect.width / 2) * (1 - ratio) + bboxState.panX * ratio;
        bboxState.panY = (my - rect.height / 2) * (1 - ratio) + bboxState.panY * ratio;
        bboxState.zoom = nextZoom;
        if (bboxState.zoom <= 1.01) {
          bboxState.panX = 0;
          bboxState.panY = 0;
        }
        drawBboxCanvas();
      },
      { passive: false },
    );

    window.addEventListener("resize", () => {
      if (modal.classList.contains("open") && bboxState.img) {
        drawBboxCanvas();
      }
    });

    window.addEventListener("insightslake:langchange", () => {
      if (modal.classList.contains("open") && bboxState.payload) {
        renderBboxSidebar();
        updateBboxRulerReadout();
        drawBboxCanvas();
      }
    });
  }

  function openBboxVerifier(payload) {
    setupBboxVerifierControls();
    const modal = document.getElementById("bboxVerifierModal");
    const bySlug = (d) => d.slug === payload.dieShotSlug;
    const shot = window.INSIGHTS_SILICON?.dieshots?.find(bySlug) || window.INSIGHTS_SILICON?.outlines?.find(bySlug);
    if (!modal || !shot) return;

    bboxState.payload = payload;
    bboxState.shot = shot;
    bboxState.img = null;
    bboxState.zoom = 1;
    bboxState.panX = 0;
    bboxState.panY = 0;
    bboxState.mode = "pan";
    document.querySelectorAll("[data-bbox-mode]").forEach((b) => b.classList.toggle("active", b.dataset.bboxMode === "pan"));
    cancelAnimationFrame(bboxState.raf);
    bboxState.hoverIdx = -1;
    bboxState.measureRect = null;
    bboxState.measurePoly = [];
    bboxState.measurePolyClosed = false;
    bboxState.showBoxes = true;
    const toggle = document.getElementById("bboxOverlayToggle");
    if (toggle) toggle.checked = true;

    renderBboxSidebar();
    updateBboxRulerReadout();
    const canvas = document.getElementById("bboxVerifierCanvas");
    if (canvas) canvas.style.cursor = bboxState.mode === "pan" ? "grab" : "crosshair";
    modal.classList.add("open");

    const img = new Image();
    img.onload = () => {
      if (bboxState.shot !== shot) return;
      bboxState.img = img;
      renderBboxSidebar();
      /* Start on the whole die, then glide in to the outlined blocks. */
      bboxState.traceT = 0;
      drawBboxCanvas();
      const all = shapeBounds((payload.bboxes || []).flatMap((b) => shapeToPoints(b)));
      clearTimeout(bboxState.introTimer);
      bboxState.introTimer = setTimeout(() => {
        if (bboxState.shot === shot && !bboxState.dragging && bboxState.zoom === 1) {
          flyTo(bboxState, document.getElementById("bboxVerifierCanvas"), img, all, drawBboxCanvas, 0.55);
        }
      }, 380);
    };
    img.src = shot.image;
  }

  function updateBboxRulerReadout() {
    const out = document.getElementById("bboxRulerReadout");
    if (!out || !bboxState.shot) return;
    const zh = isZh();
    const shot = bboxState.shot;
    const hasCal = Number.isFinite(shot.dieAreaMm2);

    if (bboxState.measurePoly.length > 0) {
      const n = bboxState.measurePoly.length;
      if (n < 3) {
        out.textContent = zh
          ? `多边形描边复测中（已点选 ${n} 个顶点）：继续沿 L/U/异形轮廓点选（>=3 点自动计算鞋带 mm2 面积，右键撤销，双击或点起点闭合）。`
          : `Polygon trace (${n} vertex${n > 1 ? "es" : ""}): click >=3 vertices along any L/U/irregular silhouette (right-click undo, double-click or click start to close).`;
        return;
      }
      const normArea = polygonAreaNorm(bboxState.measurePoly);
      if (hasCal) {
        const areaMm2 = normArea * frameMm2(shot);
        const diePct = (areaMm2 / shot.dieAreaMm2) * 100;
        out.textContent = zh
          ? `多边形复测 (${n} 顶点${bboxState.measurePolyClosed ? "已闭合" : ""})：鞋带公式面积 = ${fmt(areaMm2, 2)} mm2（占全芯片 ${fmt(diePct, 1)}%，右键撤销 / Reset 清空）`
          : `Polygon re-measure (${n} vertices${bboxState.measurePolyClosed ? ", closed" : ""}): Shoelace area = ${fmt(areaMm2, 2)} mm2 (${fmt(diePct, 1)}% of die; right-click undo)`;
      } else {
        out.textContent = zh
          ? `多边形选区 (${n} 顶点)：占画面 ${fmt(normArea * 100, 1)}%`
          : `Polygon share (${n} vertices): ${fmt(normArea * 100, 1)}% of image`;
      }
      return;
    }

    if (!bboxState.measureRect) {
      if (bboxState.mode === "polygon") {
        out.textContent = zh
          ? "多边形描边模式已就绪：点击任意非矩形核心/IP 的拐角顶点即可按鞋带公式精确计算 mm2 面积（右键撤销，双击闭合）。"
          : "Polygon trace ready: click vertices around any L-shaped, U-shaped, or stepped silicon block to verify exact Shoelace mm2 area (right-click undo, double-click close).";
        return;
      }
      out.textContent = hasCal
        ? zh
          ? `标尺已就绪 (${fmt(shot.dieWidthMm, 2)} x ${fmt(shot.dieHeightMm, 2)} mm = ${fmt(shot.dieAreaMm2, 1)} mm2)：可拖拽矩形，或切换“多边形标尺”沿非矩形轮廓描边复测。`
          : `Calibrated (${fmt(shot.dieWidthMm, 2)} x ${fmt(shot.dieHeightMm, 2)} mm = ${fmt(shot.dieAreaMm2, 1)} mm2): drag a rect or switch to Polygon mm2 to trace non-rectangular blocks.`
        : zh
          ? "可在图上拖选矩形或切换多边形描边查看占比 (%)。"
          : "Drag rect or trace polygon on the die shot to inspect area share (%).";
      return;
    }

    const r = bboxState.measureRect;
    const fracW = Math.max(0, r.x2 - r.x1);
    const fracH = Math.max(0, r.y2 - r.y1);
    if (hasCal) {
      const wMm = fracW * shot.dieWidthMm;
      const hMm = fracH * shot.dieHeightMm;
      const areaMm2 = wMm * hMm;
      const diePct = (areaMm2 / shot.dieAreaMm2) * 100;
      out.textContent = zh
        ? `矩形复测选区：${fmt(wMm, 2)} mm x ${fmt(hMm, 2)} mm = ${fmt(areaMm2, 2)} mm2（占全芯片 ${fmt(diePct, 1)}%）`
        : `Rect re-measure: ${fmt(wMm, 2)} mm x ${fmt(hMm, 2)} mm = ${fmt(areaMm2, 2)} mm2 (${fmt(diePct, 1)}% of die)`;
    } else {
      out.textContent = zh
        ? `选区占比：宽 ${fmt(fracW * 100, 1)}% x 高 ${fmt(fracH * 100, 1)}% = ${fmt(fracW * fracH * 100, 1)}%`
        : `Selection share: ${fmt(fracW * 100, 1)}% W x ${fmt(fracH * 100, 1)}% H = ${fmt(fracW * fracH * 100, 1)}%`;
    }
  }

  function renderBboxSidebar() {
    const zh = isZh();
    const p = bboxState.payload;
    const shot = bboxState.shot;
    if (!p || !shot) return;

    const titleEl = document.getElementById("bboxVerifierTitle");
    const sideEl = document.getElementById("bboxVerifierSidebar");
    if (titleEl) titleEl.textContent = zh ? p.titleZh : p.titleEn;
    if (!sideEl) return;

    const hasCal = Number.isFinite(shot.dieAreaMm2);
    const statusBadge = shot.isDrawing
      ? `<div class="bbox-status-badge bbox-status-exact">${zh ? "本芯片等比轮廓图（非照片）" : "Scale Drawing of This Die (Not a Photo)"}</div>`
      : p.isExactDie
      ? `<div class="bbox-status-badge bbox-status-exact">${zh ? "本芯片实拍轮廓核验" : "Exact Die Contour Verification"}</div>`
      : `<div class="bbox-status-badge bbox-status-ref">${zh ? "同系参考芯片等效轮廓" : "Reference Sibling Die Contour"}</div>`;

    const specRowsHtml = (p.specs || [])
      .map((s) => `<div class="spec-item"><span>${esc(zh ? s.labelZh : s.labelEn)}</span><strong>${s.rawHtml ? s.val : esc(s.val)}</strong></div>`)
      .join("");

    let totalBoxMm2 = 0;
    const boxesHtml = (p.bboxes || [])
      .map((b) => {
        const pts = shapeToPoints(b);
        const normArea = polygonAreaNorm(pts);
        const boxMm2 = hasCal ? normArea * frameMm2(shot) : null;
        if (boxMm2 !== null) totalBoxMm2 += boxMm2;
        const shapeTag = zh ? `多边形 ${pts.length}点` : `Poly ${pts.length}v`;
        const boxDimTxt =
          boxMm2 !== null ? `${shapeTag} | ~${fmt(boxMm2, 2)} mm2` : `${shapeTag} | ${fmt(normArea * 100, 1)}%`;
        return `
          <div class="bbox-legend-row">
            <span style="display:flex;align-items:center;gap:7px">
              <span class="swatch" style="background:${esc(b.color || "#2dd4bf")};flex-shrink:0"></span>
              <span>${esc(zh ? b.labelZh || b.label : b.label)}</span>
            </span>
            <strong class="mono" style="font-size:11px;white-space:nowrap">${esc(boxDimTxt)}</strong>
          </div>
        `;
      })
      .join("");

    const units = p.contourUnits || 1;
    const sumTxt = `${fmt(totalBoxMm2, 2)} mm2`;
    const statedTxt = `${fmt(p.statedAreaMm2, 2)} mm2`;
    const perUnit = units > 1 ? ` / ${units} = ${fmt(totalBoxMm2 / units, 2)} mm2` : "";
    const multiSumNote =
      p.kind === "ip" && p.isExactDie && ((p.bboxes || []).length > 1 || units > 1) && hasCal
        ? `<div style="font-size:11.5px;color:var(--accent);margin-bottom:8px" class="mono">${zh ? `轮廓合计：${sumTxt}${perUnit}（表中 ${statedTxt}）` : `Sum of contours: ${sumTxt}${perUnit} (table: ${statedTxt})`}</div>`
        : "";

    sideEl.innerHTML = `
      ${statusBadge}
      <div class="spec-list">${specRowsHtml}</div>
      <h4 style="margin:10px 0 6px;font-size:12.5px;color:var(--muted);">${zh ? "图中多边形/轮廓明细 (鞋带面积)" : "Calibrated Contours (Shoelace Area)"}</h4>
      <div class="bbox-legend-list">${boxesHtml}</div>
      ${multiSumNote}
      <p style="font-size:13px;color:var(--text-secondary);margin-bottom:10px">${esc(zh ? p.noteZh : p.noteEn)}</p>
      ${p.sourceText ? `<div style="font-size:11.5px;color:var(--muted);margin-bottom:10px"><strong>${zh ? "面积/数据来源：" : "Area / Provenance: "}</strong>${esc(p.sourceText)}</div>` : ""}
      <div class="attribution-box">
        <div style="font-weight:600;color:var(--text);margin-bottom:4px">${shot.isDrawing ? (zh ? "轮廓图与照片出处" : "Drawing & Photo Credit") : zh ? "核验底图与原始出处" : "Verification Die Shot & Credit"}</div>
        <div>${shot.isDrawing ? (zh ? "图纸：" : "Drawing: ") : zh ? "底图芯片：" : "Die Shot: "}<strong>${esc(zh ? shot.nameZh : shot.name)}</strong> (${Number.isFinite(shot.dieAreaMm2) ? `${fmt(shot.dieAreaMm2, 1)} mm2` : "--"})</div>
        <div>${zh ? "底图分辨率：" : "Resolution: "}<span class="mono">${bboxState.img && bboxState.img.naturalWidth ? `${bboxState.img.naturalWidth} x ${bboxState.img.naturalHeight} px` : "--"}</span></div>
        <div>${zh ? "摄影师：" : "Creator: "}<strong>${esc(shot.artist)}</strong> (${esc(shot.license)})</div>
        <div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:6px">
          ${shot.isDrawing ? "" : `<a class="btn btn-sm btn-primary" href="dieshots.html#${esc(shot.slug)}">${zh ? "在 Die Shot 图库打开" : "Open in Die Gallery"}</a>`}
          <a class="btn btn-sm${shot.isDrawing ? " btn-primary" : ""}" href="${esc(shot.sourceUrl)}" target="_blank" rel="noopener noreferrer">${shot.isDrawing ? (zh ? "查看 M6 原始照片" : "View the original photo") : zh ? "原始图源" : "Original Source"}</a>
        </div>
      </div>
    `;
  }

  /* Outermost first, so the core outline stays on top of its cache boundaries. */
  const bboxItems = (payload) =>
    [...(payload.bboxes || [])].reverse().map((b) => ({ pts: shapeToPoints(b), color: b.color || "#2dd4bf", box: b }));

  function drawBboxCanvas() {
    const canvas = document.getElementById("bboxVerifierCanvas");
    if (!canvas || !bboxState.img || !bboxState.shot || !bboxState.payload) return;
    const { ctx, cw, ch } = syncHiDpiCanvas(canvas, 900, 600);
    const img = bboxState.img;

    ctx.fillStyle = "#070708";
    ctx.fillRect(0, 0, cw, ch);

    const baseScale = Math.min((cw - 24) / img.naturalWidth, (ch - 24) / img.naturalHeight);
    const scale = baseScale * bboxState.zoom;
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    const dx = (cw - dw) / 2 + bboxState.panX;
    const dy = (ch - dh) / 2 + bboxState.panY;
    bboxState.lastDrawBox = { dx, dy, dw, dh };

    ctx.drawImage(img, dx, dy, dw, dh);

    if (bboxState.showBoxes && Array.isArray(bboxState.payload.bboxes)) {
      const zh = isZh();
      const items = bboxItems(bboxState.payload);
      drawContours(ctx, items, bboxState.lastDrawBox, { hover: bboxState.hoverIdx, t: bboxState.traceT });
      if (bboxState.traceT >= 1) {
        const placedTagYs = [];
        ctx.font = "600 12px Archivo, 'Segoe UI', sans-serif";
        items.forEach((it) => {
          const b = shapeBounds(it.pts);
          const lbl = zh ? it.box.labelZh || it.box.label : it.box.label;
          const tw = ctx.measureText(lbl).width + 17;
          const lx = clamp(dx + b.minX * dw, 6, Math.max(6, cw - tw - 6));
          const top = dy + b.minY * dh;
          let ly = clamp(top > 28 ? top - 24 : top + 4, 6, ch - 26);
          /* stack tags of nested contours upwards, clear of the silicon being checked */
          while (placedTagYs.some((q) => Math.abs(q - ly) < 22) && ly > 28) ly -= 22;
          while (placedTagYs.some((q) => Math.abs(q - ly) < 22) && ly < ch - 26) ly += 22;
          placedTagYs.push(ly);
          drawTag(ctx, lbl, lx, ly, tw, it.color);
        });
      }
    }

    if (bboxState.measureRect) {
      const r = bboxState.measureRect;
      const rx = dx + r.x1 * dw;
      const ry = dy + r.y1 * dh;
      const rw = (r.x2 - r.x1) * dw;
      const rh = (r.y2 - r.y1) * dh;
      ctx.save();
      ctx.fillStyle = "rgba(34, 211, 238, 0.22)";
      ctx.fillRect(rx, ry, rw, rh);
      ctx.setLineDash([6, 4]);
      ctx.strokeStyle = "#22d3ee";
      ctx.lineWidth = 2.4;
      ctx.strokeRect(rx, ry, rw, rh);
      ctx.restore();
    }

    if (bboxState.measurePoly.length > 0) {
      drawUserPolygonOverlay(ctx, bboxState.measurePoly, bboxState.measurePolyClosed, bboxState.lastDrawBox);
    }

    const zoomBadge = document.getElementById("bboxZoomLabel");
    if (zoomBadge) zoomBadge.textContent = `${fmt(bboxState.zoom, 1)}x`;
  }

  /* =========================================================================
   * 2. CPU SINGLE-CORE AREA & MULTI-SPEC (2006/2017/2026) PPA LAB
   *    - Process Node Filter + Click-to-Density Jump Links
   *    - Dual Logic+SRAM Composite Iso-Node Scaling + Iso-Node PPA Balancing
   *    - Vendor Logo Pills + Zero-Occlusion Hover Bar
   * ========================================================================= */
  const ISO_REF_NODES = {
    "TSMC N3E": { label: "TSMC N3E", logic: 215.6, sram: 31.8, query: "TSMC N3E" },
    "TSMC N2": { label: "TSMC N2", logic: 236.2, sram: 38.1, query: "TSMC N2" },
    "Intel 18A": { label: "Intel 18A", logic: 184.2, sram: 34.3, query: "Intel 18A" },
    "Samsung SF2": { label: "Samsung SF2", logic: 231.0, sram: 33.5, query: "Samsung SF2" },
    "TSMC N5": { label: "TSMC N5", logic: 137.6, sram: 31.8, query: "TSMC N5" },
  };

  const ppaState = {
    suite: "spec2017", // "spec2017" | "spec2026" | "spec2006"
    boundary: "onlyL1",
    normalizeMode: "raw", // "raw" | "iso" | "isoPpa"
    chartScope: "bestArch", // "bestArch" | "bestVendor" | "all"
    targetNodeKey: "TSMC N3E",
    metric: "int", // "int" | "fp" | "ipc"
    chartMode: "areaVsPerf",
    vendors: new Set(),
    nmTiers: new Set(),
    exactNodes: new Set(),
    foundries: new Set(),
    coreTypes: new Set(),
    sortKey: "perfPerMm2",
    sortAsc: false,
    plottedPoints: [],
    hoveredId: null,
    pinnedId: null,
    lastPlotMeta: null,
  };

  function getSuiteLabel(zh) {
    if (ppaState.suite === "spec2026") return "SPECrate2026";
    if (ppaState.suite === "spec2006") return "SPECint2006";
    return "SPECrate2017";
  }

  function getMetricTitle(zh) {
    const s = ppaState.suite;
    if (s === "spec2026") {
      if (ppaState.metric === "fp") return "SPECfp2026 1T";
      if (ppaState.metric === "ipc") return "SPECint2026 / GHz";
      return "SPECint2026 1T";
    }
    if (s === "spec2006") {
      return ppaState.metric === "ipc" ? "SPECint2006 / GHz" : "SPECint2006 1T";
    }
    if (ppaState.metric === "fp") return "SPECfp2017 1T";
    if (ppaState.metric === "ipc") return "SPECint2017 / GHz";
    return "SPECint2017 1T";
  }

  function computeCoreMetrics(rawCore) {
    const core = {
      coreId: rawCore.core_id || rawCore.coreId,
      vendor: rawCore.vendor,
      archGroup: rawCore.arch_group || rawCore.archGroup || rawCore.microarch,
      implementer: rawCore.implementer || rawCore.reference_chip || rawCore.vendor,
      microarch: rawCore.microarch,
      coreType: rawCore.core_type || rawCore.coreType,
      referenceChip: rawCore.reference_chip || rawCore.referenceChip,
      foundry: rawCore.foundry || "",
      foundryGroup: foundryBucket(rawCore.foundry),
      processNode: rawCore.process_node || rawCore.processNode,
      nmTier: rawCore.nm_tier || "classic",
      processLinkQuery: rawCore.process_link_query || rawCore.process_node || rawCore.processNode,
      dieShotSlug: rawCore.die_shot_slug || "",
      isExactDie: rawCore.is_exact_die !== undefined ? Boolean(rawCore.is_exact_die) : true,
      verifyNoteEn: rawCore.verify_note_en || "",
      verifyNoteZh: rawCore.verify_note_zh || "",
      bboxes: Array.isArray(rawCore.bboxes) ? rawCore.bboxes : [],
      areaSource: rawCore.area_source || "",
      areaBasis: rawCore.area_basis || "measured",
      l1SplitByEye: Boolean(rawCore.l1_split_by_eye),
      nodeLogicDensity: Number(rawCore.node_logic_density ?? rawCore.nodeLogicDensity) || 146.0,
      nodeSramDensity: Number(rawCore.node_sram_density ?? rawCore.nodeSramDensity) || 28.0,
      clockGhz: Number(rawCore.clock_ghz ?? rawCore.clockGhz) || 1,
      specInt2017: Number(rawCore.specint2017_1t ?? rawCore.specInt2017) || 0,
      specFp2017: Number(rawCore.specfp2017_1t ?? rawCore.specFp2017) || 0,
      spec2026Int: Number(rawCore.spec2026_int ?? rawCore.spec2026Int) || 0,
      spec2026Fp: Number(rawCore.spec2026_fp ?? rawCore.spec2026Fp) || 0,
      spec2006Int: Number(rawCore.spec2006_int ?? rawCore.spec2006Int) || 0,
      corePowerW: Number(rawCore.core_power_w ?? rawCore.corePowerW) || 1,
      areaOnlyL1Mm2: Number(rawCore.area_only_l1_mm2 ?? rawCore.areaOnlyL1Mm2) || 1,
      areaWithL2Mm2: Number(rawCore.area_with_l2_mm2 ?? rawCore.areaWithL2Mm2) || 1,
      areaWithL3Mm2: Number(rawCore.area_with_l3_mm2 ?? rawCore.areaWithL3Mm2) || 1,
      cacheConfig: rawCore.cache_config || `${rawCore.l2_topology || ""} / ${rawCore.l3_per_core_mb || 0}MB L3/c`,
      isBestForArch: rawCore.is_best_for_arch !== undefined ? Boolean(rawCore.is_best_for_arch) : true,
      isBestForVendor: rawCore.is_best_for_vendor !== undefined ? Boolean(rawCore.is_best_for_vendor) : true,
      specSource: rawCore.spec_source || "",
      spec2026Source: rawCore.spec2026_source || rawCore.spec_source || "",
      matrixBlockMm2: Number(rawCore.matrix_block_mm2) || 0,
      matrixBlockCores: Number(rawCore.matrix_block_cores) || 0,
      scoresTraced: Array.isArray(rawCore.scores_traced) ? rawCore.scores_traced : [],
      spec2017Env: rawCore.spec2017_env || "",
      spec2026Env: rawCore.spec2026_env || "",
      notesEn: rawCore.notes_en || rawCore.notesEn || "",
      notesZh: rawCore.notes_zh || rawCore.notesZh || "",
    };

    const ref = ISO_REF_NODES[ppaState.targetNodeKey] || ISO_REF_NODES["TSMC N3E"];
    const logicRatio = core.nodeLogicDensity / ref.logic;
    const sramRatio = core.nodeSramDensity / ref.sram;

    // Two-component composite Iso-Node area (separates Logic shrink from SRAM scaling wall!)
    const l1Iso = core.areaOnlyL1Mm2 * (0.82 * logicRatio + 0.18 * sramRatio);
    const l2Delta = Math.max(0, core.areaWithL2Mm2 - core.areaOnlyL1Mm2);
    const l3Delta = Math.max(0, core.areaWithL3Mm2 - core.areaWithL2Mm2);
    const l2Iso = l1Iso + l2Delta * sramRatio;
    const l3Iso = l2Iso + l3Delta * sramRatio;

    const rawArea =
      ppaState.boundary === "withL3"
        ? core.areaWithL3Mm2
        : ppaState.boundary === "withL2"
          ? core.areaWithL2Mm2
          : core.areaOnlyL1Mm2;
    const isoArea =
      ppaState.boundary === "withL3" ? l3Iso : ppaState.boundary === "withL2" ? l2Iso : l1Iso;
    const effArea = ppaState.normalizeMode === "raw" ? rawArea : isoArea;
    const areaScaleRatio = rawArea > 0 ? effArea / rawArea : 1;

    // Bounded foundry-node speed/power equalizer for Iso-Node PPA mode
    const perfNodeFactor =
      ppaState.normalizeMode === "isoPpa" ? clamp(Math.pow(ref.logic / core.nodeLogicDensity, 0.08), 0.88, 1.18) : 1;
    const powerNodeFactor =
      ppaState.normalizeMode === "isoPpa" ? clamp(Math.pow(core.nodeLogicDensity / ref.logic, 0.16), 0.72, 1.35) : 1;

    let baseInt = core.specInt2017;
    let baseFp = core.specFp2017;
    let activeSource = core.specSource;
    if (ppaState.suite === "spec2026") {
      baseInt = core.spec2026Int;
      baseFp = core.spec2026Fp;
      activeSource = core.spec2026Source;
    } else if (ppaState.suite === "spec2006") {
      baseInt = core.spec2006Int;
      baseFp = core.spec2006Int;
      activeSource = core.specSource;
    }

    const activeIntScore = baseInt * perfNodeFactor;
    const activeFpScore = baseFp * perfNodeFactor;
    const effPowerW = core.corePowerW * powerNodeFactor;
    const ipcInt = activeIntScore / core.clockGhz;

    let score = activeIntScore;
    if (ppaState.metric === "fp" && ppaState.suite !== "spec2006") {
      score = activeFpScore;
    } else if (ppaState.metric === "ipc") {
      score = ipcInt;
    }

    const perfPerMm2 = effArea > 0 ? score / effArea : 0;
    const perfPerW = effPowerW > 0 ? activeIntScore / effPowerW : 0;

    return {
      ...core,
      rawArea,
      isoArea,
      effArea,
      areaScaleRatio,
      perfNodeFactor,
      powerNodeFactor,
      effPowerW,
      activeIntScore,
      activeFpScore,
      activeSource,
      ipcInt,
      score,
      perfPerMm2,
      perfPerW,
    };
  }

  function selectChartRows(allFiltered) {
    if (ppaState.chartScope === "all") return allFiltered;
    if (ppaState.chartScope === "bestVendor") {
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

  function openCpuBboxVerifier(row) {
    if (!row || !row.dieShotSlug || !row.bboxes?.length) return;
    openBboxVerifier({
      kind: "cpu",
      dieShotSlug: row.dieShotSlug,
      isExactDie: row.isExactDie,
      bboxes: row.bboxes,
      titleEn: `${row.microarch} (${row.implementer}) | 3-Boundary Core Verification`,
      titleZh: `${row.microarch} (${row.implementer}) | 三档单核边界框选验证`,
      specs: [
        { labelEn: "Process Node", labelZh: "制程工艺", val: `<a class="node-jump-link" href="${processJumpUrl(row.processLinkQuery, "density.html")}">${esc(row.processNode)} ↗</a>`, rawHtml: true },
        { labelEn: "Only L1 / With L2 / With L3", labelZh: "Only L1 / L2 / L3", val: `${fmt(row.areaOnlyL1Mm2, 2)} / ${fmt(row.areaWithL2Mm2, 2)} / ${fmt(row.areaWithL3Mm2, 2)} mm2` },
        { labelEn: "Clock & Cache Config", labelZh: "主频与缓存配置", val: `${fmt(row.clockGhz, 2)} GHz | ${row.cacheConfig}` },
        { labelEn: "SPEC Score & Perf/mm2", labelZh: "SPEC 得分与面积效率", val: row.score > 0 ? `${fmt(row.score, 2)} (${fmt(row.perfPerMm2, 2)} /mm2)` : "--" },
      ],
      noteEn: row.verifyNoteEn || row.notesEn,
      noteZh: row.verifyNoteZh || row.notesZh,
      sourceText: row.areaSource || row.activeSource,
    });
  }

  function initPpaPage() {
    const canvas = document.getElementById("ppaScatterCanvas");
    if (!canvas || !window.INSIGHTS_SILICON?.cpuPpa) return;

    const vendorPillsEl = document.getElementById("ppaVendorPills");
    const nmTierChipsEl = document.getElementById("ppaNmTierChips");
    const exactNodeChipsEl = document.getElementById("ppaExactNodeChips");
    const foundryChipsEl = document.getElementById("ppaFoundryChips");
    const typeChipsEl = document.getElementById("ppaTypeChips");
    const resetBtn = document.getElementById("ppaResetFilters");
    const activeCountBadge = document.getElementById("ppaActiveFilterCount");
    const nmTierHintEl = document.getElementById("ppaNmTierHint");
    const metricSel = document.getElementById("ppaMetricSelect");
    const chartSel = document.getElementById("ppaChartMode");
    const targetSel = document.getElementById("ppaTargetNode");

    const allRaw = window.INSIGHTS_SILICON.cpuPpa;
    const allPreComputed = () => allRaw.map(computeCoreMetrics);

    const vendorCounts = allRaw.reduce((acc, c) => {
      acc[c.vendor] = (acc[c.vendor] || 0) + 1;
      return acc;
    }, {});
    const vendors = Object.keys(vendorCounts).sort((a, b) => vendorCounts[b] - vendorCounts[a] || a.localeCompare(b));

    const nodeDensityMap = new Map();
    allRaw.forEach((c) => {
      const prev = nodeDensityMap.get(c.process_node) || 0;
      nodeDensityMap.set(c.process_node, Math.max(prev, Number(c.node_logic_density) || 0));
    });
    const processNodes = [...nodeDensityMap.keys()].sort((a, b) => (nodeDensityMap.get(b) || 0) - (nodeDensityMap.get(a) || 0));

    const foundryOrder = ["TSMC", "Intel Foundry", "Samsung Foundry", "SMIC / Mature"];
    const coreTypeOrder = [
      { key: "P-Core", en: "P-Core", zh: "大核 P-Core" },
      { key: "E-Core", en: "E-Core (incl. Zen 4c/5c)", zh: "小核 E-Core (含 Zen 4c/5c)" },
    ];

    const matchesPpaFilters = (c, skip = {}) => {
      if (!skip.vendor && ppaState.vendors.size > 0 && !ppaState.vendors.has(c.vendor)) return false;
      if (!skip.nmTier && ppaState.nmTiers.size > 0 && !ppaState.nmTiers.has(c.nmTier)) return false;
      if (!skip.exactNode && ppaState.exactNodes.size > 0 && !ppaState.exactNodes.has(c.processNode)) return false;
      if (!skip.foundry && ppaState.foundries.size > 0 && !ppaState.foundries.has(c.foundryGroup)) return false;
      if (!skip.coreType && ppaState.coreTypes.size > 0 && !ppaState.coreTypes.has(c.coreType)) return false;
      return true;
    };

    const renderSidebarFilters = (computedAll) => {
      const zh = isZh();

      // 1. Multi-select Process nm-Tiers
      if (nmTierChipsEl) {
        const tierBase = computedAll.filter((c) => matchesPpaFilters(c, { nmTier: true }));
        const tierCounts = tierBase.reduce((acc, c) => {
          acc[c.nmTier] = (acc[c.nmTier] || 0) + 1;
          return acc;
        }, {});
        const visibleTiers = NM_TIERS.filter((t) => allRaw.some((r) => (r.nm_tier || "classic") === t.key));
        if (nmTierHintEl) {
          nmTierHintEl.textContent = ppaState.nmTiers.size ? `${ppaState.nmTiers.size} sel` : zh ? "全部" : "All";
        }
        nmTierChipsEl.innerHTML = visibleTiers
          .map((t) => {
            const active = ppaState.nmTiers.has(t.key);
            const cnt = tierCounts[t.key] || 0;
            return `<button type="button" class="filter-chip${active ? " active" : ""}" data-ppa-tier="${t.key}" title="${esc(zh ? t.tipZh : t.tipEn)}">${esc(zh ? t.labelZh : t.labelEn)} <span class="chip-cnt">${cnt}</span></button>`;
          })
          .join("");
        nmTierChipsEl.querySelectorAll("[data-ppa-tier]").forEach((btn) => {
          btn.addEventListener("click", () => {
            toggleSetValue(ppaState.nmTiers, btn.dataset.ppaTier);
            renderAll();
          });
        });
      }

      // 2. Multi-select Exact Process Nodes (inside collapsible <details>)
      if (exactNodeChipsEl) {
        const nodeBase = computedAll.filter((c) => matchesPpaFilters(c, { exactNode: true }));
        const nodeCounts = nodeBase.reduce((acc, c) => {
          acc[c.processNode] = (acc[c.processNode] || 0) + 1;
          return acc;
        }, {});
        exactNodeChipsEl.innerHTML = processNodes
          .map((n) => {
            const active = ppaState.exactNodes.has(n);
            const cnt = nodeCounts[n] || 0;
            return `<button type="button" class="filter-chip${active ? " active" : ""}" data-ppa-node="${esc(n)}">${esc(n)} <span class="chip-cnt">${cnt}</span></button>`;
          })
          .join("");
        exactNodeChipsEl.querySelectorAll("[data-ppa-node]").forEach((btn) => {
          btn.addEventListener("click", () => {
            toggleSetValue(ppaState.exactNodes, btn.dataset.ppaNode);
            renderAll();
          });
        });
      }

      // 3. Multi-select Foundries
      if (foundryChipsEl) {
        const fBase = computedAll.filter((c) => matchesPpaFilters(c, { foundry: true }));
        const fCounts = fBase.reduce((acc, c) => {
          acc[c.foundryGroup] = (acc[c.foundryGroup] || 0) + 1;
          return acc;
        }, {});
        const fLabels = {
          TSMC: "TSMC",
          "Intel Foundry": zh ? "Intel 代工" : "Intel",
          "Samsung Foundry": zh ? "三星代工" : "Samsung",
          "SMIC / Mature": zh ? "中芯 / 成熟" : "SMIC/Other",
        };
        foundryChipsEl.innerHTML = foundryOrder
          .map((f) => {
            const active = ppaState.foundries.has(f);
            const cnt = fCounts[f] || 0;
            return `<button type="button" class="filter-chip${active ? " active" : ""}" data-ppa-foundry="${esc(f)}">${esc(fLabels[f] || f)} <span class="chip-cnt">${cnt}</span></button>`;
          })
          .join("");
        foundryChipsEl.querySelectorAll("[data-ppa-foundry]").forEach((btn) => {
          btn.addEventListener("click", () => {
            toggleSetValue(ppaState.foundries, btn.dataset.ppaFoundry);
            renderAll();
          });
        });
      }

      // 4. Multi-select Core Types
      if (typeChipsEl) {
        const tBase = computedAll.filter((c) => matchesPpaFilters(c, { coreType: true }));
        const tCounts = tBase.reduce((acc, c) => {
          acc[c.coreType] = (acc[c.coreType] || 0) + 1;
          return acc;
        }, {});
        typeChipsEl.innerHTML = coreTypeOrder
          .map((t) => {
            const active = ppaState.coreTypes.has(t.key);
            const cnt = tCounts[t.key] || 0;
            return `<button type="button" class="filter-chip${active ? " active" : ""}" data-ppa-type="${esc(t.key)}">${esc(zh ? t.zh : t.en)} <span class="chip-cnt">${cnt}</span></button>`;
          })
          .join("");
        typeChipsEl.querySelectorAll("[data-ppa-type]").forEach((btn) => {
          btn.addEventListener("click", () => {
            toggleSetValue(ppaState.coreTypes, btn.dataset.ppaType);
            renderAll();
          });
        });
      }

      // 5. Compact 2-column Multi-select Vendor Logo Grid
      if (vendorPillsEl) {
        const vBase = computedAll.filter((c) => matchesPpaFilters(c, { vendor: true }));
        const vCounts = vBase.reduce((acc, c) => {
          acc[c.vendor] = (acc[c.vendor] || 0) + 1;
          return acc;
        }, {});
        vendorPillsEl.innerHTML = vendors
          .map((v) => {
            const active = ppaState.vendors.has(v);
            const cnt = vCounts[v] || 0;
            return `
              <button type="button" class="ppa-vendor-chip${active ? " active" : ""}" data-ppa-vendor="${esc(v)}" aria-pressed="${active ? "true" : "false"}">
                ${getVendorLogoHtml(v)}
                <span class="ppa-vendor-chip-name">${esc(v)}</span>
                <span class="ppa-vendor-chip-cnt">${cnt}</span>
              </button>
            `;
          })
          .join("");
        vendorPillsEl.querySelectorAll("[data-ppa-vendor]").forEach((btn) => {
          btn.addEventListener("click", () => {
            toggleSetValue(ppaState.vendors, btn.dataset.ppaVendor);
            renderAll();
          });
        });
      }
    };

    const syncMetricOptions = () => {
      if (metricSel) {
        const fpOpt = metricSel.querySelector('option[value="fp"]');
        if (fpOpt) {
          fpOpt.disabled = ppaState.suite === "spec2006";
          if (ppaState.suite === "spec2006" && ppaState.metric === "fp") {
            ppaState.metric = "int";
            metricSel.value = "int";
          }
        }
      }
    };

    const renderBalanceBanner = (zh) => {
      const banner = document.getElementById("ppaBalanceBanner");
      if (!banner) return;
      const ref = ISO_REF_NODES[ppaState.targetNodeKey] || ISO_REF_NODES["TSMC N3E"];
      const refDensityLink = `<a class="node-jump-link" href="${processJumpUrl(ref.query, "density.html")}">${esc(ref.label)} ${zh ? "密度计算器" : "Density Calc"} ↗</a>`;
      const refRankLink = `<a class="node-jump-link" href="${processJumpUrl(ref.query, "ranking.html")}">${zh ? "工艺天梯" : "Process Ranking"} ↗</a>`;
      if (ppaState.normalizeMode === "raw") {
        banner.innerHTML = `
          <span>${zh ? "当前模式：原始实测硅片面积。左侧支持多选厂商、制程节点档位（如 7nm 涵盖 Intel 7 / N7 / N6 / SMIC N+2 等）与代工厂；点击表格“框选”即可直接核验单核边界。" : "Mode: Raw physical silicon area. Multi-select Vendors, nm-Tiers (e.g. 7nm = Intel 7 / N7 / N6 / SMIC N+2), and Foundries on the left, or click Box on any row to verify core boundaries."}</span>
          <span style="display:inline-flex;gap:6px">${refDensityLink}${refRankLink}</span>
        `;
      } else if (ppaState.normalizeMode === "iso") {
        banner.innerHTML = `
          <span>${zh ? "双分量同工艺面积平衡：" : "Dual Logic+SRAM Iso-Node Area:"} <code>A_iso = A_L1*(0.82*ρL/ρL0 + 0.18*ρS/ρS0) + (ΔL2+ΔL3)*ρS/ρS0</code> (${zh ? "基准" : "Ref"}: ${esc(ref.label)}, ${ref.logic} MTr/mm2 | ${ref.sram} Mb/mm2)</span>
          <span style="display:inline-flex;gap:6px">${refDensityLink}${refRankLink}</span>
        `;
      } else {
        banner.innerHTML = `
          <span>${zh ? "全维度同工艺 PPA 平衡：" : "Iso-Node Full PPA Balance:"} <code>Logic+SRAM Area</code> + <code>Score*(ρL0/ρL)^0.08</code> + <code>Power*(ρL/ρL0)^0.16</code> (${zh ? "同步折算制程密度与频效红利" : "Normalizes Logic/SRAM area & bounded foundry Fmax/Vdd"})</span>
          <span style="display:inline-flex;gap:6px">${refDensityLink}${refRankLink}</span>
        `;
      }
    };

    const renderAll = () => {
      const zh = isZh();
      if (targetSel) targetSel.disabled = ppaState.normalizeMode === "raw";
      syncMetricOptions();

      const computedAll = allPreComputed();
      renderSidebarFilters(computedAll);

      const allFiltered = computedAll.filter((c) => matchesPpaFilters(c));
      if (activeCountBadge) {
        activeCountBadge.textContent = `${allFiltered.length}/${computedAll.length}`;
      }

      /* A core without a published score in this suite keeps its table row and area bar but is not plotted. */
      const chartRows = selectChartRows(allFiltered.filter((c) => c.score > 0));

      const scoreCol = document.getElementById("ppaColScore");
      if (scoreCol) {
        scoreCol.textContent = ppaState.suite === "spec2026" ? "SPEC2026" : ppaState.suite === "spec2006" ? "SPEC2006" : "SPEC2017";
      }

      renderBalanceBanner(zh);
      renderPpaKpis(chartRows, allFiltered, zh);
      drawPpaScatter(canvas, chartRows, zh);
      renderPpaHoverBar(chartRows, zh);
      renderStackedCacheBars(selectChartRows(allFiltered), zh);
      renderSuiteNote(allFiltered, zh);
      renderPpaTable(allFiltered, chartRows, zh);
      renderCustomPpaCalc(zh);
    };

    resetBtn?.addEventListener("click", () => {
      ppaState.vendors.clear();
      ppaState.nmTiers.clear();
      ppaState.exactNodes.clear();
      ppaState.foundries.clear();
      ppaState.coreTypes.clear();
      ppaState.hoveredId = null;
      ppaState.pinnedId = null;
      renderAll();
    });

    document.querySelectorAll("[data-ppa-suite]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ppaState.suite = btn.dataset.ppaSuite;
        document.querySelectorAll("[data-ppa-suite]").forEach((b) => b.classList.toggle("active", b === btn));
        renderAll();
      });
    });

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

    metricSel?.addEventListener("change", () => {
      ppaState.metric = metricSel.value;
      renderAll();
    });
    chartSel?.addEventListener("change", () => {
      ppaState.chartMode = chartSel.value;
      renderAll();
    });
    targetSel?.addEventListener("change", () => {
      ppaState.targetNodeKey = targetSel.value;
      renderAll();
    });

    document.querySelectorAll("[data-ppa-sort]").forEach((th) => {
      th.addEventListener("click", () => {
        const key = th.dataset.ppaSort;
        if (ppaState.sortKey === key) {
          ppaState.sortAsc = !ppaState.sortAsc;
        } else {
          ppaState.sortKey = key;
          ppaState.sortAsc = key === "microarch" || key === "effArea" || key === "effPowerW";
        }
        renderAll();
      });
    });

    ["customL1", "customL2", "customL3", "customSpec", "customPower", "customNodeDensity"].forEach((id) => {
      document.getElementById(id)?.addEventListener("input", () => renderCustomPpaCalc(isZh()));
    });

    setupBboxVerifierControls();
    setupPpaInteraction(canvas, renderAll);
    renderAll();

    window.addEventListener("insightslake:langchange", () => {
      renderAll();
    });
    window.addEventListener("resize", () => renderAll());
  }

  function boundaryLabel(zh) {
    if (ppaState.boundary === "withL3") return zh ? "With L3 (含 L3，无 L3 则同 L2)" : "With L3 (= With L2 if no L3)";
    if (ppaState.boundary === "withL2") return zh ? "With L2 (含 L2)" : "With L2";
    return zh ? "Only L1 (纯核+L1)" : "Only L1";
  }

  /* Says how far an area can be trusted: not traced at all, or core/L2 line read by eye. */
  function areaCaveat(row, zh) {
    if (row.areaBasis === "estimate") {
      return zh
        ? { tag: "估算", title: "面积为估算值，并非轮廓实测" }
        : { tag: "Estimate", title: "Area is an estimate, not measured from a contour" };
    }
    if (row.areaBasis === "external") {
      return zh
        ? { tag: "站外照片", title: "面积实测自真实裸片照片，该照片只给出处，本站未转载" }
        : { tag: "Off-site photo", title: "Area traced on a photo of the real die that is linked, not hosted here" };
    }
    if (row.l1SplitByEye && ppaState.boundary === "onlyL1") {
      return zh
        ? { tag: "分界目测", title: "核心与 L2 的分界为目测，Only L1 仅供参考" }
        : { tag: "Approx. L1", title: "The core/L2 line is read by eye, so Only L1 is approximate" };
    }
    return null;
  }

  /* Only benchview results are checked one by one; every other score is shown with a warning. */
  function scoreCaveat(row, zh) {
    if (!(row.score > 0)) {
      return zh
        ? { tag: "无公开成绩", title: "这颗核心没有公开的该套件成绩" }
        : { tag: "No published score", title: "No published result for this core in this suite" };
    }
    const year = ppaState.suite === "spec2026" ? "2026" : ppaState.suite === "spec2006" ? "2006" : "2017";
    const key = `${ppaState.metric === "fp" && year !== "2006" ? "fp" : "int"}${year}`;
    if (row.scoresTraced.includes(key)) return null;
    return zh
      ? { tag: "分数未核实", title: "在 benchview 上找不到这项成绩，可能是折算值或来自其他来源" }
      : { tag: "Unverified score", title: "Not found on benchview: may be scaled or from another source" };
  }

  /* Compiler, flags and OS behind the active suite's score; empty when the result cannot be traced. */
  function scoreEnv(row) {
    return ppaState.suite === "spec2026" ? row.spec2026Env : ppaState.suite === "spec2017" ? row.spec2017Env : "";
  }

  /* One line under the chart: how the suite was compiled, and which cores have no result in it. */
  function renderSuiteNote(rows, zh) {
    const el = document.getElementById("ppaSuiteNote");
    if (!el) return;
    const base = {
      spec2017: zh
        ? "实心点来自 benchview，统一用 GCC 12 -Ofast -flto 编译；macOS 的系统库和页面大小与 Linux 不同，benchview 注明仅供参考。"
        : "Solid points are benchview results, all built with GCC 12 -Ofast -flto. macOS uses other system libraries and page sizes than Linux, and benchview gives those results for reference only.",
      spec2026: zh
        ? "实心点来自 benchview，统一用 LLVM 22 -O3 -flto 编译，但目标指令集因芯片而异（AVX-512、SVE 或基线），详见表格。"
        : "Solid points are benchview results, all built with LLVM 22 -O3 -flto. The target instruction set differs by chip (AVX-512, SVE or baseline), see the table.",
      spec2006: zh
        ? "SPEC2006 成绩均未能核实，编译环境不明，不同芯片之间不宜直接比较。"
        : "None of the SPEC2006 scores could be verified and their compilers are unknown, so do not compare chips directly.",
    }[ppaState.suite];
    const hollow = zh
      ? "空心点的成绩未核实，编译环境不明。不同套件的编译器不同，不能互相换算。功耗均未核实。"
      : "Hollow points are unverified and their compiler is unknown. The suites use different compilers, so scores cannot be converted between them. No power figure has been verified.";
    const missing = rows.filter((r) => !(r.score > 0)).map((r) => r.microarch);
    const gone = missing.length ? (zh ? `没有公开成绩、未画入图中：${missing.join("、")}。` : `No published result, not plotted: ${missing.join(", ")}.`) : "";
    el.textContent = [base, hollow, gone].filter(Boolean).join(zh ? "" : " ");
  }

  /* AMX / SME blocks shared by a cluster are shown for reference and never added to a core. */
  function matrixText(row, zh) {
    if (!row.matrixBlockMm2) return "";
    const mm2 = fmt(row.matrixBlockMm2, 2);
    return zh
      ? `<br>AMX / SME: 簇内共用模块 ${mm2} mm2（参考芯片上由 ${row.matrixBlockCores} 核共用），未计入核心面积`
      : `<br>AMX / SME: shared cluster block, ${mm2} mm2 (${row.matrixBlockCores} cores on the reference die), not counted in the core`;
  }

  function caveatBadges(row, zh) {
    return [areaCaveat(row, zh), scoreCaveat(row, zh)]
      .filter(Boolean)
      .map((c) => `<span class="badge badge-warn" style="margin-left:6px" title="${esc(c.title)}">${esc(c.tag)}</span>`)
      .join("");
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
    const normTag =
      ppaState.normalizeMode === "isoPpa"
        ? `Iso-${ppaState.targetNodeKey} PPA`
        : ppaState.normalizeMode === "iso"
          ? `Iso-${ppaState.targetNodeKey}`
          : zh
            ? "原始面积"
            : "Raw";

    const tagText = (...caveats) => caveats.filter(Boolean).map((c) => ` | ${c.tag}`).join("");
    const scoreText = (row) => tagText(scoreCaveat(row, zh));
    const areaText = (row) => tagText(areaCaveat(row, zh));

    set("ppaKpiTopScore", bestScore ? fmt(bestScore.score, 2) : "--");
    set("ppaKpiTopScoreSub", bestScore ? `${bestScore.microarch} (${bestScore.processNode} | ${getMetricTitle(zh)})${scoreText(bestScore)}` : "--");
    set("ppaKpiAreaEff", bestAreaEff ? `${fmt(bestAreaEff.perfPerMm2, 2)}` : "--");
    set("ppaKpiAreaEffSub", bestAreaEff ? `${bestAreaEff.microarch} | ${boundaryLabel(zh)}${areaText(bestAreaEff)}${scoreText(bestAreaEff)}` : "--");
    set("ppaKpiPowerEff", bestPowerEff ? `${fmt(bestPowerEff.perfPerW, 2)}` : "--");
    set("ppaKpiPowerEffSub", bestPowerEff ? `${bestPowerEff.microarch} (${fmt(bestPowerEff.effPowerW, 1)}W)${scoreText(bestPowerEff)}` : "--");
    set("ppaKpiSmallest", smallest ? `${fmt(smallest.effArea, 2)} mm2` : "--");
    set("ppaKpiSmallestSub", smallest ? `${smallest.microarch} (${normTag})${areaText(smallest)}` : "--");

    const countEl = document.getElementById("ppaMatrixCount");
    if (countEl) {
      countEl.textContent = zh
        ? `${getSuiteLabel(zh)} | 图表展示 ${chartRows.length} 款代表 | 下表全量计算 ${allFiltered.length} 款芯片变体`
        : `${getSuiteLabel(zh)} | ${chartRows.length} plotted in chart | ${allFiltered.length} total backend & cache variants`;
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

    ctx.fillStyle = "#070708";
    ctx.fillRect(0, 0, width, height);

    const pad = { top: 28, right: 36, bottom: 52, left: 76 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    if (!rows.length) {
      ctx.fillStyle = "#94a3b8";
      ctx.font = "14px Archivo, 'Segoe UI', sans-serif";
      ctx.fillText(zh ? "当前筛选条件无匹配核心" : "No cores match current filters", width / 2 - 90, height / 2);
      ppaState.plottedPoints = [];
      return;
    }

    const metricName = getMetricTitle(zh);

    let xLabel = "";
    let yLabel = "";
    let getX = (r) => r.effArea;
    let getY = (r) => r.score;
    if (ppaState.chartMode === "powerVsPerf") {
      xLabel =
        ppaState.normalizeMode === "isoPpa"
          ? zh
            ? `同工艺折算单核功耗 (${ppaState.targetNodeKey}, W)`
            : `Iso-Node Balanced Power (${ppaState.targetNodeKey}, W)`
          : zh
            ? "单核估算功耗 (W)"
            : "Estimated Single-Core Power (W)";
      yLabel = metricName;
      getX = (r) => r.effPowerW;
      getY = (r) => r.score;
    } else if (ppaState.chartMode === "efficiency") {
      xLabel = zh ? `每瓦性能 (${getSuiteLabel(zh)} / W，功耗未核实)` : `Power Efficiency (${getSuiteLabel(zh)} / W, power unverified)`;
      yLabel = zh ? `每平方毫米性能 (${metricName} / mm2)` : `Area Efficiency (${metricName} / mm2)`;
      getX = (r) => r.perfPerW;
      getY = (r) => r.perfPerMm2;
    } else {
      xLabel = `${boundaryLabel(zh)} ${
        ppaState.normalizeMode === "raw"
          ? zh
            ? "原始硅片面积 (mm2)"
            : "Raw Silicon Area (mm2)"
          : zh
            ? `Logic+SRAM 等效面积 (${ppaState.targetNodeKey}, mm2)`
            : `Logic+SRAM Iso-Node Area (${ppaState.targetNodeKey}, mm2)`
      }`;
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
    ctx.font = "11px Archivo, 'Segoe UI', sans-serif";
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
      ctx.save();
      ctx.textAlign = "right";
      ctx.fillText(fmt(gy, maxY < 10 ? 1 : 0), pad.left - 10, py + 4);
      ctx.restore();
    }

    // Dynamic diagonal iso-efficiency guidelines matched to active SPEC suite scale
    if (ppaState.chartMode === "areaVsPerf" && ppaState.metric !== "ipc") {
      const slopes = ppaState.suite === "spec2026" ? [1, 2, 4] : ppaState.suite === "spec2006" ? [15, 30, 50] : [2, 4, 6];
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = "rgba(151, 166, 255, 0.22)";
      slopes.forEach((slope) => {
        const endX = Math.min(maxX, maxY / slope);
        const endY = endX * slope;
        ctx.beginPath();
        ctx.moveTo(sx(0), sy(0));
        ctx.lineTo(sx(endX), sy(endY));
        ctx.stroke();
        ctx.fillStyle = "rgba(151, 166, 255, 0.65)";
        ctx.fillText(`${slope}/mm2`, sx(endX) - 38, sy(endY) + 12);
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
    ctx.font = "600 12px Archivo, 'Segoe UI', sans-serif";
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
      ctx.strokeStyle = "rgba(151, 166, 255, 0.55)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(ax, pad.top + plotH);
      ctx.lineTo(ax, ay);
      ctx.lineTo(pad.left, ay);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.font = "600 11px Archivo, 'Segoe UI', sans-serif";
      const xTxt = fmt(getX(activeRow), 2);
      const yTxt = fmt(getY(activeRow), 2);
      const xBx = clamp(ax - 20, pad.left, width - 52);
      ctx.fillStyle = "#0b1a20";
      ctx.fillRect(xBx - 4, pad.top + plotH + 22, ctx.measureText(xTxt).width + 8, 16);
      ctx.fillStyle = "#97a6ff";
      ctx.fillText(xTxt, xBx, pad.top + plotH + 34);
      const yBy = clamp(ay - 8, pad.top, pad.top + plotH - 16);
      const yW = Math.max(40, ctx.measureText(yTxt).width + 10);
      ctx.fillStyle = "#0b1a20";
      ctx.fillRect(pad.left - yW - 6, yBy, yW, 16);
      ctx.fillStyle = "#97a6ff";
      ctx.textAlign = "right";
      ctx.fillText(yTxt, pad.left - 10, yBy + 12);
      ctx.textAlign = "left";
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
        ctx.strokeStyle = "#97a6ff";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(px, py, 11.5, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      ctx.fillStyle = color;
      ctx.strokeStyle = isActive ? "#ffffff" : "#070708";
      ctx.lineWidth = isActive ? 2 : 1.6;
      if (scoreCaveat(row, zh)) {
        ctx.fillStyle = "#070708";
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
      }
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
      ctx.font = isActive ? "700 11.5px Archivo, 'Segoe UI', sans-serif" : "500 11px Archivo, 'Segoe UI', sans-serif";
      const lw = ctx.measureText(shortName).width + 8;
      const lh = 16;
      const candidates = [
        { x: px + 11, y: py + 4 },
        { x: px - 11 - lw, y: py + 4 },
        { x: px - lw / 2, y: py - 12 },
        { x: px - lw / 2, y: py + 20 },
        { x: px + 10, y: py - 10 },
        { x: px - 10 - lw, y: py + 18 },
      ];
      for (const pos of candidates) {
        if (pos.x < pad.left + 2 || pos.x + lw > width - 8 || pos.y - lh < pad.top || pos.y > pad.top + plotH) continue;
        const collides = placedLabels.some((b) => !(pos.x + lw < b.x || pos.x > b.x + b.w || pos.y - lh > b.y || pos.y < b.y - lh));
        if (!collides) {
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
            ? "悬停或点击散点查看详情（零遮挡）"
            : "Hover or click any point above to inspect (zero occlusion)";

    const scaleNote =
      ppaState.normalizeMode === "raw"
        ? `${fmt(row.effArea, 2)} mm2`
        : `${fmt(row.effArea, 2)} eq.mm2 (${fmt(row.areaScaleRatio, 2)}x)`;

    bar.innerHTML = `
      <div class="ppa-hover-main">
        <strong>${esc(row.microarch)} <span class="badge badge-accent" style="margin-left:6px">${esc(row.implementer)}</span>${caveatBadges(row, zh)}</strong>
        <span style="display:flex;flex-wrap:wrap;align-items:center;gap:5px">
          <a class="node-jump-link" href="${processJumpUrl(row.processLinkQuery, "density.html")}" title="${zh ? "跳转到密度计算器查看该节点" : "Inspect node in Density Calculator"}">${esc(row.processNode)} ↗</a>
          <a class="node-jump-link" href="${processJumpUrl(row.processLinkQuery, "ranking.html")}">${zh ? "工艺排行" : "Ranking"} ↗</a>
          ${row.dieShotSlug ? `<button type="button" class="verify-btn" id="ppaHoverVerifyBtn">${zh ? "核框选验证" : "Verify Core Box"}</button>` : ""}
          <span>| ${fmt(row.clockGhz, 2)} GHz | ${esc(row.cacheConfig)} | ${esc(statusBadge)}</span>
        </span>
      </div>
      <div class="ppa-hover-metrics">
        <div><small>Only L1 / L2 / L3</small><strong>${fmt(row.areaOnlyL1Mm2, 2)} / ${fmt(row.areaWithL2Mm2, 2)} / ${fmt(row.areaWithL3Mm2, 2)} mm2</strong></div>
        <div><small>${zh ? "当前有效面积" : "Active Area"}</small><strong>${scaleNote}</strong></div>
        <div><small>${esc(getMetricTitle(zh))} / IPC</small><strong>${fmt(row.score, 2)} (${fmt(row.ipcInt, 2)}/GHz)</strong></div>
        <div><small>${zh ? "面积效率" : "Perf / mm2"}</small><strong style="color:var(--accent)">${fmt(row.perfPerMm2, 2)}</strong></div>
        <div><small>${zh ? "能效" : "Perf / W"}</small><strong>${fmt(row.perfPerW, 2)} (${fmt(row.effPowerW, 1)}W)</strong></div>
      </div>
    `;
    document.getElementById("ppaHoverVerifyBtn")?.addEventListener("click", () => openCpuBboxVerifier(row));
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
    const scored = (r, v) => (r.score > 0 ? fmt(v, 2) : "--");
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
        const scaleSub =
          ppaState.normalizeMode === "raw"
            ? ""
            : `<div style="font-size:10.5px;color:var(--muted)">${fmt(r.areaScaleRatio, 2)}x</div>`;
        return `
        <tr>
          <td>
            <strong>${esc(r.microarch)}</strong>${plottedTag}${caveatBadges(r, zh)}
            <div style="font-size:11.5px;color:var(--muted);margin-top:3px;display:flex;flex-wrap:wrap;align-items:center;gap:5px">
              <span>${esc(r.implementer)}</span>
              <a class="node-jump-link" href="${processJumpUrl(r.processLinkQuery, "density.html")}" title="${zh ? "点击跳转到密度计算器查看该制程" : "Click to inspect process density"}">${esc(r.processNode)} ↗</a>
              <span>${fmt(r.clockGhz, 2)} GHz | ${esc(r.cacheConfig)}</span>
            </div>
          </td>
          <td class="numeric">${fmt(r.areaOnlyL1Mm2, 2)}</td>
          <td class="numeric">${fmt(r.areaWithL2Mm2, 2)}</td>
          <td class="numeric">${fmt(r.areaWithL3Mm2, 2)}</td>
          <td class="numeric"><strong>${fmt(r.effArea, 2)}</strong>${scaleSub}</td>
          <td class="numeric">${scored(r, r.activeIntScore)}</td>
          <td class="numeric">${scored(r, r.ipcInt)}</td>
          <td class="numeric">${fmt(r.effPowerW, 1)}</td>
          <td class="numeric"><span class="badge badge-accent">${scored(r, r.perfPerMm2)}</span></td>
          <td class="numeric">${scored(r, r.perfPerW)}</td>
          <td>
            <button type="button" class="verify-btn" data-verify-cpu="${esc(r.coreId)}">${zh ? "核框选" : "Verify"}</button>
          </td>
          <td style="font-size:12px;color:var(--text-secondary);min-width:220px">
            ${esc(zh ? r.notesZh : r.notesEn)}
            <div style="font-size:10.5px;color:var(--muted);margin-top:3px">${zh ? "面积" : "Area"}: ${esc(r.areaSource)}${matrixText(r, zh)}<br>${zh ? "跑分" : "Score"}: ${esc(r.activeSource)}${r.score > 0 ? `<br>${zh ? "编译环境" : "Build"}: ${esc(scoreEnv(r) || (zh ? "不明" : "unknown"))}` : ""}</div>
          </td>
        </tr>
      `;
      })
      .join("");

    const rowMap = new Map(sorted.map((r) => [r.coreId, r]));
    tbody.querySelectorAll("[data-verify-cpu]").forEach((btn) => {
      btn.addEventListener("click", () => openCpuBboxVerifier(rowMap.get(btn.dataset.verifyCpu)));
    });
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
      .filter((c) => c.isBestForArch && c.specInt2017 > 0)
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
      nmTier: raw.nm_tier || "classic",
      dieShotSlug: raw.die_shot_slug || "",
      isExactDie: Boolean(raw.is_exact_die),
      contourUnits: Number(raw.contour_units) || 1,
      bboxes: Array.isArray(raw.bboxes) ? raw.bboxes : [],
      verifyNoteEn: raw.verify_note_en || raw.notes_en || "",
      verifyNoteZh: raw.verify_note_zh || raw.notes_zh || "",
    };
  }

  function openIpBboxVerifier(item) {
    if (!item || !item.dieShotSlug || !item.bboxes?.length) return;
    openBboxVerifier({
      kind: "ip",
      dieShotSlug: item.dieShotSlug,
      isExactDie: item.isExactDie,
      bboxes: item.bboxes,
      statedAreaMm2: item.areaMm2,
      contourUnits: item.contourUnits,
      titleEn: `${item.chip} | ${item.block}`,
      titleZh: `${item.chip} | ${item.blockZh}`,
      specs: [
        { labelEn: "Process Node", labelZh: "制程工艺", val: `<a class="node-jump-link" href="${processJumpUrl(item.processNode, "density.html")}">${esc(item.processNode)} ↗</a>`, rawHtml: true },
        { labelEn: "Stated Block Area", labelZh: "标定模块面积", val: `${fmt(item.areaMm2, 2)} mm2` },
        { labelEn: "Normalized Efficiency", labelZh: "归一化效率", val: item.unitMetric },
        { labelEn: "Scale / Bandwidth", labelZh: "规模与带宽", val: item.bandwidthOrScale },
      ],
      noteEn: item.verifyNoteEn,
      noteZh: item.verifyNoteZh,
      sourceText: item.source,
    });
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

    setupBboxVerifierControls();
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
          <article class="rank-row" data-verify-ip="${esc(item.id)}" title="${zh ? "点击查看芯片实拍框选验证" : "Click to inspect bounding-box verification on die shot"}" style="cursor:pointer">
            <div class="rank-index">#${idx + 1}</div>
            <div class="rank-main">
              <strong>${esc(item.chip)} | ${esc(zh ? item.blockZh : item.block)}</strong>
              <span>${esc(item.processNode)} | ${esc(item.bandwidthOrScale)} | <em style="color:var(--accent);font-style:normal">${zh ? "点击框选验证 ↗" : "Verify Box ↗"}</em></span>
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

    const byId = new Map(sorted.map((it) => [it.id, it]));
    wrap.querySelectorAll("[data-verify-ip]").forEach((row) => {
      row.addEventListener("click", () => openIpBboxVerifier(byId.get(row.dataset.verifyIp)));
    });
  }

  function renderSiliconTable(tbody, items, zh) {
    const countEl = document.getElementById("siliconCount");
    if (countEl) countEl.textContent = zh ? `${items.length} 项实测记录` : `${items.length} measured blocks`;

    if (!items.length) {
      tbody.innerHTML = `<tr><td colspan="8">${zh ? "没有匹配的硅片 IP 记录" : "No matching IP records"}</td></tr>`;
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
          <td><strong>${esc(i.chip)}</strong><div style="font-size:11.5px;color:var(--muted)"><a class="node-jump-link" href="${processJumpUrl(i.processNode, "density.html")}">${esc(i.processNode)} ↗</a></div></td>
          <td>${esc(zh ? i.blockZh : i.block)}</td>
          <td class="numeric"><strong>${fmt(i.areaMm2, 2)}</strong></td>
          <td class="numeric"><span class="badge badge-accent">${esc(i.unitMetric)}</span></td>
          <td style="font-size:12.5px" class="mono">${esc(i.bandwidthOrScale)}</td>
          <td>
            <button type="button" class="verify-btn" data-verify-ip="${esc(i.id)}">${zh ? (i.isExactDie ? "框选验证" : "参考框选") : i.isExactDie ? "Verify Box" : "Ref Box"}</button>
          </td>
          <td style="font-size:12.5px;color:var(--text-secondary);min-width:220px">
            ${esc(zh ? i.notesZh : i.notesEn)}
            <div style="font-size:11px;color:var(--muted);margin-top:3px">${esc(i.source)}</div>
          </td>
        </tr>
      `,
      )
      .join("");

    const byId = new Map(items.map((it) => [it.id, it]));
    tbody.querySelectorAll("[data-verify-ip]").forEach((btn) => {
      btn.addEventListener("click", () => openIpBboxVerifier(byId.get(btn.dataset.verifyIp)));
    });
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
    const totalCount = window.INSIGHTS_ARTICLES.length;
    const cats = [
      ["all", zh ? `全部专栏 (${totalCount})` : `All Essays (${totalCount})`],
      ["chip", zh ? "单芯深度解剖" : "Chip Teardowns"],
      ["ppa", zh ? "CPU PPA 与微架构" : "CPU PPA & Arch"],
      ["ip", zh ? "高速 IP 与存储硅片" : "Silicon IP & Memory"],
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
