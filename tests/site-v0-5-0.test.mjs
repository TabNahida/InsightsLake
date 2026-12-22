import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import vm from "node:vm";

const docsRoot = new URL("../docs/", import.meta.url);
const readDoc = (rel) => readFileSync(new URL(rel, docsRoot), "utf8");

const HTML_PAGES = [
  "index.html",
  "ranking.html",
  "density.html",
  "yield.html",
  "logicfolding-yield.html",
  "dieshots.html",
  "ppa.html",
  "silicon.html",
  "articles.html",
  "reports.html",
];

const indexHtml = readDoc("index.html");
const rankingHtml = readDoc("ranking.html");
const densityHtml = readDoc("density.html");
const reportsHtml = readDoc("reports.html");
const yieldHtml = readDoc("yield.html");
const logicFoldingHtml = readDoc("logicfolding-yield.html");
const appJs = readDoc("assets/js/app.js");
const siliconPagesJs = readDoc("assets/js/silicon-pages.js");
const processDataJs = readDoc("assets/js/process-data.js");
const siliconDataJs = readDoc("assets/js/silicon-data.js");
const articlesDataJs = readDoc("assets/js/articles-data.js");
const stylesCss = readDoc("assets/css/styles.css");

let cachedAppEnv;

function loadAppEnv() {
  if (cachedAppEnv) return cachedAppEnv;
  const ctx = {
    window: {},
    document: {
      addEventListener() {},
      documentElement: { dataset: {}, lang: "en" },
      body: { dataset: {} },
      getElementById() {
        return null;
      },
      querySelector() {
        return null;
      },
      querySelectorAll() {
        return [];
      },
    },
    localStorage: { getItem: () => null, setItem() {} },
    location: { protocol: "https:", hash: "", pathname: "/" },
    CustomEvent: class CustomEvent {
      constructor(type, opts) {
        this.type = type;
        this.detail = opts?.detail;
      }
    },
    console,
    Math,
    Number,
    String,
    Array,
    Object,
    Set,
    Map,
    Date,
    RegExp,
    JSON,
    Infinity,
    NaN,
    isFinite,
    parseFloat,
    parseInt,
  };
  ctx.window = ctx;
  ctx.window.dispatchEvent = () => {};
  vm.runInNewContext(processDataJs, ctx);
  vm.runInNewContext(siliconDataJs, ctx);
  vm.runInNewContext(articlesDataJs, ctx);
  vm.runInNewContext(appJs, ctx);
  cachedAppEnv = ctx;
  return ctx;
}

test("app.js points the active dataset at v0.5.0 assets", () => {
  assert.match(appJs, /cgp_ch_density_sram_compare_v0_5_0\.csv/);
  assert.match(appJs, /cpu_ppa_v0_5_0\.csv/);
  assert.match(appJs, /silicon_ip_gpu_v0_5_0\.csv/);
  assert.match(appJs, /dieshots_v0_5_0\.csv/);
});

test("process dataset embeds v0.5.0 2025-2026 nodes (TSMC A14, A16, Intel 14A, Samsung SF2P, Rapidus 2HP)", () => {
  assert.match(processDataJs, /tsmc_a14_hd_nanoflex_pro_2026_076/);
  assert.match(processDataJs, /tsmc_a16_spr_hpc_2026_077/);
  assert.match(processDataJs, /intel_foundry_intel_14a_hd_2026_081/);
  assert.match(processDataJs, /samsung_foundry_sf2p_xhd_hypercell_2026_082/);
  assert.match(processDataJs, /rapidus_2hp_hd_h138g45_leaked_075/);
});

test("SRAM comparison uses comparable macro density and excludes non-comparable test chips", () => {
  const env = loadAppEnv();
  const rows = env.parseCsv(env.PROCESS_CSV).map(env.normalizeRecord);
  const sramRanked = rows.filter((r) => Number.isFinite(r.sram));
  assert.ok(sramRanked.length >= 20, `expected at least 20 comparable SRAM rows, got ${sramRanked.length}`);
  const badSamsung3gae = rows.find((r) => r.id.includes("3gae") && r.sramReported === 4.57);
  if (badSamsung3gae) {
    assert.equal(Number.isFinite(badSamsung3gae.sram), false, "non-comparable 3GAE 4.57 Mb/mm2 macro must be excluded from SRAM compare");
  }
  const tsmcA14 = rows.find((r) => r.id === "tsmc_a14_hd_nanoflex_pro_2026_076");
  assert.ok(tsmcA14 && tsmcA14.sram >= 45, "TSMC A14 comparable SRAM should be >= 45 Mb/mm2");
});

test("all 400 visually audited multi-source die shots exist locally with mandatory creator, 8EE6, XRING O3, AMD Bulldozer, Intel classics & 9 memory dies", () => {
  const env = loadAppEnv();
  const shots = env.INSIGHTS_SILICON.dieshots;
  assert.equal(shots.length, 400);
  // Kurnal allowed gallery use of his photos: every one must credit him and link to its own page on his site.
  for (const s of shots.filter((x) => x.artistGroup === "Kurnal")) {
    assert.match(s.artist, /Kurnal/);
    assert.match(s.license, /permission/i, `${s.slug} does not state the permission`);
    assert.match(s.sourceUrl, /^https:\/\/kurnal-insights\.com\//, `${s.slug} does not link back`);
  }
  assert.ok(shots.every((s) => s.summaryEn && s.summaryZh), "every die shot needs a summary in both languages");
  // A photo and its credit must belong together: these two once pointed at a different chip's page.
  for (const slug of ["commons_mem_micron_sdram_16m", "commons_mem_micron_sdram_4m"]) {
    assert.equal(shots.find((s) => s.slug === slug)?.artist, "Epop", `${slug} is by Epop`);
  }
  const slugs = new Set();
  const groups = new Map();
  const creators = new Set();
  const vendors = new Set();
  const validTiers = new Set(["2nm", "3nm", "4/5nm", "7nm", "12/14nm", "22-32nm", "classic"]);
  for (const shot of shots) {
    assert.ok(shot.slug && !slugs.has(shot.slug), `duplicate or empty slug: ${shot.slug}`);
    slugs.add(shot.slug);
    assert.ok(shot.artist && shot.artist.trim().length > 2, `missing artist for ${shot.slug}`);
    assert.ok(shot.license && shot.license.trim().length > 2, `missing license/terms for ${shot.slug}`);
    assert.ok(shot.sourceUrl && shot.sourceUrl.startsWith("https://"), `missing sourceUrl for ${shot.slug}`);
    assert.ok(validTiers.has(shot.nmTier), `invalid nmTier ${shot.nmTier} for ${shot.slug}`);
    const imgPath = new URL(shot.image, docsRoot);
    assert.ok(existsSync(imgPath), `missing image file on disk: ${shot.image}`);
    assert.ok(statSync(imgPath).size > 8000, `suspiciously tiny image: ${shot.image}`);
    creators.add(shot.artistGroup || shot.artist);
    vendors.add(shot.vendor);
    if (shot.chipGroup) groups.set(shot.chipGroup, (groups.get(shot.chipGroup) || 0) + 1);
  }
  for (const requiredSlug of [
    "kurnal_qc_8ee6",
    "kurnal_xiaomi_xring_o3",
    "kurnal_apple_a20pro",
    "kurnal_mtk_d9600pro",
    "commons_amd_interlagos_core",
    "kurnal_amd_bristol_ridge",
    "commons_intel_xeon_tulsa",
    "commons_intel_wolfdale_e8400",
    "kurnal_intel_hmc_dram",
    "commons_mem_micron_mt4c1024",
    "commons_mem_cypress_sram",
  ]) {
    assert.ok(slugs.has(requiredSlug), `missing required die shot: ${requiredSlug}`);
  }
  const intelCount = shots.filter((s) => s.vendor === "Intel").length;
  assert.ok(intelCount >= 55, `expected >= 55 Intel die shots (classic-to-modern), got ${intelCount}`);
  const memCount = shots.filter((s) => s.category === "memory").length;
  assert.ok(memCount >= 9, `expected >= 9 memory/DRAM/HMC/SRAM die shots, got ${memCount}`);
  // Guard against substring nmTier misclassification (e.g., 32nm matching 2nm, 14nm matching 4n, 45nm matching 5nm)
  assert.equal(shots.find((s) => s.slug === "commons_amd_interlagos_core")?.nmTier, "22-32nm", "GF 32nm SOI must map to 22-32nm");
  assert.equal(shots.find((s) => s.slug === "intel_skylake_sp_xcc")?.nmTier, "12/14nm", "Intel 14nm+ must map to 12/14nm");
  assert.equal(shots.find((s) => s.slug === "commons_intel_wolfdale_e8400")?.nmTier, "classic", "Intel 45nm HKMG must map to classic");
  assert.equal(shots.find((s) => s.slug === "kurnal_qc_8ee6")?.nmTier, "2nm", "TSMC N2P must map to 2nm");
  assert.ok(vendors.size >= 25, `expected >= 25 vendors, got ${vendors.size}`);
  assert.ok(creators.size >= 10, `expected >= 10 distinct die-shot sources, got ${creators.size}`);
  const multiSourceChips = [...groups.values()].filter((n) => n >= 2).length;
  assert.ok(multiSourceChips >= 15, `expected >= 15 multi-source same-chip groups, got ${multiSourceChips}`);
  // Validate ALL annotated gallery floorplan region contours
  const withRegions = shots.filter((s) => Array.isArray(s.regions) && s.regions.length > 0);
  assert.ok(withRegions.length === shots.length, `expected all annotated gallery die shots, got ${withRegions.length}`);
  for (const s of withRegions) {
    for (const r of s.regions) {
      assertValidContour(r, `region:${s.slug}:${r.label}`);
    }
  }
  const lnl = shots.find((s) => s.slug === "intel_lunar_lake_poly");
  assert.ok(lnl && lnl.regions.length >= 10, "Lunar Lake full package must have >= 10 Nemez-verified regions");
  assert.ok(lnl.dieAreaMm2 > 700, "Lunar Lake full BGA package must be calibrated to full-frame 27.4x28.0 mm (~767 mm2)");
  const lnlXe2 = lnl.regions.find((r) => /Xe2/i.test(r.label));
  const lnlLion = lnl.regions.find((r) => /Lion Cove/i.test(r.label));
  const lnlNpu = lnl.regions.find((r) => /NPU 4/i.test(r.label));
  const lnlSkymont = lnl.regions.find((r) => /Skymont/i.test(r.label));
  assert.ok(lnlXe2 && Math.max(...lnlXe2.points.map((p) => p[0])) < 0.42, "Lunar Lake full package Xe2 GPU must be on left of compute tile (Nemez-verified)");
  assert.ok(lnlLion && Math.min(...lnlLion.points.map((p) => p[0])) > 0.60, "Lunar Lake full package Lion Cove must be on right of compute tile (Nemez-verified)");
  assert.ok(lnlNpu && Math.min(...lnlNpu.points.map((p) => p[0])) > 0.375 && Math.max(...lnlNpu.points.map((p) => p[0])) < 0.5, "Lunar Lake NPU 4 must sit between the GPU and the Skymont cluster");
  assert.ok(lnlSkymont && Math.min(...lnlSkymont.points.map((p) => p[0])) > 0.50, "Lunar Lake Skymont LP-E must be center-right");
  // Regression guards from full 9-subagent audit: 13900K Gracemont/UHD770, Apple M1 ground truth, Skylake-SP XCC full die
  const rpl = shots.find((s) => s.slug === "intel_raptor_lake_13900k_labelled");
  const rplE = rpl.regions.filter((r) => /Gracemont/i.test(r.label));
  const rplGpu = rpl.regions.find((r) => /UHD 770/i.test(r.label));
  const maxX = (rs) => Math.max(...rs.flatMap((r) => r.points.map((p) => p[0])));
  const minX = (rs) => Math.min(...rs.flatMap((r) => r.points.map((p) => p[0])));
  assert.ok(rplE.length >= 4 && maxX(rplE) >= 0.835 && maxX(rplE) < minX([rplGpu]), "13900K Gracemont clusters must reach their right column and stay clear of UHD 770");
  const m1 = shots.find((s) => s.slug === "apple_m1_poly");
  const m1Of = (re) => m1.regions.filter((r) => re.test(r.label));
  assert.equal(m1Of(/^GPU Core/i).length, 8, "Apple M1 must outline 8 individual GPU cores");
  assert.equal(m1Of(/Firestorm P-Core/i).length, 4, "Apple M1 must outline 4 individual Firestorm cores");
  assert.equal(m1Of(/Icestorm E-Core/i).length, 4, "Apple M1 must outline 4 individual Icestorm cores");
  assert.ok(minX(m1Of(/Icestorm E-Core/i)) > 0.45, "Apple M1 Icestorm cores sit right of the ANE, not in the bottom-left I/O block");
  assert.ok(m1Of(/LPDDR4X/i).some((r) => minX([r]) > 0.9), "Apple M1 LPDDR4X PHY must include the right die edge");
  const skx = shots.find((s) => s.slug === "intel_skylake_sp_xcc");
  assert.ok(skx && skx.dieWidthMm > skx.dieHeightMm && skx.dieAreaMm2 === 698, "Skylake-SP XCC must be full 28-core landscape die");
  assert.ok(Array.isArray(skx.regions) && skx.regions.length >= 7, "Skylake-SP XCC must have calibrated 28-core mesh floorplan regions");
  assert.match(siliconPagesJs, /function syncHiDpiCanvas/);
  assert.match(siliconPagesJs, /placedLabels/);
  // Confirm ALL visually rejected non-die-shots stay deleted
  for (const banned of [
    "nvidia_ad102_rtx4090.jpg",
    "intel_raptor_lake_13900k.jpg",
    "amd_epyc_7702_package.jpg",
    "kurnal_intel_panther_lake.webp",
    "commons_intel_pentium90.jpg",
    "commons_intel_conroe_l.jpg",
    "commons_intel_haswell_4c.jpg",
    "commons_amd_athlon64_venice.jpg",
    "commons_intel_4004.jpg",
    "commons_intel_pentium_pro.jpg",
    "commons_intel_coppermine_p3.jpg",
    "commons_intel_nehalem_w3520.jpg",
    "commons_mem_hbm2_vega64.jpg",
    "commons_mem_samsung_ddr.jpg",
    "commons_mem_gddr5_980ti.jpg",
    "commons_mem_ti_tms4116.jpg",
    "commons_mem_st_25p20_flash.jpg",
  ]) {
    assert.equal(existsSync(new URL(`assets/img/dieshots/${banned}`, docsRoot)), false, `rejected non-die-shot still present: ${banned}`);
  }
});

function polygonArea(pts) {
  let acc = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[(i + 1) % pts.length];
    acc += x1 * y2 - x2 * y1;
  }
  return Math.abs(acc) / 2;
}

function assertValidContour(b, ctxLabel) {
  assert.equal(b.shape, "polygon", `contour must be polygon-native (no default rect) in ${ctxLabel}`);
  assert.ok(Array.isArray(b.points) && b.points.length >= 3, `missing polygon points in ${ctxLabel}`);
  for (const pt of b.points) {
    assert.ok(
      Array.isArray(pt) && pt.length === 2 && pt[0] >= 0 && pt[0] <= 1.01 && pt[1] >= 0 && pt[1] <= 1.01,
      `out-of-bounds polygon vertex in ${ctxLabel}`,
    );
  }
  assert.ok(polygonArea(b.points) > 0.0001, `zero-area polygon in ${ctxLabel}`);
}

test("all 65 CPU variants have 3-boundary areas, SPEC 2006/2017/2026, E-Core Zen 4c/5c, and polygon contours", () => {
  const env = loadAppEnv();
  const cores = env.INSIGHTS_SILICON.cpuPpa;
  const shotSlugs = new Set([...env.INSIGHTS_SILICON.dieshots, ...env.INSIGHTS_SILICON.outlines].map((d) => d.slug));
  assert.equal(cores.length, 65);
  let nonRectCoreCount = 0;
  for (const c of cores) {
    assert.ok(c.area_only_l1_mm2 > 0, `invalid Only L1 for ${c.core_id}`);
    assert.ok(c.area_with_l2_mm2 >= c.area_only_l1_mm2, `With L2 < Only L1 for ${c.core_id}`);
    assert.ok(c.area_with_l3_mm2 >= c.area_with_l2_mm2, `With L3 < With L2 for ${c.core_id}`);
    // M6 has only SPECrate2026 results; the other suites must stay empty rather than be extrapolated.
    const unpublished = /^apple_m6_/.test(c.core_id);
    for (const k of ["specint2017_1t", "specfp2017_1t", "spec2006_int"]) {
      assert.ok(unpublished ? c[k] === null : c[k] > 0, `invalid ${k} for ${c.core_id}`);
    }
    assert.ok(c.spec2026_int > 0 && c.spec2026_fp > 0, `invalid SPEC 2026 scores for ${c.core_id}`);
    assert.ok(c.clock_ghz > 0 && c.core_power_w > 0 && c.node_logic_density > 0 && c.node_sram_density > 0, `invalid clock/power/density for ${c.core_id}`);
    assert.ok(c.arch_group && c.implementer && c.area_source && c.spec_source && c.process_link_query && c.nm_tier, `missing metadata for ${c.core_id}`);
    assert.ok(shotSlugs.has(c.die_shot_slug), `invalid CPU die_shot_slug ${c.die_shot_slug} for ${c.core_id}`);
    assert.ok(Array.isArray(c.bboxes) && c.bboxes.length >= 2, `missing bounding contours for ${c.core_id}`);
    assert.notEqual(c.core_type, "Dense", `Zen 4c/5c must not use Dense bucket (${c.core_id})`);
    if (c.bboxes.some((b) => Array.isArray(b.points) && b.points.length > 4)) {
      nonRectCoreCount += 1;
    }
    for (const b of c.bboxes) {
      assertValidContour(b, c.core_id);
    }
  }
  assert.ok(nonRectCoreCount >= 15, `expected >= 15 CPU rows with non-rectangular polygon contours, got ${nonRectCoreCount}`);
  for (const denseId of ["amd_zen4c_phoenix2", "amd_zen5c_h350", "amd_zen5c_hx370"]) {
    const row = cores.find((c) => c.core_id === denseId);
    assert.equal(row?.core_type, "E-Core", `${denseId} must be classified as E-Core`);
  }
  const c1uBest = cores.find((c) => c.arch_group === "ARM C1-Ultra" && c.is_best_for_arch);
  assert.equal(c1uBest?.core_id, "arm_c1u_xring_o3", "Xiaomi XRING O3 should lead ARM C1-Ultra");
  const x925Best = cores.find((c) => c.arch_group === "ARM Cortex-X925" && c.is_best_for_arch);
  assert.equal(x925Best?.core_id, "arm_x925_xring_o1_peak", "Xiaomi XRING O1 Peak should lead ARM Cortex-X925");
  const zen4c = cores.find((c) => c.core_id === "amd_zen4c_phoenix2");
  assert.ok(zen4c && /Bergamo/i.test(zen4c.area_source) && /Phoenix 2/i.test(zen4c.area_source), "AMD Zen 4c must explicitly cite Bergamo CCD + Phoenix 2 sources");
  const sevenNmNodes = new Set(cores.filter((c) => c.nm_tier === "7nm").map((c) => c.process_node));
  assert.ok(sevenNmNodes.has("Intel 7") && sevenNmNodes.has("TSMC N7"), "7nm tier must group Intel 7 and TSMC N7 together");
  const m6 = cores.find((c) => c.core_id === "apple_m6_s");
  assert.ok(m6 && m6.spec2026_int > 9.5, "Apple M6 S-Core exact SPECrate2026 score must be present");
  const x925Variants = cores.filter((c) => c.arch_group === "ARM Cortex-X925");
  assert.ok(x925Variants.length >= 4, "expected >= 4 ARM Cortex-X925 backend/cache variants");
  assert.equal(x925Variants.filter((c) => c.is_best_for_arch).length, 1, "exactly 1 best representative per arch_group");
  const zen5Variants = cores.filter((c) => c.arch_group === "AMD Zen 5");
  assert.ok(zen5Variants.length >= 3, "expected >= 3 AMD Zen 5 cache variants");
  // Verify Nemez horizontal-mirror placement on Kurnal Lunar Lake Compute Tile
  const lnlLionCpu = cores.find((c) => c.core_id === "intel_lion_258v");
  assert.ok(lnlLionCpu && Math.max(...lnlLionCpu.bboxes[0].points.map((p) => p[0])) < 0.20, "Kurnal LNL Compute Tile Lion Cove must be on LEFT (mirrored vs package)");
  assert.ok(lnlLionCpu.bboxes[0].points.length > 4 && polygonArea(lnlLionCpu.bboxes[0].points) < 0.85 * polygonArea(lnlLionCpu.bboxes[1].points), "Lion Cove Only L1 must step around both split L2 arrays");
  const lnlSkyCpu = cores.find((c) => c.core_id === "intel_skymont_258v_lpe");
  assert.ok(lnlSkyCpu && Math.min(...lnlSkyCpu.bboxes[0].points.map((p) => p[0])) > 0.28 && Math.max(...lnlSkyCpu.bboxes[0].points.map((p) => p[0])) < 0.48, "Kurnal LNL Compute Tile Skymont must be center-left");
  // Audit regression guards: GB10 A725 die link, XRING O3 C1-Prem orientation, 13900K Raptor Cove rectangular contours
  const gb10A725 = cores.find((c) => c.core_id === "arm_a725_gb10_16m");
  assert.equal(gb10A725?.die_shot_slug, "kurnal_nvidia_gb10", "GB10 A725 must point to kurnal_nvidia_gb10");
  const o3Prem = cores.find((c) => c.core_id === "arm_c1prem_xring_o3");
  assert.ok(
    o3Prem && Math.max(...o3Prem.bboxes[0].points.map((p) => p[1])) < Math.max(...o3Prem.bboxes[1].points.map((p) => p[1])),
    "XRING O3 C1-Prem Only L1 sits above 1MiB L2 (not vertically inverted)",
  );
  const rplP = cores.find((c) => c.core_id === "intel_raptor_13900k");
  assert.ok(rplP && rplP.bboxes[0].points.length > 4 && rplP.bboxes[1].points.length === 4, "13900K Raptor Cove: core outline steps around the inset L2, core + L2 is a rectangle");
  // M6 vs A20 Pro separation & clean A20 Pro ref contour (no overlap with E Core #4 / P-AMX above y=0.546)
  const m6s = cores.find((c) => c.core_id === "apple_m6_s");
  const m6p = cores.find((c) => c.core_id === "apple_m6_p");
  const outline = env.INSIGHTS_SILICON.outlines.find((o) => o.slug === "apple_m6_outline");
  assert.ok(outline.isDrawing && existsSync(new URL(`../docs/${outline.image}`, import.meta.url)), "M6 drawing must exist and be marked as a drawing");
  for (const m of [m6s, m6p]) {
    assert.equal(m.die_shot_slug, outline.slug, "M6 must be verified on the M6 drawing, not on another chip");
    assert.doesNotMatch(JSON.stringify([m.bboxes, m.verify_note_en]), /A20 Pro/);
    m.bboxes.forEach((b, i) => {
      const mm2 = polygonArea(b.points) * outline.dieAreaMm2;
      const want = [m.area_only_l1_mm2, m.area_with_l2_mm2][i];
      assert.ok(Math.abs(mm2 - want) < 0.02, `${m.core_id} contour ${i} is ${mm2.toFixed(2)} mm2, table says ${want}`);
    });
  }
  for (const c of cores) {
    assert.equal(c.is_exact_die, ["measured", "external"].includes(c.area_basis), `${c.core_id}: only this chip's own die may be called exact`);
  }
  // M6 areas come from outlines on SemiAnalysis' photo and must agree with the independent forum measurement
  assert.equal(m6s.area_basis, "external");
  assert.equal(m6p.area_basis, "external");
  assert.ok(Math.abs(m6s.area_only_l1_mm2 - 2.8) < 0.15, "M6 S-core without private L2 is about 2.8 mm2");
  assert.ok(Math.abs(m6p.area_only_l1_mm2 - 1.4) < 0.15, "M6 P-core is about 1.4 mm2");
  assert.match(m6s.area_source, /SemiAnalysis.*https:/);
});

test("scores marked as traced match the benchview snapshot, and unmatched rows do not claim benchview", () => {
  const snap = JSON.parse(readFileSync(new URL("../scripts/benchview_totals.json", import.meta.url), "utf8")).suites;
  const field = { int2017: "specint2017_1t", int2026: "spec2026_int", fp2026: "spec2026_fp" };
  for (const c of loadAppEnv().INSIGHTS_SILICON.cpuPpa) {
    assert.ok(Array.isArray(c.scores_traced), `missing scores_traced for ${c.core_id}`);
    for (const s of c.scores_traced) {
      assert.ok(
        Object.values(snap[s]).some(([total, mhz]) => Math.abs(total - c[field[s]]) < 0.0062 && Math.abs(mhz / 1000 - c.clock_ghz) < 0.0601),
        `${c.core_id} ${s} is not on benchview at this clock`,
      );
    }
    // A verified score states its compiler; an unverified one must not claim to know it.
    assert.equal(/^GCC 12 .*benchview entry: /.test(c.spec2017_env), c.scores_traced.includes("int2017"), `${c.core_id} spec2017_env`);
    assert.equal(/^LLVM 22 .*benchview entry: /.test(c.spec2026_env), c.scores_traced.includes("int2026"), `${c.core_id} spec2026_env`);
    if (!c.scores_traced.includes("int2026") && /benchview/i.test(c.spec2026_source)) {
      assert.match(c.spec2026_source, /^Not on benchview|386H|proxy/, `${c.core_id} claims a benchview score it does not have`);
    }
  }
});

test("shared L2 includes tags, chips without a CPU L3 do not claim one, and matrix units stay outside the core", () => {
  const { dieshots, cpuPpa } = loadAppEnv().INSIGHTS_SILICON;
  const shots = new Map(dieshots.map((s) => [s.slug, s]));
  const rows = cpuPpa.filter((c) => /^(apple|qc)_/.test(c.core_id));
  assert.equal(rows.length, 15);
  for (const c of rows) {
    assert.equal(c.area_with_l3_mm2, c.area_with_l2_mm2, `${c.core_id} has no CPU L3`);
    assert.match(c.cache_config, /no L3/);
    assert.equal(c.bboxes.length, 2, `${c.core_id} must not draw an L3 share`);
  }
  for (const [id, re] of [["apple_m2_p", /^P-Cluster L2/], ["apple_m3_p", /^P-Cluster L2/], ["apple_m5_s", /^P-Cluster L2/]]) {
    const c = cpuPpa.find((x) => x.core_id === id);
    const parts = shots.get(c.die_shot_slug).regions.filter((r) => re.test(r.label));
    assert.ok(parts.some((r) => /Tag/.test(r.label)), `${id} L2 tags must be traced`);
    const share = parts.reduce((a, r) => a + r.areaMm2, 0) / 4;
    assert.ok(Math.abs(c.area_with_l2_mm2 - c.area_only_l1_mm2 - share) < 0.02, `${id} L2 share must include tags`);
  }
  const m4 = cpuPpa.find((c) => c.core_id === "apple_m4_p");
  assert.ok(m4.matrix_block_mm2 > 2 && /not counted/.test(m4.notes_en));
});

test("Die Shots has compact multi-select sidebar + pan-default inspector with polygon trace, PPA & Silicon default to pan verifier (no default rect)", () => {
  const dieshotsHtml = readDoc("dieshots.html");
  assert.match(dieshotsHtml, /id="dieVendorSidebar"/);
  assert.match(dieshotsHtml, /id="dieNmTierChips"/);
  assert.match(dieshotsHtml, /class="vendor-sidebar"/);
  assert.match(dieshotsHtml, /class="active"\s+data-die-mode="pan"/);
  assert.match(dieshotsHtml, /data-die-mode="polygon"/);
  assert.doesNotMatch(dieshotsHtml, /data-die-mode="measure"/);
  assert.match(dieshotsHtml, /id="dieOverlayToggle"\s+type="checkbox"\s*\/>/, "Die Shot Inspector Floorplan Overlay must be OFF by default");
  assert.match(siliconPagesJs, /dieState\.showOverlay\s*=\s*false;/);
  assert.match(siliconPagesJs, /dieState\.mode\s*=\s*"pan";/);
  assert.match(siliconPagesJs, /bboxState\.mode\s*=\s*"pan";/);
  assert.match(siliconPagesJs, /VENDOR_LOGOS/);
  assert.match(siliconPagesJs, /dieMoreVendorsBtn/);
  assert.match(siliconPagesJs, /function polygonAreaNorm/);
  const ppaHtml = readDoc("ppa.html");
  assert.match(ppaHtml, /class="ppa-layout"/);
  assert.match(ppaHtml, /class="ppa-sidebar"/);
  assert.match(ppaHtml, /id="ppaNmTierChips"/);
  assert.match(ppaHtml, /id="ppaExactNodeChips"/);
  assert.match(ppaHtml, /id="ppaFoundryChips"/);
  assert.match(ppaHtml, /id="ppaTypeChips"/);
  assert.match(ppaHtml, /id="ppaVendorPills"/);
  assert.match(ppaHtml, /id="ppaHoverBar"/);
  assert.match(ppaHtml, /id="bboxVerifierModal"/);
  assert.match(ppaHtml, /class="active"\s+data-bbox-mode="pan"/);
  assert.match(ppaHtml, /data-bbox-mode="polygon"/);
  assert.doesNotMatch(ppaHtml, /data-bbox-mode="measure"/);
  assert.doesNotMatch(ppaHtml, /id="ppaTooltip"/);
  assert.match(ppaHtml, /data-ppa-suite="spec2006"/);
  assert.match(ppaHtml, /data-ppa-suite="spec2017"/);
  assert.match(ppaHtml, /data-ppa-suite="spec2026"/);
  assert.match(ppaHtml, /data-ppa-norm="isoPpa"/);
  const siliconHtml = readDoc("silicon.html");
  assert.match(siliconHtml, /id="bboxVerifierModal"/);
  assert.match(siliconHtml, /id="bboxVerifierCanvas"/);
  assert.match(siliconHtml, /class="active"\s+data-bbox-mode="pan"/);
  assert.match(siliconHtml, /data-bbox-mode="polygon"/);
  assert.doesNotMatch(siliconHtml, /data-bbox-mode="measure"/);
  // Verify Pass-2 edge alignment & separated cache coverage
  const siliconData = loadAppEnv().INSIGHTS_SILICON;
  const arrow = siliconData.dieshots.find((d) => d.slug === "intel_arrow_lake");
  const arrowCompute = arrow?.regions?.find((r) => /Compute Tile/i.test(r.label));
  assert.ok(arrowCompute && Math.min(...arrowCompute.points.map((p) => p[0])) <= 0.196, "Arrow Lake Compute Tile left edge must sit flush on silicon border (x <= 0.196)");
  const skx = siliconData.dieshots.find((d) => d.slug === "intel_skylake_sp_xcc");
  assert.ok(skx?.regions?.some((r) => r.type === "cache"), "Skylake-SP XCC must separate representative L3/CHA cache");
  const arlComp = siliconData.dieshots.find((d) => d.slug === "kurnal_intel_arrow_compute");
  assert.ok((arlComp?.regions?.filter((r) => r.type === "cache")?.length || 0) >= 3, "Arrow Lake Compute Tile must separate Lion Cove split L2, Skymont L2, and 36MB L3");
  const cacheSplitDies = siliconData.dieshots.filter((d) => (d.regions || []).some((r) => r.type === "cache")).length;
  assert.ok(cacheSplitDies >= 150, `Expected >= 150 dies with separated cache regions, got ${cacheSplitDies}`);
  assert.match(appJs, /function applyNodeQueryToDensity/);
  assert.match(appJs, /function applyNodeQueryToRanking/);
  assert.match(logicFoldingHtml, /data-lf-view="stack3d"/);
  assert.match(logicFoldingHtml, /data-lf-view="composite"/);
  assert.match(logicFoldingHtml, /id="lfTiltSlider"/);
  assert.match(appJs, /function drawLogicFoldingCompositeView/);
});

test("published contours match scripts/annotations and lie inside a calibrated die outline", () => {
  const untraced = [];
  const { dieshots, cpuPpa, siliconIp } = loadAppEnv().INSIGHTS_SILICON;
  const annotationsRoot = new URL("../scripts/annotations/", import.meta.url);
  const read = (name) => JSON.parse(readFileSync(new URL(name, annotationsRoot), "utf8"));
  const near = (points, px, [w, h], label) => {
    assert.equal(points.length, px.length, `vertex count drifted for ${label}`);
    points.forEach(([x, y], i) => {
      assert.ok(Math.abs(x * w - px[i][0]) < 0.1 && Math.abs(y * h - px[i][1]) < 0.1, `stale contour ${label}: run scripts/apply_annotations.py`);
    });
  };
  for (const shot of dieshots) {
    const ann = read(`${shot.slug}.json`);
    const [x0, y0, x1, y1] = shot.dieBox;
    assert.ok(x0 >= 0 && y0 >= 0 && x1 <= 1 && y1 <= 1 && x1 - x0 > 0.5 && y1 - y0 > 0.5, `bad dieBox for ${shot.slug}`);
    assert.equal(shot.regions.length, ann.regions.length, `region count drifted for ${shot.slug}`);
    if (shot.regions.length === 0) { untraced.push(shot.slug); continue; }
    assert.ok(shot.regions.length >= 3, `too few regions on ${shot.slug}`);
    shot.regions.forEach((r, i) => {
      near(r.points, ann.regions[i].points, shot.imageSize, `${shot.slug}:${r.label}`);
      assert.ok(["cpu", "ecore", "gpu", "npu", "cache", "mem", "io", "other"].includes(r.type), `bad type on ${shot.slug}:${r.label}`);
      if (Number.isFinite(shot.dieAreaMm2)) {
        const expected = (polygonArea(r.points) / ((x1 - x0) * (y1 - y0))) * shot.dieAreaMm2;
        assert.ok(Math.abs(expected - r.areaMm2) < 0.02 + expected * 0.002, `area not derived from contour on ${shot.slug}:${r.label}`);
      }
    });
  }
  assert.deepEqual(untraced, [], "every die shot needs a traced floorplan");
  const aliases = read("shared/contour_aliases.json");
  for (const [kind, rows, id] of [["cpu", cpuPpa, "core_id"], ["ip", siliconIp, "id"]]) {
    for (const row of rows) {
      if (row.area_basis === "external") continue; // drawn from annotations/external, checked in the M6 test
      const key = `${kind}:${row[id]}`;
      const ann = read(`${row.die_shot_slug}.json`);
      const source = ann.contours[aliases[key] || key];
      assert.equal(row.bboxes.length, source.length, `contour count drifted for ${key}`);
      row.bboxes.forEach((b, i) => near(b.points, source[i].points, ann.imageSize, `${key}[${i}]`));
    }
  }
});

test("all 35 GPU and Silicon IP measurements have calibrated polygon/rect contours on existing local die shots", () => {
  const env = loadAppEnv();
  const ips = env.INSIGHTS_SILICON.siliconIp;
  const shotSlugs = new Set(env.INSIGHTS_SILICON.dieshots.map((d) => d.slug));
  assert.equal(ips.length, 35);
  const cats = new Set(ips.map((i) => i.category));
  for (const required of ["gpu_unit", "ai_npu", "pcie_phy", "memory_phy", "d2d_phy"]) {
    assert.ok(cats.has(required), `missing silicon IP category ${required}`);
  }
  for (const ip of ips) {
    assert.ok(shotSlugs.has(ip.die_shot_slug), `invalid IP die_shot_slug ${ip.die_shot_slug} for ${ip.id}`);
    assert.ok(Array.isArray(ip.bboxes) && ip.bboxes.length >= 1, `missing bounding contour for IP ${ip.id}`);
    for (const b of ip.bboxes) {
      assertValidContour(b, ip.id);
    }
  }
  for (const polyIpId of ["mem_adl_ddr5", "npu_lnl_npu4", "pcie_raphael_gen5", "mem_raphael_ddr5", "mem_matisse_ddr4"]) {
    const ip = ips.find((i) => i.id === polyIpId);
    assert.ok(
      ip && ip.bboxes.some((b) => Array.isArray(b.points) && b.points.length > 4),
      `${polyIpId} must use a true non-rectangular polygon contour (> 4 vertices)`,
    );
  }
  // GDDR PHYs sit in four straight strips; no bridge is drawn across the gaps between them.
  for (const id of ["mem_ad102_g6x", "mem_gb202_g7"]) assert.equal(ips.find((i) => i.id === id).bboxes.length, 4, id);
  const lnlNpuIp = ips.find((i) => i.id === "npu_lnl_npu4");
  assert.ok(lnlNpuIp && Math.min(...lnlNpuIp.bboxes[0].points.map((p) => p[0])) > 0.45, "Kurnal LNL Compute Tile NPU 4 must be center-right-bottom");
  const hbm3 = ips.find((i) => i.id === "mem_gh100_hbm3");
  const ddr5 = ips.find((i) => i.id === "mem_genoa_ddr5");
  assert.ok(hbm3 && ddr5 && ddr5.normalized_metric / hbm3.normalized_metric > 9, "HBM3 should be ~10x denser per bit than DDR5");
});

test("all 15 bilingual technical articles (incl. 6 single-chip teardowns) have valid cover/figure images and EN/ZH content", () => {
  const env = loadAppEnv();
  const articles = env.INSIGHTS_ARTICLES;
  assert.equal(articles.length, 15);
  const chipEssays = articles.filter((a) => a.category === "chip");
  assert.equal(chipEssays.length, 6, "expected 6 single-chip deep-dive essays");
  for (const a of articles) {
    assert.ok(a.titleEn && a.titleZh && a.excerptEn && a.excerptZh);
    assert.ok(existsSync(new URL(a.coverImage, docsRoot)), `missing cover image: ${a.coverImage}`);
    assert.ok(a.sections.length >= 3, `article too short: ${a.slug}`);
    for (const s of a.sections) {
      assert.ok(s.headingEn && s.headingZh && s.paragraphsEn.length > 0 && s.paragraphsZh.length > 0);
      if (s.figure) {
        assert.ok(existsSync(new URL(s.figure.image, docsRoot)), `missing figure image: ${s.figure.image}`);
      }
    }
  }
});

test("zero em-dashes or en-dashes across all HTML, CSS, and JS files (typography polish)", () => {
  const files = [
    ...HTML_PAGES.map((p) => [p, readDoc(p)]),
    ["styles.css", stylesCss],
    ["app.js", appJs],
    ["silicon-pages.js", siliconPagesJs],
    ["silicon-data.js", siliconDataJs],
    ["articles-data.js", articlesDataJs],
  ];
  for (const [name, content] of files) {
    assert.equal(/[\u2014\u2013]/.test(content), false, `Found em-dash or en-dash in ${name}`);
  }
});

test("all 10 HTML pages maintain consistent topbar, theme toggle, language switch, and <= 1 eyebrow", () => {
  for (const page of HTML_PAGES) {
    const html = readDoc(page);
    assert.match(html, /data-theme-toggle/, `${page} missing theme toggle`);
    assert.match(html, /data-lang="en"/, `${page} missing EN toggle`);
    assert.match(html, /data-lang="zh"/, `${page} missing ZH toggle`);
    assert.match(html, /href="dieshots\.html"/, `${page} missing dieshots nav link`);
    assert.match(html, /href="ppa\.html"/, `${page} missing ppa nav link`);
    assert.match(html, /href="silicon\.html"/, `${page} missing silicon nav link`);
    assert.match(html, /href="articles\.html"/, `${page} missing articles nav link`);
    const eyebrows = html.match(/class="eyebrow"/g) || [];
    assert.ok(eyebrows.length <= 1, `${page} has ${eyebrows.length} eyebrows (limit 1)`);
  }
});

test("index, reports, ranking, density, yield, and LogicFolding pages retain required controls", () => {
  assert.match(indexHtml, /data-download="compare"/);
  assert.match(indexHtml, /data-download="quality"/);
  assert.match(reportsHtml, /data-report-release-notes/);
  assert.match(reportsHtml, /data-github-home/);
  assert.match(reportsHtml, /data-download="compare"/);
  assert.match(reportsHtml, /data-download="sources"/);
  assert.match(reportsHtml, /data-download="cpuPpa"/);
  assert.match(reportsHtml, /data-download="dieshots"/);
  assert.match(rankingHtml, /id="processDetailModal"/);
  assert.match(rankingHtml, /id="rankingSearch"/);
  assert.match(densityHtml, /id="sramEfficiency"/);
  assert.match(densityHtml, /id="calcSramMacro"/);
  assert.match(yieldHtml, /href="logicfolding-yield\.html"/);
  assert.match(yieldHtml, /logicFoldingCta/);
  assert.match(yieldHtml, /class="page-section reticle-section"/);
  assert.match(yieldHtml, /class="panel reticle-results standalone-reticle"/);
  assert.match(yieldHtml, /id="standardReticleCanvas"/);
  assert.match(logicFoldingHtml, /id="logicFoldingForm"/);
  assert.match(logicFoldingHtml, /id="layerCount"[^>]+value="2"/);
  assert.match(logicFoldingHtml, /id="logicLayerControls"/);
  assert.match(logicFoldingHtml, /id="bondingControls"/);
  assert.match(logicFoldingHtml, /id="logicWaferStackCanvas"/);
  assert.match(logicFoldingHtml, /id="logicReticleCanvas"/);
});

/* Preserved Yield, Reticle, and LogicFolding Mathematical & Canvas Regression Tests */
test("yield helper API is exposed for calculation tests", () => {
  const helpers = loadAppEnv().InsightsLakeYield;
  assert.equal(typeof helpers.calculateYield, "function");
  assert.equal(typeof helpers.calculateLogicFoldingYield, "function");
  assert.equal(typeof helpers.calculateReticlePacking, "function");
  assert.equal(typeof helpers.calculateReticleShotGrid, "function");
  assert.equal(typeof helpers.calculateReticleRenderLayout, "function");
  assert.equal(typeof helpers.calculateLogicFoldingStackLayout, "function");
  assert.equal(typeof helpers.projectWaferPoint, "function");
});

test("LogicFolding stack yield multiplies layer yields and bonding interfaces", () => {
  const helpers = loadAppEnv().InsightsLakeYield;
  const actual = helpers.calculateLogicFoldingYield({
    layerYields: [0.9, 0.8, 0.7, 0.6],
    bondingYields: [0.99, 0.98, 0.97],
  });
  const expected = 0.9 * 0.8 * 0.7 * 0.6 * 0.99 * 0.98 * 0.97;
  assert.equal(Number(actual.toFixed(8)), Number(expected.toFixed(8)));
});

test("reticle packing uses physical die and scribe dimensions and auto-rotates", () => {
  const helpers = loadAppEnv().InsightsLakeYield;
  const wide = helpers.calculateReticlePacking({
    dieWidth: 12,
    dieHeight: 8,
    scribeX: 0.2,
    scribeY: 0.2,
    reticleWidth: 26,
    reticleHeight: 33,
    halfField: false,
  });
  const tall = helpers.calculateReticlePacking({
    dieWidth: 8,
    dieHeight: 12,
    scribeX: 0.2,
    scribeY: 0.2,
    reticleWidth: 26,
    reticleHeight: 33,
    halfField: false,
  });
  assert.equal(wide.columns, 2);
  assert.equal(wide.rows, 4);
  assert.equal(wide.diePerReticle, 8);
  assert.equal(tall.diePerReticle, wide.diePerReticle);
  assert.equal(tall.rotated, true);
  assert.equal(wide.rotated, false);
});

test("half-field exposure halves the longer reticle side", () => {
  const helpers = loadAppEnv().InsightsLakeYield;
  const portrait = helpers.calculateReticlePacking({
    dieWidth: 8,
    dieHeight: 8,
    scribeX: 0.2,
    scribeY: 0.2,
    reticleWidth: 26,
    reticleHeight: 33,
    halfField: true,
  });
  assert.equal(portrait.usableWidth, 26);
  assert.equal(portrait.usableHeight, 16.5);
  assert.equal(portrait.columns, 3);
  assert.equal(portrait.rows, 2);
});

test("wafer edge, no-print, and LogicFolding canvas constants are preserved", () => {
  assert.match(appJs, /const WAFER_EDGE_FILL = "rgba\(230, 178, 84, 0\.50\)"/);
  assert.match(appJs, /const WAFER_NO_PRINT_FILL = "rgba\(112, 132, 149, 0\.36\)"/);
  assert.match(appJs, /const WAFER_DIE_STROKE = "rgba\(4, 10, 15, 0\.76\)"/);
  assert.match(appJs, /const LOGICFOLDING_MAX_RENDERED_FULL_DIES = 2500/);
  assert.match(appJs, /const LOGICFOLDING_LAYER_ALPHA = 0\.78/);
  assert.match(appJs, /const CANVAS_TEXT_FILL = "rgba\(244, 248, 251, 0\.9\)"/);
});

test("reticle no-print dies are classified at whole-shot exposure granularity", () => {
  const helpers = loadAppEnv().InsightsLakeYield;
  const packing = helpers.calculateReticlePacking({
    dieWidth: 10,
    dieHeight: 10,
    scribeX: 0.2,
    scribeY: 0.2,
    reticleWidth: 26,
    reticleHeight: 33,
    halfField: false,
  });
  const substrate = helpers.generateSubstrateDies({
    dieWidth: 10,
    dieHeight: 10,
    waferDiameter: 300,
    edgeLoss: 3,
    notchKeepOut: 5,
    reticlePacking: packing,
  });
  const shotKey = (die) => `${die.shot.row}:${die.shot.col}`;
  const exposedShots = new Set([...substrate.fullDies, ...substrate.partialDies].map(shotKey));
  const noPrintShots = new Set(substrate.excludedDies.map(shotKey));
  assert.ok(noPrintShots.size > 0);
  for (const key of noPrintShots) {
    assert.equal(exposedShots.has(key), false);
  }
});

test("LogicFolding projection rotates around screen y axis and keeps stack separation", () => {
  const helpers = loadAppEnv().InsightsLakeYield;
  const layout = helpers.calculateLogicFoldingStackLayout({
    width: 1100,
    height: 660,
    waferDiameter: 300,
    layerCount: 2,
  });
  assert.equal(layout.layers, 2);
  assert.ok(layout.spacing > layout.radius * 2.25);
  assert.equal(layout.rotationAxis, "y");
  const near = helpers.projectWaferPoint(layout.radius * 0.72, 60, layout);
  const far = helpers.projectWaferPoint(-layout.radius * 0.72, 60, layout);
  assert.ok(near.depthScale > far.depthScale);
});

test("CPU PPA and silicon IP areas are derived from the published contours", () => {
  const { dieshots, cpuPpa, siliconIp } = loadAppEnv().INSIGHTS_SILICON;
  const shots = new Map(dieshots.map((s) => [s.slug, s]));
  const mm2 = (row, box) => {
    const s = shots.get(row.die_shot_slug);
    const [x0, y0, x1, y1] = s.dieBox;
    return (polygonArea(box.points) / ((x1 - x0) * (y1 - y0))) * s.dieAreaMm2;
  };
  const near = (a, b, what) => assert.ok(Math.abs(a - b) <= 0.02 + b * 0.003, `${what}: table ${a} vs contour ${b.toFixed(2)}`);
  let measured = 0;
  for (const c of cpuPpa) {
    assert.ok(["measured", "sibling", "external", "estimate"].includes(c.area_basis), `area_basis missing for ${c.core_id}`);
    if (c.area_basis === "estimate" || c.area_basis === "external") continue;
    near(c.area_only_l1_mm2, mm2(c, c.bboxes[0]), `${c.core_id} Only L1`);
    if (c.core_id === "intel_gracemont_13900k") {
      const cluster = shots.get(c.die_shot_slug).regions.find((r) => r.label.startsWith("Gracemont E-Cluster 0"));
      near(c.area_with_l2_mm2, cluster.areaMm2 / 4, "Gracemont With L2 is a quarter of its cluster");
    } else if (c.area_basis === "measured") near(c.area_with_l2_mm2, mm2(c, c.bboxes[1]), `${c.core_id} With L2`);
    measured += 1;
  }
  assert.ok(measured >= 55, `expected most CPU rows to be measured, got ${measured}`);
  for (const r of siliconIp.filter((x) => x.contour_units)) {
    near(r.area_mm2, r.bboxes.reduce((sum, b) => sum + mm2(r, b), 0) / r.contour_units, r.id);
  }
  // Die sizes published by the photographer; the earlier values were pre-launch rumours or guesses.
  for (const [slug, area] of [["kurnal_mtk_d9400", 126.3], ["kurnal_nvidia_gb10", 381.5], ["kurnal_nvidia_thor", 402.2], ["kurnal_google_tensor_g4", 136.2]]) {
    assert.equal(shots.get(slug).dieAreaMm2, area, slug);
  }
});
