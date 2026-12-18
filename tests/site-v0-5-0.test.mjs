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

test("all 82 visually audited multi-source die shots exist locally with mandatory creator & source URL", () => {
  const env = loadAppEnv();
  const shots = env.INSIGHTS_SILICON.dieshots;
  assert.equal(shots.length, 82);
  const slugs = new Set();
  const groups = new Map();
  const creators = new Set();
  for (const shot of shots) {
    assert.ok(shot.slug && !slugs.has(shot.slug), `duplicate or empty slug: ${shot.slug}`);
    slugs.add(shot.slug);
    assert.ok(shot.artist && shot.artist.trim().length > 2, `missing artist for ${shot.slug}`);
    assert.ok(shot.license && shot.license.trim().length > 2, `missing license/terms for ${shot.slug}`);
    assert.ok(shot.sourceUrl && shot.sourceUrl.startsWith("https://"), `missing sourceUrl for ${shot.slug}`);
    const imgPath = new URL(shot.image, docsRoot);
    assert.ok(existsSync(imgPath), `missing image file on disk: ${shot.image}`);
    assert.ok(statSync(imgPath).size > 8000, `suspiciously tiny image: ${shot.image}`);
    creators.add(shot.artistGroup || shot.artist);
    if (shot.chipGroup) groups.set(shot.chipGroup, (groups.get(shot.chipGroup) || 0) + 1);
  }
  assert.ok(creators.size >= 8, `expected >= 8 distinct die-shot sources, got ${creators.size}`);
  const multiSourceChips = [...groups.values()].filter((n) => n >= 2).length;
  assert.ok(multiSourceChips >= 8, `expected >= 8 multi-source same-chip groups, got ${multiSourceChips}`);
  // Confirm previously audited non-die-shots stay deleted
  for (const banned of ["nvidia_ad102_rtx4090.jpg", "intel_raptor_lake_13900k.jpg", "amd_epyc_7702_package.jpg", "kurnal_intel_panther_lake.webp"]) {
    assert.equal(existsSync(new URL(`assets/img/dieshots/${banned}`, docsRoot)), false, `rejected non-die-shot still present: ${banned}`);
  }
});

test("all 54 CPU backend & cache variants have valid 3-boundary areas and Best-per-Arch flags", () => {
  const env = loadAppEnv();
  const cores = env.INSIGHTS_SILICON.cpuPpa;
  assert.equal(cores.length, 54);
  for (const c of cores) {
    assert.ok(c.area_only_l1_mm2 > 0, `invalid Only L1 for ${c.core_id}`);
    assert.ok(c.area_with_l2_mm2 >= c.area_only_l1_mm2, `With L2 < Only L1 for ${c.core_id}`);
    assert.ok(c.area_with_l3_mm2 >= c.area_with_l2_mm2, `With L3 < With L2 for ${c.core_id}`);
    assert.ok(c.specint2017_1t > 0 && c.specfp2017_1t > 0, `invalid SPEC scores for ${c.core_id}`);
    assert.ok(c.clock_ghz > 0 && c.core_power_w > 0 && c.node_logic_density > 0, `invalid clock/power/density for ${c.core_id}`);
    assert.ok(c.arch_group && c.implementer && c.area_source && c.spec_source, `missing metadata for ${c.core_id}`);
  }
  const x925Variants = cores.filter((c) => c.arch_group === "ARM Cortex-X925");
  assert.ok(x925Variants.length >= 3, "expected >= 3 ARM Cortex-X925 backend/cache variants (O1, GB10 8M/16M, D9400)");
  assert.equal(x925Variants.filter((c) => c.is_best_for_arch).length, 1, "exactly 1 best representative per arch_group");
  const zen5Variants = cores.filter((c) => c.arch_group === "AMD Zen 5");
  assert.ok(zen5Variants.length >= 3, "expected >= 3 AMD Zen 5 cache variants");
});

test("PPA uses zero-occlusion hover bar and LogicFolding exposes upgraded 3D controls", () => {
  const ppaHtml = readDoc("ppa.html");
  assert.match(ppaHtml, /id="ppaHoverBar"/);
  assert.doesNotMatch(ppaHtml, /id="ppaTooltip"/);
  assert.match(ppaHtml, /data-ppa-scope="bestArch"/);
  assert.match(ppaHtml, /data-ppa-scope="bestVendor"/);
  assert.match(ppaHtml, /data-ppa-scope="all"/);
  assert.match(logicFoldingHtml, /data-lf-view="stack3d"/);
  assert.match(logicFoldingHtml, /data-lf-view="composite"/);
  assert.match(logicFoldingHtml, /id="lfTiltSlider"/);
  assert.match(appJs, /function drawLogicFoldingCompositeView/);
});

test("all 35 GPU and Silicon IP measurements cover GPU, AI/NPU, PCIe, Memory PHY, and D2D categories", () => {
  const env = loadAppEnv();
  const ips = env.INSIGHTS_SILICON.siliconIp;
  assert.equal(ips.length, 35);
  const cats = new Set(ips.map((i) => i.category));
  for (const required of ["gpu_unit", "ai_npu", "pcie_phy", "memory_phy", "d2d_phy"]) {
    assert.ok(cats.has(required), `missing silicon IP category ${required}`);
  }
  const hbm3 = ips.find((i) => i.id === "mem_gh100_hbm3");
  const ddr5 = ips.find((i) => i.id === "mem_genoa_ddr5");
  assert.ok(hbm3 && ddr5 && ddr5.normalized_metric / hbm3.normalized_metric > 9, "HBM3 should be ~10x denser per bit than DDR5");
});

test("all 5 bilingual technical articles have valid cover/figure images and EN/ZH content", () => {
  const env = loadAppEnv();
  const articles = env.INSIGHTS_ARTICLES;
  assert.equal(articles.length, 5);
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
