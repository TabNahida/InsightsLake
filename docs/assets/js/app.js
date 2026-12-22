const SITE_CONFIG = Object.freeze({
  currentVersion: "v0.5.0",
  dataUrl: "assets/data/cgp_ch_density_sram_compare_v0_5_0.csv",
  downloads: Object.freeze({
    compare: "assets/data/cgp_ch_density_sram_compare_v0_5_0.csv",
    quality: "assets/data/data_quality_report_v0_5_0.csv",
    metrics: "assets/data/derived_metrics_v0_5_0.csv",
    observations: "assets/data/process_observations_v0_5_0.csv",
    sources: "assets/data/raw_sources_v0_5_0.csv",
    dieshots: "assets/data/dieshots_v0_5_0.csv",
    cpuPpa: "assets/data/cpu_ppa_v0_5_0.csv",
    siliconIp: "assets/data/silicon_ip_gpu_v0_5_0.csv",
    legacyWorkbook: "assets/data/foundry_process_density_public_v0_3.xlsx",
  }),
  githubUrl: "https://github.com/TabNahida",
});

const DATA_URL = SITE_CONFIG.dataUrl;
const ALL_VALUE = "__all";
const CANVAS_BG_FILL = "#070708";
const CANVAS_PANEL_FILL = "rgba(11, 18, 26, 0.9)";
const CANVAS_TEXT_FILL = "rgba(244, 248, 251, 0.9)";
const CANVAS_MUTED_FILL = "rgba(147, 167, 184, 0.92)";
const WAFER_GOOD_FILL = "rgba(82, 218, 190, 0.64)";
const WAFER_BAD_FILL = "rgba(255, 124, 116, 0.70)";
const WAFER_EDGE_FILL = "rgba(230, 178, 84, 0.50)";
const WAFER_NO_PRINT_FILL = "rgba(112, 132, 149, 0.36)";
const WAFER_GRID_STROKE = "rgba(103, 214, 255, 0.22)";
const WAFER_OUTLINE_STROKE = "rgba(230, 178, 84, 0.78)";
const WAFER_DIE_STROKE = "rgba(4, 10, 15, 0.76)";
const LOGICFOLDING_WAFER_EDGE_FILL = WAFER_EDGE_FILL;
const LOGICFOLDING_NO_PRINT_FILL = WAFER_NO_PRINT_FILL;
const LOGICFOLDING_DIE_STROKE = WAFER_DIE_STROKE;
const LOGICFOLDING_DIE_STROKE_WIDTH = 1.05;
const LOGICFOLDING_LAYER_ALPHA = 0.78;
const LOGICFOLDING_LABEL_FILL = CANVAS_TEXT_FILL;
const LOGICFOLDING_MAX_RENDERED_FULL_DIES = 2500;

const I18N = {
  en: {
    "brand.subtitle": "Silicon & Process Lab",
    "nav.home": "Overview",
    "nav.ranking": "Process",
    "nav.density": "Density",
    "nav.yield": "Yield",
    "nav.dieshots": "Die Shots",
    "nav.ppa": "CPU PPA",
    "nav.silicon": "GPU & IP",
    "nav.articles": "Articles",
    "nav.reports": "Data",
    "common.downloadXlsx": "Download XLSX",
    "common.downloadCsv": "Download v0.5.0 CSV",
    "common.dataQualityCsv": "Data quality v0.5.0 CSV",
    "common.records": "{count} records",
    "common.rows": "{count} rows",
    "common.unlabeled": "Unlabeled",
    "common.noMatches": "No matching data",
    "common.dataLoadError": "Data could not be loaded. Check that the CSV asset exists.",
    "common.close": "Close",
    "common.reset": "Reset",
    "common.openSource": "Open original source",
    "common.searchPlaceholder": "Search node, foundry, library...",
    "home.eyebrow": "SILICON PROCESS, DIE SHOTS & PPA LAB",
    "home.title": "Real silicon, measured block by block",
    "home.lead":
      "62 foundry nodes, 233 real die shots, 214 of them with traced floorplans, and 65 CPU cores compared on performance, power, and silicon area. Hover a block to see what it is.",
    "home.viewRanking": "Explore process ranking",
    "home.viewDieshots": "Browse 233 die shots",
    "home.viewPpa": "Open CPU PPA lab",
    "home.modulesTitle": "Research Modules",
    "home.modulesLead": "Jump directly into interactive calculators, floorplan inspection, or analytical write-ups.",
    "home.modProcessMeta": "v0.5.0 | 62 NODES",
    "home.modDieshotsMeta": "11 SOURCES | 233 AUDITED SHOTS",
    "home.modPpaMeta": "65 VARIANTS | SPEC 06/17/26",
    "home.modSiliconMeta": "35 BLOCKS | POLYGON-VERIFIED IP",
    "home.modYieldMeta": "300MM WAFER & 3D STACK",
    "home.modArticlesMeta": "15 BILINGUAL ESSAYS",
    "home.modProcessTitle": "Process & SRAM Ranking",
    "home.modProcessDesc": "Compare 62 foundry nodes across logic density, comparable macro SRAM density, CPP/CGP, and source confidence.",
    "home.modDieshotsTitle": "Multi-Source Die Shot Gallery",
    "home.modDieshotsDesc": "233 visually audited 2K HD top-down silicon captures across 31 vendors (incl. 9 DRAM/HMC/SRAM memory chips) with compact multi-select sidebar, nm-tier pills, and polygon Shoelace mm2 tracer.",
    "home.modPpaTitle": "CPU Single-Core PPA Lab",
    "home.modPpaDesc": "65 real backend & cache variants across SPEC 2006 / 2017 / 2026 (Zen 4c/5c grouped with E-Cores), compact multi-select sidebar, Iso-Node balancing, and non-rectangular polygon core verification.",
    "home.modSiliconTitle": "GPU & Silicon IP Sizing",
    "home.modSiliconDesc": "35 measured blocks covering GPU compute units (SM/WGP/Xe2/AGX), PCIe 4.0/5.0, DDR5/LPDDR5X/GDDR7/HBM3, and UCIe, clickable to inspect true U/L-shaped silicon polygons and re-trace with Shoelace mm2.",
    "home.modYieldTitle": "Wafer & 3D LogicFolding Yield",
    "home.modYieldDesc": "300mm wafer cut maps, stepper reticle packing, Negative Binomial defect clustering, and multi-layer 3D hybrid bonding economics.",
    "home.modArticlesTitle": "Research Notes & Essays",
    "home.modArticlesDesc": "15 original bilingual essays spanning 6 single-chip teardowns (Apple M1->A20 Pro, Strix Halo, 8EE6 2nm, Rocket/Raptor/Lunar Lake, LA664/TaiShan, Tulsa/KNL) plus ARM backends, Bulldozer-to-Zen5c, and memory silicon.",
    "home.openModule": "Open module",
    "home.snapshotTitle": "Public foundry coverage (v0.5.0)",
    "home.viewReports": "View all CSV exports",
    "home.foundryCard": "{count} records | best {density} MTr/mm2 | review {review}",
    "home.featuredArticlesTitle": "Featured Research Notes",
    "home.viewAllArticles": "Read all 15 articles",
    "kpi.records": "process nodes",
    "kpi.foundries": "foundries",
    "kpi.bestLogic": "peak logic MTr/mm2",
    "kpi.bestSram": "peak SRAM Mb/mm2",
    "kpi.dieshots": "verified die shots",
    "kpi.cpuCores": "CPU cores measured",
    "ranking.eyebrow": "PROCESS AND LIBRARY RANKING",
    "ranking.title": "Foundry Logic & SRAM Density Ranking",
    "ranking.lead":
      "Click any bar or table row to inspect full CPP/CGP geometry, ideal vs macro SRAM density, review flags, and original public sources.",
    "ranking.metric": "Metric",
    "ranking.foundry": "Foundry",
    "ranking.process": "Process family",
    "ranking.library": "Library bucket",
    "ranking.confidence": "Confidence",
    "ranking.rows": "Rows",
    "ranking.search": "Search",
    "ranking.allRows": "All rows",
    "ranking.allFoundries": "All foundries",
    "ranking.allProcesses": "All process families",
    "ranking.allLibraries": "All library buckets",
    "ranking.allConfidence": "All confidence levels",
    "ranking.tableTitle": "Full dataset table (click column headers to sort)",
    "ranking.count": "{shown} shown / {total} available",
    "ranking.thFoundry": "Foundry",
    "ranking.thNode": "Variant / Node",
    "ranking.thLibrary": "Library",
    "ranking.thCpp": "CPP (nm)",
    "ranking.thHeight": "Height (nm)",
    "ranking.thLogic": "Logic (MTr/mm2)",
    "ranking.thSram": "Macro SRAM (Mb/mm2)",
    "ranking.thConfidence": "Confidence",
    "ranking.detailClickHint": "Click any row for full geometry, bitcell SRAM & source details",
    "metric.logic": "Logic (MTr/mm2)",
    "metric.sram": "Macro SRAM (Mb/mm2)",
    "metricTitle.logic": "Logic density ranking",
    "metricTitle.sram": "Comparable macro SRAM density ranking",
    "quality.review": "Review",
    "density.eyebrow": "DENSITY CALCULATOR",
    "density.title": "Estimate Logic & SRAM Macro Density",
    "density.lead":
      "Start from any v0.5.0 public sample or enter CPP/CGP, cell height, and 6T SRAM bitcell area to model both theoretical bitcell ceiling and realistic macro density.",
    "density.reference": "Reference sample",
    "density.scale": "Library scale factor",
    "density.target": "Target logic density (MTr/mm2)",
    "density.sramCell": "6T SRAM bitcell area (um2)",
    "density.sramEff": "SRAM macro array efficiency (%)",
    "density.estimatedLogic": "Estimated logic density",
    "density.idealSram": "Ideal bitcell SRAM",
    "density.macroSram": "Estimated macro SRAM",
    "density.targetGap": "Target gap",
    "density.formulaSdb": "Bohr NAND2/SFF mix (SDB: 0 extra CPP) x library scale",
    "density.formulaDdb": "Bohr NAND2/SFF mix (DDB: +1 extra CPP) x library scale",
    "density.nearest": "Nearest public node: {foundry} {node}",
    "density.nearestDetail": "{density} MTr/mm2 | delta {diff} MTr/mm2",
    "density.waiting": "Enter valid CPP and cell height to calculate",
    "yield.eyebrow": "WAFER & RETICLE YIELD ANALYZER",
    "yield.title": "300mm Wafer Yield & Reticle Packing Simulator",
    "yield.lead":
      "Model die yield with Poisson, Murphy, or Negative Binomial clustering, inspect reticle exposure packing, and estimate cost per good die.",
    "yield.logicFoldingCta": "Open 3D LogicFolding Yield Simulator",
    "yield.secDie": "Die & Scribe Geometry",
    "yield.secDefect": "Defect & Yield Model",
    "yield.secWafer": "Wafer & Cost",
    "yield.secReticle": "Lithography Reticle",
    "yield.dieWidth": "Die width (mm)",
    "yield.dieHeight": "Die height (mm)",
    "yield.scribeX": "Scribe X (mm)",
    "yield.scribeY": "Scribe Y (mm)",
    "yield.defectDensity": "Defect density D0 (/cm2)",
    "yield.model": "Yield model",
    "yield.alpha": "Clustering alpha",
    "yield.waferDiameter": "Wafer diameter (mm)",
    "yield.edgeLoss": "Edge exclusion (mm)",
    "yield.notchKeepOut": "Notch keep-out (mm)",
    "yield.substrateCost": "Wafer cost (USD)",
    "yield.wafersPerMonth": "Wafers per month",
    "yield.reticleWidth": "Reticle width (mm)",
    "yield.reticleHeight": "Reticle height (mm)",
    "yield.halfField": "Half-field High-NA exposure (halves longer side)",
    "yield.autoReticle": "Auto-center reticle offset",
    "yield.offsetX": "Reticle offset X (mm)",
    "yield.offsetY": "Reticle offset Y (mm)",
    "yield.showGrid": "Show reticle shot grid on wafer",
    "yield.showBg": "Show reticle field backdrop",
    "yield.kpiYield": "Die yield",
    "yield.kpiGross": "Gross printable dies",
    "yield.kpiGood": "Good dies / wafer",
    "yield.kpiMonthly": "Monthly good dies",
    "yield.statFull": "Full printable",
    "yield.statDefect": "Defective",
    "yield.statPartial": "Edge / partial",
    "yield.statExcluded": "No-print shot",
    "yield.statCost": "Cost / good die",
    "yield.statWaferArea": "Wafer area",
    "yield.statDieArea": "Printable die area",
    "yield.statWaste": "Unusable area",
    "yield.waferTitle": "Wafer cut map",
    "yield.reticleTitle": "Reticle Exposure Packing",
    "yield.reticleLead": "Automatically tests 0 deg and 90 deg die orientation inside the scanner exposure field.",
    "yield.reticleDies": "Dies per reticle shot",
    "yield.reticleUtil": "Reticle utilization",
    "yield.goodLegend": "good die",
    "yield.badLegend": "defect loss",
    "yield.edgeLegend": "wafer edge",
    "yield.noPrintLegend": "no-print shot",
    "yield.mapStats": "die {width} x {height} mm | area {area} mm2 | gross {gross} | good {good} | defect {bad} | edge {edge} | no-print {noPrint}",
    "lf.eyebrow": "3D HYBRID BONDING YIELD",
    "lf.title": "3D LogicFolding Stack Yield Simulator",
    "lf.lead":
      "Evaluate multi-layer 3D vertical stacking where per-layer silicon yields and hybrid-bonding interface yields multiply across the stack.",
    "lf.backYield": "Back to 2D Wafer Yield",
    "lf.layerCount": "Stacked layers (2 - 8)",
    "lf.layerSettings": "Per-Layer Silicon Defect Parameters",
    "lf.bondSettings": "Inter-Layer Hybrid Bonding Yield",
    "lf.kpiStackYield": "Composite stack yield",
    "lf.kpiStackGood": "Good stacks / wafer set",
    "lf.kpiBondYield": "Combined bonding yield",
    "lf.kpiStackCost": "Silicon cost / good stack",
    "lf.stackCanvasTitle": "3D Stacked Wafer Cut Map",
    "lf.viewStack3d": "3D Multi-Wafer Stack",
    "lf.viewComposite": "Composite Defect Map",
    "lf.tiltLabel": "3D Tilt",
    "lf.layerLabel": "Layer {n}",
    "lf.bondLabel": "Bond {n} yield %",
    "dieshots.eyebrow": "OPEN-LICENSE SILICON ARCHIVE",
    "dieshots.title": "Curated Die Shot Gallery & Floorplan Ruler",
    "dieshots.lead":
      "233 visually audited top-down silicon die photographs across 31 vendors and 11 creators (incl. Snapdragon 8EE6, Xiaomi XRING O3, Apple A20 Pro, classic Xeons & Core 2, AMD Bulldozer/Excavator, and 9 DRAM/HMC/SRAM memory dies). Multi-select vendors on the left or nm-tiers above.",
    "dieshots.vendor": "Vendors (Multi)",
    "dieshots.nmTier": "Node Tier (Multi):",
    "dieshots.category": "Category",
    "dieshots.artist": "Source / Creator",
    "dieshots.search": "Search",
    "dieshots.sectionTitle": "Visually Audited Multi-Source Silicon Captures",
    "dieshots.modeMeasure": "Rect mm2",
    "dieshots.modePolygon": "Polygon Trace (mm2)",
    "dieshots.modePan": "Pan View",
    "dieshots.overlay": "Floorplan Overlay",
    "dieshots.downloadCsv": "Download Die Shots CSV",
    "bbox.showBoxes": "Reference Contours",
    "ppa.eyebrow": "CPU MICROARCHITECTURE BENCHMARK LAB",
    "ppa.title": "CPU Single-Core Area (Only L1 / With L2 / With L3) & SPEC 2006 / 2017 / 2026 PPA",
    "ppa.lead":
      "65 backend & cache variants computed across SPEC CPU 2006, 2017, and 2026 (Zen 4c & Zen 5c classified as E-Cores). Multi-select vendors, nm-tiers, and foundries in the compact sidebar, or click Verify to inspect true non-rectangular 3-boundary silicon polygons and trace custom Shoelace contours. Scores we could not find on benchview are tagged Unverified score; power figures have not been checked.",
    "ppa.sidebarTitle": "Filters & Controls",
    "ppa.specSuite": "SPEC Suite",
    "ppa.boundary": "Core Area Boundary",
    "ppa.norm": "Density Balancing",
    "ppa.raw": "Raw Silicon",
    "ppa.iso": "Iso-Node (Logic+SRAM)",
    "ppa.isoPpa": "Iso-Node PPA",
    "ppa.rawShort": "Raw",
    "ppa.isoShort": "Iso-Area",
    "ppa.isoPpaShort": "Iso-PPA",
    "ppa.chartScope": "Chart Scope",
    "ppa.scopeBestArch": "Best/Arch",
    "ppa.scopeBestVendor": "Best/Vend",
    "ppa.scopeAll": "All",
    "ppa.targetNode": "Reference Node (Logic / SRAM)",
    "ppa.benchmark": "Metric",
    "ppa.chartAxes": "Chart Axes",
    "ppa.nodeFilter": "Process Node",
    "ppa.nmTier": "Process Generation (Multi)",
    "ppa.exactNodesToggle": "Exact Process Nodes (Multi-select)",
    "ppa.foundry": "Foundry (Multi)",
    "ppa.vendor": "Vendor",
    "ppa.vendorMulti": "Vendors (Multi)",
    "ppa.coreType": "Core Type (Multi)",
    "ppa.downloadCsv": "Download CPU PPA CSV",
    "ppa.readDeepDive": "Read the PPA deep dive",
    "ppa.scatterTitle": "PPA scatter and efficiency frontier",
    "ppa.kpiTopScore": "Peak Score",
    "ppa.kpiAreaEff": "Best Area Efficiency (Perf / mm2)",
    "ppa.kpiPowerEff": "Best Power Efficiency (Perf / W)",
    "ppa.kpiSmallest": "Smallest Effective Area",
    "silicon.eyebrow": "GPU, PCIe, DDR & HBM SILICON SIZING",
    "silicon.title": "GPU Compute Units & High-Speed Silicon IP Measurements",
    "silicon.lead":
      "35 measured die blocks comparing GPU compute tiles (SM/WGP/Xe2/AGX), AI NPUs, PCIe 4.0/5.0 SerDes, DDR4/DDR5/LPDDR/GDDR/HBM3 PHYs, and D2D interconnects. Click Verify Box on any IP block to inspect its true polygon silicon contour (including U-ring GDDR and Gamma-shaped DDR5) and re-measure with the Rect or Polygon Shoelace ruler.",
    "articles.eyebrow": "TECHNICAL RESEARCH NOTES",
    "articles.title": "Silicon Measurements & Architecture Deep Dives",
    "articles.lead":
      "15 original bilingual technical essays featuring 6 single-chip teardowns (Apple M1->A20 Pro, Strix Halo, Snapdragon 8EE6 2nm, Rocket/Raptor/Lunar Lake, Loongson LA664 & TaiShan V120, Tulsa/KNL/GT3e) alongside ARM backend wars, Bulldozer to Zen 5c, DRAM/HMC/SRAM silicon, and Iso-Node physics.",
    "reports.eyebrow": "SOURCE REPORTS & OPEN EXPORTS",
    "reports.title": "v0.5.0 Datasets, Attribution & Downloads",
    "reports.lead": "Download every normalized CSV file powering InsightsLake v0.5.0 across process nodes, die shots, CPU PPA, and silicon IP.",
    "reports.xlsxDesc": "Legacy v0.3 workbook with foundry sheets, comparison views, source index, and dashboard.",
    "reports.csvDesc": "Primary v0.5.0 CGP / cell-height / logic density / comparable macro SRAM dataset (62 rows).",
    "reports.qualityDesc": "Data quality summary with coverage counts and records flagged for review.",
    "reports.metricsDesc": "Derived density and SRAM calculations with formula inputs and assumptions.",
    "reports.observationsDesc": "Normalized process observations (82 rows) before derived metrics are attached.",
    "reports.sourcesDesc": "Raw public source index (69 entries) citing IEDM, VLSI, foundry disclosures, and analyses.",
    "reports.dieshotsDesc": "Complete catalog of 233 visually audited die shots across 31 vendors & 11 creators (incl. 9 DRAM/HMC/SRAM dies) with nm-tiers, area dimensions, credits, and source URLs.",
    "reports.cpuPpaDesc": "65 CPU backend & cache variants with Only L1 / With L2 / With L3 areas, SPEC 2006 / 2017 / 2026 scores, nm-tiers, die-shot links, and Logic & SRAM node densities.",
    "reports.siliconIpDesc": "35 GPU compute unit, AI NPU, PCIe 4.0/5.0 PHY, DDR/LPDDR/GDDR/HBM3 PHY, and D2D interconnect measurements with interactive bounding-box verification.",
    "reports.updateEyebrow": "RELEASE NOTES v0.5.0",
    "reports.updateTitle": "What changed in v0.5.0",
    "reports.updateLead": "Major 2026 platform refresh spanning updated 2nm/1.4nm process nodes, verified die photography, CPU PPA, and silicon IP sizing.",
    "reports.updateItem1": "Added 2025-2026 foundry roadmap updates: TSMC A14 (0.017 um2 SRAM / ~48 Mb/mm2), TSMC A16 SPR, TSMC N2P, Intel 18A-P (backside NBL SRAM shrink), Intel 14A PowerDirect, Samsung SF2P, and SMIC N+2/N+3 entries.",
    "reports.updateItem2": "Fixed SRAM ranking methodology to rank strictly on comparable macro density (sram_density_compare_mb_mm2) while preserving bitcell area and ideal ceiling in the node detail inspector.",
    "reports.updateItem3": "Launched 4 new research modules: 32-image Curated Die Shot Gallery with interactive mm2 ruler, 26-core CPU PPA Lab (Only L1 / With L2 / With L3 + iso-node scaling), 35-block GPU & IP Analyzer, and 5 bilingual technical essays.",
    "reports.updateItem4": "Rebuilt the UI with a unified Dark + Light theme system, fixed density/yield/LogicFolding calculator edge cases, and completed full EN/ZH localization.",
    "reports.githubCta": "Visit GitHub profile",
    "footer.note": "Open-source semiconductor process, die-shot & PPA reference. All die photographs retain original CC0/CC-BY credits.",
  },
  zh: {
    "brand.subtitle": "硅片与工艺实验室",
    "nav.home": "概览",
    "nav.ranking": "工艺排行",
    "nav.density": "密度计算",
    "nav.yield": "良率分析",
    "nav.dieshots": "Die Shot",
    "nav.ppa": "CPU PPA",
    "nav.silicon": "GPU与IP",
    "nav.articles": "专栏文章",
    "nav.reports": "数据导出",
    "common.downloadXlsx": "下载旧版 XLSX",
    "common.downloadCsv": "下载 v0.5.0 主表 CSV",
    "common.dataQualityCsv": "下载 v0.5.0 质量报告 CSV",
    "common.records": "{count} 条记录",
    "common.rows": "{count} 行",
    "common.unlabeled": "未标注",
    "common.noMatches": "没有匹配的数据",
    "common.dataLoadError": "数据加载失败，请确认 CSV 资产存在。",
    "common.close": "关闭",
    "common.reset": "重置",
    "common.openSource": "查看原始出处",
    "common.searchPlaceholder": "搜索节点、代工厂、单元库...",
    "home.eyebrow": "半导体工艺 · DIE SHOT · PPA 研究平台",
    "home.title": "真实硅片，逐块测绘",
    "home.lead":
      "62 个公开制程节点、233 张真实 Die Shot（其中 214 张带功能分区描边）、65 款 CPU 核心的性能、功耗与面积对比。把鼠标移到芯片上的任意模块，即可看到它是什么。",
    "home.viewRanking": "浏览工艺天梯榜",
    "home.viewDieshots": "查看 233 张 Die Shot",
    "home.viewPpa": "打开 CPU PPA 实验室",
    "home.modulesTitle": "核心研究模块",
    "home.modulesLead": "直达交互式仿真工具、硅片显微测绘与深度技术对比专栏。",
    "home.modProcessMeta": "v0.5.0 | 62 个节点",
    "home.modDieshotsMeta": "31 家厂商 | 233 张实拍",
    "home.modPpaMeta": "65 款变体 | SPEC 06/17/26",
    "home.modSiliconMeta": "35 项 | 多边形轮廓核验",
    "home.modYieldMeta": "300mm 晶圆与 3D 堆叠",
    "home.modArticlesMeta": "15 篇双语深度专栏",
    "home.modProcessTitle": "制程逻辑与 SRAM 天梯榜",
    "home.modProcessDesc": "对比 62 个公开工艺节点的逻辑密度、可比 SRAM 宏密度、CPP/CGP 几何参数与资料置信度。",
    "home.modDieshotsTitle": "多源精选 Die Shot 图库",
    "home.modDieshotsDesc": "收录 233 张经人工复核的纯正顶视 Die Shot（含 9 颗 DRAM/HMC/SRAM 内存芯片），支持紧凑可折叠左侧厂商多选目录、nm 分档多选与矩形/多边形 mm2 标尺。",
    "home.modPpaTitle": "CPU 单核面积与 PPA 实验室",
    "home.modPpaDesc": "全量计算 65 款变体在 SPEC 2006/2017/2026 下的三口径 PPA（Zen 4c/5c 归入小核 E-Core），支持厂商/制程档位/代工厂多选，以及贴合 L/T/阶梯形状的多边形轮廓核验。",
    "home.modSiliconTitle": "GPU 与高速 IP 面积测绘",
    "home.modSiliconDesc": "实测 35 项 GPU SM/WGP/Xe2/AGX、NPU、PCIe 5.0、DDR5/GDDR7/HBM3 与 UCIe 模块，支持查看倒 U 环 / 倒 L 形多边形轮廓并用 Shoelace 描边工具亲手复测。",
    "home.modYieldTitle": "晶圆切割与 3D LogicFolding 良率",
    "home.modYieldDesc": "300mm 晶圆良率仿真、光罩曝光步进排布、负二项缺陷聚类及多层 3D 混合键合良率经济学建模。",
    "home.modArticlesTitle": "深度测绘与对比专栏",
    "home.modArticlesDesc": "15 篇原创双语深度长文，新增 6 篇单芯深度解剖（Apple 六年演进、Strix Halo、骁龙 8EE6 2nm、Intel 三极端、龙芯 LA664/泰山 V120、历史巨兽 Tulsa/KNL/GT3e）。",
    "home.openModule": "进入模块",
    "home.snapshotTitle": "各代工厂公开样本覆盖 (v0.5.0)",
    "home.viewReports": "查看全部数据导出",
    "home.foundryCard": "{count} 条记录 | 最高 {density} MTr/mm2 | 复核 {review}",
    "home.featuredArticlesTitle": "精选深度专栏",
    "home.viewAllArticles": "阅读全部 15 篇文章",
    "kpi.records": "制程节点",
    "kpi.foundries": "晶圆代工厂",
    "kpi.bestLogic": "峰值逻辑 MTr/mm2",
    "kpi.bestSram": "峰值 SRAM Mb/mm2",
    "kpi.dieshots": "实拍 Die Shot",
    "kpi.cpuCores": "实测 CPU 核心",
    "ranking.eyebrow": "制程与单元库天梯榜",
    "ranking.title": "代工厂逻辑密度与 SRAM 宏密度排行",
    "ranking.lead": "点击任意柱状图或数据行，即可展开该节点的完整 CPP/CGP 几何参数、位单元与可比宏 SRAM 密度、复核说明及公开来源链接。",
    "ranking.metric": "排序指标",
    "ranking.foundry": "代工厂",
    "ranking.process": "工艺族",
    "ranking.library": "单元库归类",
    "ranking.confidence": "置信度",
    "ranking.rows": "显示行数",
    "ranking.search": "关键词检索",
    "ranking.allRows": "全部显示",
    "ranking.allFoundries": "全部厂商",
    "ranking.allProcesses": "全部工艺族",
    "ranking.allLibraries": "全部库类型",
    "ranking.allConfidence": "全部置信度",
    "ranking.tableTitle": "完整样本明细（点击表头可排序）",
    "ranking.count": "显示 {shown} / 可用 {total}",
    "ranking.thFoundry": "厂商",
    "ranking.thNode": "节点 / 变体",
    "ranking.thLibrary": "库类型",
    "ranking.thCpp": "CPP (nm)",
    "ranking.thHeight": "单元高度 (nm)",
    "ranking.thLogic": "逻辑密度 (MTr/mm2)",
    "ranking.thSram": "可比宏 SRAM (Mb/mm2)",
    "ranking.thConfidence": "置信度",
    "ranking.detailClickHint": "点击任意行查看完整工艺参数、SRAM 口径与来源链接",
    "metric.logic": "逻辑密度 (MTr/mm2)",
    "metric.sram": "可比宏 SRAM (Mb/mm2)",
    "metricTitle.logic": "逻辑密度排行",
    "metricTitle.sram": "可比 SRAM 宏密度排行",
    "quality.review": "需复核",
    "density.eyebrow": "工艺密度计算器",
    "density.title": "逻辑密度与 SRAM 宏密度估算",
    "density.lead": "选择任意 v0.5.0 公开样本，或直接输入 CPP/CGP、单元高度与 6T SRAM 位单元面积，同时估算理论位单元极限与实际阵列宏密度。",
    "density.reference": "参考样本预设",
    "density.scale": "库缩放系数",
    "density.target": "目标逻辑密度 (MTr/mm2)",
    "density.sramCell": "6T SRAM 位单元面积 (um2)",
    "density.sramEff": "SRAM 宏阵列效率 (%)",
    "density.estimatedLogic": "估算逻辑密度",
    "density.idealSram": "理想位单元 SRAM",
    "density.macroSram": "估算实际宏 SRAM",
    "density.targetGap": "目标差距",
    "density.formulaSdb": "Bohr NAND2/SFF 混合公式（单扩散断点 SDB：0 额外 CPP）x 库缩放系数",
    "density.formulaDdb": "Bohr NAND2/SFF 混合公式（双扩散断点 DDB：+1 额外 CPP）x 库缩放系数",
    "density.nearest": "最接近的公开节点：{foundry} {node}",
    "density.nearestDetail": "{density} MTr/mm2 | 差值 {diff} MTr/mm2",
    "density.waiting": "请输入有效的 CPP 与单元高度",
    "yield.eyebrow": "晶圆良率与光罩排布仿真",
    "yield.title": "300mm 晶圆良率与光罩步进分析器",
    "yield.lead": "支持泊松、Murphy 与负二项聚类良率模型，实时计算光罩单次曝光排布、晶圆有效切割数及单颗良品成本。",
    "yield.logicFoldingCta": "打开 3D LogicFolding 堆叠良率模拟器",
    "yield.secDie": "芯片尺寸与切割道",
    "yield.secDefect": "缺陷密度与良率模型",
    "yield.secWafer": "晶圆规格与成本",
    "yield.secReticle": "光刻光罩参数",
    "yield.dieWidth": "芯片宽度 (mm)",
    "yield.dieHeight": "芯片高度 (mm)",
    "yield.scribeX": "X 切割道 (mm)",
    "yield.scribeY": "Y 切割道 (mm)",
    "yield.defectDensity": "缺陷密度 D0 (/cm2)",
    "yield.model": "良率模型",
    "yield.alpha": "聚集参数 alpha",
    "yield.waferDiameter": "晶圆直径 (mm)",
    "yield.edgeLoss": "边缘去除宽度 (mm)",
    "yield.notchKeepOut": "定位槽禁区 (mm)",
    "yield.substrateCost": "单片晶圆成本 (USD)",
    "yield.wafersPerMonth": "月投片量 (片)",
    "yield.reticleWidth": "光罩宽度 (mm)",
    "yield.reticleHeight": "光罩高度 (mm)",
    "yield.halfField": "High-NA 半视场曝光（长边减半）",
    "yield.autoReticle": "自动居中光罩偏移",
    "yield.offsetX": "光罩偏移 X (mm)",
    "yield.offsetY": "光罩偏移 Y (mm)",
    "yield.showGrid": "在晶圆图上叠加光罩网格",
    "yield.showBg": "显示光罩曝光底框",
    "yield.kpiYield": "单芯片良率",
    "yield.kpiGross": "有效毛芯片数",
    "yield.kpiGood": "单片良品芯片",
    "yield.kpiMonthly": "月度良品产出",
    "yield.statFull": "完整可印刷",
    "yield.statDefect": "缺陷损失",
    "yield.statPartial": "边缘残片",
    "yield.statExcluded": "未曝光区域",
    "yield.statCost": "单颗良品成本",
    "yield.statWaferArea": "晶圆总面积",
    "yield.statDieArea": "有效芯片总面积",
    "yield.statWaste": "不可用面积",
    "yield.waferTitle": "晶圆切割与缺陷分布图",
    "yield.reticleTitle": "光罩曝光视场排布",
    "yield.reticleLead": "自动测试 0 度与 90 度旋转排布，在步进光刻机光罩视场内寻求最高利用率。",
    "yield.reticleDies": "单次曝光芯片数",
    "yield.reticleUtil": "光罩面积利用率",
    "yield.goodLegend": "良品 die",
    "yield.badLegend": "缺陷损失",
    "yield.edgeLegend": "晶圆边界",
    "yield.noPrintLegend": "未曝光 shot",
    "yield.mapStats": "芯片 {width} x {height} mm | 面积 {area} mm2 | 毛芯片 {gross} | 良品 {good} | 缺陷 {bad} | 边缘 {edge} | 未曝光 {noPrint}",
    "lf.eyebrow": "3D 混合键合堆叠良率",
    "lf.title": "3D LogicFolding 多层堆叠良率模拟器",
    "lf.lead": "量化垂直折叠 3D 芯片的综合良率：评估每层硅片缺陷密度与层间混合键合良率连乘后的最终良品产出与成本。",
    "lf.backYield": "返回 2D 晶圆良率分析",
    "lf.layerCount": "堆叠层数 (2 - 8)",
    "lf.layerSettings": "各层硅片缺陷参数",
    "lf.bondSettings": "层间混合键合良率",
    "lf.kpiStackYield": "综合堆叠良率",
    "lf.kpiStackGood": "每套晶圆良品数",
    "lf.kpiBondYield": "总键合良率",
    "lf.kpiStackCost": "单颗良品堆叠成本",
    "lf.stackCanvasTitle": "3D 分层晶圆透视切割图",
    "lf.viewStack3d": "3D 多层晶圆视图",
    "lf.viewComposite": "叠层合成缺陷图",
    "lf.tiltLabel": "3D 倾角",
    "lf.layerLabel": "第 {n} 层",
    "lf.bondLabel": "键合界面 {n} 良率 %",
    "dieshots.eyebrow": "开源硅片实拍图鉴",
    "dieshots.title": "精选 Die Shot 展馆与交互面积标尺",
    "dieshots.lead": "收录 233 张经逐张视觉审核的纯正顶视芯片 Die Shot，涵盖 31 家厂商与 11 大图源（含高通骁龙 8EE6、小米玄戒 O3、Apple A20 Pro、天玑 9600 Pro、老至强/老酷睿、AMD 农具系列及 9 颗 DRAM/HMC/SRAM 内存芯片）。支持左侧厂商多选与上方制程档位多选。",
    "dieshots.vendor": "厂商目录 (多选)",
    "dieshots.nmTier": "制程分档 (多选):",
    "dieshots.category": "芯片分类",
    "dieshots.artist": "图源 / 摄影师",
    "dieshots.search": "关键词检索",
    "dieshots.sectionTitle": "经人工复核的多源真实硅片实拍",
    "dieshots.modeMeasure": "矩形标尺",
    "dieshots.modePolygon": "多边形描边",
    "dieshots.modePan": "拖动视图",
    "dieshots.overlay": "叠加功能区划",
    "dieshots.downloadCsv": "下载 Die Shot 索引 CSV",
    "bbox.showBoxes": "显示参考轮廓",
    "ppa.eyebrow": "CPU 微架构 PPA 基准实验室",
    "ppa.title": "CPU 单核三口径面积 (Only L1 / With L2 / With L3) 与 SPEC 2006 / 2017 / 2026 PPA",
    "ppa.lead": "全量计算 65 款芯片变体在 SPEC 2006 / 2017 / 2026 下的单核 PPA（AMD Zen 4c / Zen 5c 统一归类为小核 E-Core）。左侧紧凑边栏支持厂商、制程档位与代工厂多选，点击任意行“核框选”即可查看真实 L/T/阶梯多边形轮廓并亲自描边复测。在 benchview 上查不到的成绩会标注“分数未核实”；功耗数据尚未核对。",
    "ppa.sidebarTitle": "筛选与控制面板",
    "ppa.specSuite": "SPEC 测试套件",
    "ppa.boundary": "单核面积统计口径",
    "ppa.norm": "工艺与密度平衡模式",
    "ppa.raw": "原始硅片面积",
    "ppa.iso": "双分量同工艺 (Logic+SRAM)",
    "ppa.isoPpa": "全维度同工艺 PPA",
    "ppa.rawShort": "原始面积",
    "ppa.isoShort": "同工艺面积",
    "ppa.isoPpaShort": "同工艺PPA",
    "ppa.chartScope": "图表展示范围",
    "ppa.scopeBestArch": "架构最优",
    "ppa.scopeBestVendor": "厂商最优",
    "ppa.scopeAll": "全部",
    "ppa.targetNode": "折算基准工艺 (Logic / SRAM)",
    "ppa.benchmark": "性能指标",
    "ppa.chartAxes": "散点维度",
    "ppa.nodeFilter": "制程工艺筛选",
    "ppa.nmTier": "制程档位 (多选)",
    "ppa.exactNodesToggle": "细分工艺节点 (多选展开)",
    "ppa.foundry": "代工厂 (多选)",
    "ppa.vendor": "芯片厂商",
    "ppa.vendorMulti": "芯片厂商 (多选)",
    "ppa.coreType": "核心类型 (多选)",
    "ppa.downloadCsv": "下载 CPU PPA CSV",
    "ppa.readDeepDive": "阅读 PPA 深度专栏",
    "ppa.scatterTitle": "PPA 散点与能效前沿",
    "ppa.kpiTopScore": "最高单核性能",
    "ppa.kpiAreaEff": "最高面积效率 (Perf / mm2)",
    "ppa.kpiPowerEff": "最高每瓦能效 (Perf / W)",
    "ppa.kpiSmallest": "最小有效单核面积",
    "silicon.eyebrow": "GPU 与高速接口硅片测绘",
    "silicon.title": "GPU 计算单元与 PCIe / DDR / HBM / UCIe IP 实测",
    "silicon.lead": "收录 35 项芯片功能区块实测，揭示 GPU SM/WGP/Xe2/AGX、AI NPU 与 PCIe 5.0、DDR5、LPDDR5X、GDDR7、HBM3 及 D2D 互连的真实面积代价。点击任意行的“框选验证”即可在原图上查看真实多边形轮廓（含倒 U 环 GDDR 围边与倒 L 形 DDR5）并用矩形/多边形描边工具亲手复测。",
    "articles.eyebrow": "原创深度测绘专栏",
    "articles.title": "硅片测绘与芯片架构深度解读",
    "articles.lead": "15 篇围绕真实 Die Shot 与实测数据撰写的原创双语长文，包含 6 篇单芯深度解剖（Apple 六年演进、Strix Halo、骁龙 8EE6 2nm、Intel 三极端、龙芯 LA664/泰山 V120、历史巨兽 Tulsa/KNL/GT3e）及 ARM 后端暗战、农具到 Zen 5c 与内存硅片剖析。",
    "reports.eyebrow": "开源数据集与下载中心",
    "reports.title": "v0.5.0 数据报告、来源归属与 CSV 下载",
    "reports.lead": "一站式下载 InsightsLake v0.5.0 全部规范化开源 CSV 数据集，覆盖制程工艺、Die Shot 索引、CPU PPA 与硅片 IP 实测。",
    "reports.xlsxDesc": "v0.3 历史工作簿，保留厂商分表、对比视图与来源索引。",
    "reports.csvDesc": "v0.5.0 工艺主表：CGP / 单元高度 / 逻辑密度 / 可比宏 SRAM 密度对比（62 行）。",
    "reports.qualityDesc": "数据质量与复核报告，汇总字段覆盖率与需复核条目。",
    "reports.metricsDesc": "派生密度与 SRAM 计算明细表，含公式输入与假设说明。",
    "reports.observationsDesc": "规范化原始工艺观察记录（82 行）。",
    "reports.sourcesDesc": "公开文献与披露来源索引（69 条），涵盖 IEDM、VLSI 与代工厂官方数据。",
    "reports.dieshotsDesc": "233 张经视觉审核的多源实拍 Die Shot 完整索引（31 家厂商 / 11 图源，含 9 颗内存芯片），含制程分档、芯片尺寸、摄影师署名与原图链接。",
    "reports.cpuPpaDesc": "65 款 CPU 变体的三口径面积、SPEC 2006 / 2017 / 2026 成绩、制程分档、绑定底图以及 Logic / SRAM 制程密度全表。",
    "reports.siliconIpDesc": "35 项 GPU 计算单元、NPU、PCIe 4.0/5.0、DDR/LPDDR/GDDR/HBM3 与 D2D 互连实测表（均支持框选验证）。",
    "reports.updateEyebrow": "v0.5.0 版本更新日志",
    "reports.updateTitle": "v0.5.0 核心升级内容",
    "reports.updateLead": "全面刷新 2025-2026 先进制程参数、UI 设计系统与四大硅片测绘新板块。",
    "reports.updateItem1": "更新 2025-2026 制程节点：新增 TSMC A14（0.017 um2 SRAM / 约 48 Mb/mm2）、TSMC A16 SPR、TSMC N2P、Intel 18A-P、Intel 14A PowerDirect、Samsung SF2P 与 SMIC N+2/N+3。",
    "reports.updateItem2": "修复旧版 SRAM 排行混用理论密度与非可比样本的缺陷：现严格按可比宏密度（sram_density_compare_mb_mm2）排序，并在节点详情弹窗中同步呈现位单元与理想极限。",
    "reports.updateItem3": "上线四大全新模块：32 张开源 Die Shot 展馆（附交互 mm2 标尺）、26 核 CPU 三口径 PPA 实验室、35 项 GPU 与高速 IP 测绘页，以及 5 篇双语深度专栏文章。",
    "reports.updateItem4": "重写整站 UI 样式，支持深色/浅色双主题切换，修复密度计算器、晶圆良率与 LogicFolding 交互缺陷，补齐全站中英双语本地化。",
    "reports.githubCta": "访问 GitHub 主页",
    "footer.note": "基于公开技术资料与开源实拍图整理，供工艺对比、芯片架构学习与早期估算参考。所有 Die Shot 均保留原摄影师署名与协议。",
  },
};

const state = {
  records: [],
  lang: "en",
  theme: "dark",
  rankRecords: [],
  tableSortKey: "logic",
  tableSortAsc: false,
  heroShotIndex: 0,
  logicFoldingView: "stack3d",
  logicFoldingTiltDeg: 33,
  waferAnimationStarted: false,
};

const els = {};

document.addEventListener("DOMContentLoaded", () => {
  cacheElements();
  applySiteConfig();
  initTheme();
  initNavToggle();
  initLanguage();
  activateCurrentNav();
  initProcessModal();
  loadData();
});

function cacheElements() {
  [
    "kpiRecords",
    "kpiFoundries",
    "kpiBestLogic",
    "kpiBestSram",
    "kpiDieshots",
    "kpiCpuCores",
    "foundryGrid",
    "heroShowcaseImg",
    "heroShowcaseTitle",
    "heroShowcaseMeta",
    "heroShowcaseCredit",
    "heroShowcaseLink",
    "heroSwitcher",
    "homeFeaturedArticles",
    "metricSelect",
    "foundryFilter",
    "processFilter",
    "libraryFilter",
    "confidenceFilter",
    "rankingSearch",
    "rowLimit",
    "rankingTitle",
    "rankingCount",
    "rankingList",
    "tableCount",
    "dataTable",
    "processDetailModal",
    "processDetailTitle",
    "processDetailBody",
    "presetSelect",
    "cppInput",
    "heightInput",
    "breakModel",
    "libraryScale",
    "sramCellInput",
    "sramEfficiency",
    "targetDensity",
    "calcLogicDensity",
    "calcSramDensity",
    "calcSramMacro",
    "calcGap",
    "formulaLabel",
    "densityNeedle",
    "nearestMatch",
    "yieldForm",
    "logicFoldingForm",
    "logicFoldingCta",
    "dieWidth",
    "dieHeight",
    "scribeX",
    "scribeY",
    "defectDensity",
    "yieldModel",
    "clusterAlpha",
    "waferDiameter",
    "edgeLoss",
    "notchKeepOut",
    "substrateCost",
    "reticleWidth",
    "reticleHeight",
    "halfFieldExposure",
    "autoOptimizeReticle",
    "reticleOffsetX",
    "reticleOffsetY",
    "showReticleGrid",
    "showReticleBackground",
    "layerCount",
    "logicLayerControls",
    "bondingControls",
    "wafersPerMonth",
    "yieldPercent",
    "grossDie",
    "goodDie",
    "monthlyGoodDie",
    "fullDieCount",
    "defectiveDieCount",
    "partialDieCount",
    "excludedDieCount",
    "costPerGoodDie",
    "waferArea",
    "totalDieArea",
    "wasteArea",
    "reticleDieCount",
    "reticleUtilization",
    "stackYieldPercent",
    "stackGoodDie",
    "stackBondingYield",
    "stackCostPerGoodDie",
    "stackReticleDieCount",
    "waferCutCanvas",
    "standardReticleCanvas",
    "logicWaferStackCanvas",
    "logicReticleCanvas",
    "waferCanvas",
    "waferNode",
    "waferDensity",
  ].forEach((id) => {
    els[id] = document.getElementById(id);
  });
}

function applySiteConfig() {
  document.querySelectorAll("[data-download]").forEach((link) => {
    const href = SITE_CONFIG.downloads[link.dataset.download];
    if (href) {
      link.href = href;
    }
  });

  document.querySelectorAll("[data-current-version]").forEach((node) => {
    node.textContent = SITE_CONFIG.currentVersion;
  });

  document.querySelectorAll("[data-github-home]").forEach((link) => {
    link.href = SITE_CONFIG.githubUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
}

function initTheme() {
  const saved = localStorage.getItem("insightslake-theme");
  const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  state.theme = saved === "light" || saved === "dark" ? saved : prefersLight ? "light" : "dark";
  applyTheme();

  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      localStorage.setItem("insightslake-theme", state.theme);
      applyTheme();
      window.dispatchEvent(new CustomEvent("insightslake:themechange", { detail: { theme: state.theme } }));
    });
  });
}

function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    const isDark = state.theme === "dark";
    btn.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    btn.title = isDark ? "Light mode" : "Dark mode";
    btn.innerHTML = isDark
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  });
}

function initNavToggle() {
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector(".nav-links");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

function initLanguage() {
  state.lang = localStorage.getItem("insightslake-language") || "en";
  if (!I18N[state.lang]) {
    state.lang = "en";
  }

  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.lang));
  });

  applyTranslations();
}

function setLanguage(lang) {
  if (!I18N[lang]) {
    return;
  }
  state.lang = lang;
  localStorage.setItem("insightslake-language", lang);
  applyTranslations();
  refreshControlLabels();
  renderCurrentPage();
  window.dispatchEvent(new CustomEvent("insightslake:langchange", { detail: { lang } }));
}

function applyTranslations() {
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.placeholder = t(node.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === state.lang);
  });
}

function activateCurrentNav() {
  const page = document.body.dataset.page || "home";
  document.querySelectorAll("[data-nav]").forEach((link) => {
    link.classList.toggle("active", link.dataset.nav === page);
  });
}

async function loadData() {
  try {
    if (location.protocol === "file:" && window.PROCESS_CSV) {
      hydrateData(window.PROCESS_CSV);
      return;
    }
    const response = await fetch(DATA_URL);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    hydrateData(await response.text());
  } catch (error) {
    if (window.PROCESS_CSV) {
      hydrateData(window.PROCESS_CSV);
      return;
    }
    showDataLoadError();
    console.error(error);
  }
}

function hydrateData(csv) {
  state.records = parseCsv(csv).map(normalizeRecord).filter((row) => row.foundry || row.process);
  initPageControls();
  renderCurrentPage();
  startWaferAnimation();
}

function showDataLoadError() {
  const message = t("common.dataLoadError");
  if (els.rankingList) {
    els.rankingList.innerHTML = `<div class="empty-state">${message}</div>`;
  }
  if (els.dataTable) {
    els.dataTable.innerHTML = `<tr><td colspan="8">${message}</td></tr>`;
  }
}

function initPageControls() {
  if (els.metricSelect) {
    refreshRankingControls();
    applyNodeQueryToRanking();
    ["metricSelect", "foundryFilter", "processFilter", "libraryFilter", "confidenceFilter", "rankingSearch", "rowLimit"].forEach((id) => {
      els[id]?.addEventListener("input", renderRankingArea);
    });
    document.querySelectorAll("[data-sort-key]").forEach((th) => {
      th.addEventListener("click", () => {
        const key = th.dataset.sortKey;
        if (state.tableSortKey === key) {
          state.tableSortAsc = !state.tableSortAsc;
        } else {
          state.tableSortKey = key;
          state.tableSortAsc = key === "foundry" || key === "variant" || key === "libraryClass";
        }
        renderRankingArea();
      });
    });
  }

  if (els.presetSelect) {
    refreshDensityPresets();
    applyNodeQueryToDensity();
    [
      "presetSelect",
      "cppInput",
      "heightInput",
      "breakModel",
      "libraryScale",
      "sramCellInput",
      "sramEfficiency",
      "targetDensity",
    ].forEach((id) => {
      els[id]?.addEventListener("input", () => {
        if (id === "presetSelect") {
          applyDensityPreset();
        }
        renderDensityCalculator();
      });
    });
    applyDensityPreset();
  }

  if (els.yieldForm) {
    [
      "dieWidth",
      "dieHeight",
      "scribeX",
      "scribeY",
      "defectDensity",
      "yieldModel",
      "clusterAlpha",
      "waferDiameter",
      "edgeLoss",
      "notchKeepOut",
      "substrateCost",
      "reticleWidth",
      "reticleHeight",
      "halfFieldExposure",
      "autoOptimizeReticle",
      "reticleOffsetX",
      "reticleOffsetY",
      "showReticleGrid",
      "showReticleBackground",
      "wafersPerMonth",
    ].forEach((id) => {
      els[id]?.addEventListener("input", renderYieldAnalyzer);
      els[id]?.addEventListener("change", renderYieldAnalyzer);
    });
    window.addEventListener("resize", debounce(renderYieldAnalyzer, 120));
  }

  if (els.logicFoldingForm) {
    renderLogicFoldingLayerControls();
    [
      "dieWidth",
      "dieHeight",
      "scribeX",
      "scribeY",
      "waferDiameter",
      "edgeLoss",
      "notchKeepOut",
      "substrateCost",
      "reticleWidth",
      "reticleHeight",
      "halfFieldExposure",
      "autoOptimizeReticle",
      "reticleOffsetX",
      "reticleOffsetY",
      "showReticleGrid",
      "showReticleBackground",
    ].forEach((id) => {
      els[id]?.addEventListener("input", renderLogicFoldingAnalyzer);
      els[id]?.addEventListener("change", renderLogicFoldingAnalyzer);
    });
    els.layerCount?.addEventListener("input", () => {
      const raw = els.layerCount.value.trim();
      if (raw === "") return;
      const parsed = Math.round(toNumber(raw));
      if (Number.isFinite(parsed) && parsed >= 2 && parsed <= 8) {
        renderLogicFoldingLayerControls(false);
        renderLogicFoldingAnalyzer();
      }
    });
    els.layerCount?.addEventListener("change", () => {
      renderLogicFoldingLayerControls(true);
      renderLogicFoldingAnalyzer();
    });
    els.logicFoldingForm.addEventListener("input", (event) => {
      if (event.target.closest("#logicLayerControls, #bondingControls")) {
        syncLogicFoldingAlphaStates();
        renderLogicFoldingAnalyzer();
      }
    });
    els.logicFoldingForm.addEventListener("change", (event) => {
      if (event.target.closest("#logicLayerControls, #bondingControls")) {
        syncLogicFoldingAlphaStates();
        renderLogicFoldingAnalyzer();
      }
    });
    document.querySelectorAll("[data-lf-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.logicFoldingView = btn.dataset.lfView || "stack3d";
        document.querySelectorAll("[data-lf-view]").forEach((b) => b.classList.toggle("active", b === btn));
        renderLogicFoldingAnalyzer();
      });
    });
    const tiltSlider = document.getElementById("lfTiltSlider");
    tiltSlider?.addEventListener("input", () => {
      state.logicFoldingTiltDeg = clamp(toNumber(tiltSlider.value) || 33, 18, 48);
      const tiltVal = document.getElementById("lfTiltValue");
      if (tiltVal) tiltVal.textContent = `${Math.round(state.logicFoldingTiltDeg)} deg`;
      renderLogicFoldingAnalyzer();
    });
    window.addEventListener("resize", debounce(renderLogicFoldingAnalyzer, 120));
  }
}

function refreshControlLabels() {
  if (els.metricSelect) {
    refreshRankingControls();
  }
  if (els.presetSelect) {
    refreshDensityPresets();
  }
  if (els.logicFoldingForm) {
    renderLogicFoldingLayerControls(false);
  }
}

function renderCurrentPage() {
  renderHome();
  renderRankingArea();
  renderDensityCalculator();
  renderYieldAnalyzer();
  renderLogicFoldingAnalyzer();
}

function refreshRankingControls() {
  const metricValue = els.metricSelect?.value || "logic";
  const foundryValue = els.foundryFilter?.value || ALL_VALUE;
  const processValue = els.processFilter?.value || ALL_VALUE;
  const libraryValue = els.libraryFilter?.value || ALL_VALUE;
  const confidenceValue = els.confidenceFilter?.value || ALL_VALUE;

  if (els.metricSelect) {
    els.metricSelect.innerHTML = ["logic", "sram"]
      .map((value) => `<option value="${value}">${escapeHtml(t(`metric.${value}`))}</option>`)
      .join("");
    els.metricSelect.value = optionExists(els.metricSelect, metricValue) ? metricValue : "logic";
  }

  if (els.foundryFilter) {
    fillSelect(els.foundryFilter, [
      { value: ALL_VALUE, label: t("ranking.allFoundries") },
      ...unique(state.records.map((row) => row.foundry)).map((value) => ({ value, label: value })),
    ]);
    els.foundryFilter.value = optionExists(els.foundryFilter, foundryValue) ? foundryValue : ALL_VALUE;
  }

  if (els.processFilter) {
    fillSelect(els.processFilter, [
      { value: ALL_VALUE, label: t("ranking.allProcesses") },
      ...unique(state.records.map((row) => processBucket(row))).map((value) => ({ value, label: value })),
    ]);
    els.processFilter.value = optionExists(els.processFilter, processValue) ? processValue : ALL_VALUE;
  }

  if (els.libraryFilter) {
    fillSelect(els.libraryFilter, [
      { value: ALL_VALUE, label: t("ranking.allLibraries") },
      ...unique(state.records.map((row) => libraryBucket(row))).map((value) => ({ value, label: value })),
    ]);
    els.libraryFilter.value = optionExists(els.libraryFilter, libraryValue) ? libraryValue : ALL_VALUE;
  }

  if (els.confidenceFilter) {
    fillSelect(els.confidenceFilter, [
      { value: ALL_VALUE, label: t("ranking.allConfidence") },
      ...unique(state.records.map((row) => confidenceBucket(row.confidence))).map((value) => ({ value, label: value })),
    ]);
    els.confidenceFilter.value = optionExists(els.confidenceFilter, confidenceValue) ? confidenceValue : ALL_VALUE;
  }
}

function refreshDensityPresets() {
  if (!els.presetSelect) {
    return;
  }
  const selected = els.presetSelect.value || "0";
  const presets = getDensityPresets();
  els.presetSelect.innerHTML = presets
    .map((row, index) => `<option value="${index}">${escapeHtml(displayFoundry(row.foundry))} | ${escapeHtml(row.variant)}</option>`)
    .join("");
  els.presetSelect.value = optionExists(els.presetSelect, selected) ? selected : "0";
}

function renderHome() {
  if (!els.kpiRecords && !els.foundryGrid && !els.heroShowcaseImg) {
    return;
  }
  renderKpis();
  renderFoundryGrid();
  renderHeroShowcase();
  renderHomeFeaturedArticles();
}

function getQueryNodeParam() {
  if (typeof location === "undefined" || !location.search || typeof URLSearchParams === "undefined") {
    return "";
  }
  return (new URLSearchParams(location.search).get("node") || "").trim();
}

function applyNodeQueryToRanking() {
  const q = getQueryNodeParam();
  if (!q || !els.rankingSearch) return;
  els.rankingSearch.value = q;
}

function applyNodeQueryToDensity() {
  const q = getQueryNodeParam();
  if (!q || !els.presetSelect) return;
  const presets = getDensityPresets();
  let matchQuery = q;
  const ql = q.toLowerCase();
  if (ql.includes("n3p") || ql.includes("n3b")) matchQuery = "TSMC N3E";
  else if (ql.includes("sf2") || ql.includes("sf3")) matchQuery = "Samsung 4LPE";
  else if (ql.includes("22nm") || ql.includes("32nm")) matchQuery = "Intel 14nm";

  const tokens = matchQuery.toLowerCase().replace(/[^a-z0-9+]+/g, " ").trim().split(/\s+/).filter(Boolean);
  let bestIdx = -1;
  let bestScore = -1;
  presets.forEach((row, idx) => {
    const hay = `${row.foundry} ${row.process} ${row.variant} ${row.libraryClass}`.toLowerCase();
    let score = 0;
    for (const tok of tokens) {
      if (hay.includes(tok)) score += 3;
    }
    if (row.variant.toLowerCase().includes(matchQuery.toLowerCase())) score += 5;
    if (hay.includes("hd") || hay.includes("uhd")) score += 0.5;
    if (score > bestScore) {
      bestScore = score;
      bestIdx = idx;
    }
  });
  if (bestIdx >= 0 && bestScore >= 3) {
    els.presetSelect.value = String(bestIdx);
  }
  const main = document.querySelector("main.shell");
  if (main && !document.getElementById("nodeJumpBanner")) {
    const isZh = state.lang === "zh";
    const banner = document.createElement("div");
    banner.id = "nodeJumpBanner";
    banner.className = "ppa-balance-banner";
    banner.style.marginBottom = "16px";
    const presetRow = presets[bestIdx];
    const presetName = presetRow ? `${displayFoundry(presetRow.foundry)} ${presetRow.variant}` : matchQuery;
    banner.innerHTML = `
      <span>${isZh ? `已从工艺链接跳转：<strong>${escapeHtml(q)}</strong> -> 载入几何预设 <code>${escapeHtml(presetName)}</code>` : `Loaded from node link: <strong>${escapeHtml(q)}</strong> -> geometry preset <code>${escapeHtml(presetName)}</code>`}</span>
      <span style="display:inline-flex;gap:6px">
        <a class="node-jump-link" href="ranking.html?node=${encodeURIComponent(q)}">${isZh ? "在工艺天梯查看原节点" : "View exact node in Ranking"} ↗</a>
        <a class="node-jump-link" href="ppa.html">${isZh ? "返回 CPU PPA" : "Back to CPU PPA"}</a>
      </span>
    `;
    const header = main.querySelector(".page-header");
    if (header && header.nextSibling) {
      main.insertBefore(banner, header.nextSibling);
    }
  }
}

const REGION_STROKES = Object.freeze({
  cpu: "#2dd4bf",
  ecore: "#38bdf8",
  gpu: "#4ade80",
  npu: "#c084fc",
  cache: "#fbbf24",
  mem: "#fb923c",
  io: "#fb7185",
  other: "#cbd5e1",
});

/* Contours as an SVG that lines up with an object-fit: cover photograph of the same die. */
function floorplanSvg(shot, boxW, boxH) {
  if (!shot?.regions?.length || !shot.imageSize) return "";
  const [w, h] = shot.imageSize;
  const stroke = 1.6 / Math.max((boxW || 400) / w, (boxH || 300) / h);
  const polys = shot.regions
    .map((r, i) => {
      const pts = r.points.map(([x, y]) => `${(x * w).toFixed(1)},${(y * h).toFixed(1)}`).join(" ");
      return `<polygon points="${pts}" pathLength="1" data-r="${i}" style="--c:${REGION_STROKES[r.type] || REGION_STROKES.other};--i:${i}"/>`;
    })
    .join("");
  return `<svg class="floorplan" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" stroke-width="${stroke.toFixed(2)}" aria-hidden="true">${polys}</svg>`;
}

/* Swap the hero photo once it has loaded, then trace its floorplan on top. */
function swapHeroPhoto(shot, first) {
  const img = els.heroShowcaseImg;
  const media = img.parentElement;
  media.querySelector(".floorplan")?.remove();
  const show = () => {
    if (img.dataset.slug !== shot.slug) return;
    img.src = shot.image;
    if (!first) {
      img.classList.remove("swap");
      void img.offsetWidth;
      img.classList.add("swap");
    }
    media.insertAdjacentHTML("beforeend", floorplanSvg(shot, media.clientWidth, media.clientHeight));
    media.querySelectorAll(".floorplan polygon").forEach((poly) => {
      const region = shot.regions[Number(poly.dataset.r)];
      poly.addEventListener("pointerenter", () => {
        const label = state.lang === "zh" ? region.labelZh : region.label;
        els.heroShowcaseMeta.textContent = region.areaMm2 ? `${label}, ${region.areaMm2} mm2` : label;
      });
      poly.addEventListener("pointerleave", () => {
        els.heroShowcaseMeta.textContent = els.heroShowcaseMeta.dataset.base;
      });
    });
  };
  const next = new Image();
  next.onload = show;
  next.onerror = show;
  next.src = shot.image;
}

function renderHeroShowcase() {
  if (!els.heroShowcaseImg || !window.INSIGHTS_SILICON?.dieshots?.length) {
    return;
  }
  const preferredSlugs = [
    ["kurnal_qc_8ee6", "8EE6 2nm"],
    ["kurnal_xiaomi_xring_o3", "XRING O3"],
    ["kurnal_apple_a20pro", "A20 Pro 2nm"],
    ["kurnal_amd_zen5_ccd", "AMD Zen 5"],
    ["apple_m1_poly", "Apple M1"],
    ["kurnal_nvidia_gb202", "RTX 5090"],
  ];
  const heroPool = preferredSlugs
    .map(([slug, shortLabel]) => {
      const shot = window.INSIGHTS_SILICON.dieshots.find((d) => d.slug === slug);
      return shot ? { shot, shortLabel } : null;
    })
    .filter(Boolean);
  if (!heroPool.length) return;
  const current = heroPool[state.heroShotIndex % heroPool.length];
  const active = current.shot;
  const isZh = state.lang === "zh";

  if (els.heroShowcaseImg.dataset.slug !== active.slug) {
    const first = !els.heroShowcaseImg.dataset.slug;
    els.heroShowcaseImg.dataset.slug = active.slug;
    swapHeroPhoto(active, first);
  }
  els.heroShowcaseImg.alt = isZh ? active.nameZh : active.name;
  if (els.heroShowcaseTitle) {
    els.heroShowcaseTitle.textContent = isZh ? active.nameZh : active.name;
  }
  if (els.heroShowcaseMeta) {
    const areaText = Number.isFinite(active.dieAreaMm2) ? `${active.dieAreaMm2} mm2` : active.shotType;
    els.heroShowcaseMeta.dataset.base = `${active.processNode}, ${areaText}`;
    els.heroShowcaseMeta.textContent = els.heroShowcaseMeta.dataset.base;
  }
  if (els.heroShowcaseCredit) {
    els.heroShowcaseCredit.textContent = `${active.artist} (${active.license})`;
  }
  if (els.heroShowcaseLink) {
    els.heroShowcaseLink.href = `dieshots.html#${active.slug}`;
  }
  if (els.heroSwitcher) {
    els.heroSwitcher.innerHTML = heroPool
      .map(
        (entry, idx) =>
          `<button type="button" class="${idx === state.heroShotIndex % heroPool.length ? "active" : ""}" data-hero-idx="${idx}">${escapeHtml(entry.shortLabel)}</button>`,
      )
      .join("");
    els.heroSwitcher.querySelectorAll("[data-hero-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.heroShotIndex = Number(btn.dataset.heroIdx) || 0;
        renderHeroShowcase();
      });
    });
  }
}

function renderHomeFeaturedArticles() {
  if (!els.homeFeaturedArticles || !Array.isArray(window.INSIGHTS_ARTICLES)) {
    return;
  }
  const isZh = state.lang === "zh";
  const featured = window.INSIGHTS_ARTICLES.filter((a) => a.featured);
  const picks = (featured.length >= 3 ? featured.slice(-3) : window.INSIGHTS_ARTICLES.slice(0, 3));
  els.homeFeaturedArticles.innerHTML = picks
    .map(
      (article) => `
      <a class="article-card" href="articles.html#${escapeHtml(article.slug)}" style="text-decoration:none;color:inherit">
        <div class="article-card-media">
          <img src="${escapeHtml(article.coverImage)}" alt="${escapeHtml(isZh ? article.titleZh : article.titleEn)}" loading="lazy" />
        </div>
        <div class="article-card-body">
          <div class="article-meta">
            <span>${escapeHtml(isZh ? article.categoryLabelZh : article.categoryLabelEn)}</span>
            <span>${article.readTimeMin} ${isZh ? "分钟阅读" : "min read"}</span>
          </div>
          <h3>${escapeHtml(isZh ? article.titleZh : article.titleEn)}</h3>
          <p>${escapeHtml(isZh ? article.excerptZh : article.excerptEn)}</p>
        </div>
      </a>
    `,
    )
    .join("");
}

function renderKpis() {
  if (!els.kpiRecords) {
    return;
  }
  const foundries = unique(state.records.map((row) => row.foundry));
  const bestLogic = maxBy(state.records, (row) => row.logic);
  const bestSram = maxBy(state.records, (row) => row.sram);

  els.kpiRecords.textContent = formatNumber(state.records.length, 0);
  if (els.kpiFoundries) els.kpiFoundries.textContent = formatNumber(foundries.length, 0);
  if (els.kpiBestLogic) els.kpiBestLogic.textContent = bestLogic ? formatNumber(bestLogic.logic, 1) : "--";
  if (els.kpiBestSram) els.kpiBestSram.textContent = bestSram ? formatNumber(bestSram.sram, 1) : "--";
  if (els.kpiDieshots && window.INSIGHTS_SILICON?.dieshots) {
    els.kpiDieshots.textContent = formatNumber(window.INSIGHTS_SILICON.dieshots.filter((d) => !d.ppaOnly).length, 0);
  }
  if (els.kpiCpuCores && window.INSIGHTS_SILICON?.cpuPpa) {
    els.kpiCpuCores.textContent = formatNumber(window.INSIGHTS_SILICON.cpuPpa.length, 0);
  }
}

function renderFoundryGrid() {
  if (!els.foundryGrid) {
    return;
  }
  const groups = groupBy(
    state.records.filter((row) => row.foundry),
    (row) => row.foundry,
  );
  const bestOverall = maxBy(state.records, (row) => row.logic)?.logic || 1;

  els.foundryGrid.innerHTML = Object.entries(groups)
    .sort(([, aRows], [, bRows]) => bRows.length - aRows.length)
    .map(([foundry, rows]) => {
      const best = maxBy(rows, (row) => row.logic);
      const bestValue = best?.logic || 0;
      const reviewCount = rows.filter((row) => row.reviewRequired).length;
      const width = clamp((bestValue / bestOverall) * 100, 4, 100);
      return `
        <article class="foundry-card">
          <strong>${escapeHtml(foundry)}</strong>
          <small>${escapeHtml(
            t("home.foundryCard", {
              count: rows.length,
              density: formatNumber(bestValue, 1),
              review: reviewCount,
            }),
          )}</small>
          <div class="mini-meter"><span style="width:${width}%"></span></div>
        </article>
      `;
    })
    .join("");
}

function renderRankingArea() {
  if (!els.rankingList) {
    return;
  }
  const metric = els.metricSelect.value || "logic";
  const foundryFilter = els.foundryFilter.value || ALL_VALUE;
  const processFilter = els.processFilter.value || ALL_VALUE;
  const libraryFilter = els.libraryFilter.value || ALL_VALUE;
  const confidenceFilter = els.confidenceFilter.value || ALL_VALUE;
  const query = (els.rankingSearch?.value || "").trim().toLowerCase();
  const rowLimit = els.rowLimit.value || "all";
  const config = metricConfig(metric);

  const filtered = state.records
    .filter((row) => foundryFilter === ALL_VALUE || row.foundry === foundryFilter)
    .filter((row) => processFilter === ALL_VALUE || processBucket(row) === processFilter)
    .filter((row) => libraryFilter === ALL_VALUE || libraryBucket(row) === libraryFilter)
    .filter((row) => confidenceFilter === ALL_VALUE || confidenceBucket(row.confidence) === confidenceFilter)
    .filter((row) => {
      if (!query) return true;
      return `${row.foundry} ${row.process} ${row.variant} ${row.libraryClass} ${row.structure} ${row.notes}`
        .toLowerCase()
        .includes(query);
    })
    .filter((row) => Number.isFinite(config.value(row)));

  const ranked = [...filtered].sort((a, b) => {
    const diff = config.value(a) - config.value(b);
    return config.asc ? diff : -diff;
  });

  state.rankRecords = rowLimit === "all" ? ranked : ranked.slice(0, Number(rowLimit));
  els.rankingTitle.textContent = config.title;
  els.rankingCount.textContent = t("ranking.count", { shown: state.rankRecords.length, total: ranked.length });
  els.tableCount.textContent = t("common.rows", { count: ranked.length });

  const tableSorted = [...ranked].sort((a, b) => {
    const key = state.tableSortKey || metric;
    const av = a[key];
    const bv = b[key];
    let diff = 0;
    if (typeof av === "number" || typeof bv === "number") {
      const an = Number.isFinite(av) ? av : -Infinity;
      const bn = Number.isFinite(bv) ? bv : -Infinity;
      diff = an - bn;
    } else {
      diff = String(av || "").localeCompare(String(bv || ""));
    }
    return state.tableSortAsc ? diff : -diff;
  });

  document.querySelectorAll("[data-sort-key]").forEach((th) => {
    th.classList.toggle("sort-active", th.dataset.sortKey === state.tableSortKey);
  });

  renderRankingList(state.rankRecords, config);
  renderDataTable(tableSorted);
}

function renderRankingList(rows, config) {
  if (!rows.length) {
    els.rankingList.innerHTML = `<div class="empty-state">${escapeHtml(t("common.noMatches"))}</div>`;
    return;
  }

  const values = rows.map((row) => config.value(row));
  const max = Math.max(...values);
  const min = Math.min(...values);

  els.rankingList.innerHTML = rows
    .map((row, index) => {
      const value = config.value(row);
      const span = max === min ? 100 : config.asc ? ((max - value) / (max - min)) * 100 : ((value - min) / (max - min)) * 100;
      const width = clamp(span, 6, 100);
      const meta = [
        displayFoundry(row.foundry),
        processBucket(row),
        libraryBucket(row),
        confidenceBucket(row.confidence),
        row.reviewRequired ? t("quality.review") : "",
      ].filter(Boolean);
      return `
        <article class="rank-row" data-record-id="${escapeHtml(row.id)}">
          <div class="rank-index">#${index + 1}</div>
          <div class="rank-main">
            <strong title="${escapeHtml(row.variant)}">${escapeHtml(row.variant)}</strong>
            <span>${escapeHtml(meta.join(" | "))}</span>
          </div>
          <div class="rank-value">
            <strong>${formatNumber(value, config.decimals)}</strong>
            <small>${config.unit}</small>
          </div>
          <div class="rank-bar"><span style="width:${width}%"></span></div>
        </article>
      `;
    })
    .join("");

  els.rankingList.querySelectorAll("[data-record-id]").forEach((el) => {
    el.addEventListener("click", () => openProcessDetail(el.dataset.recordId));
  });
}

function renderDataTable(rows) {
  if (!els.dataTable) {
    return;
  }
  if (!rows.length) {
    els.dataTable.innerHTML = `<tr><td colspan="8">${escapeHtml(t("common.noMatches"))}</td></tr>`;
    return;
  }

  els.dataTable.innerHTML = rows
    .map(
      (row) => `
        <tr class="clickable-row" data-record-id="${escapeHtml(row.id)}">
          <td data-label="Foundry">${escapeHtml(displayFoundry(row.foundry))}</td>
          <td data-label="Node"><strong>${escapeHtml(row.variant)}</strong></td>
          <td data-label="Library">${escapeHtml(row.libraryClass)}</td>
          <td data-label="CPP" class="numeric">${formatMaybe(row.cpp, 0)}</td>
          <td data-label="Height" class="numeric">${formatMaybe(row.height, 0)}</td>
          <td data-label="Logic" class="numeric">${formatMaybe(row.logic, 1)}</td>
          <td data-label="SRAM" class="numeric">${formatMaybe(row.sram, 1)}</td>
          <td data-label="Confidence"><span class="confidence${row.reviewRequired ? " review" : ""}">${escapeHtml(
            row.reviewRequired ? `${row.confidence} / ${t("quality.review")}` : row.confidence,
          )}</span></td>
        </tr>
      `,
    )
    .join("");

  els.dataTable.querySelectorAll("[data-record-id]").forEach((tr) => {
    tr.addEventListener("click", () => openProcessDetail(tr.dataset.recordId));
  });
}

function initProcessModal() {
  if (!els.processDetailModal) return;
  els.processDetailModal.addEventListener("click", (event) => {
    if (event.target === els.processDetailModal || event.target.closest("[data-modal-close]")) {
      els.processDetailModal.classList.remove("open");
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && els.processDetailModal.classList.contains("open")) {
      els.processDetailModal.classList.remove("open");
    }
  });
}

function openProcessDetail(recordId) {
  if (!els.processDetailModal || !els.processDetailBody) return;
  const row = state.records.find((r) => r.id === recordId);
  if (!row) return;
  const isZh = state.lang === "zh";
  if (els.processDetailTitle) {
    els.processDetailTitle.textContent = `${displayFoundry(row.foundry)} | ${row.variant}`;
  }
  const sourceHtml = row.source
    ? `<a class="btn btn-sm" href="${escapeHtml(row.source)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("common.openSource"))}</a>`
    : `<span class="muted-note">${isZh ? "无外部直链" : "No direct URL attached"}</span>`;
  els.processDetailBody.innerHTML = `
    <div class="spec-list">
      <div class="spec-item"><span>${isZh ? "工艺家族 / 晶体管结构" : "Family / Structure"}</span><strong>${escapeHtml(row.family || "--")} / ${escapeHtml(row.structure || "--")}</strong></div>
      <div class="spec-item"><span>${isZh ? "单元库归类" : "Library Option"}</span><strong>${escapeHtml(row.libraryClass)} ${row.libraryOption ? `(${escapeHtml(row.libraryOption)})` : ""}</strong></div>
      <div class="spec-item"><span>CPP / CGP (nm)</span><strong>${formatMaybe(row.cpp, 1)}</strong></div>
      <div class="spec-item"><span>${isZh ? "单元高度 / 轨道" : "Cell Height / Tracks"}</span><strong>${formatMaybe(row.height, 1)} nm ${Number.isFinite(row.trackCount) ? `(${row.trackCount}T)` : ""}</strong></div>
      <div class="spec-item"><span>${isZh ? "报告逻辑密度 / 推算值" : "Logic Reported / Calc"}</span><strong>${formatMaybe(row.logicReported, 1)} / ${formatMaybe(row.logicCalc, 1)} MTr/mm2</strong></div>
      <div class="spec-item"><span>${isZh ? "扩散断点模型" : "Diffusion Break"}</span><strong>${escapeHtml(row.breakModel || "--")}</strong></div>
      <div class="spec-item"><span>${isZh ? "可比宏 SRAM 密度" : "Comparable Macro SRAM"}</span><strong>${formatMaybe(row.sram, 1)} Mb/mm2</strong></div>
      <div class="spec-item"><span>${isZh ? "6T SRAM 位单元 / 理想上限" : "6T Bitcell / Ideal Ceiling"}</span><strong>${formatMaybe(row.sramCell, 4)} um2 / ${formatMaybe(row.sramIdeal, 1)} Mb/mm2</strong></div>
    </div>
    ${row.sramBasis ? `<p class="muted-note" style="margin-bottom:10px"><strong>${isZh ? "SRAM 换算口径：" : "SRAM comparison basis: "}</strong>${escapeHtml(row.sramBasis)}</p>` : ""}
    ${row.reviewReason ? `<div class="callout-box"><strong>${isZh ? "数据复核提醒" : "Review note"}</strong><p>${escapeHtml(row.reviewReason)}</p></div>` : ""}
    ${row.notes ? `<p style="color:var(--text-secondary);font-size:14px;margin-bottom:14px">${escapeHtml(row.notes)}</p>` : ""}
    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;padding-top:12px;border-top:1px solid var(--border)">
      <span class="confidence${row.reviewRequired ? " review" : ""}">${escapeHtml(row.confidence)}${row.reviewRequired ? ` / ${escapeHtml(t("quality.review"))}` : ""}</span>
      ${sourceHtml}
    </div>
  `;
  els.processDetailModal.classList.add("open");
}

function applyDensityPreset() {
  const preset = getDensityPresets()[toNumber(els.presetSelect.value) || 0];
  if (!preset) {
    return;
  }
  els.cppInput.value = preset.cpp || els.cppInput.value;
  els.heightInput.value = preset.height || els.heightInput.value;
  els.breakModel.value = (Number.isFinite(preset.breakExtra) && preset.breakExtra > 0) || isDdb(preset.breakModel) ? "ddb" : "sdb";
  els.sramCellInput.value = Number.isFinite(preset.sramCell) ? preset.sramCell : "";
}

function getDensityPresets() {
  return state.records
    .filter((row) => Number.isFinite(row.cpp) && Number.isFinite(row.height))
    .sort((a, b) => (b.logic || 0) - (a.logic || 0));
}

function renderDensityCalculator() {
  if (!els.calcLogicDensity) {
    return;
  }
  const cpp = toNumber(els.cppInput.value);
  const height = toNumber(els.heightInput.value);
  const scale = toNumber(els.libraryScale.value) || 1;
  const target = toNumber(els.targetDensity.value);
  const sramCell = toNumber(els.sramCellInput.value);
  const sramEff = clamp(toNumber(els.sramEfficiency?.value) || 75, 25, 100) / 100;
  const breakExtra = els.breakModel.value === "ddb" ? 1 : 0;
  const logicDensity = cpp > 0 && height > 0 ? calculateLogicDensity(cpp, height, breakExtra, scale) : NaN;
  const sramIdeal = sramCell > 0 ? 1 / sramCell : NaN;
  const sramMacro = Number.isFinite(sramIdeal) ? sramIdeal * sramEff : NaN;
  const gap = Number.isFinite(target) && target > 0 ? ((logicDensity - target) / target) * 100 : NaN;

  els.calcLogicDensity.textContent = formatMaybe(logicDensity, 1);
  els.calcSramDensity.textContent = formatMaybe(sramIdeal, 1);
  if (els.calcSramMacro) {
    els.calcSramMacro.textContent = formatMaybe(sramMacro, 1);
  }
  els.calcGap.textContent = Number.isFinite(gap) ? `${gap >= 0 ? "+" : ""}${formatNumber(gap, 1)}%` : "--";
  els.formulaLabel.textContent = els.breakModel.value === "ddb" ? t("density.formulaDdb") : t("density.formulaSdb");

  const needle = Number.isFinite(logicDensity) ? clamp((logicDensity / 320) * 100, 0, 100) : 0;
  els.densityNeedle.style.width = `${needle}%`;

  const nearest = nearestBy(
    state.records.filter((row) => Number.isFinite(row.logic)),
    (row) => Math.abs(row.logic - logicDensity),
  );
  if (nearest && Number.isFinite(logicDensity)) {
    const diff = nearest.logic - logicDensity;
    els.nearestMatch.innerHTML = `
      <strong>${escapeHtml(t("density.nearest", { foundry: displayFoundry(nearest.foundry), node: nearest.variant }))}</strong>
      <span>${escapeHtml(
        t("density.nearestDetail", {
          density: formatNumber(nearest.logic, 1),
          diff: `${diff >= 0 ? "+" : ""}${formatNumber(diff, 1)}`,
        }),
      )}</span>
    `;
  } else {
    els.nearestMatch.innerHTML = `<span>${escapeHtml(t("density.waiting"))}</span>`;
  }
}

function calculateLogicDensity(cpp, height, breakExtra = 0, scale = 1) {
  const nand2 = 0.6 * (4 / ((3 + breakExtra) * cpp * height));
  const sff = 0.4 * (32 / ((19 + breakExtra) * cpp * height));
  return (nand2 + sff) * 1_000_000 * scale;
}

function renderYieldAnalyzer() {
  if (!els.yieldPercent) {
    return;
  }
  const dieWidth = Math.max(1, toNumber(els.dieWidth.value) || 1);
  const dieHeight = Math.max(1, toNumber(els.dieHeight.value) || 1);
  const scribeX = Math.max(0, toNumber(els.scribeX?.value) || 0);
  const scribeY = Math.max(0, toNumber(els.scribeY?.value) || 0);
  const dieArea = dieWidth * dieHeight;
  const defectDensity = Math.max(0, toNumber(els.defectDensity.value) || 0);
  const alpha = Math.max(0.1, toNumber(els.clusterAlpha.value) || 3);
  const waferDiameter = toNumber(els.waferDiameter.value) || 300;
  const edgeLoss = Math.max(0, toNumber(els.edgeLoss?.value) || 0);
  const notchKeepOut = Math.max(0, toNumber(els.notchKeepOut?.value) || 0);
  const substrateCost = Math.max(0, toNumber(els.substrateCost?.value) || 0);
  const wafersPerMonth = Math.max(0, toNumber(els.wafersPerMonth.value) || 0);
  const model = els.yieldModel.value;
  if (els.clusterAlpha) {
    els.clusterAlpha.disabled = model !== "negative";
  }
  const dieYield = calculateYield(dieArea, defectDensity, model, alpha);
  const reticle = readReticlePacking({ dieWidth, dieHeight, scribeX, scribeY });
  const substrate = generateSubstrateDies({ dieWidth, dieHeight, waferDiameter, edgeLoss, notchKeepOut, reticlePacking: reticle });
  const gross = substrate.fullDies.length;
  const good = Math.round(gross * dieYield);
  const defective = Math.max(0, gross - good);
  const waferArea = Math.PI * Math.pow(waferDiameter / 2, 2);
  const totalDieArea = gross * dieArea;
  const wasteArea = Math.max(0, waferArea - totalDieArea);

  els.yieldPercent.textContent = formatNumber(dieYield * 100, 1);
  els.grossDie.textContent = formatNumber(gross, 0);
  els.goodDie.textContent = formatNumber(good, 0);
  els.monthlyGoodDie.textContent = formatNumber(good * wafersPerMonth, 0);
  setText("fullDieCount", formatNumber(gross, 0));
  setText("defectiveDieCount", formatNumber(defective, 0));
  setText("partialDieCount", formatNumber(substrate.partialDies.length, 0));
  setText("excludedDieCount", formatNumber(substrate.excludedDies.length, 0));
  setText("costPerGoodDie", good > 0 ? `$${formatNumber(substrateCost / good, 2)}` : "--");
  setText("waferArea", `${formatNumber(waferArea / 100, 2)} cm2`);
  setText("totalDieArea", `${formatNumber(totalDieArea / 100, 2)} cm2`);
  setText("wasteArea", `${formatNumber(wasteArea / 100, 2)} cm2`);
  updateReticleReadout(reticle);

  drawWaferCutMap({
    dieWidth,
    dieHeight,
    dieArea,
    waferDiameter,
    waferDies: substrate.fullDies,
    partialDies: substrate.partialDies,
    excludedDies: substrate.excludedDies,
    good,
    reticlePacking: reticle,
    showReticleGrid: Boolean(els.showReticleGrid?.checked),
  });
  drawReticleResults(els.standardReticleCanvas, reticle, { showBackground: Boolean(els.showReticleBackground?.checked) });
}

function calculateYield(dieAreaMm2, defectDensity, model, alpha) {
  const areaCm2 = dieAreaMm2 / 100;
  const ad = areaCm2 * defectDensity;
  if (ad <= 0) {
    return 1;
  }
  if (model === "murphy") {
    return Math.pow((1 - Math.exp(-ad)) / ad, 2);
  }
  if (model === "negative") {
    return Math.pow(1 + ad / alpha, -alpha);
  }
  return Math.exp(-ad);
}

function calculateLogicFoldingYield({ layerYields, bondingYields }) {
  return [...layerYields, ...bondingYields].reduce((product, value) => product * clamp(Number(value) || 0, 0, 1), 1);
}

function calculateReticlePacking({ dieWidth, dieHeight, scribeX = 0, scribeY = 0, reticleWidth = 26, reticleHeight = 33, halfField = false }) {
  const safeDieWidth = Math.max(0, Number(dieWidth) || 0);
  const safeDieHeight = Math.max(0, Number(dieHeight) || 0);
  const safeScribeX = Math.max(0, Number(scribeX) || 0);
  const safeScribeY = Math.max(0, Number(scribeY) || 0);
  const fullReticleWidth = Math.max(0, Number(reticleWidth) || 26);
  const fullReticleHeight = Math.max(0, Number(reticleHeight) || 33);
  const usableWidth = halfField && fullReticleWidth >= fullReticleHeight ? fullReticleWidth * 0.5 : fullReticleWidth;
  const usableHeight = halfField && fullReticleHeight > fullReticleWidth ? fullReticleHeight * 0.5 : fullReticleHeight;
  const buildCandidate = ({ layoutDieWidth, layoutDieHeight, layoutScribeX, layoutScribeY, rotated }) => {
    const pitchX = layoutDieWidth + layoutScribeX;
    const pitchY = layoutDieHeight + layoutScribeY;
    const columns = pitchX > 0 ? Math.max(0, Math.floor((usableWidth + layoutScribeX) / pitchX)) : 0;
    const rows = pitchY > 0 ? Math.max(0, Math.floor((usableHeight + layoutScribeY) / pitchY)) : 0;
    const diePerReticle = columns * rows;
    const dieArea = safeDieWidth * safeDieHeight;
    const fieldArea = usableWidth * usableHeight;
    const utilization = fieldArea > 0 ? clamp((diePerReticle * dieArea) / fieldArea, 0, 1) : 0;
    const occupiedWidth = columns > 0 ? columns * layoutDieWidth + Math.max(0, columns - 1) * layoutScribeX : 0;
    const occupiedHeight = rows > 0 ? rows * layoutDieHeight + Math.max(0, rows - 1) * layoutScribeY : 0;
    return {
      dieWidth: layoutDieWidth,
      dieHeight: layoutDieHeight,
      scribeX: layoutScribeX,
      scribeY: layoutScribeY,
      pitchX,
      pitchY,
      columns,
      rows,
      diePerReticle,
      utilization,
      occupiedWidth,
      occupiedHeight,
      offsetX: Math.max(0, (usableWidth - occupiedWidth) / 2),
      offsetY: Math.max(0, (usableHeight - occupiedHeight) / 2),
      rotated,
    };
  };
  const normal = buildCandidate({
    layoutDieWidth: safeDieWidth,
    layoutDieHeight: safeDieHeight,
    layoutScribeX: safeScribeX,
    layoutScribeY: safeScribeY,
    rotated: false,
  });
  const rotated = buildCandidate({
    layoutDieWidth: safeDieHeight,
    layoutDieHeight: safeDieWidth,
    layoutScribeX: safeScribeY,
    layoutScribeY: safeScribeX,
    rotated: true,
  });
  const best =
    rotated.diePerReticle > normal.diePerReticle || (rotated.diePerReticle === normal.diePerReticle && rotated.utilization > normal.utilization)
      ? rotated
      : normal;

  return {
    reticleWidth: fullReticleWidth,
    reticleHeight: fullReticleHeight,
    usableWidth,
    usableHeight,
    inputDieWidth: safeDieWidth,
    inputDieHeight: safeDieHeight,
    inputScribeX: safeScribeX,
    inputScribeY: safeScribeY,
    ...best,
  };
}

function calculateReticleShotGrid({ waferDiameter, reticlePacking }) {
  const radius = waferDiameter / 2;
  if (!reticlePacking?.diePerReticle) {
    return { originX: 0, originY: 0, rects: [] };
  }
  const fieldWidth = reticlePacking.columns * reticlePacking.pitchX;
  const fieldHeight = reticlePacking.rows * reticlePacking.pitchY;
  if (fieldWidth <= 0 || fieldHeight <= 0) {
    return { originX: 0, originY: 0, rects: [] };
  }
  const originX = -reticlePacking.dieWidth / 2;
  const originY = -reticlePacking.dieHeight / 2;
  const minCol = Math.floor((-radius - originX) / fieldWidth) - 1;
  const maxCol = Math.ceil((radius - originX) / fieldWidth) + 1;
  const minRow = Math.floor((-radius - originY) / fieldHeight) - 1;
  const maxRow = Math.ceil((radius - originY) / fieldHeight) + 1;
  const rects = [];

  for (let row = minRow; row <= maxRow; row += 1) {
    for (let col = minCol; col <= maxCol; col += 1) {
      const x = originX + col * fieldWidth;
      const y = originY + row * fieldHeight;
      if (rectIntersectsCircle(x, y, fieldWidth, fieldHeight, radius)) {
        rects.push({
          x,
          y,
          width: fieldWidth,
          height: fieldHeight,
          reticleX: x - reticlePacking.offsetX,
          reticleY: y - reticlePacking.offsetY,
          row,
          col,
        });
      }
    }
  }

  return { originX, originY, rects };
}

function calculateLogicFoldingStackLayout({ width, height, waferDiameter, layerCount }) {
  const layers = Math.max(2, Math.round(Number(layerCount) || 2));
  const radius = Math.max(44, Math.min(height * 0.42, width / (layers * 2.2 + 1.1)));
  const spacing = layers > 1 ? Math.min(radius * 2.4, Math.max(radius * 2.28, (width - radius * 2.3) / (layers - 1))) : 0;
  const infoBandHeight = 54;
  const infoBandY = Math.max(height - infoBandHeight - 16, height * 0.78);
  const layerLabelBaselineY = infoBandY - 18;
  return {
    layers,
    radius,
    spacing,
    startX: width * 0.5 - ((layers - 1) * spacing) / 2,
    baseY: height * 0.44,
    scale: radius / (waferDiameter / 2),
    outOfPlaneTiltRadians: 0.58,
    perspectiveDistance: radius * 4.4,
    rotationAxis: "y",
    rollRadians: 0,
    infoBandY,
    infoBandHeight,
    layerLabelBaselineY,
  };
}

function projectWaferPoint(x, y, layout) {
  const tilt = layout.outOfPlaneTiltRadians || 0;
  const distance = Math.max(1, layout.perspectiveDistance || layout.radius * 4);
  const cosTilt = Math.cos(tilt);
  const sinTilt = Math.sin(tilt);
  const depth = x * sinTilt;
  const depthScale = distance / Math.max(1, distance - depth);
  const projectedX = x * cosTilt * depthScale;
  const projectedY = y * depthScale;
  const roll = layout.rollRadians || 0;
  if (!roll) {
    return { x: projectedX, y: projectedY, depthScale };
  }
  const cosRoll = Math.cos(roll);
  const sinRoll = Math.sin(roll);
  return {
    x: projectedX * cosRoll - projectedY * sinRoll,
    y: projectedX * sinRoll + projectedY * cosRoll,
    depthScale,
  };
}

function readReticlePacking({ dieWidth, dieHeight, scribeX, scribeY }) {
  const auto = els.autoOptimizeReticle?.checked !== false;
  const packing = calculateReticlePacking({
    dieWidth,
    dieHeight,
    scribeX,
    scribeY,
    reticleWidth: Math.max(1, toNumber(els.reticleWidth?.value) || 26),
    reticleHeight: Math.max(1, toNumber(els.reticleHeight?.value) || 33),
    halfField: Boolean(els.halfFieldExposure?.checked),
  });
  if (els.reticleOffsetX) els.reticleOffsetX.disabled = auto;
  if (els.reticleOffsetY) els.reticleOffsetY.disabled = auto;
  if (!auto) {
    packing.offsetX = clamp(toNumber(els.reticleOffsetX?.value) || 0, 0, Math.max(0, packing.usableWidth - packing.occupiedWidth));
    packing.offsetY = clamp(toNumber(els.reticleOffsetY?.value) || 0, 0, Math.max(0, packing.usableHeight - packing.occupiedHeight));
  } else {
    if (els.reticleOffsetX) {
      els.reticleOffsetX.value = formatNumber(packing.offsetX, 3);
    }
    if (els.reticleOffsetY) {
      els.reticleOffsetY.value = formatNumber(packing.offsetY, 3);
    }
  }
  return packing;
}

function generateSubstrateDies({ dieWidth, dieHeight, waferDiameter, edgeLoss = 0, notchKeepOut = 0, reticlePacking = null }) {
  const waferRadius = waferDiameter / 2;
  const usableRadius = Math.max(0, waferRadius - edgeLoss);
  const fullDies = [];
  const partialDies = [];
  const excludedDies = [];
  const seed = Math.round(dieWidth * 37 + dieHeight * 71 + waferDiameter + edgeLoss * 11 + notchKeepOut * 19);
  const seen = new Set();

  const addUniqueCell = (bucket, cell) => {
    const key = `${cell.row}:${cell.col}:${cell.x.toFixed(4)}:${cell.y.toFixed(4)}`;
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    bucket.push(cell);
    return true;
  };

  const measureCell = (cell) => {
    const cellWidth = cell.width || dieWidth;
    const cellHeight = cell.height || dieHeight;
    const centerX = cell.x + cellWidth / 2;
    const centerY = cell.y + cellHeight / 2;
    const corners = dieCorners(cell.x, cell.y, cellWidth, cellHeight);
    const centerInsideWafer = Math.hypot(centerX, centerY) <= waferRadius;
    const anyCornerInsideWafer = corners.some(([px, py]) => Math.hypot(px, py) <= waferRadius);
    const visible = centerInsideWafer || anyCornerInsideWafer;
    const fullInsideWafer = visible && corners.every(([px, py]) => Math.hypot(px, py) <= waferRadius);
    const fullInsideUsable = visible && corners.every(([px, py]) => Math.hypot(px, py) <= usableRadius);
    const notchExcluded = visible && isInsideNotchKeepOut(centerX, centerY, waferRadius, notchKeepOut);
    return {
      visible,
      fullInsideWafer,
      printable: fullInsideWafer && fullInsideUsable && !notchExcluded,
    };
  };

  const classifyCell = (cell) => {
    const geometry = measureCell(cell);
    if (!geometry.visible) {
      return;
    }
    if (!geometry.fullInsideWafer) {
      addUniqueCell(partialDies, cell);
      return;
    }
    if (geometry.printable) {
      addUniqueCell(fullDies, cell);
    } else {
      addUniqueCell(excludedDies, cell);
    }
  };

  if (reticlePacking?.diePerReticle) {
    calculateReticleShotGrid({ waferDiameter, reticlePacking }).rects.forEach((shot) => {
      const shotCells = [];
      for (let localRow = 0; localRow < reticlePacking.rows; localRow += 1) {
        for (let localCol = 0; localCol < reticlePacking.columns; localCol += 1) {
          const row = shot.row * reticlePacking.rows + localRow;
          const col = shot.col * reticlePacking.columns + localCol;
          const x = shot.x + localCol * reticlePacking.pitchX;
          const y = shot.y + localRow * reticlePacking.pitchY;
          const cell = {
            x,
            y,
            width: reticlePacking.dieWidth,
            height: reticlePacking.dieHeight,
            row,
            col,
            shot,
            noise: deterministicNoise(row, col, seed),
          };
          const geometry = measureCell(cell);
          if (geometry.visible) {
            shotCells.push({ cell, geometry });
          }
        }
      }
      const exposeShot = shotCells.some(({ geometry }) => geometry.printable);
      shotCells.forEach(({ cell, geometry }) => {
        if (!exposeShot) {
          addUniqueCell(excludedDies, cell);
        } else if (geometry.printable) {
          addUniqueCell(fullDies, cell);
        } else {
          addUniqueCell(partialDies, cell);
        }
      });
    });
    return { fullDies, partialDies, excludedDies };
  }

  const columns = Math.ceil(waferDiameter / dieWidth) + 2;
  const rows = Math.ceil(waferDiameter / dieHeight) + 2;
  for (let row = -rows; row <= rows; row += 1) {
    for (let col = -columns; col <= columns; col += 1) {
      classifyCell({
        x: col * dieWidth - dieWidth / 2,
        y: row * dieHeight - dieHeight / 2,
        width: dieWidth,
        height: dieHeight,
        row,
        col,
        noise: deterministicNoise(row, col, seed),
      });
    }
  }

  return { fullDies, partialDies, excludedDies };
}

function rectIntersectsCircle(x, y, width, height, radius) {
  const closestX = clamp(0, x, x + width);
  const closestY = clamp(0, y, y + height);
  return Math.hypot(closestX, closestY) <= radius;
}

function dieCorners(x, y, dieWidth, dieHeight) {
  return [
    [x, y],
    [x + dieWidth, y],
    [x, y + dieHeight],
    [x + dieWidth, y + dieHeight],
  ];
}

function isInsideNotchKeepOut(x, y, radius, notchKeepOut) {
  if (notchKeepOut <= 0) {
    return false;
  }
  return y > radius - notchKeepOut * 2.4 && Math.abs(x) < notchKeepOut * 2.5;
}

function renderLogicFoldingLayerControls(syncInput = true) {
  if (!els.logicLayerControls || !els.bondingControls) {
    return;
  }
  const previous = readLogicFoldingInputs();
  const count = clamp(Math.round(toNumber(els.layerCount?.value) || 2), 2, 8);
  if (syncInput && els.layerCount) {
    els.layerCount.value = count;
  }

  els.logicLayerControls.innerHTML = Array.from({ length: count }, (_, index) => {
    const layer = previous.layers[index] || {};
    const layerModel = layer.model || "negative";
    return `
      <article class="layer-card">
        <strong>${escapeHtml(t("lf.layerLabel", { n: index + 1 }))}</strong>
        <label>
          <span>${escapeHtml(t("yield.model"))}</span>
          <select data-layer-model="${index}">
            ${yieldModelOptions(layerModel)}
          </select>
        </label>
        <label>
          <span>${escapeHtml(t("yield.defectDensity"))}</span>
          <input data-layer-d0="${index}" type="number" min="0" step="0.01" value="${escapeHtml(layer.defectDensity ?? defaultLayerD0(index))}" />
        </label>
        <label>
          <span>${escapeHtml(t("yield.alpha"))}</span>
          <input data-layer-alpha="${index}" type="number" min="0.1" step="0.1" value="${escapeHtml(layer.alpha ?? 3)}" ${layerModel !== "negative" ? "disabled" : ""} />
        </label>
      </article>
    `;
  }).join("");

  els.bondingControls.innerHTML = Array.from({ length: count - 1 }, (_, index) => {
    const value = previous.bondingYields[index] ?? 99.5;
    return `
      <label class="bond-card">
        <span>${escapeHtml(t("lf.bondLabel", { n: index + 1 }))}</span>
        <input data-bond-yield="${index}" type="number" min="0" max="100" step="0.01" value="${escapeHtml(value)}" />
      </label>
    `;
  }).join("");
}

function syncLogicFoldingAlphaStates() {
  els.logicLayerControls?.querySelectorAll(".layer-card").forEach((card, index) => {
    const model = card.querySelector(`[data-layer-model="${index}"]`)?.value || "negative";
    const alphaInput = card.querySelector(`[data-layer-alpha="${index}"]`);
    if (alphaInput) alphaInput.disabled = model !== "negative";
  });
}

function yieldModelOptions(selected) {
  return [
    ["poisson", "Poisson"],
    ["murphy", "Murphy"],
    ["negative", "Negative binomial"],
  ].map(([value, label]) => `<option value="${value}"${value === selected ? " selected" : ""}>${label}</option>`).join("");
}

function defaultLayerD0(index) {
  return formatNumber(0.08 + index * 0.02, 2);
}

function readLogicFoldingInputs() {
  const layers = [];
  els.logicLayerControls?.querySelectorAll(".layer-card").forEach((card, index) => {
    layers[index] = {
      model: card.querySelector(`[data-layer-model="${index}"]`)?.value || "negative",
      defectDensity: card.querySelector(`[data-layer-d0="${index}"]`)?.value || defaultLayerD0(index),
      alpha: card.querySelector(`[data-layer-alpha="${index}"]`)?.value || 3,
    };
  });
  const bondingYields = [];
  els.bondingControls?.querySelectorAll("[data-bond-yield]").forEach((input, index) => {
    bondingYields[index] = input.value || 99.5;
  });
  return { layers, bondingYields };
}

function renderLogicFoldingAnalyzer() {
  if (!els.stackYieldPercent) {
    return;
  }
  const dieWidth = Math.max(1, toNumber(els.dieWidth.value) || 1);
  const dieHeight = Math.max(1, toNumber(els.dieHeight.value) || 1);
  const scribeX = Math.max(0, toNumber(els.scribeX?.value) || 0);
  const scribeY = Math.max(0, toNumber(els.scribeY?.value) || 0);
  const dieArea = dieWidth * dieHeight;
  const waferDiameter = toNumber(els.waferDiameter.value) || 300;
  const edgeLoss = Math.max(0, toNumber(els.edgeLoss?.value) || 0);
  const notchKeepOut = Math.max(0, toNumber(els.notchKeepOut?.value) || 0);
  const substrateCost = Math.max(0, toNumber(els.substrateCost?.value) || 0);
  const reticle = readReticlePacking({ dieWidth, dieHeight, scribeX, scribeY });
  const substrate = generateSubstrateDies({ dieWidth, dieHeight, waferDiameter, edgeLoss, notchKeepOut, reticlePacking: reticle });
  const { layers, bondingYields } = readLogicFoldingInputs();
  const layerYields = layers.map((layer) =>
    calculateYield(dieArea, Math.max(0, toNumber(layer.defectDensity) || 0), layer.model, Math.max(0.1, toNumber(layer.alpha) || 3)),
  );
  const bondingFractions = bondingYields.map((value) => clamp((toNumber(value) || 0) / 100, 0, 1));
  const bondingProduct = bondingFractions.reduce((product, value) => product * value, 1);
  const stackYield = calculateLogicFoldingYield({ layerYields, bondingYields: bondingFractions });
  const gross = substrate.fullDies.length;
  const goodStacks = Math.round(gross * stackYield);

  els.stackYieldPercent.textContent = formatNumber(stackYield * 100, 3);
  els.stackGoodDie.textContent = formatNumber(goodStacks, 0);
  els.stackBondingYield.textContent = formatNumber(bondingProduct * 100, 3);
  els.stackCostPerGoodDie.textContent = goodStacks > 0 ? `$${formatNumber(substrateCost / goodStacks, 2)}` : "--";
  setText("fullDieCount", formatNumber(gross, 0));
  setText("partialDieCount", formatNumber(substrate.partialDies.length, 0));
  setText("excludedDieCount", formatNumber(substrate.excludedDies.length, 0));
  updateReticleReadout(reticle);
  setText("stackReticleDieCount", `${formatNumber(reticle.diePerReticle, 0)} (${reticle.columns}x${reticle.rows})`);

  drawLogicFoldingWaferStack({
    canvas: els.logicWaferStackCanvas,
    dieWidth,
    dieHeight,
    dieArea,
    waferDiameter,
    substrate,
    layerYields,
    layersMeta: layers,
    bondingFractions,
    stackYield,
    goodStacks,
    reticlePacking: reticle,
    showReticleGrid: Boolean(els.showReticleGrid?.checked),
  });
  drawReticleResults(els.logicReticleCanvas, reticle, { showBackground: Boolean(els.showReticleBackground?.checked) });
}

function drawLogicFoldingWaferStack({
  canvas,
  dieWidth,
  dieHeight,
  dieArea,
  waferDiameter,
  substrate,
  layerYields,
  layersMeta = [],
  bondingFractions = [],
  stackYield = 1,
  goodStacks = 0,
  reticlePacking,
  showReticleGrid,
}) {
  if (!canvas) {
    return;
  }
  const size = resizeCanvasToDisplay(canvas);
  const ctx = canvas.getContext("2d");
  const width = size.width;
  const height = size.height;
  ctx.clearRect(0, 0, width, height);

  // Studio depth background gradient + subtle perspective stage glow
  const bgGrad = ctx.createRadialGradient(width * 0.5, height * 0.42, 30, width * 0.5, height * 0.5, Math.max(width, height) * 0.72);
  bgGrad.addColorStop(0, "#17171b");
  bgGrad.addColorStop(0.55, "#0b0b0d");
  bgGrad.addColorStop(1, CANVAS_BG_FILL);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle horizontal stage horizon grid lines
  ctx.save();
  ctx.strokeStyle = "rgba(103, 214, 255, 0.05)";
  ctx.lineWidth = 1;
  for (let gx = 40; gx < width; gx += 48) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, height);
    ctx.stroke();
  }
  for (let gy = 40; gy < height; gy += 48) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(width, gy);
    ctx.stroke();
  }
  ctx.restore();

  const layout = calculateLogicFoldingStackLayout({
    width,
    height,
    waferDiameter,
    layerCount: layerYields.length,
  });
  if (Number.isFinite(state.logicFoldingTiltDeg)) {
    layout.outOfPlaneTiltRadians = clamp((state.logicFoldingTiltDeg * Math.PI) / 180, 0.3, 0.85);
  }
  const { layers, radius, spacing, startX, baseY, scale } = layout;

  if (state.logicFoldingView === "composite") {
    drawLogicFoldingCompositeView(ctx, {
      width,
      height,
      waferDiameter,
      substrate,
      layerYields,
      bondingFractions,
      stackYield,
      goodStacks,
      dieWidth,
      dieHeight,
      dieArea,
      reticlePacking,
      showReticleGrid,
      layout,
    });
    return;
  }

  for (let layer = 0; layer < layers; layer += 1) {
    const cx = startX + layer * spacing;
    const cy = baseY;
    const good = Math.round(substrate.fullDies.length * (layerYields[layer] || 1));

    // Grounded elliptical cast shadow underneath each 3D tilted wafer
    ctx.save();
    const shadowGrad = ctx.createRadialGradient(cx + 8, cy + radius * 1.06, 4, cx + 8, cy + radius * 1.06, radius * 0.88);
    shadowGrad.addColorStop(0, "rgba(0, 0, 0, 0.56)");
    shadowGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = shadowGrad;
    ctx.beginPath();
    ctx.ellipse(cx + 8, cy + radius * 1.06, radius * 0.82, Math.max(10, radius * 0.14), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 3D extruded silicon wafer rim thickness behind the front face
    const rimThickness = clamp(radius * 0.065, 5, 11);
    ctx.save();
    ctx.translate(cx - rimThickness, cy + 2);
    const rimGrad = ctx.createLinearGradient(0, -radius, 0, radius);
    rimGrad.addColorStop(0, "#3a5066");
    rimGrad.addColorStop(0.28, "#6f8da8");
    rimGrad.addColorStop(0.52, "#1c2c3b");
    rimGrad.addColorStop(0.8, "#4c6983");
    rimGrad.addColorStop(1, "#16212c");
    ctx.fillStyle = rimGrad;
    traceProjectedWaferPath(ctx, radius, layout);
    ctx.fill();
    ctx.strokeStyle = "rgba(180, 210, 236, 0.32)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();

    // Front patterned wafer face (constant LOGICFOLDING_LAYER_ALPHA across all layers)
    ctx.save();
    ctx.globalAlpha = LOGICFOLDING_LAYER_ALPHA;
    drawLayerWafer(ctx, {
      cx,
      cy,
      radius,
      scale,
      waferDiameter,
      substrate,
      good,
      seedOffset: layer * 997,
      projection: layout,
      reticlePacking,
      showReticleGrid,
    });
    ctx.restore();

    // Crisp aligned layer pill directly beneath wafer
    const pillW = Math.min(spacing - 14, 146);
    const pillH = 38;
    const pillX = cx - pillW / 2;
    const pillY = layout.layerLabelBaselineY - 24;
    ctx.save();
    roundRect(ctx, pillX, pillY, pillW, pillH, 7);
    ctx.fillStyle = "rgba(12, 20, 30, 0.92)";
    ctx.fill();
    ctx.strokeStyle = "rgba(151, 166, 255, 0.34)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = LOGICFOLDING_LABEL_FILL;
    ctx.font = "700 12px Archivo, 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`L${layer + 1}  ${formatNumber((layerYields[layer] || 0) * 100, 1)}%`, cx, pillY + 16);
    const d0Val = layersMeta[layer]?.defectDensity ?? defaultLayerD0(layer);
    ctx.fillStyle = CANVAS_MUTED_FILL;
    ctx.font = "11px Archivo, 'Segoe UI', sans-serif";
    ctx.fillText(`D0 ${d0Val} | ${good} good`, cx, pillY + 31);
    ctx.restore();

    // Inter-layer hybrid-bonding interface badge cleanly centered between adjacent wafers
    if (layer < layers - 1) {
      const midX = cx + spacing * 0.5;
      const midY = cy;
      const bondPct = formatNumber((bondingFractions[layer] ?? 0.995) * 100, 2);
      ctx.save();
      const bw = Math.min(72, Math.max(52, spacing - radius * 1.48));
      roundRect(ctx, midX - bw / 2, midY - 18, bw, 36, 8);
      ctx.fillStyle = "rgba(9, 18, 28, 0.92)";
      ctx.fill();
      ctx.strokeStyle = "rgba(230, 178, 84, 0.55)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.fillStyle = "#e6b254";
      ctx.font = "700 10px Archivo, 'Segoe UI', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`HB ${layer + 1}`, midX, midY - 4);
      ctx.fillStyle = CANVAS_TEXT_FILL;
      ctx.font = "600 11px Archivo, 'Segoe UI', sans-serif";
      ctx.fillText(`${bondPct}%`, midX, midY + 11);
      ctx.restore();
    }
  }

  // Polished bottom telemetry HUD strip
  ctx.save();
  roundRect(ctx, 20, layout.infoBandY, width - 40, layout.infoBandHeight, 9);
  ctx.fillStyle = CANVAS_PANEL_FILL;
  ctx.fill();
  ctx.strokeStyle = "rgba(148, 163, 184, 0.22)";
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = CANVAS_TEXT_FILL;
  ctx.font = "600 12px Archivo, 'Segoe UI', sans-serif";
  const maxHudW = Math.max(200, width - 72);
  const summaryLeft = `Die ${formatNumber(dieWidth, 1)} x ${formatNumber(dieHeight, 1)} mm (${formatNumber(dieArea, 1)} mm2) | ${layers} Layers | Gross ${formatNumber(substrate.fullDies.length, 0)}`;
  ctx.fillText(summaryLeft, 36, layout.infoBandY + 23, maxHudW);

  ctx.fillStyle = CANVAS_MUTED_FILL;
  ctx.font = "11.5px Archivo, 'Segoe UI', sans-serif";
  const bondProd = bondingFractions.reduce((a, b) => a * b, 1);
  const summarySub = `W2W Composite: ${formatNumber(stackYield * 100, 2)}% | Bond Product: ${formatNumber(bondProd * 100, 2)}% | Good Stacks: ${formatNumber(goodStacks, 0)}`;
  ctx.fillText(summarySub, 36, layout.infoBandY + 42, maxHudW);
  ctx.restore();
}

function drawLogicFoldingCompositeView(ctx, { width, height, waferDiameter, substrate, layerYields, bondingFractions, stackYield, goodStacks, dieWidth, dieHeight, dieArea, reticlePacking, showReticleGrid, layout }) {
  const cx = width >= 620 ? width * 0.60 : width * 0.5;
  const cy = height * 0.44;
  const radius = Math.min(width * 0.31, height * 0.35);
  const scale = radius / (waferDiameter / 2);

  // Subtle 3D rim glow on composite wafer
  ctx.save();
  const rimGlow = ctx.createRadialGradient(cx, cy, radius * 0.85, cx, cy, radius * 1.12);
  rimGlow.addColorStop(0, "rgba(151, 166, 255, 0.14)");
  rimGlow.addColorStop(1, "rgba(151, 166, 255, 0)");
  ctx.fillStyle = rimGlow;
  ctx.beginPath();
  ctx.arc(cx, cy, radius * 1.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Determine per-die defect cause across all layers + bonding
  const fullDies = substrate.fullDies;
  const l1BadCount = Math.max(0, fullDies.length - Math.round(fullDies.length * (layerYields[0] || 1)));
  const l1BadSet = new Set(
    [...fullDies]
      .sort((a, b) => deterministicNoise(a.row, a.col, 0) - deterministicNoise(b.row, b.col, 0))
      .slice(0, l1BadCount)
      .map((c) => `${c.row}:${c.col}`),
  );
  const otherLayerBadSet = new Set();
  for (let layer = 1; layer < layerYields.length; layer += 1) {
    const cnt = Math.max(0, fullDies.length - Math.round(fullDies.length * (layerYields[layer] || 1)));
    [...fullDies]
      .sort((a, b) => deterministicNoise(a.row, a.col, layer * 997) - deterministicNoise(b.row, b.col, layer * 997))
      .slice(0, cnt)
      .forEach((c) => otherLayerBadSet.add(`${c.row}:${c.col}`));
  }
  const bondProd = bondingFractions.reduce((a, b) => a * b, 1);
  const bondBadCount = Math.max(0, Math.round(fullDies.length * (1 - bondProd)));
  const bondBadSet = new Set(
    [...fullDies]
      .sort((a, b) => deterministicNoise(a.row, a.col, 54321) - deterministicNoise(b.row, b.col, 54321))
      .slice(0, bondBadCount)
      .map((c) => `${c.row}:${c.col}`),
  );

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = "#08141c";
  ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

  (substrate.excludedDies || []).forEach((cell) => drawWaferDieCell(ctx, cell, cx, cy, scale, WAFER_NO_PRINT_FILL));
  (substrate.partialDies || []).forEach((cell) => drawWaferDieCell(ctx, cell, cx, cy, scale, WAFER_EDGE_FILL));

  let cGood = 0;
  let cL1 = 0;
  let cUpper = 0;
  let cBond = 0;
  fullDies.forEach((cell) => {
    const key = `${cell.row}:${cell.col}`;
    let fill = WAFER_GOOD_FILL;
    if (l1BadSet.has(key)) {
      fill = WAFER_BAD_FILL;
      cL1 += 1;
    } else if (otherLayerBadSet.has(key)) {
      fill = "rgba(249, 115, 22, 0.78)";
      cUpper += 1;
    } else if (bondBadSet.has(key)) {
      fill = "rgba(167, 139, 250, 0.82)";
      cBond += 1;
    } else {
      cGood += 1;
    }
    drawWaferDieCell(ctx, cell, cx, cy, scale, fill);
  });

  if (showReticleGrid && reticlePacking?.diePerReticle) {
    drawReticleShotGrid(ctx, { cx, cy, scale, waferDiameter, reticlePacking });
  }
  ctx.restore();

  ctx.strokeStyle = WAFER_OUTLINE_STROKE;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();

  // Top-left composite breakdown legend
  ctx.save();
  ctx.textAlign = "left";
  ctx.fillStyle = CANVAS_TEXT_FILL;
  ctx.font = "700 13px Archivo, 'Segoe UI', sans-serif";
  ctx.fillText(state.lang === "zh" ? "W2W 叠层缺陷叠加分布" : "W2W Composite Defect Attribution", 24, 30);
  const items = [
    [WAFER_GOOD_FILL, `${state.lang === "zh" ? "全部良品堆叠" : "Good 3D Stack"}: ${cGood}`],
    [WAFER_BAD_FILL, `${state.lang === "zh" ? "Layer 1 硅缺陷" : "Layer 1 Silicon Loss"}: ${cL1}`],
    ["rgba(249, 115, 22, 0.85)", `${state.lang === "zh" ? "上层 (L2..N) 叠加缺陷" : "Upper Layer (L2..N) Loss"}: ${cUpper}`],
    ["rgba(167, 139, 250, 0.88)", `${state.lang === "zh" ? "混合键合失效" : "Hybrid Bond Failure"}: ${cBond}`],
  ];
  items.forEach(([col, lbl], idx) => {
    const y = 48 + idx * 20;
    ctx.fillStyle = col;
    ctx.fillRect(24, y, 11, 11);
    ctx.fillStyle = CANVAS_MUTED_FILL;
    ctx.font = "12px Archivo, 'Segoe UI', sans-serif";
    ctx.fillText(lbl, 42, y + 10);
  });
  ctx.restore();

  // Bottom HUD
  ctx.save();
  roundRect(ctx, 20, layout.infoBandY, width - 40, layout.infoBandHeight, 9);
  ctx.fillStyle = CANVAS_PANEL_FILL;
  ctx.fill();
  ctx.strokeStyle = "rgba(148, 163, 184, 0.22)";
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = CANVAS_TEXT_FILL;
  ctx.font = "600 12px Archivo, 'Segoe UI', sans-serif";
  ctx.fillText(
    `Composite Stack Yield ${formatNumber(stackYield * 100, 2)}%  |  Good Stacks ${formatNumber(goodStacks, 0)}  |  Die ${formatNumber(dieWidth, 1)} x ${formatNumber(dieHeight, 1)} mm (${formatNumber(dieArea, 1)} mm2)`,
    36,
    layout.infoBandY + 32,
  );
  ctx.restore();
}

function drawLayerWafer(ctx, { cx, cy, radius, scale, waferDiameter, substrate, good, seedOffset, projection = null, reticlePacking = null, showReticleGrid = false }) {
  ctx.save();
  if (projection) {
    ctx.translate(cx, cy);
    traceProjectedWaferPath(ctx, radius, projection);
  } else {
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  }
  ctx.clip();

  // Patterned silicon wafer substrate gradient
  const waferBg = ctx.createLinearGradient(-radius, -radius, radius, radius);
  waferBg.addColorStop(0, "rgba(14, 38, 48, 0.92)");
  waferBg.addColorStop(0.5, "rgba(8, 22, 30, 0.95)");
  waferBg.addColorStop(1, "rgba(16, 36, 48, 0.92)");
  ctx.fillStyle = waferBg;
  if (projection) {
    traceProjectedWaferPath(ctx, radius, projection);
    ctx.fill();
  } else {
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
  }

  const sampleCells = (cells, maxCells) =>
    cells.length > maxCells ? cells.filter((_, index) => index % Math.ceil(cells.length / maxCells) === 0) : cells;
  const visualNoPrintDies = sampleCells(substrate.excludedDies || [], 260);
  const visualEdgeDies = sampleCells(substrate.partialDies || [], 260);
  visualNoPrintDies.forEach((cell) => {
    drawLayerDieCell(ctx, cell, cx, cy, scale, LOGICFOLDING_NO_PRINT_FILL, projection);
  });
  visualEdgeDies.forEach((cell) => {
    drawLayerDieCell(ctx, cell, cx, cy, scale, LOGICFOLDING_WAFER_EDGE_FILL, projection);
  });

  const fullDies =
    substrate.fullDies.length > LOGICFOLDING_MAX_RENDERED_FULL_DIES
      ? substrate.fullDies.filter((_, index) => index % Math.ceil(substrate.fullDies.length / LOGICFOLDING_MAX_RENDERED_FULL_DIES) === 0)
      : substrate.fullDies;
  const badCount = Math.max(0, substrate.fullDies.length - good);
  const badSet = new Set(
    [...substrate.fullDies]
      .sort((a, b) => deterministicNoise(a.row, a.col, seedOffset) - deterministicNoise(b.row, b.col, seedOffset))
      .slice(0, badCount)
      .map((cell) => `${cell.row}:${cell.col}`),
  );
  fullDies.forEach((cell) => {
    const bad = badSet.has(`${cell.row}:${cell.col}`);
    drawLayerDieCell(ctx, cell, cx, cy, scale, bad ? WAFER_BAD_FILL : WAFER_GOOD_FILL, projection);
  });

  // Reticle shot grid cleanly clipped INSIDE the wafer contour
  if (showReticleGrid && reticlePacking?.diePerReticle) {
    if (projection) {
      calculateReticleShotGrid({ waferDiameter, reticlePacking }).rects.forEach((rect) => {
        drawProjectedRect(ctx, rect.x * scale, rect.y * scale, rect.width * scale, rect.height * scale, projection, null, "rgba(125, 226, 255, 0.34)", 0.9);
      });
    } else {
      drawReticleShotGrid(ctx, { cx, cy, scale, waferDiameter, reticlePacking });
    }
  }

  // Subtle diagonal metallic silicon specular highlight across wafer surface
  const sheen = ctx.createLinearGradient(-radius, -radius * 0.85, radius * 0.85, radius);
  sheen.addColorStop(0, "rgba(255, 255, 255, 0.14)");
  sheen.addColorStop(0.32, "rgba(180, 236, 255, 0.04)");
  sheen.addColorStop(0.55, "rgba(255, 255, 255, 0)");
  sheen.addColorStop(0.82, "rgba(151, 166, 255, 0.08)");
  sheen.addColorStop(1, "rgba(0, 0, 0, 0.18)");
  ctx.fillStyle = sheen;
  if (projection) {
    traceProjectedWaferPath(ctx, radius, projection);
    ctx.fill();
  } else {
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
  }
  ctx.restore();

  // Crisp double-pass metallic bevel outline
  ctx.save();
  if (projection) {
    ctx.translate(cx, cy);
  }
  const outlineGrad = ctx.createLinearGradient(0, -radius, 0, radius);
  outlineGrad.addColorStop(0, "rgba(248, 208, 122, 0.92)");
  outlineGrad.addColorStop(0.5, WAFER_OUTLINE_STROKE);
  outlineGrad.addColorStop(1, "rgba(180, 134, 52, 0.85)");
  ctx.strokeStyle = outlineGrad;
  ctx.lineWidth = 2.6;
  if (projection) {
    traceProjectedWaferPath(ctx, radius, projection);
  } else {
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  }
  ctx.stroke();
  ctx.restore();
}

function generateWaferDies({ dieWidth, dieHeight, waferDiameter }) {
  const radius = waferDiameter / 2;
  const columns = Math.ceil(waferDiameter / dieWidth) + 2;
  const rows = Math.ceil(waferDiameter / dieHeight) + 2;
  const dies = [];

  for (let row = -rows; row <= rows; row += 1) {
    for (let col = -columns; col <= columns; col += 1) {
      const centerX = col * dieWidth;
      const centerY = row * dieHeight;
      const x = centerX - dieWidth / 2;
      const y = centerY - dieHeight / 2;
      if (isFullDieInsideWaferMm(x, y, dieWidth, dieHeight, radius)) {
        dies.push({
          x,
          y,
          width: dieWidth,
          height: dieHeight,
          row,
          col,
          noise: deterministicNoise(row, col, Math.round(dieWidth * 37 + dieHeight * 71 + waferDiameter)),
        });
      }
    }
  }

  return dies;
}

function drawWaferCutMap({
  dieWidth,
  dieHeight,
  dieArea,
  waferDiameter,
  waferDies,
  partialDies = [],
  excludedDies = [],
  good,
  reticlePacking = null,
  showReticleGrid = false,
}) {
  const canvas = els.waferCutCanvas;
  if (!canvas) {
    return;
  }
  const size = resizeCanvasToDisplay(canvas);
  const ctx = canvas.getContext("2d");
  const width = size.width;
  const height = size.height;
  const cx = width * 0.5;
  const cy = height * 0.54;
  const radius = Math.min(width, height) * 0.39;
  const scale = radius / (waferDiameter / 2);
  const visualDies = waferDies.length > 2500 ? waferDies.filter((_, index) => index % Math.ceil(waferDies.length / 2500) === 0) : waferDies;
  const visualEdgeDies =
    partialDies.length > 900 ? partialDies.filter((_, index) => index % Math.ceil(partialDies.length / 900) === 0) : partialDies;
  const visualNoPrintDies =
    excludedDies.length > 900 ? excludedDies.filter((_, index) => index % Math.ceil(excludedDies.length / 900) === 0) : excludedDies;
  const badCount = Math.max(0, waferDies.length - good);
  const badSet = new Set(
    [...waferDies]
      .sort((a, b) => b.noise - a.noise)
      .slice(0, badCount)
      .map((cell) => `${cell.row}:${cell.col}`),
  );

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = CANVAS_BG_FILL;
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.clip();

  visualNoPrintDies.forEach((cell) => {
    drawWaferDieCell(ctx, cell, cx, cy, scale, WAFER_NO_PRINT_FILL);
  });
  visualEdgeDies.forEach((cell) => {
    drawWaferDieCell(ctx, cell, cx, cy, scale, WAFER_EDGE_FILL);
  });
  visualDies.forEach((cell) => {
    const bad = badSet.has(`${cell.row}:${cell.col}`);
    drawWaferDieCell(ctx, cell, cx, cy, scale, bad ? WAFER_BAD_FILL : WAFER_GOOD_FILL);
  });

  if (showReticleGrid && reticlePacking?.diePerReticle) {
    drawReticleShotGrid(ctx, { cx, cy, scale, waferDiameter, reticlePacking });
  }

  ctx.restore();

  ctx.strokeStyle = WAFER_OUTLINE_STROKE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = WAFER_GRID_STROKE;
  ctx.lineWidth = 1;
  for (let r = radius * 0.25; r < radius; r += radius * 0.25) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  drawWaferMapLabel(ctx, {
    width,
    title: t("yield.waferTitle"),
    stats: t("yield.mapStats", {
      width: formatNumber(dieWidth, 1),
      height: formatNumber(dieHeight, 1),
      area: formatNumber(dieArea, 1),
      gross: formatNumber(waferDies.length, 0),
      good: formatNumber(good, 0),
      bad: formatNumber(badCount, 0),
      edge: formatNumber(partialDies.length, 0),
      noPrint: formatNumber(excludedDies.length, 0),
    }),
  });
  drawLegend(ctx, width, height);
}

function drawWaferDieCell(ctx, cell, cx, cy, scale, fillStyle) {
  const rectX = cx + cell.x * scale;
  const rectY = cy + cell.y * scale;
  const rectW = Math.max(1.2, cell.width * scale);
  const rectH = Math.max(1.2, cell.height * scale);
  ctx.fillStyle = fillStyle;
  ctx.fillRect(rectX + 0.7, rectY + 0.7, Math.max(0.8, rectW - 1.4), Math.max(0.8, rectH - 1.4));
  ctx.strokeStyle = WAFER_DIE_STROKE;
  ctx.lineWidth = 0.7;
  ctx.strokeRect(rectX + 0.7, rectY + 0.7, Math.max(0.8, rectW - 1.4), Math.max(0.8, rectH - 1.4));
}

function drawLayerDieCell(ctx, cell, cx, cy, scale, fillStyle, projection) {
  if (!projection) {
    drawWaferDieCell(ctx, cell, cx, cy, scale, fillStyle);
    return;
  }
  drawProjectedRect(
    ctx,
    cell.x * scale,
    cell.y * scale,
    cell.width * scale,
    cell.height * scale,
    projection,
    fillStyle,
    LOGICFOLDING_DIE_STROKE,
    LOGICFOLDING_DIE_STROKE_WIDTH,
  );
}

function traceProjectedWaferPath(ctx, radius, projection) {
  ctx.beginPath();
  const steps = 128;
  for (let index = 0; index <= steps; index += 1) {
    const angle = (Math.PI * 2 * index) / steps;
    const point = projectWaferPoint(Math.cos(angle) * radius, Math.sin(angle) * radius, projection);
    if (index === 0) {
      ctx.moveTo(point.x, point.y);
    } else {
      ctx.lineTo(point.x, point.y);
    }
  }
  ctx.closePath();
}

function drawProjectedRect(ctx, x, y, width, height, projection, fillStyle = null, strokeStyle = null, strokeWidth = 0.7) {
  const points = [
    projectWaferPoint(x, y, projection),
    projectWaferPoint(x + width, y, projection),
    projectWaferPoint(x + width, y + height, projection),
    projectWaferPoint(x, y + height, projection),
  ];
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  points.slice(1).forEach((point) => ctx.lineTo(point.x, point.y));
  ctx.closePath();
  if (fillStyle) {
    ctx.fillStyle = fillStyle;
    ctx.fill();
  }
  if (strokeStyle) {
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = strokeWidth;
    ctx.stroke();
  }
}

function drawReticleShotGrid(ctx, { cx, cy, scale, waferDiameter, reticlePacking, projection = null }) {
  ctx.strokeStyle = WAFER_GRID_STROKE;
  ctx.lineWidth = 1;
  if (projection) {
    ctx.save();
    ctx.translate(cx, cy);
    calculateReticleShotGrid({ waferDiameter, reticlePacking }).rects.forEach((rect) => {
      drawProjectedRect(ctx, rect.x * scale, rect.y * scale, rect.width * scale, rect.height * scale, projection, null, WAFER_GRID_STROKE);
    });
    ctx.restore();
    return;
  }
  calculateReticleShotGrid({ waferDiameter, reticlePacking }).rects.forEach((rect) => {
    ctx.strokeRect(cx + rect.x * scale, cy + rect.y * scale, rect.width * scale, rect.height * scale);
  });
}

function drawWaferMapLabel(ctx, { width, title, stats }) {
  const inset = width < 520 ? 14 : 24;
  ctx.fillStyle = CANVAS_TEXT_FILL;
  ctx.font = "700 13px Segoe UI";
  ctx.textAlign = "left";
  ctx.fillText(title, inset, 26);
  ctx.fillStyle = CANVAS_MUTED_FILL;
  ctx.font = "12px Segoe UI";
  drawWrappedText(ctx, stats, inset, 47, width - inset * 2, 15, width < 520 ? 2 : 1);
  if (width >= 520) {
    ctx.textAlign = "right";
    ctx.fillText("notch", width - inset, 47);
  }
}

function drawLegend(ctx, width, height) {
  const items = [
    [WAFER_GOOD_FILL, t("yield.goodLegend")],
    [WAFER_BAD_FILL, t("yield.badLegend")],
    [WAFER_EDGE_FILL, t("yield.edgeLegend")],
    [WAFER_NO_PRINT_FILL, t("yield.noPrintLegend")],
  ];
  if (width < 520) {
    const x = 14;
    let y = height - 56;
    ctx.textAlign = "left";
    items.forEach(([color, label]) => {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, 10, 10);
      ctx.fillStyle = CANVAS_TEXT_FILL;
      ctx.font = "12px Segoe UI";
      ctx.fillText(label, x + 15, y + 10);
      y += 17;
    });
    return;
  }
  const itemWidths = items.map(([, label]) => Math.max(84, label.length * 8 + 28));
  const totalWidth = itemWidths.reduce((total, value) => total + value, 0);
  let x = Math.max(24, width - totalWidth - 24);
  const y = 24;
  ctx.textAlign = "left";
  items.forEach(([color, label], index) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, 10, 10);
    ctx.fillStyle = CANVAS_TEXT_FILL;
    ctx.font = "12px Segoe UI";
    ctx.fillText(label, x + 15, y + 10);
    x += itemWidths[index];
  });
}

function updateReticleReadout(packing) {
  setText("reticleDieCount", `${formatNumber(packing.diePerReticle, 0)} (${packing.columns}x${packing.rows})`);
  setText("reticleUtilization", `${formatNumber(packing.utilization * 100, 4)}%`);
}

function calculateReticleRenderLayout({ canvasWidth, canvasHeight, packing }) {
  const width = Math.max(1, Number(canvasWidth) || 1);
  const height = Math.max(1, Number(canvasHeight) || 1);
  const margin = Math.max(22, Math.min(width, height) * 0.07);
  const fieldRatio = packing.usableWidth / packing.usableHeight || 1;
  let fieldH = height - margin * 2;
  let fieldW = fieldH * fieldRatio;
  if (fieldW > width - margin * 2) {
    fieldW = width - margin * 2;
    fieldH = fieldW / fieldRatio;
  }
  const fieldX = (width - fieldW) / 2;
  const fieldY = (height - fieldH) / 2;
  const minimumActiveGutterPx = Math.max(10, Math.min(width, height) * 0.018);
  const mapMaxW = Math.max(1, fieldW - minimumActiveGutterPx * 2);
  const mapMaxH = Math.max(1, fieldH - minimumActiveGutterPx * 2);
  const scale = packing.usableWidth > 0 && packing.usableHeight > 0 ? Math.min(mapMaxW / packing.usableWidth, mapMaxH / packing.usableHeight) : 1;
  const mapW = packing.usableWidth * scale;
  const mapH = packing.usableHeight * scale;
  const mapX = fieldX + (fieldW - mapW) / 2;
  const mapY = fieldY + (fieldH - mapH) / 2;
  const activeX = mapX + packing.offsetX * scale;
  const activeY = mapY + packing.offsetY * scale;
  const activeW = packing.occupiedWidth * scale;
  const activeH = packing.occupiedHeight * scale;
  return {
    fieldX,
    fieldY,
    fieldW,
    fieldH,
    mapX,
    mapY,
    mapW,
    mapH,
    scale,
    activeX,
    activeY,
    activeW,
    activeH,
    minimumActiveGutterPx,
  };
}

function drawReticleResults(canvas, packing, { showBackground = true } = {}) {
  if (!canvas) {
    return;
  }
  const size = resizeCanvasToDisplay(canvas);
  const ctx = canvas.getContext("2d");
  const width = size.width;
  const height = size.height;
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = CANVAS_BG_FILL;
  ctx.fillRect(0, 0, width, height);

  const { fieldX, fieldY, fieldW, fieldH, mapX, mapY, scale, activeX, activeY, activeW, activeH } = calculateReticleRenderLayout({
    canvasWidth: width,
    canvasHeight: height,
    packing,
  });

  if (showBackground) {
    const fieldGradient = ctx.createLinearGradient(fieldX, fieldY, fieldX + fieldW, fieldY + fieldH);
    fieldGradient.addColorStop(0, "rgba(14, 35, 43, 0.56)");
    fieldGradient.addColorStop(1, "rgba(11, 18, 26, 0.66)");
    ctx.fillStyle = fieldGradient;
    ctx.fillRect(fieldX, fieldY, fieldW, fieldH);
  }
  ctx.strokeStyle = "rgba(147, 167, 184, 0.5)";
  ctx.lineWidth = 1;
  ctx.strokeRect(fieldX, fieldY, fieldW, fieldH);
  drawReticleRegistrationMarks(ctx, fieldX, fieldY, fieldW, fieldH);

  if (showBackground) {
    const gradient = ctx.createLinearGradient(fieldX, fieldY, fieldX + fieldW, fieldY + fieldH);
    gradient.addColorStop(0, "rgba(82, 218, 190, 0.82)");
    gradient.addColorStop(0.52, "rgba(103, 214, 255, 0.76)");
    gradient.addColorStop(1, "rgba(74, 114, 144, 0.82)");
    ctx.fillStyle = gradient;
    ctx.fillRect(activeX, activeY, activeW, activeH);
  }

  ctx.strokeStyle = "rgba(103, 214, 255, 0.9)";
  ctx.lineWidth = 2;
  if (packing.occupiedWidth > 0 && packing.occupiedHeight > 0) {
    ctx.strokeRect(activeX, activeY, activeW, activeH);
  }

  for (let row = 0; row < packing.rows; row += 1) {
    for (let col = 0; col < packing.columns; col += 1) {
      const x = mapX + (packing.offsetX + col * packing.pitchX) * scale;
      const y = mapY + (packing.offsetY + row * packing.pitchY) * scale;
      const dieW = packing.dieWidth * scale;
      const dieH = packing.dieHeight * scale;
      if (!showBackground) {
        ctx.fillStyle = col % 2 === 0 ? "rgba(82, 218, 190, 0.68)" : "rgba(103, 214, 255, 0.62)";
        ctx.fillRect(x, y, dieW, dieH);
      }
      ctx.strokeStyle = WAFER_DIE_STROKE;
      ctx.lineWidth = Math.max(1, Math.min(3, scale * Math.max(packing.scribeX, packing.scribeY, 0.2)));
      ctx.strokeRect(x, y, dieW, dieH);
    }
  }
}

function drawReticleRegistrationMarks(ctx, x, y, width, height) {
  const pad = 12;
  const len = Math.min(28, Math.max(16, Math.min(width, height) * 0.08));
  ctx.strokeStyle = CANVAS_TEXT_FILL;
  ctx.lineWidth = 2;
  [
    [x + pad, y + pad, 1, 1],
    [x + width - pad, y + pad, -1, 1],
    [x + pad, y + height - pad, 1, -1],
    [x + width - pad, y + height - pad, -1, -1],
  ].forEach(([cx, cy, sx, sy]) => {
    ctx.beginPath();
    ctx.moveTo(cx, cy + sy * len);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + sx * len, cy);
    ctx.stroke();
  });

  ctx.fillStyle = CANVAS_TEXT_FILL;
  [
    [x + width / 2, y + pad],
    [x + width - pad, y + height / 2],
    [x + width / 2, y + height - pad],
    [x + pad, y + height / 2],
  ].forEach(([mx, my]) => {
    ctx.fillRect(mx - 4, my - 4, 8, 8);
  });
}

function setText(id, value) {
  if (els[id]) {
    els[id].textContent = value;
  }
}

function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
  const words = String(text).split(/\s+/);
  let line = "";
  let lines = 0;
  ctx.textAlign = "left";

  words.forEach((word) => {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      if (lines < maxLines) {
        ctx.fillText(line, x, y + lines * lineHeight);
      }
      line = word;
      lines += 1;
    } else {
      line = test;
    }
  });

  if (line && lines < maxLines) {
    ctx.fillText(line, x, y + lines * lineHeight);
  }
}

function isFullDieInsideWaferMm(x, y, dieWidth, dieHeight, radius) {
  return [
    [x, y],
    [x + dieWidth, y],
    [x, y + dieHeight],
    [x + dieWidth, y + dieHeight],
  ].every(([px, py]) => Math.hypot(px, py) <= radius);
}

function deterministicNoise(row, col, seed) {
  const value = Math.sin(row * 127.1 + col * 311.7 + seed * 17.13) * 43758.5453;
  return value - Math.floor(value);
}

function startWaferAnimation() {
  if (!els.waferCanvas || state.waferAnimationStarted) {
    return;
  }
  const rows = state.records
    .filter((row) => Number.isFinite(row.logic))
    .sort((a, b) => b.logic - a.logic)
    .slice(0, 24);

  if (!rows.length) {
    return;
  }

  state.waferAnimationStarted = true;
  const canvas = els.waferCanvas;
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const { width, height } = resizeCanvasToDisplay(canvas);
  const ctx = canvas.getContext("2d");

  function draw(time) {
    const cx = width * 0.52;
    const cy = height * 0.49;
    const radius = Math.min(width, height) * 0.37;
    const active = rows[Math.floor(time / 1800) % rows.length];

    if (els.waferNode) els.waferNode.textContent = `${displayFoundry(active.foundry)} ${active.variant}`;
    if (els.waferDensity) els.waferDensity.textContent = formatNumber(active.logic, 1);

    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = CANVAS_BG_FILL;
    ctx.fillRect(0, 0, width, height);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = WAFER_GRID_STROKE;
    ctx.lineWidth = 1;
    for (let r = radius; r > 30; r -= 32) {
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    rows.forEach((row, index) => {
      const angle = (index / rows.length) * Math.PI * 2 + (reducedMotion ? 0 : time * 0.00012);
      const normalized = clamp(row.logic / 300, 0.18, 1);
      const lane = radius * (0.26 + (index % 4) * 0.16);
      const x = Math.cos(angle) * lane;
      const y = Math.sin(angle) * lane;
      const size = 5 + normalized * 12;
      ctx.fillStyle = row === active ? "rgba(255, 209, 102, 0.92)" : `rgba(82, 218, 190, ${0.32 + normalized * 0.46})`;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();

    if (!reducedMotion) {
      requestAnimationFrame(draw);
    }
  }

  draw(0);
}

function metricConfig(metric) {
  const configs = {
    logic: {
      title: t("metricTitle.logic"),
      unit: "MTr/mm2",
      decimals: 1,
      asc: false,
      value: (row) => row.logic,
    },
    sram: {
      title: t("metricTitle.sram"),
      unit: "Mb/mm2",
      decimals: 1,
      asc: false,
      value: (row) => row.sram,
    },
  };
  return configs[metric] || configs.logic;
}

function parseCsv(csv) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;

  for (let i = 0; i < csv.length; i += 1) {
    const char = csv[i];
    const next = csv[i + 1];

    if (char === '"' && quoted && next === '"') {
      field += '"';
      i += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      row.push(field);
      field = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") {
        i += 1;
      }
      row.push(field);
      if (row.some((value) => value.trim() !== "")) {
        rows.push(row);
      }
      row = [];
      field = "";
    } else {
      field += char;
    }
  }

  if (field || row.length) {
    row.push(field);
    rows.push(row);
  }

  const headers = rows.shift().map((header) => header.trim());
  return rows.map((values) => {
    const item = {};
    headers.forEach((header, index) => {
      item[header] = values[index] ? values[index].trim() : "";
    });
    return item;
  });
}

function normalizeRecord(row) {
  const calc = firstNumber(row, "logic_density_calculated_mtr_mm2", "Logic_density_calc_MTr_per_mm2");
  const reported = firstNumber(row, "logic_density_reported_mtr_mm2", "Logic_density_reported_MTr_per_mm2");
  const sramCompare = firstNumber(row, "sram_density_compare_mb_mm2");
  const sramIdeal = firstNumber(row, "sram_ideal_mb_mm2", "SRAM_ideal_Mb_per_mm2");
  const sramReported = firstNumber(row, "sram_reported_mb_mm2", "SRAM_reported_Mb_mm2");
  const sramBasis = field(row, "sram_density_compare_basis");
  const hasCompareColumn = Object.prototype.hasOwnProperty.call(row, "sram_density_compare_mb_mm2");
  const confidence =
    field(row, "Confidence") || confidenceScoreLabel(firstNumber(row, "overall_confidence", "Overall_confidence"));
  return {
    id: field(row, "record_id"),
    foundry: field(row, "foundry", "Foundry"),
    family: field(row, "process_family", "Process_family"),
    process: field(row, "process_node", "Process_node"),
    variant: field(row, "variant_node", "Variant_node", "process_node", "Process_node") || "Unknown",
    libraryOption: field(row, "library_option_raw", "Library_option"),
    libraryClass: field(row, "library_bucket", "Library_class") || "Unlabeled",
    structure: field(row, "structure", "Structure"),
    cpp: firstNumber(row, "cpp_cgp_nm", "CPP_CGP_nm"),
    height: firstNumber(row, "cell_height_nm", "Cell_height_nm"),
    trackCount: firstNumber(row, "track_count"),
    breakModel: field(row, "diffusion_break_model", "Diffusion_break_model"),
    breakExtra: firstNumber(row, "break_extra_cpp", "Break_extra_CPP"),
    logicCalc: calc,
    logicReported: reported,
    logic: Number.isFinite(reported) ? reported : calc,
    sramCell: firstNumber(row, "sram_bitcell_um2", "SRAM_bitcell_um2"),
    sramIdeal,
    sramReported,
    sramBasis,
    sram: hasCompareColumn ? sramCompare : Number.isFinite(sramIdeal) ? sramIdeal : sramReported,
    confidence,
    geometryConfidence: firstNumber(row, "geometry_confidence"),
    logicConfidence: firstNumber(row, "logic_density_confidence"),
    sramConfidence: firstNumber(row, "sram_confidence"),
    reviewRequired: parseBoolean(field(row, "review_required")),
    reviewReason: field(row, "review_reason"),
    notes: field(row, "notes", "Notes"),
    source: field(row, "density_source_url", "Density_source_URL", "geometry_source_url", "Geometry_source_URL", "sram_source_url", "SRAM_source_URL", "source_url"),
  };
}

function field(row, ...keys) {
  for (const key of keys) {
    const value = row[key];
    if (value !== undefined && value !== null && String(value).trim() !== "") {
      return String(value).trim();
    }
  }
  return "";
}

function firstNumber(row, ...keys) {
  for (const key of keys) {
    const value = toNumber(row[key]);
    if (Number.isFinite(value)) {
      return value;
    }
  }
  return NaN;
}

function confidenceScoreLabel(score) {
  if (!Number.isFinite(score)) return "Unknown";
  if (score >= 4) return "High (4/4)";
  if (score >= 3) return "Medium-High (3/4)";
  if (score >= 2) return "Medium-Low (2/4)";
  if (score >= 1) return "Low (1/4)";
  return "Missing (0/4)";
}

function parseBoolean(value) {
  return ["true", "1", "yes"].includes(String(value || "").toLowerCase());
}

function processBucket(row) {
  return row.family || row.process || t("common.unlabeled");
}

function libraryBucket(row) {
  const source = `${row.libraryClass || ""} ${row.libraryOption || ""}`.toLowerCase();
  const hasHd = /\bhd\b|high density|dense/.test(source);
  const hasHp = /\bhp\b|high performance|performance/.test(source);

  if (source.includes("tbd")) return "TBD";
  if (source.includes("gaa")) return "GAA";
  if (source.includes("automotive") || source.includes("robust")) return "Robust / automotive";
  if (source.includes("cost")) return "Cost optimized";
  if (source.includes("generic") || source.includes("standard")) return "Generic / standard";
  if (source.includes("minilib") || source.includes("area")) return "Area optimized";
  if (source.includes("uhd")) return "UHD";
  if (source.includes("hdc")) return "HDC";
  if (source.includes("hpc")) return "HPC";
  if (hasHd && hasHp) return "HD/HP mixed";
  if (hasHd) return "HD";
  if (hasHp || source.includes("uhs") || source.includes("high-speed")) return "HP";
  if (source.includes("balanced")) return "Balanced";
  if (source.includes("ulp") || source.includes("ulv") || source.includes("low-power")) return "ULP/ULV";
  if (source.includes("mature") || source.includes("planar")) return "Mature";
  if (source.includes("specialty") || source.includes("reported")) return "Specialty / reported";
  return row.libraryClass || t("common.unlabeled");
}

function confidenceBucket(value) {
  const text = String(value || "").toLowerCase();
  if (!text) return "Unknown";
  if (text.includes("high") && text.includes("low")) return "Mixed / scoped";
  if (text.includes("medium-high")) return "Medium-High";
  if (text.includes("medium-low")) return "Medium-Low";
  if (text.includes("low-medium")) return "Low-Medium";
  if (text.includes("high")) return "High";
  if (text.includes("medium")) return "Medium";
  if (text.includes("low")) return "Low";
  return value;
}

function isDdb(value) {
  return String(value || "").toLowerCase().includes("ddb");
}

function displayFoundry(value) {
  return value || t("common.unlabeled");
}

function t(key, values = {}) {
  const dictionary = I18N[state.lang] || I18N.en;
  const template = dictionary[key] || I18N.en[key] || key;
  return Object.entries(values).reduce((text, [name, value]) => text.replaceAll(`{${name}}`, value), template);
}

function toNumber(value) {
  if (value === null || value === undefined || value === "") {
    return NaN;
  }
  const number = Number(String(value).replace(/,/g, ""));
  return Number.isFinite(number) ? number : NaN;
}

function formatNumber(value, decimals = 0) {
  return Number(value).toLocaleString(state.lang === "zh" ? "zh-CN" : "en-US", {
    maximumFractionDigits: decimals,
    minimumFractionDigits: decimals,
  });
}

function formatMaybe(value, decimals = 1) {
  return Number.isFinite(value) ? formatNumber(value, decimals) : "--";
}

function unique(values) {
  return [...new Set(values.filter(Boolean))].sort((a, b) => String(a).localeCompare(String(b)));
}

function fillSelect(select, options) {
  select.innerHTML = options
    .map((option) => `<option value="${escapeHtml(option.value)}">${escapeHtml(option.label)}</option>`)
    .join("");
}

function optionExists(select, value) {
  return [...select.options].some((option) => option.value === value);
}

function groupBy(values, getKey) {
  return values.reduce((groups, value) => {
    const key = getKey(value);
    groups[key] = groups[key] || [];
    groups[key].push(value);
    return groups;
  }, {});
}

function maxBy(values, getValue) {
  return values.reduce((best, value) => {
    const score = getValue(value);
    if (!Number.isFinite(score)) {
      return best;
    }
    if (!best || score > getValue(best)) {
      return value;
    }
    return best;
  }, null);
}

function nearestBy(values, getDistance) {
  return values.reduce((best, value) => {
    const distance = getDistance(value);
    if (!Number.isFinite(distance)) {
      return best;
    }
    if (!best || distance < best.distance) {
      return { value, distance };
    }
    return best;
  }, null)?.value;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function roundRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, Math.abs(width) / 2, Math.abs(height) / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function resizeCanvasToDisplay(canvas) {
  const container = canvas.parentElement;
  const availableWidth = Math.max(0, Math.floor(container.clientWidth - 20));
  const maxWidth = Math.max(320, Number(canvas.getAttribute("width")) || 1100);
  const targetWidth = clamp(availableWidth, 240, maxWidth);
  const targetHeight = Math.round(targetWidth * (targetWidth < 520 ? 0.9 : 0.66));
  const dpr = window.devicePixelRatio || 1;
  canvas.style.width = `${targetWidth}px`;
  canvas.style.height = `${targetHeight}px`;
  const rect = canvas.getBoundingClientRect();
  const cssWidth = rect.width;
  const cssHeight = rect.height;
  const pixelWidth = Math.round(cssWidth * dpr);
  const pixelHeight = Math.round(cssHeight * dpr);
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
  }
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { width: cssWidth, height: cssHeight };
}

function debounce(fn, wait) {
  let timer;
  return (...args) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => fn(...args), wait);
  };
}

if (typeof window !== "undefined") {
  window.InsightsLakeApp = {
    getLang: () => state.lang,
    getTheme: () => state.theme,
    formatNumber,
    formatMaybe,
    escapeHtml,
    clamp,
  };
  window.InsightsLakeYield = {
    calculateYield,
    calculateLogicFoldingYield,
    calculateReticlePacking,
    calculateReticleShotGrid,
    calculateReticleRenderLayout,
    calculateLogicFoldingStackLayout,
    projectWaferPoint,
    generateSubstrateDies,
  };
}
