"""Build InsightsLake v0.5.1 silicon datasets:
- 82 visually-audited top-down die shots from 10 sources (with chipGroup multi-source linking)
- 49 CPU single-core PPA implementations across 27 microarchitectures (all backend & cache configs)
- 35 GPU compute unit, AI NPU, PCIe 4.0/5.0, DDR/LPDDR/GDDR/HBM3, and D2D IP measurements
"""
import csv
import json
import shutil
import sys
from pathlib import Path
from batch3_audited_data import (
    BATCH3_DIESHOTS,
    BATCH3_NEW_CPU_PPA,
    BATCH3_REJECTED,
    EXISTING_PPA_SPEC_UPGRADES,
    NODE_META_MAP,
)
from batch4_audited_and_boxes import (
    AMD_SOURCE_CLARIFICATIONS,
    BATCH4_DIESHOTS,
    BATCH4_REJECTED,
    CPU_ARCH_BOXES,
    SILICON_IP_BOXES,
    classify_nm_tier,
)

if "--overwrite" not in sys.argv:
    sys.exit(
        "This is the original v0.5 seed build. It rewrites the published datasets of the repo named in ROOT, wherever "
        "it is run from, and drops every later fix to names, captions and sources.\n"
        "To republish contours and areas run: python scripts/apply_annotations.py\n"
        "To rebuild from the seed anyway, pass --overwrite."
    )

ROOT = Path(r"D:\Project\Web\InsightsLake")
IMG_DIR = ROOT / "docs" / "assets" / "img" / "dieshots"
DATA_DIR = ROOT / "docs" / "assets" / "data"
JS_OUT = ROOT / "docs" / "assets" / "js" / "silicon-data.js"
SCRATCH = Path(r"C:\Users\TabYe\.gemini\antigravity\brain\9463c5a1-693b-42f1-bb34-f0e1663c63e7\scratch")
STAGING = SCRATCH / "new_dieshots_staging"

# 1. Remove the 11 visually-rejected non-die-shot / oblique / backside / collage files from docs/
REJECTED_OLD_FILES = [
    "amd_epyc_7702_package.jpg",
    "amd_epyc_rome_iod.jpg",
    "amd_hbm2_logic_die.jpg",
    "amd_vega10_hbm2_interposer.jpg",
    "amd_zen5_9600x_ccd_topmetal.jpg",
    "amd_zen5_granite_ridge.jpg",
    "intel_raptor_lake_13900k.jpg",
    "nvidia_ad102_rtx4090.jpg",
    "nvidia_ga102_rtx3090_ir.jpg",
    "nvidia_gp100_cowos_interposer.jpg",
    "nvidia_gp100_tesla_p100_swir.jpg",
]
for fname in REJECTED_OLD_FILES:
    fp = IMG_DIR / fname
    if fp.exists():
        fp.unlink()

# Copy 61 visually-audited new images from staging into docs/assets/img/dieshots/
# (Explicitly excluding kurnal_intel_panther_lake.webp which failed visual audit as a diagram)
staging_manifest = json.loads((SCRATCH / "new_staging_manifest.json").read_text(encoding="utf-8"))
staging_by_slug = {item["slug"]: item for item in staging_manifest if item["slug"] != "kurnal_intel_panther_lake"}
for slug, item in staging_by_slug.items():
    src = Path(item["file"])
    if src.exists():
        shutil.copy2(src, IMG_DIR / src.name)

# Copy 92 visually-audited Batch 3 images (explicitly skipping 3 rejected Commons files)
batch3_manifest = json.loads((SCRATCH / "batch3_manifest.json").read_text(encoding="utf-8"))
batch3_by_slug = {item["slug"]: item for item in batch3_manifest if item["slug"] not in BATCH3_REJECTED}
for slug, item in batch3_by_slug.items():
    src = Path(item["file"])
    if src.exists():
        shutil.copy2(src, IMG_DIR / src.name)

# Copy 40 visually-audited Batch 4 images (explicitly skipping 10 rejected files)
batch4_manifest = json.loads((SCRATCH / "batch4_manifest.json").read_text(encoding="utf-8"))
batch4_by_slug = {item["slug"]: item for item in batch4_manifest if item["slug"] not in BATCH4_REJECTED}
for slug, item in batch4_by_slug.items():
    src = Path(item["file"])
    if src.exists():
        shutil.copy2(src, IMG_DIR / src.name)

def batch4_meta(slug):
    s = batch4_by_slug[slug]
    art = s["artist"]
    low = art.lower()
    if "kurnal" in low:
        ag, art_clean, plat = "Kurnal", "Kurnal (Kurnal Insights)", "Kurnal Insights"
    elif "mcmaster" in low or "siliconpr0n" in low:
        ag, art_clean, plat = "Siliconpr0n (John McMaster)", "John McMaster (Siliconpr0n)", "Wikimedia Commons"
    elif "zepto" in low or "svarichevsky" in low:
        ag, art_clean, plat = "ZeptoBars", "Mikhail Svarichevsky (ZeptoBars)", "Wikimedia Commons"
    elif "fritz" in low:
        ag, art_clean, plat = "Fritzchens Fritz", "Fritzchens Fritz", "Wikimedia Commons"
    elif "rautakorpi" in low:
        ag, art_clean, plat = "Pauli Rautakorpi", "Pauli Rautakorpi", "Wikimedia Commons"
    elif "epop" in low:
        ag, art_clean, plat = "Epop", "Epop", "Wikimedia Commons"
    elif "cole8888" in low or "cole l" in low:
        ag, art_clean, plat = "cole8888", "cole8888", "Wikimedia Commons"
    elif "der messer" in low or "amd_phenom" in low:
        ag, art_clean, plat = "Wikimedia Commons", "AMD / Der Messer (Wikimedia Commons)", "Wikimedia Commons"
    else:
        ag, art_clean, plat = "Wikimedia Commons", art, "Wikimedia Commons"
    return art_clean, ag, s["license"], plat, s["source_url"]

def batch3_meta(slug):
    s = batch3_by_slug[slug]
    art = s["artist"]
    if "kurnal" in art.lower():
        ag, art_clean, plat = "Kurnal", "Kurnal (Kurnal Insights)", "Kurnal Insights"
    elif "rautakorpi" in art.lower():
        ag, art_clean, plat = "Pauli Rautakorpi", "Pauli Rautakorpi", "Wikimedia Commons"
    elif "lhf" in art.lower():
        ag, art_clean, plat = "Wikimedia Commons", "lhf (Wikimedia Commons)", "Wikimedia Commons"
    else:
        ag, art_clean, plat = art, art, "Wikimedia Commons"
    return art_clean, ag, s["license"], plat, s["source_url"]

orig_manifest = json.loads((SCRATCH / "dieshots_downloaded.json").read_text(encoding="utf-8"))
orig_by_slug = {item["slug"]: item for item in orig_manifest}

# Helper to create clean die shot metadata
def mk_shot(
    slug, filename, name, nameZh, vendor, category, arch, node, year,
    area=None, w=None, h=None, tr=None, shotType="Polysilicon",
    chipGroup="", artist="", artistGroup="", lic="", platform="", sourceUrl="",
    summaryEn="", summaryZh="", regions=None, featured=False
):
    fp = IMG_DIR / filename
    assert fp.exists(), f"Missing audited die shot image: {fp}"
    return {
        "slug": slug,
        "chipGroup": chipGroup,
        "name": name,
        "nameZh": nameZh,
        "vendor": vendor,
        "category": category,
        "architecture": arch,
        "processNode": node,
        "nmTier": classify_nm_tier(node),
        "year": year,
        "dieAreaMm2": area,
        "dieWidthMm": w,
        "dieHeightMm": h,
        "transistorsB": tr,
        "shotType": shotType,
        "featured": featured,
        "summaryEn": summaryEn,
        "summaryZh": summaryZh,
        "regions": regions or [],
        "image": f"assets/img/dieshots/{filename}",
        "bytes": fp.stat().st_size,
        "artist": artist,
        "artistGroup": artistGroup or artist,
        "license": lic,
        "sourcePlatform": platform,
        "sourceUrl": sourceUrl,
    }

def orig_meta(slug):
    o = orig_by_slug[slug]
    return o["artist"], o["license"], o["source_platform"], o["source_url"]

def stage_meta(slug):
    s = staging_by_slug[slug]
    art = s["artist"]
    if "fritz" in art.lower():
        ag = "Fritzchens Fritz"
        art_clean = "Fritzchens Fritz"
    elif "kurnal" in art.lower():
        ag = "Kurnal"
        art_clean = "Kurnal (Kurnal Insights)"
    elif "svarichevsky" in art.lower() or "zepto" in art.lower():
        ag = "ZeptoBars"
        art_clean = "Mikhail Svarichevsky (ZeptoBars)"
    elif "mcmaster" in art.lower():
        ag = "Siliconpr0n (John McMaster)"
        art_clean = "John McMaster (Siliconpr0n)"
    elif "rautakorpi" in art.lower():
        ag = "Pauli Rautakorpi"
        art_clean = "Pauli Rautakorpi"
    elif "martijn" in art.lower():
        ag = "Martijn Boer"
        art_clean = "Martijn Boer"
    elif "goodspeed" in art.lower():
        ag = "Travis Goodspeed"
        art_clean = "Travis Goodspeed"
    elif "epop" in art.lower():
        ag = "Epop"
        art_clean = "Epop"
    else:
        ag = "Wikimedia Commons"
        art_clean = "Wikimedia Commons Contributor"
    plat = "Kurnal Insights" if s["source"] == "kurnal" else "Wikimedia Commons"
    return art_clean, ag, s["license"], plat, s["sourceUrl"]

DIESHOTS = []

# --- KEPT 21 VISUALLY-AUDITED ORIGINAL SHOTS ---
a, l, p, u = orig_meta("apple_m1_poly")
DIESHOTS.append(mk_shot(
    "apple_m1_poly", "apple_m1_poly.jpg",
    "Apple M1 (Polysilicon 5x, Fritzchens Fritz)", "Apple M1 全芯片多晶硅显微图 (Fritzchens Fritz)",
    "Apple", "cpu", "Firestorm (4P) + Icestorm (4E) + AGX G13 (8-Core GPU)", "TSMC N5", 2020,
    118.9, 10.9, 10.9, 16.0, "Polysilicon 5x", "Apple M1", a, "Fritzchens Fritz", l, p, u,
    "Full-die polysilicon capture of Apple M1 on TSMC N5. Resolves 4 Firestorm P-cores, 12 MB shared L2, 4 Icestorm E-cores, 8-core GPU, 16-core ANE, and dual-edge 128-bit LPDDR4X PHYs.",
    "TSMC N5 工艺 Apple M1 多晶硅原图，清晰分辨 4 颗 Firestorm 大核与 12 MB 共享 L2、4 颗 Icestorm 小核、8 核 GPU、16 核神经网络引擎及 128-bit LPDDR4X PHY。",
    regions=[
        {"label": "4x Firestorm P-Cores + 12MB L2", "labelZh": "4x Firestorm 大核 + 12MB 共享 L2", "type": "cpu", "areaMm2": 14.6, "shape": "polygon", "points": [[0.020, 0.295], [0.280, 0.295], [0.280, 0.788], [0.020, 0.788]]},
        {"label": "4x Icestorm E-Cores + 4MB L2", "labelZh": "4x Icestorm 小核 + 4MB L2 (左下)", "type": "ecore", "areaMm2": 5.3, "shape": "polygon", "points": [[0.018, 0.792], [0.290, 0.792], [0.290, 0.892], [0.018, 0.892]]},
        {"label": "8-Core Apple AGX G13 GPU (Stepped L)", "labelZh": "8 核 Apple AGX G13 GPU (倒 L 形含 7/8 核)", "type": "gpu", "areaMm2": 24.8, "shape": "polygon", "points": [[0.055, 0.052], [0.710, 0.052], [0.710, 0.402], [0.280, 0.402], [0.280, 0.290], [0.055, 0.290]]},
        {"label": "16-Core Neural Engine (ANE, Center)", "labelZh": "16 核神经网络引擎 ANE (中央双列 16 阵)", "type": "npu", "areaMm2": 7.8, "shape": "polygon", "points": [[0.278, 0.512], [0.478, 0.512], [0.478, 0.756], [0.278, 0.756]]},
        {"label": "128-bit LPDDR4X PHY + MC (Bottom)", "labelZh": "底部 LPDDR4X 物理层与控制器 (避开雷电/显示)", "type": "io", "areaMm2": 8.1, "shape": "polygon", "points": [[0.058, 0.880], [0.275, 0.880], [0.275, 0.855], [0.515, 0.855], [0.515, 0.968], [0.058, 0.968]]},
    ], featured=True,
))

a, l, p, u = orig_meta("intel_lunar_lake_poly")
DIESHOTS.append(mk_shot(
    "intel_lunar_lake_poly", "intel_lunar_lake_poly.jpg",
    "Intel Lunar Lake Full Package (Polysilicon, 27.4x28.0 mm, Fritzchens Fritz)", "Intel Lunar Lake 全封装多晶硅俯视图 (Fritzchens Fritz)",
    "Intel", "cpu", "Lion Cove (4P) + Skymont (4LPE) + Xe2 (8-Core) + PoP LPDDR5X", "TSMC N3B + N6", 2024,
    767.2, 27.4, 28.0, 17.8, "Polysilicon 5x", "Intel Lunar Lake", a, "Fritzchens Fritz", l, p, u,
    "Full-package polysilicon capture (calibrated to full 27.4 x 28.0 mm BGA frame so tracing any die or block yields exact physical mm2!) showing 2x Micron LPDDR5X-8533 PoP stacks, the 140.4 mm2 N3B Compute Tile (Xe2 left, Media/SLC/NPU4/Skymont/Display center, Lion Cove/IPU right), and the 47.6 mm2 N6 Platform Controller Tile.",
    "Lunar Lake 封装级多晶硅俯视图（按完整 27.4 x 28.0 mm 封装帧标定，直接描边任意芯片或功能区即可测得真实物理 mm2！），顶部为双在封 LPDDR5X，下方为 140.4 mm2 N3B 计算砖与 47.6 mm2 N6 平台控制砖。",
    regions=[
        {"label": "2x Micron LPDDR5X-8533 PoP (32 GB)", "labelZh": "2x 美光在封 PoP LPDDR5X-8533 内存", "type": "cache", "areaMm2": 110.0, "shape": "polygon", "points": [[0.045, 0.038], [0.955, 0.038], [0.955, 0.290], [0.045, 0.290]]},
        {"label": "128-bit LPDDR5X-8533 PHY", "labelZh": "128-bit LPDDR5X-8533 物理层", "type": "io", "areaMm2": 9.2, "shape": "polygon", "points": [[0.305, 0.372], [0.798, 0.372], [0.798, 0.398], [0.305, 0.398]]},
        {"label": "8-Core Xe2-LPG GPU + Render Slices + 8MB L2", "labelZh": "8 核 Xe2-LPG 核显 + Render Slice + 8MB L2", "type": "gpu", "areaMm2": 34.5, "shape": "polygon", "points": [[0.206, 0.398], [0.380, 0.398], [0.380, 0.674], [0.206, 0.674]]},
        {"label": "Media Engine (AV1/HEVC/VVC)", "labelZh": "媒体编解码引擎 (Media Engine)", "type": "io", "areaMm2": 12.8, "shape": "polygon", "points": [[0.382, 0.400], [0.542, 0.400], [0.542, 0.486], [0.382, 0.486]]},
        {"label": "Memory Controller + 2x 4MB SLC", "labelZh": "内存控制器 + 8MB 系统级缓存 (SLC)", "type": "cache", "areaMm2": 11.5, "shape": "polygon", "points": [[0.544, 0.400], [0.646, 0.400], [0.646, 0.486], [0.544, 0.486]]},
        {"label": "Intel NPU 4 (6x NCE + 2MB Scratchpad + L2)", "labelZh": "Intel NPU 4 (6 神经引擎 + 2MB 缓存)", "type": "npu", "areaMm2": 14.5, "shape": "polygon", "points": [[0.382, 0.488], [0.518, 0.488], [0.518, 0.595], [0.494, 0.595], [0.494, 0.674], [0.382, 0.674]]},
        {"label": "4x Skymont LP-E E-Cores + 4MB L2", "labelZh": "4x Skymont 低功耗小核岛 + 4MB L2", "type": "ecore", "areaMm2": 7.0, "shape": "polygon", "points": [[0.520, 0.495], [0.625, 0.495], [0.625, 0.595], [0.520, 0.595]]},
        {"label": "Display Engine", "labelZh": "显示引擎 (Display Engine)", "type": "io", "areaMm2": 9.8, "shape": "polygon", "points": [[0.496, 0.598], [0.625, 0.598], [0.625, 0.672], [0.496, 0.672]]},
        {"label": "4x Lion Cove P-Cores + 12MB L3 Ring", "labelZh": "4x Lion Cove 大核 + 12MB L3 环形缓存", "type": "cpu", "areaMm2": 21.4, "shape": "polygon", "points": [[0.646, 0.400], [0.800, 0.400], [0.800, 0.625], [0.646, 0.625]]},
        {"label": "IPU (Image Processing Unit)", "labelZh": "图像信号处理器 (IPU)", "type": "npu", "areaMm2": 5.8, "shape": "polygon", "points": [[0.646, 0.627], [0.800, 0.627], [0.800, 0.674], [0.646, 0.674]]},
        {"label": "TSMC N6 Platform Controller Tile", "labelZh": "TSMC N6 平台控制砖 (PCIe/TB4/Wi-Fi)", "type": "io", "areaMm2": 47.6, "shape": "polygon", "points": [[0.376, 0.688], [0.800, 0.688], [0.800, 0.822], [0.376, 0.822]]},
    ], featured=True,
))

a, l, p, u = orig_meta("intel_arrow_lake")
DIESHOTS.append(mk_shot(
    "intel_arrow_lake", "intel_arrow_lake.jpg",
    "Intel Arrow Lake-S LGA1851 Full Package (Optical, 45.0x37.5 mm, Fritzchens Fritz)", "Intel Arrow Lake-S LGA1851 全封装实拍 (Fritzchens Fritz)",
    "Intel", "cpu", "Lion Cove (8P) + Skymont (16E) + N3B/N5P/N6 Foveros", "TSMC N3B + N5P + N6", 2024,
    1687.5, 45.0, 37.5, 17.8, "Delidded Package Optical", "Intel Arrow Lake", a, "Fritzchens Fritz", l, p, u,
    "Delidded top-down optical view of the full 45.0 x 37.5 mm Core Ultra 200S LGA1851 substrate showing all four active Foveros tiles (114.5 mm2 N3B Compute Tile, N5P Graphics Tile, N6 SoC Tile, N6 I/O Tile) plus filler tiles.",
    "开盖顶视完整 45.0 x 37.5 mm Arrow Lake-S LGA1851 封装基板，清晰展示 Foveros 基底上的 114.5 mm2 N3B 计算砖、N5P 核显砖、N6 SoC 砖与 I/O 砖排布。",
))

a, l, p, u = orig_meta("intel_raptor_lake_13900k_labelled")
DIESHOTS.append(mk_shot(
    "intel_raptor_lake_13900k_labelled", "intel_raptor_lake_13900k_labelled.jpg",
    "Intel Core i9-13900K Annotated Floorplan (JmsDoug / Fritzchens Fritz)", "Intel Core i9-13900K 全模块标注图 (JmsDoug / Fritzchens Fritz)",
    "Intel", "cpu", "Raptor Cove (8P) + Gracemont (16E) Monolithic", "Intel 7", 2022,
    257.0, 23.8, 10.8, 25.9, "Annotated Die Shot", "Intel Raptor Lake-S", a, "JmsDoug / Fritzchens Fritz", l, p, u,
    "Color-coded floorplan built on Fritzchens Fritz's 13900K die shot. Clearly shows 8 Raptor Cove P-cores (5.45 mm2 Only-L1 / 9.55 mm2 With-L3), four 4-core Gracemont clusters, 36 MB L3 ring, DDR5/DDR4 & PCIe 5.0 PHYs.",
    "基于 Fritzchens Fritz 原图制作的 13900K 模块标注图，直观对比单颗 Raptor Cove 大核与 4 核 Gracemont 小核簇的面积等价关系，以及左侧 DDR5 与 PCIe 5.0 物理层。",
    regions=[
        {"label": "Top 4x Raptor Cove P-Cores + L2", "labelZh": "上方 4x Raptor Cove 大核 + L2", "type": "cpu", "areaMm2": 31.4, "shape": "polygon", "points": [[0.200, 0.068], [0.585, 0.068], [0.585, 0.358], [0.200, 0.358]]},
        {"label": "Bottom 4x Raptor Cove P-Cores + L2", "labelZh": "下方 4x Raptor Cove 大核 + L2", "type": "cpu", "areaMm2": 31.4, "shape": "polygon", "points": [[0.200, 0.655], [0.585, 0.655], [0.585, 0.950], [0.200, 0.950]]},
        {"label": "36 MB Shared L3 Ring + Compute Fabric", "labelZh": "36 MB 共享 L3 环与互连织物", "type": "cache", "areaMm2": 34.0, "shape": "polygon", "points": [[0.200, 0.362], [0.840, 0.362], [0.840, 0.650], [0.200, 0.650]]},
        {"label": "Top 8x Gracemont E-Cores + L2", "labelZh": "上方 8x Gracemont 小核 (2 簇)", "type": "ecore", "areaMm2": 13.5, "shape": "polygon", "points": [[0.588, 0.068], [0.840, 0.068], [0.840, 0.358], [0.588, 0.358]]},
        {"label": "Bottom 8x Gracemont E-Cores + L2", "labelZh": "下方 8x Gracemont 小核 (2 簇)", "type": "ecore", "areaMm2": 13.5, "shape": "polygon", "points": [[0.588, 0.655], [0.840, 0.655], [0.840, 0.955], [0.588, 0.955]]},
        {"label": "T-Gamma DDR5/4 PHY + Dual-Ch MC", "labelZh": "T/倒 L 形 DDR5/4 PHY + 双通道内存控制器", "type": "io", "areaMm2": 16.7, "shape": "polygon", "points": [[0.008, 0.014], [0.562, 0.014], [0.562, 0.057], [0.199, 0.057], [0.199, 0.454], [0.098, 0.454], [0.098, 0.057], [0.008, 0.057]]},
        {"label": "PCIe 5.0 / 4.0 & DMI 4.0 PHYs", "labelZh": "PCIe 5.0 / 4.0 与 DMI 4.0 物理层", "type": "io", "areaMm2": 7.5, "shape": "polygon", "points": [[0.008, 0.064], [0.096, 0.064], [0.096, 0.708], [0.008, 0.708]]},
        {"label": "Intel UHD 770 iGPU + Media Engine", "labelZh": "Intel UHD 770 核显与媒体引擎", "type": "gpu", "areaMm2": 28.0, "shape": "polygon", "points": [[0.843, 0.068], [0.988, 0.068], [0.988, 0.955], [0.843, 0.955]]},
    ],
))

a, l, p, u = orig_meta("intel_skylake_sp_xcc")
DIESHOTS.append(mk_shot(
    "intel_skylake_sp_xcc", "intel_skylake_sp_xcc.jpg",
    "Intel Xeon Skylake-SP XCC (28-Core Monolithic)", "Intel Xeon Skylake-SP XCC 28 核巨型单芯片",
    "Intel", "cpu", "Skylake-SP 28-Core Mesh + 6-ch DDR4", "Intel 14nm+", 2017,
    698.0, 32.0, 21.8, 8.0, "Polysilicon Optical", "Intel Skylake-SP XCC", a, "Fritzchens Fritz", l, p, u,
    "Near-reticle 698 mm2 monolithic server die with 28 cores arranged in a 2D mesh. Textbook illustration of monolithic wafer edge loss versus chiplet EPYC.",
    "逼近光罩极限的 698 mm2 单芯片 28 核至强处理器，是单芯片良率损耗与 Chiplet 路线对比的经典样本。",
))

a, l, p, u = orig_meta("intel_rocket_lake_cypress")
DIESHOTS.append(mk_shot(
    "intel_rocket_lake_cypress", "intel_rocket_lake_cypress.jpg",
    "Intel Rocket Lake-S (Cypress Cove 14nm Backport)", "Intel Rocket Lake-S (14nm 回迁版 Cypress Cove)",
    "Intel", "cpu", "Cypress Cove (8C) + Xe-LP iGPU", "Intel 14nm+++", 2021,
    276.0, 23.4, 11.8, 6.0, "Polysilicon Optical", "Intel Rocket Lake", a, "Fritzchens Fritz", l, p, u,
    "Sunny Cove 10nm microarchitecture backported onto 14nm+++, showing how wider cores inflate die area on older lithography.",
    "将 10nm Sunny Cove 微架构回迁至 14nm+++ 工艺的代表作品，单核占地巨大。",
))

a, l, p, u = orig_meta("intel_coffee_lake_9900k")
DIESHOTS.append(mk_shot(
    "intel_coffee_lake_9900k", "intel_coffee_lake_9900k.jpg",
    "Intel Core i9-9900K (Coffee Lake-R 8C)", "Intel Core i9-9900K (Coffee Lake-R 8 核)",
    "Intel", "cpu", "Skylake Derivative (8C) + UHD 630", "Intel 14nm++", 2018,
    177.0, 19.4, 9.1, 3.0, "Polysilicon Optical", "Intel Coffee Lake", a, "Fritzchens Fritz", l, p, u,
    "8-core monolithic ring-bus Coffee Lake Refresh die shot showing symmetric dual-column cores and large GT2 graphics slice.",
    "经典 8 核环形总线 14nm++ 桌面处理器，左右对称排列 8 颗核心与大型核显区块。",
))

a, l, p, u = orig_meta("intel_cannon_lake_10nm")
DIESHOTS.append(mk_shot(
    "intel_cannon_lake_10nm", "intel_cannon_lake_10nm.jpg",
    "Intel Cannon Lake (First 10nm Palm Cove Die)", "Intel Cannon Lake (初代 10nm Palm Cove)",
    "Intel", "cpu", "Palm Cove (2C) + Gen10 iGPU (disabled)", "Intel 10nm", 2018,
    70.5, 8.2, 8.6, 2.0, "Polysilicon Optical", "Intel Cannon Lake", a, "Fritzchens Fritz", l, p, u,
    "Rare first-generation Intel 10nm die (2.7x shrink target that used cobalt local interconnects and COAG).",
    "罕见的初代 Intel 10nm 芯片实拍，见证激进 2.7 倍微缩与钴互连的历史节点。",
))

a, l, p, u = orig_meta("amd_zen2_matisse_ccd_ir")
DIESHOTS.append(mk_shot(
    "amd_zen2_matisse_ccd_ir", "amd_zen2_matisse_ccd_ir.jpg",
    "AMD Zen 2 Matisse CCD (Infrared)", "AMD Zen 2 Matisse 计算小芯片 CCD (红外)",
    "AMD", "cpu", "Zen 2 (8-Core / 2x CCX + 32MB L3)", "TSMC N7", 2019,
    74.0, 10.6, 7.0, 3.8, "Through-Silicon IR", "AMD Zen 2 CCD", a, "Fritzchens Fritz", l, p, u,
    "High-contrast IR capture of AMD's pioneering 7nm chiplet CCD. Directly shows two 4-core CCXs where 32 MB L3 occupies nearly half the compute complex.",
    "高对比度红外实拍 AMD 首代 7nm 计算小芯片，双 4 核 CCX 与占近半面积的 32 MB L3 缓存一目了然。",
    regions=[
        {"label": "Left 4x Zen 2 Cores + 512KB L2", "labelZh": "左侧 4x Zen 2 核心 + L2", "type": "cpu", "areaMm2": 12.5, "shape": "polygon", "points": [[0.042, 0.085], [0.295, 0.085], [0.295, 0.915], [0.042, 0.915]]},
        {"label": "Right 4x Zen 2 Cores + 512KB L2", "labelZh": "右侧 4x Zen 2 核心 + L2", "type": "cpu", "areaMm2": 12.5, "shape": "polygon", "points": [[0.705, 0.085], [0.958, 0.085], [0.958, 0.915], [0.705, 0.915]]},
        {"label": "16 MB Top CCX L3 SRAM", "labelZh": "上方 CCX 16 MB 共享 L3", "type": "cache", "areaMm2": 9.7, "shape": "polygon", "points": [[0.305, 0.085], [0.695, 0.085], [0.695, 0.445], [0.305, 0.445]]},
        {"label": "16 MB Bottom CCX L3 SRAM", "labelZh": "下方 CCX 16 MB 共享 L3", "type": "cache", "areaMm2": 9.7, "shape": "polygon", "points": [[0.305, 0.555], [0.695, 0.555], [0.695, 0.915], [0.305, 0.915]]},
        {"label": "Central GMI2 IFOP & Uncore Spine", "labelZh": "中部 GMI2 互连与 Uncore 脊柱", "type": "io", "areaMm2": 4.2, "shape": "polygon", "points": [[0.305, 0.450], [0.695, 0.450], [0.695, 0.550], [0.305, 0.550]]},
    ],
))

a, l, p, u = orig_meta("amd_zen2_matisse_iod_ir")
DIESHOTS.append(mk_shot(
    "amd_zen2_matisse_iod_ir", "amd_zen2_matisse_iod_ir.jpg",
    "AMD Zen 2/3 Matisse Client I/O Die (Infrared)", "AMD Zen 2/3 Matisse 12nm 桌面 I/O Die (红外)",
    "AMD", "io", "cIOD (Dual-Ch DDR4 + 24x PCIe 4.0 + 2x GMI2)", "GF 12LP", 2019,
    125.0, 13.0, 9.6, 2.09, "Through-Silicon IR", "AMD Matisse cIOD", a, "Fritzchens Fritz", l, p, u,
    "Direct proof of the analog I/O scaling wall: 128-bit DDR4 (20.8 mm2) and 24-lane PCIe 4.0 (13.8 mm2) wrap the outer edges of this cost-optimized 12nm die.",
    "高速模拟面积黑洞的直观实证：双通道 DDR4 (20.8 mm2) 与 24 通道 PCIe 4.0 (13.8 mm2) 环绕整颗低成本 12nm I/O Die 四周。",
    regions=[
        {"label": "Dual-Channel DDR4 PHY + MC (Left, Stepped)", "labelZh": "左侧双通道 DDR4 PHY + 控制器 (不规则阶梯)", "type": "io", "areaMm2": 20.8, "shape": "polygon", "points": [[0.012, 0.018], [0.175, 0.018], [0.175, 0.205], [0.290, 0.205], [0.290, 0.475], [0.235, 0.475], [0.235, 0.625], [0.175, 0.625], [0.175, 0.775], [0.012, 0.775]]},
        {"label": "PCIe 4.0 x24 SerDes PHY (Bottom)", "labelZh": "底部 PCIe 4.0 x24 SerDes PHY (避开左下 USB2)", "type": "io", "areaMm2": 13.8, "shape": "polygon", "points": [[0.245, 0.835], [0.905, 0.835], [0.905, 0.985], [0.245, 0.985]]},
        {"label": "2x CCD IFOP / GMI2 Links (Top)", "labelZh": "顶部双路 CCD IFOP / GMI2 互连", "type": "cache", "areaMm2": 7.8, "shape": "polygon", "points": [[0.180, 0.015], [0.765, 0.015], [0.765, 0.148], [0.180, 0.148]]},
    ],
))

a, l, p, u = orig_meta("amd_epyc_rome_mcm")
DIESHOTS.append(mk_shot(
    "amd_epyc_rome_siod_ir", "amd_epyc_rome_mcm.jpg",
    "AMD EPYC Rome Server I/O Die (416 mm2 Infrared)", "AMD EPYC Rome 服务器 416 mm2 I/O Die (红外)",
    "AMD", "io", "sIOD (8-Channel DDR4 + 128x PCIe 4.0 + 8x GMI2)", "GF 14nm", 2019,
    416.0, 26.8, 15.5, 8.34, "Through-Silicon IR", "AMD EPYC Rome sIOD", a, "Fritzchens Fritz", l, p, u,
    "Massive 416 mm2 symmetric server I/O die consolidating 8 DDR4 memory channels, 128 PCIe 4.0 lanes, and 8 GMI2 chiplet links on mature 14nm silicon.",
    "416 mm2 对称服务器中央 I/O Die 红外实拍，在成熟 14nm 上集中承载 8 通道 DDR4、128 条 PCIe 4.0 与 8 路 CCD 互连。",
))

a, l, p, u = orig_meta("amd_zenplus_pinnacle_ridge")
DIESHOTS.append(mk_shot(
    "amd_zenplus_pinnacle_ridge", "amd_zenplus_pinnacle_ridge.jpg",
    "AMD Ryzen 2000 Pinnacle Ridge (Zen+ 8C Monolithic)", "AMD 锐龙 2000 Pinnacle Ridge (Zen+ 单芯片 8 核)",
    "AMD", "cpu", "Zen+ (2x 4C CCX + 16MB L3 + DDR4 + PCIe 3.0)", "GF 12LP", 2018,
    213.0, 21.94, 9.65, 4.8, "Polysilicon Optical", "AMD Pinnacle Ridge", a, "Fritzchens Fritz", l, p, u,
    "AMD's final monolithic desktop Ryzen die before Zen 2 disaggregated cores and I/O into chiplets.",
    "AMD 转向 Chiplet 之前的最后一代单芯片桌面锐龙，左右对称排布双 4 核 CCX。",
))

a, l, p, u = orig_meta("amd_ps5_oberon_apu")
DIESHOTS.append(mk_shot(
    "amd_ps5_oberon_apu", "amd_ps5_oberon_apu.jpg",
    "Sony PlayStation 5 Oberon APU (Polysilicon 5xLED, Fritzchens Fritz)", "索尼 PS5 Oberon APU 光学全芯片原图 (Fritzchens Fritz)",
    "AMD", "apu", "Zen 2 (8C) + RDNA 2 (36 CU) + 256-bit GDDR6", "TSMC N7", 2020,
    308.0, 23.5, 13.1, 10.6, "Polysilicon 5xLED", "AMD PS5 Oberon", a, "Fritzchens Fritz", l, p, u,
    "Full-die 5xLED polysilicon capture of the PS5 custom APU showing 8 Zen 2 cores on the left and 36 RDNA 2 CUs (40 physical with 4 harvested) filling the center.",
    "PS5 定制 APU 完整 5xLED 多晶硅全芯片实拍，左侧为 8 核 Zen 2，中央密集排布 40 组物理 RDNA 2 CU（屏蔽 4 组冗余提升良率）。",
))

a, l, p, u = orig_meta("amd_ps5_oberon_ir")
DIESHOTS.append(mk_shot(
    "amd_ps5_oberon_ir", "amd_ps5_oberon_ir.jpg",
    "Sony PlayStation 5 Oberon APU (Infrared, Fritzchens Fritz)", "索尼 PS5 Oberon APU 红外原图 (Fritzchens Fritz)",
    "AMD", "apu", "Zen 2 (8C) + RDNA 2 (36 CU) + 256-bit GDDR6", "TSMC N7", 2020,
    308.0, 23.5, 13.1, 10.6, "Through-Silicon IR", "AMD PS5 Oberon", a, "Fritzchens Fritz", l, p, u,
    "Through-silicon infrared counterpart of PS5 Oberon APU highlighting power distribution and GDDR6 memory edge rings.",
    "PS5 Oberon 红外透视对照图，可与光学原图一键切换比对电路分布。",
))

a, l, p, u = orig_meta("amd_xbox_one_x_scorpio")
DIESHOTS.append(mk_shot(
    "amd_xbox_one_x_scorpio", "amd_xbox_one_x_scorpio.jpg",
    "Microsoft Xbox One X Scorpio APU (Polysilicon)", "Xbox One X Scorpio 定制 APU (多晶硅)",
    "AMD", "apu", "Jaguar (8C) + Polaris (40 CU) + 384-bit GDDR5", "TSMC 16FF+", 2017,
    359.0, 22.8, 15.7, 7.0, "Polysilicon 5x", "AMD Scorpio", a, "Fritzchens Fritz", l, p, u,
    "Large 359 mm2 16nm console SoC dominated by 40 Polaris CUs and a 384-bit GDDR5 memory interface spanning three sides.",
    "359 mm2 16nm 主机巨芯，40 组 Polaris CU 与三面环绕的 384-bit GDDR5 接口占据主导。",
))

a, l, p, u = orig_meta("steamdeck_aerith")
DIESHOTS.append(mk_shot(
    "steamdeck_aerith", "steamdeck_aerith.jpg",
    "Valve Steam Deck Aerith / Van Gogh APU (Polysilicon)", "Valve Steam Deck Aerith 掌机 APU (多晶硅)",
    "AMD", "apu", "Zen 2 (4C, 4MB L3) + RDNA 2 (8 CU) + 128-bit LPDDR5", "TSMC N7", 2022,
    162.0, 13.6, 11.9, 6.2, "Polysilicon 5x", "AMD Aerith", a, "Fritzchens Fritz", l, p, u,
    "Compact 162 mm2 handheld APU pairing a single 4-core Zen 2 CCX (4 MB L3) with 8 RDNA 2 CUs and 128-bit LPDDR5.",
    "162 mm2 紧凑掌机 APU，集成单 4 核 Zen 2（4 MB L3）与 8 CU RDNA 2。",
))

a, l, p, u = orig_meta("nvidia_tu104_rtx2080")
DIESHOTS.append(mk_shot(
    "nvidia_tu104_rtx2080", "nvidia_tu104_rtx2080.jpg",
    "NVIDIA TU104 (RTX 2080, Polysilicon 5x)", "NVIDIA TU104 (RTX 2080 多晶硅原图)",
    "NVIDIA", "gpu", "Turing (48 SM / 6 GPC + 4MB L2 + 256-bit GDDR6)", "TSMC 12FFN", 2018,
    545.0, 24.4, 22.3, 13.6, "Polysilicon 5x", "NVIDIA TU104", a, "Fritzchens Fritz", l, p, u,
    "Ultra-sharp polysilicon die shot of Turing TU104. First GPU architecture embedding RT and Tensor cores inside every 6.10 mm2 SM, with a slim 4 MB L2 spine down the middle.",
    "极致清晰的 Turing TU104 多晶硅原图，单组 SM 达 6.10 mm2，中央为纤细的 4 MB L2 缓存带。",
    regions=[
        {"label": "Top 3x GPC / 24x Turing SMs", "labelZh": "上方 3 组 GPC / 24 组 Turing SM", "type": "gpu", "areaMm2": 146.4, "shape": "polygon", "points": [[0.072, 0.078], [0.928, 0.078], [0.928, 0.390], [0.072, 0.390]]},
        {"label": "Bottom 3x GPC / 24x Turing SMs", "labelZh": "下方 3 组 GPC / 24 组 Turing SM", "type": "gpu", "areaMm2": 146.4, "shape": "polygon", "points": [[0.072, 0.595], [0.928, 0.595], [0.928, 0.905], [0.072, 0.905]]},
        {"label": "4 MB Central L2 Cache + Crossbar", "labelZh": "横向中央 4 MB L2 缓存与交叉开关", "type": "cache", "areaMm2": 22.0, "shape": "polygon", "points": [[0.072, 0.395], [0.928, 0.395], [0.928, 0.590], [0.072, 0.590]]},
        {"label": "256-bit GDDR6 Perimeter PHYs (U-Ring)", "labelZh": "倒 U 环 256-bit GDDR6 边缘显存 PHY", "type": "io", "areaMm2": 42.0, "shape": "polygon", "points": [[0.008, 0.010], [0.992, 0.010], [0.992, 0.925], [0.942, 0.925], [0.942, 0.062], [0.058, 0.062], [0.058, 0.925], [0.008, 0.925]]},
    ],
))

a, l, p, u = orig_meta("nvidia_tu106_rtx2060")
DIESHOTS.append(mk_shot(
    "nvidia_tu106_rtx2060", "nvidia_tu106_rtx2060.jpg",
    "NVIDIA TU106 (RTX 2060 / 2070, Polysilicon 5x)", "NVIDIA TU106 (RTX 2060/2070 多晶硅原图)",
    "NVIDIA", "gpu", "Turing (36 SM / 3 GPC + 4MB L2 + 256-bit GDDR6)", "TSMC 12FFN", 2019,
    445.0, 24.4, 18.2, 10.8, "Polysilicon 5x", "NVIDIA TU106", a, "Fritzchens Fritz", l, p, u,
    "Three-GPC mainstream Turing die shot showing symmetrical 12-SM clusters and GDDR6 perimeter PHYs.",
    "三组 GPC 主流图灵核心，结构规整清晰。",
))

a, l, p, u = orig_meta("nvidia_gp102_gtx1080ti")
DIESHOTS.append(mk_shot(
    "nvidia_gp102_gtx1080ti", "nvidia_gp102_gtx1080ti.jpg",
    "NVIDIA GP102 (GTX 1080 Ti / Titan X Pascal)", "NVIDIA GP102 (GTX 1080 Ti Pascal)",
    "NVIDIA", "gpu", "Pascal (30 SM / 6 GPC + 384-bit GDDR5X)", "TSMC 16FF+", 2016,
    471.0, 24.4, 19.3, 12.0, "Optical Die Shot", "NVIDIA GP102", a, "Fritzchens Fritz", l, p, u,
    "Legendary Pascal gaming flagship on TSMC 16FF+ before RT and Tensor units expanded SM area.",
    "经典的 16nm Pascal 旗舰核心，尚未引入光追与张量核时的纯光栅化时代代表作。",
))

a, l, p, u = orig_meta("sony_ps5_ssd_controller")
DIESHOTS.append(mk_shot(
    "sony_ps5_ssd_controller", "sony_ps5_ssd_controller.jpg",
    "Sony CXD90062GG Custom PS5 12-Ch SSD Controller", "索尼 PS5 定制 12 通道 SSD 主控芯片",
    "Sony", "io", "12-Channel PCIe 4.0 + Hardware Kraken Decompressor", "TSMC 12nm/16nm", 2020,
    42.0, 6.4, 6.6, 1.0, "Top-Metal Brightfield", "Sony PS5 SSD", a, "Fritzchens Fritz", l, p, u,
    "Custom 12-channel NVMe flash controller with hardware Kraken decompression engines enabling 5.5 GB/s raw throughput.",
    "集成硬件 Kraken 解压引擎的 12 通道定制 NVMe 主控芯片。",
))

a, l, p, u = orig_meta("samsung_qddr3_sdram")
DIESHOTS.append(mk_shot(
    "samsung_qddr3_sdram", "samsung_qddr3_sdram.jpg",
    "ZMD U2164C 64Kbit DRAM Full Die (Nikon 20x, infosecdj)", "ZMD U2164C 64Kbit DRAM 完整裸片实拍 (infosecdj)",
    "ZMD", "memory", "64Kbit (64Kx1) 1T-1C NMOS Dynamic RAM (8 Sub-Arrays)", "2um NMOS DRAM", 1988,
    22.8, 7.0, 3.25, 0.00014, "Optical 20x Stitched", "ZMD U2164C DRAM", a, "Wikimedia Commons", l, p, u,
    "Razor-sharp full-die 20x stitched micrograph of a classic ZMD U2164C 64Kbit DRAM displaying 8 uniform capacitor sub-arrays, central row decoders, and left/right perimeter bond pads.",
    "极其清晰的高倍拼接 ZMD U2164C 64Kbit DRAM 完整裸片实拍，8 组均匀电容存储子阵列、中央译码带与左右焊盘清晰可辨。",
))

# --- 17 NEW MULTI-CREATOR WIKIMEDIA COMMONS SHOTS (100% VISUALLY AUDITED) ---
commons_defs = [
    ("amd_zen5_ccd_poly_ff", "amd_zen5_ccd_poly_ff.jpg",
     "AMD Zen 5 Granite Ridge CCD (Polysilicon 5xBF, Fritzchens Fritz)", "AMD Zen 5 Granite Ridge CCD 多晶硅全图 (Fritzchens Fritz)",
     "AMD", "cpu", "Zen 5 Eldora (8-Core + 32MB L3)", "TSMC N4P", 2024, 70.6, 8.9, 7.9, 8.32, "Polysilicon 5xBF", "AMD Zen 5 CCD",
     "Full top-down polysilicon capture of the 70.6 mm2 Ryzen 9000 Zen 5 CCD. Clearly separates the 8 Zen 5 cores (4 left, 4 right), central 32 MB L3 SRAM array, and bottom GMI3 link.",
     "70.6 mm2 锐龙 9000 Zen 5 计算小芯片完整顶视多晶硅图：左右各 4 颗 Zen 5 核心、正中 32 MB L3 SRAM 阵及底部 GMI3 互连清晰可测。",
     [
         {"label": "Left 4x Zen 5 Cores + 1MB L2", "labelZh": "左侧 4x Zen 5 核心 + 1MB L2", "type": "cpu", "areaMm2": 15.5, "shape": "polygon", "points": [[0.032, 0.042], [0.335, 0.042], [0.335, 0.855], [0.032, 0.855]]},
         {"label": "Right 4x Zen 5 Cores + 1MB L2", "labelZh": "右侧 4x Zen 5 核心 + 1MB L2", "type": "cpu", "areaMm2": 15.5, "shape": "polygon", "points": [[0.665, 0.042], [0.968, 0.042], [0.968, 0.855], [0.665, 0.855]]},
         {"label": "32 MB Unified L3 SRAM", "labelZh": "中央 32 MB 统一 L3 SRAM 缓存", "type": "cache", "areaMm2": 11.5, "shape": "polygon", "points": [[0.340, 0.052], [0.660, 0.052], [0.660, 0.845], [0.340, 0.845]]},
         {"label": "GMI3 Die-to-Die PHY (Bottom-Right)", "labelZh": "底部右侧 GMI3 封装互连物理层", "type": "io", "areaMm2": 3.8, "shape": "polygon", "points": [[0.325, 0.875], [0.955, 0.875], [0.955, 0.972], [0.325, 0.972]]},
     ], True),
    ("amd_zen5_iod_poly_ff", "amd_zen5_iod_poly_ff.jpg",
     "AMD Ryzen 7000/9000 6nm Client I/O Die (Polysilicon, Fritzchens Fritz)", "AMD 锐龙 7000/9000 6nm 桌面 I/O Die 多晶硅 (Fritzchens Fritz)",
     "AMD", "io", "cIOD (DDR5-128b + 28x PCIe 5.0 + 2 CU RDNA 2)", "TSMC N6", 2022, 122.0, 12.6, 9.7, 3.4, "Polysilicon 5xExt", "AMD Raphael cIOD",
     "Top-down polysilicon shot of AMD's 122 mm2 TSMC N6 desktop I/O die used across both Ryzen 7000 and 9000. Compare directly against 12nm Matisse cIOD to see how DDR5 and PCIe 5.0 resisted scaling!",
     "锐龙 7000/9000 共用的 122 mm2 TSMC N6 I/O Die 多晶硅原图，可与 12nm Matisse cIOD 直接对照验证高速模拟 I/O 的抗微缩特性。",
     [
         {"label": "128-bit DDR5-5600 PHY + MC (Right, Stepped)", "labelZh": "右侧 128-bit DDR5 PHY + 内存控制器 (阶梯)", "type": "io", "areaMm2": 18.4, "shape": "polygon", "points": [[0.818, 0.022], [0.978, 0.022], [0.978, 0.822], [0.818, 0.822], [0.818, 0.498], [0.662, 0.498], [0.662, 0.175], [0.818, 0.175]]},
         {"label": "PCIe 5.0 x28 PHY (Bottom-Left L-Shape)", "labelZh": "左下 L 形 PCIe 5.0 x28 PHY (x16 + 3x4)", "type": "io", "areaMm2": 14.2, "shape": "polygon", "points": [[0.015, 0.680], [0.088, 0.680], [0.088, 0.835], [0.502, 0.835], [0.502, 0.985], [0.015, 0.985]]},
         {"label": "2x IFOP / GMI3 CCD Links (Top)", "labelZh": "顶部双路 IFOP / GMI3 互连", "type": "cache", "areaMm2": 6.5, "shape": "polygon", "points": [[0.285, 0.018], [0.818, 0.018], [0.818, 0.112], [0.285, 0.112]]},
     ], False),
    ("nvidia_ad102_ir_ff", "nvidia_ad102_ir_ff.jpg",
     "NVIDIA AD102 (RTX 4090, Through-Silicon IR, Fritzchens Fritz)", "NVIDIA AD102 (RTX 4090 穿硅红外实拍, Fritzchens Fritz)",
     "NVIDIA", "gpu", "Ada Lovelace (144 SM / 12 GPC + 96MB L2 + 384-bit GDDR6X)", "TSMC 4N", 2022, 608.5, 23.2, 26.2, 76.3, "Through-Silicon IR", "NVIDIA AD102",
     "Non-destructive through-silicon infrared scan of RTX 4090 AD102 showing the 12 GPC rows behind the surface laser marking. Switch to Kurnal's AD102 view to compare the 96 MB L2 spine in detail.",
     "RTX 4090 AD102 无损穿硅红外实拍，透过表面激光印字可见 12 组 GPC 阵列；可一键切换至 Kurnal 的 AD102 剖析图对照中央 96 MB L2 脊柱。", [], False),
    ("nvidia_ga102_ir_ff", "nvidia_ga102_ir_ff.jpg",
     "NVIDIA GA102 (RTX 3090, Through-Silicon IR, Fritzchens Fritz)", "NVIDIA GA102 (RTX 3090 穿硅红外实拍, Fritzchens Fritz)",
     "NVIDIA", "gpu", "Ampere (84 SM / 7 GPC + 6MB L2 + 384-bit GDDR6X)", "Samsung 8N", 2020, 628.4, 23.4, 26.8, 28.3, "Through-Silicon IR", "NVIDIA GA102",
     "Through-silicon infrared capture of Samsung 8N GA102 resolving all 7 GPC columns and perimeter GDDR6X PHYs. Compare side-by-side with Kurnal's stripped GA102 view.",
     "三星 8N GA102 穿硅红外图，可清晰数出 7 组 GPC 纵向阵列；支持与 Kurnal GA102 剥离层视图对照。", [], False),
    ("nvidia_ga100_commons", "nvidia_ga100_commons.jpg",
     "NVIDIA GA100 (A100 Tensor Core GPU, Optical, Commons CC-BY)", "NVIDIA GA100 (A100 826 mm2 巨芯光学图, CC-BY)",
     "NVIDIA", "gpu", "Ampere HPC (128 SM / 8 GPC + 40MB L2 + 6x HBM2e)", "TSMC N7", 2020, 826.0, 25.0, 33.0, 54.2, "Optical Die Shot", "NVIDIA GA100",
     "Reticle-limit 826 mm2 AI/HPC monster on TSMC N7 featuring 128 FP64/Tensor SMs and six 1024-bit HBM2e PHYs along left and right edges.",
     "触及 826 mm2 光罩极限的 TSMC N7 算力巨兽 A100，左右边缘集成 6 组 1024-bit HBM2e 接口。", [], False),
    ("nvidia_tu116_gtx1660_ff", "nvidia_tu116_gtx1660_ff.jpg",
     "NVIDIA TU116 (GTX 1660 Ti, Polysilicon 5x)", "NVIDIA TU116 (GTX 1660 Ti 多晶硅原图)",
     "NVIDIA", "gpu", "Turing Raster-Only (24 SM / 3 GPC + 192-bit GDDR6)", "TSMC 12FFN", 2019, 284.0, 21.5, 13.2, 6.6, "Polysilicon 5x", "NVIDIA TU116",
     "Turing silicon with RT and Tensor hardware stripped out, illustrating the exact area savings versus RTX TU106 on the same TSMC 12FFN node.",
     "同为 TSMC 12FFN 工艺但移除光追与张量核的图灵核心，直观体现专用 AI/RT 硬件的面积占比。", [], False),
    ("nvidia_tegra_x1_ff", "nvidia_tegra_x1_ff.jpg",
     "NVIDIA Tegra X1 Erista (Nintendo Switch / Shield TV, Annotated)", "NVIDIA Tegra X1 (Switch / Shield TV 标注多晶硅)",
     "NVIDIA", "apu", "4x Cortex-A57 + 4x A53 + 256-Core Maxwell GPU", "TSMC 20nm", 2015, 118.0, 10.5, 11.2, 1.5, "Annotated Polysilicon", "NVIDIA Tegra X1",
     "Iconic 20nm SoC powering the original Nintendo Switch, annotated with two 6 mm2 Maxwell SMs and quad Cortex-A57 cluster.",
     "初代任天堂 Switch 心脏 Tegra X1，标注了每组 6 mm2 的 Maxwell SM 与四核 A57 簇。", [], False),
    ("intel_13900k_ecore_poly_ff", "intel_13900k_ecore_poly_ff.jpg",
     "Intel Raptor Lake Single Gracemont E-Core (20x DIC Polysilicon Close-Up)", "Intel 13900K 单颗 Gracemont 小核 20x 显微特写",
     "Intel", "cpu", "1x Gracemont E-Core + Adjacent L2/L3 Cache Column (20x Close-Up)", "Intel 7", 2022, 2.77, 1.70, 1.63, None, "Polysilicon 20x DIC", "Intel Raptor Lake-S",
     "Ultra-high magnification 20x DIC polysilicon close-up of a single Gracemont E-core (~1.12-1.50 mm2) and adjacent cache edge inside Core i9-13900K.",
     "20 倍微分干涉显微下的单颗 Gracemont 能效核与相邻缓存边缘特写，细粒度 SRAM 阵列与标准单元纹理清晰可见。", [], False),
    ("baikal_bes1000_arm_ff", "baikal_bes1000_arm_ff.jpg",
     "Baikal BE-S1000 (48-Core ARMv8 Server SoC, Polysilicon 5x)", "Baikal BE-S1000 48 核 ARM 服务器芯片 (多晶硅)",
     "Baikal", "cpu", "48x Cortex-A75 + 6-Channel DDR4 + PCIe 4.0", "TSMC 16FFC", 2021, 607.0, 27.6, 22.0, 12.0, "Polysilicon 5x", "Baikal BE-S1000",
     "Stunning 607 mm2 symmetric 48-core ARMv8 server die on TSMC 16FFC showing twelve 4-core clusters in mirror symmetry.",
     "对称美学拉满的 607 mm2 16nm 48 核 ARM 服务器芯片，12 组四核簇呈镜面矩阵排列。", [], False),
    ("dfx_voodoo3_poly_ff", "dfx_voodoo3_poly_ff.jpg",
     "3dfx Voodoo3 3000 Avenger (250nm Polysilicon)", "3dfx Voodoo3 3000 Avenger (250nm 经典显卡多晶硅)",
     "3dfx", "classic", "Fixed-Pipeline 2D/3D GPU (Avenger)", "TSMC 250nm", 1999, 68.0, 8.3, 8.2, 0.0082, "Polysilicon 5x", "3dfx Voodoo3",
     "Classic 1999 250nm 3D graphics milestone showing huge bond pads and discrete fixed-function raster pipelines.",
     "1999 年 250nm 经典 3D 显卡多晶硅原图，展现固定管线时代的芯片美学。", [], False),
    ("zeptobars_esp32", "zeptobars_esp32.jpg",
     "Espressif ESP32 Wi-Fi + Bluetooth SoC (ZeptoBars)", "乐鑫 ESP32 Wi-Fi/蓝牙微控制器 (ZeptoBars)",
     "Espressif", "classic", "Dual Xtensa LX6 + 2.4 GHz RF Analog Front-End", "TSMC 40nm", 2016, 12.6, 3.6, 3.5, 0.05, "Optical Micrograph", "ESP32",
     "Famous ZeptoBars capture showing huge spiral on-chip RF inductors (upper left) alongside dense digital standard-cell sea.",
     "ZeptoBars 经典实拍：左上角巨大的片上射频螺旋电感与右侧致密数字逻辑形成鲜明对比。", [], False),
    ("siliconpr0n_mc14500", "siliconpr0n_mc14500.jpg",
     "Motorola MC14500B 1-Bit Industrial Control Unit (Siliconpr0n)", "摩托罗拉 MC14500B 1 位处理器 (Siliconpr0n)",
     "Motorola", "classic", "1-Bit CMOS Industrial Control Unit (ICU)", "5 um Metal-Gate CMOS", 1977, 10.2, 3.3, 3.1, 0.0005, "Metal-Layer 20x", "MC14500B",
     "Historic 1-bit CMOS processor scanned at 20x by John McMaster (Siliconpr0n), where individual transistors and routing traces are visible to the naked eye.",
     "John McMaster (Siliconpr0n) 20 倍显微扫描的传奇 1 位 CMOS 处理器，单个晶体管与走线肉眼清晰可辨。", [], False),
    ("pauli_mips_r4000", "pauli_mips_r4000.jpg",
     "MIPS R4000 (First Commercial 64-Bit RISC CPU, Pauli Rautakorpi)", "MIPS R4000 全球首款商用 64 位 RISC 处理器",
     "MIPS", "classic", "64-Bit MIPS III Superpipelined + 16KB L1", "1000nm CMOS", 1991, 213.0, 16.0, 13.3, 0.00135, "Optical Die Shot", "MIPS R4000",
     "Pioneering 64-bit RISC processor photographed by Pauli Rautakorpi, featuring clear on-die 8 KB I-cache and 8 KB D-cache SRAM banks.",
     "Pauli Rautakorpi 拍摄的 1991 年 64 位 RISC 先驱，片上 8KB 指令与数据缓存阵列十分醒目。", [], False),
    ("pauli_arm610", "pauli_arm610.jpg",
     "ARM610 32-Bit RISC Processor (Apple Newton Era, Pauli Rautakorpi)", "ARM610 早期 32 位 RISC 核心 (Apple Newton 时代)",
     "ARM", "classic", "ARM6 Core + 4KB Unified Cache + MMU", "800nm CMOS", 1993, 72.0, 8.6, 8.4, 0.00036, "Optical Die Shot", "ARM610",
     "Early 32-bit ARM processor showing how tiny the original RISC control core was compared to its 4 KB unified cache.",
     "早期 32 位 ARM 核心实拍，直观见证早期精简指令集核心相较缓存的极端紧凑。", [], False),
    ("martijn_nv43", "martijn_nv43.jpg",
     "NVIDIA NV43 (GeForce 6600 GT, Martijn Boer)", "NVIDIA NV43 (GeForce 6600 GT 经典显卡, Martijn Boer)",
     "NVIDIA", "gpu", "Curie / Rankine Shader Model 3.0 GPU", "TSMC 110nm", 2004, 156.0, 12.5, 12.5, 0.143, "Optical Die Shot", "NVIDIA NV43",
     "Public-domain die shot of GeForce 6600 GT (NV43) on TSMC 110nm showing native PCIe 1.0 interface and 8 pixel pipelines.",
     "Martijn Boer 公有领域实拍 GeForce 6600 GT，原生 PCIe 1.0 与早期可编程着色器管线。", [], False),
    ("goodspeed_stm8", "goodspeed_stm8.jpg",
     "STMicroelectronics STM8L152 Ultra-Low-Power MCU (Travis Goodspeed)", "意法半导体 STM8L152 超低功耗 MCU (Travis Goodspeed)",
     "STMicro", "classic", "8-Bit STM8 Core + Embedded Flash + Analog", "130nm eFlash", 2012, 6.2, 2.1, 3.0, 0.005, "Optical 10x", "STM8L152",
     "Clean CC0 micrograph showing embedded Flash memory blocks occupying over half the microcontroller silicon area.",
     "Travis Goodspeed CC0 显微实拍，片上嵌入式 Flash 存储阵占据芯片过半面积。", [], False),
    ("epop_intel_486dx", "epop_intel_486dx.jpg",
     "Intel 80486DX-33 (First Pipelined x86 with On-Die FPU & L1)", "Intel 80486DX-33 (初代集成 FPU 与 L1 缓存的 x86)",
     "Intel", "classic", "i486 Pipelined x86 + x87 FPU + 8KB L1", "Intel 1000nm", 1989, 173.0, 16.5, 10.5, 0.00118, "Optical Die Shot", "Intel 486DX",
     "Landmark 1989 x86 processor integrating an 8 KB L1 cache (bottom center) and hardware x87 FPU directly onto the main CPU die.",
     "1989 年里程碑式 x86 处理器，首次将 8 KB 一级缓存与硬件浮点单元集成于单颗芯片。", [], False),
]

for row in commons_defs:
    slug, fn, name, nameZh, vend, cat, arch, node, yr, area, w, h, tr, stype, cg, sEn, sZh, regs, feat = row
    art, ag, lic, plat, surl = stage_meta(slug)
    DIESHOTS.append(mk_shot(slug, fn, name, nameZh, vend, cat, arch, node, yr, area, w, h, tr, stype, cg, art, ag, lic, plat, surl, sEn, sZh, regs, feat))

# --- 44 VISUALLY-AUDITED KURNAL INSIGHTS SHOTS (ALL ATTRIBUTED TO KURNAL) ---
kurnal_defs = [
    # Apple
    ("kurnal_apple_m1", "kurnal_apple_m1.webp", "Apple M1 (Metal/Floorplan View, Kurnal)", "Apple M1 架构视图 (Kurnal)",
     "Apple", "cpu", "Firestorm (4P) + Icestorm (4E) + 8-Core GPU", "TSMC N5", 2020, 118.9, 10.9, 10.9, 16.0, "Color-Enhanced Die Shot", "Apple M1",
     "Kurnal's high-contrast view of Apple M1 highlighting CPU clusters, GPU array, and ANE. Switch to Fritzchens Fritz's polysilicon capture to compare raw transistor structures.",
     "Kurnal 出品的 Apple M1 高对比度视图，可与 Fritzchens Fritz 多晶硅原图一键切换对照。", False),
    ("kurnal_apple_m1pro", "kurnal_apple_m1pro.webp", "Apple M1 Pro (8P+2E + 16-Core GPU, Kurnal)", "Apple M1 Pro (8大2小 + 16核 GPU, Kurnal)",
     "Apple", "cpu", "Firestorm (8P) + Icestorm (2E) + 16-Core GPU + 256-bit LPDDR5", "TSMC N5", 2021, 245.0, 18.8, 13.0, 33.7, "Color-Enhanced Die Shot", "Apple M1 Pro",
     "Doubles M1's Firestorm cluster and GPU count while expanding memory bandwidth to 200 GB/s across 256-bit LPDDR5.",
     "双 4 核 Firestorm 集群与双倍 16 核 GPU，外围升级为 256-bit LPDDR5 物理层。", False),
    ("kurnal_apple_m2", "kurnal_apple_m2.webp", "Apple M2 (Avalanche 4P + Blizzard 4E + 10-Core GPU, Kurnal)", "Apple M2 全芯片实拍 (Kurnal)",
     "Apple", "cpu", "Avalanche (4P) + Blizzard (4E) + 10-Core GPU + 128-bit LPDDR5", "TSMC N5P", 2022, 155.2, 13.0, 11.9, 20.0, "Color-Enhanced Die Shot", "Apple M2",
     "Shows the +30% die area expansion from M1 (119 -> 155 mm2) driven by 16 MB shared L2, 10-core GPU, and the famous +73% LPDDR4X->LPDDR5 PHY jump.",
     "相比 M1 面积扩大 30%，清晰展示 16 MB 共享 L2、10 核 GPU 与暴涨 73% 的 LPDDR5 物理层。", False),
    ("kurnal_apple_m3", "kurnal_apple_m3.webp", "Apple M3 (First 3nm N3B Mac SoC, Kurnal)", "Apple M3 首款 3nm N3B 芯片实拍 (Kurnal)",
     "Apple", "cpu", "Everest (4P) + Sawtooth (4E) + 10-Core RT GPU", "TSMC N3B", 2023, 146.0, 13.3, 11.0, 25.0, "Color-Enhanced Die Shot", "Apple M3",
     "First 3nm (TSMC N3B) Mac chip packing 25B transistors into 146 mm2 with hardware ray tracing and Dynamic Caching GPU cores.",
     "首款 TSMC N3B 桌面芯片，146 mm2 内集成 250 亿晶体管并引入硬件光追与动态缓存 GPU。", False),
    ("kurnal_apple_m4", "kurnal_apple_m4.webp", "Apple M4 (10-Core CPU + 10-Core GPU + SME, Kurnal)", "Apple M4 (4P+6E + SME + 10核 GPU, Kurnal)",
     "Apple", "cpu", "M4 10-Wide (4P + 6E) + 10-Core GPU + 38 TOPS ANE", "TSMC N3E", 2024, 165.9, 12.7, 13.1, 28.0, "Color-Enhanced Die Shot", "Apple M4",
     "TSMC N3E flagship featuring 10-wide decode P-cores with SME matrix acceleration (~2.15 mm2 Only-L1), 6 ultra-efficient E-cores, and 128-bit LPDDR5X.",
     "TSMC N3E 旗舰芯片，集成 10 发射 SME 大核（纯核约 2.15 mm2）、6 颗高能效小核与 38 TOPS 神经网络引擎。", True),
    ("kurnal_apple_a17pro", "kurnal_apple_a17pro.webp", "Apple A17 Pro (TSMC N3B Mobile Flagship, Kurnal)", "Apple A17 Pro (首款 3nm 手机旗舰, Kurnal)",
     "Apple", "cpu", "Everest (2P) + Sawtooth (4E) + 6-Core RT GPU", "TSMC N3B", 2023, 103.8, 8.2, 12.7, 19.0, "Optical Die Shot", "Apple A17 Pro",
     "Industry's first mass-produced 3nm smartphone SoC (103.8 mm2 on TSMC N3B) introducing hardware ray tracing and AV1 decode.",
     "全球首款量产 3nm 手机 SoC，103.8 mm2 内集成 190 亿晶体管。", False),
    ("kurnal_apple_a18pro", "kurnal_apple_a18pro.webp", "Apple A18 Pro (TSMC N3E Smartphone SoC, Kurnal)", "Apple A18 Pro (TSMC N3E 手机旗舰, Kurnal)",
     "Apple", "cpu", "M4-Class (2P + 4E) + 6-Core GPU + 24MB SLC", "TSMC N3E", 2024, 105.0, 8.3, 12.7, 20.0, "Color-Enhanced Die Shot", "Apple A18 Pro",
     "TSMC N3E smartphone SoC sharing the M4 10-wide P-core microarchitecture with expanded 16 MB P-cluster L2 and 24 MB System-Level Cache.",
     "与 M4 同源的 N3E 手机旗舰，2 颗超大核独享大容量 L2 并配备 24 MB 系统级缓存。", False),
    ("kurnal_apple_a19pro", "kurnal_apple_a19pro.webp", "Apple A19 Pro (TSMC N3P Annotated, Kurnal)", "Apple A19 Pro (TSMC N3P 标注实拍, Kurnal)",
     "Apple", "cpu", "M5-Class S-Core (2P @ 4.26 GHz + 4E) + 6-Core GPU", "TSMC N3P", 2025, 98.7, 8.03, 12.29, 22.0, "Annotated Die Shot", "Apple A19 Pro",
     "Calibrated 8.03 x 12.29 mm (98.7 mm2) TSMC N3P die shot annotated by Kurnal with dual 4.26 GHz P-cores, 4 E-cores, 6 GPU cores, and SLC blocks.",
     "精确标定 8.03 x 12.29 mm（98.7 mm2）的 TSMC N3P 实拍标注图，清晰标出双 4.26 GHz 大核、4 小核与 6 核 GPU。", False),
    # AMD
    ("kurnal_amd_zen4_ccd", "kurnal_amd_zen4_ccd.webp", "AMD Zen 4 Raphael CCD (8-Core + 32MB L3, Kurnal)", "AMD Zen 4 Raphael 8核 CCD 实拍 (Kurnal)",
     "AMD", "cpu", "Zen 4 (8C @ 3.84 mm2 w/ L2 + 32MB L3)", "TSMC N5", 2022, 71.0, 10.6, 6.7, 6.57, "Color-Enhanced Die Shot", "AMD Zen 4 CCD",
     "Iconic 71 mm2 TSMC N5 compute chiplet where AMD officially confirmed 3.84 mm2 per core including 1 MB private L2.",
     "经典的 71 mm2 TSMC N5 计算小芯片，AMD 官方确认单核含 1 MB 私有 L2 为 3.84 mm2。", False),
    ("kurnal_amd_zen5_ccd", "kurnal_amd_zen5_ccd.webp", "AMD Zen 5 Granite Ridge CCD (Annotated, Kurnal)", "AMD Zen 5 9900X CCD 标注图 (Kurnal)",
     "AMD", "cpu", "Zen 5 Eldora (8C + 32MB L3 + Dual GMI3)", "TSMC N4P", 2024, 70.6, 8.9, 7.9, 8.32, "Annotated Die Shot", "AMD Zen 5 CCD",
     "Annotated Zen 5 CCD from Ryzen 9 9900X clearly marking all 8 cores, central 32 MB L3, and dual GMI3 links. Compare directly against Fritzchens Fritz's raw polysilicon shot!",
     "锐龙 9 9900X 的 Zen 5 CCD 标注图，清晰标出 8 颗核心、32 MB L3 与双 GMI3 互连；可与 Fritzchens Fritz 原始多晶硅图切换对照。", False),
    ("kurnal_amd_strix_point", "kurnal_amd_strix_point.webp", "AMD Strix Point (4x Zen 5 + 8x Zen 5c + 16 CU RDNA 3.5, Kurnal)", "AMD Strix Point 大小核混合 APU 实拍 (Kurnal)",
     "AMD", "apu", "4x Zen 5 + 8x Zen 5c + 16 CU RDNA 3.5 + XDNA2 NPU", "TSMC N4P", 2024, 225.6, 12.06, 18.71, 24.0, "Color-Enhanced Die Shot", "AMD Strix Point",
     "Calibrated 12.06 x 18.71 mm (225.6 mm2) N4P monolithic APU showcasing Zen 5 vs compact Zen 5c side-by-side on the exact same die.",
     "精确尺寸 12.06 x 18.71 mm 的 N4P 混合架构 APU，同芯片直观对比 Zen 5 大核与高密 Zen 5c 核心面积差异。", False),
    ("kurnal_amd_strix_halo_igpu", "kurnal_amd_strix_halo_igpu.webp", "AMD Strix Halo 40-CU RDNA 3.5 I/O & GPU Die (Annotated, Kurnal)", "AMD Strix Halo 40-CU 核显与 I/O 巨芯标注图 (Kurnal)",
     "AMD", "gpu", "40 CU RDNA 3.5 + 32MB MALL + 256-bit LPDDR5X + XDNA2", "TSMC N4P", 2025, 307.6, 19.20, 16.02, 30.0, "Annotated Die Shot", "AMD Strix Halo",
     "Calibrated 19.20 x 16.02 mm (307.6 mm2) giant I/O + 40-CU RDNA 3.5 GPU die paired with two Zen 5 CCDs in Ryzen AI Max+ 395.",
     "307.6 mm2 巨型核显与 I/O 主芯片，集成 40 组 RDNA 3.5 CU、32 MB MALL 缓存与 256-bit LPDDR5X 控制器。", False),
    ("kurnal_amd_phoenix1", "kurnal_amd_phoenix1.webp", "AMD Phoenix1 (Ryzen 7040/8700G, 8x Zen 4 + 12 CU, Kurnal)", "AMD Phoenix1 (8核 Zen 4 + 12 CU RDNA 3, Kurnal)",
     "AMD", "apu", "8x Zen 4 (16MB L3) + 12 CU RDNA 3 + XDNA NPU", "TSMC N4", 2023, 176.8, 11.11, 15.91, 25.0, "Color-Enhanced Die Shot", "AMD Phoenix1",
     "Calibrated 11.11 x 15.91 mm (176.8 mm2) monolithic Zen 4 APU demonstrating 16 MB L3 mobile cache sizing versus desktop 32 MB CCD.",
     "11.11 x 15.91 mm 的单芯片 Zen 4 APU，采用 16 MB L3 缓存配置。", False),
    ("kurnal_amd_phoenix2", "kurnal_amd_phoenix2.webp", "AMD Phoenix2 (2x Zen 4 + 4x Zen 4c Monolithic, Kurnal)", "AMD Phoenix2 (2x Zen 4 + 4x Zen 4c 同芯对照, Kurnal)",
     "AMD", "apu", "2x Zen 4 + 4x Zen 4c + 4 CU RDNA 3", "TSMC N4", 2023, 136.0, 9.06, 15.01, 15.0, "Color-Enhanced Die Shot", "AMD Phoenix2",
     "Calibrated 9.06 x 15.01 mm (136.0 mm2) die putting Zen 4 and 35%-smaller Zen 4c cores directly next to each other on one piece of silicon.",
     "9.06 x 15.01 mm 单芯片同屏展示 Zen 4 与面积缩小 35% 的 Zen 4c 核心，是标准单元库微缩的教科书实证。", False),
    ("kurnal_amd_navi21", "kurnal_amd_navi21.webp", "AMD Navi 21 (RX 6900 XT, 80 CU + 128MB Infinity Cache, Kurnal)", "AMD Navi 21 (RX 6900 XT + 128MB 无限缓存, Kurnal)",
     "AMD", "gpu", "RDNA 2 (80 CU + 128MB Infinity Cache + 256-bit GDDR6)", "TSMC N7", 2020, 520.0, 18.3, 28.4, 26.8, "Color-Enhanced Die Shot", "AMD Navi 21",
     "Pioneered massive on-die 128 MB Infinity Cache SRAM flanking the 80 RDNA 2 CUs so a 256-bit bus could rival 384-bit rivals.",
     "开创性在 80 组 RDNA 2 CU 两侧部署 128 MB 巨型无限缓存 SRAM，使 256-bit 显存位宽匹敌 384-bit 旗舰。", False),
    ("kurnal_amd_xsx", "kurnal_amd_xsx.webp", "Microsoft Xbox Series X Scarlett APU (52 CU RDNA 2, Kurnal)", "Xbox Series X Scarlett 定制 APU (52 CU, Kurnal)",
     "AMD", "apu", "Zen 2 (8C) + RDNA 2 (52 CU / 56 Phys) + 320-bit GDDR6", "TSMC N7e", 2020, 360.4, 22.8, 15.8, 15.3, "Color-Enhanced Die Shot", "AMD Xbox Series X",
     "360.4 mm2 custom console APU packing 56 physical RDNA 2 CUs (52 enabled) and a 320-bit GDDR6 memory bus.",
     "360.4 mm2 定制主机芯片，拥有 56 组物理 RDNA 2 CU（开启 52 组）与 320-bit GDDR6。", False),
    # Intel
    ("kurnal_intel_alder_lake", "kurnal_intel_alder_lake.webp", "Intel Alder Lake-S (8P+8E, 10.20x20.39 mm, Kurnal)", "Intel Alder Lake-S 12900K 实拍 (Kurnal)",
     "Intel", "cpu", "Golden Cove (8P) + Gracemont (8E) + 30MB L3", "Intel 7", 2021, 208.0, 20.39, 10.20, 14.0, "Optical Die Shot", "Intel Alder Lake-S",
     "Calibrated 20.39 x 10.20 mm (208.0 mm2) Intel 7 hybrid x86 debut die where PCIe 5.0 x8 and PCIe 4.0 x8 PHYs sit side-by-side.",
     "精确标定 20.39 x 10.20 mm 的首代桌面混合架构 x86 芯片，也是同节点对比 PCIe 5.0 与 4.0 PHY 的实测基准。", False),
    ("kurnal_intel_raptor_lake", "kurnal_intel_raptor_lake.webp", "Intel Raptor Lake-S 13900K (Clean Die, 10.78x23.40 mm, Kurnal)", "Intel 13900K 无遮挡裸片实拍 (Kurnal)",
     "Intel", "cpu", "Raptor Cove (8P) + Gracemont (16E) + 36MB L3", "Intel 7", 2022, 252.3, 23.40, 10.78, 25.9, "Optical Die Shot", "Intel Raptor Lake-S",
     "Clean unlabelled 23.40 x 10.78 mm Raptor Lake-S capture by Kurnal. Switch seamlessly to JmsDoug's annotated overlay or Fritzchens Fritz's 20x E-core close-up!",
     "Kurnal 实拍的 23.40 x 10.78 mm 13900K 无标注原图，支持与 JmsDoug 标注图及 Fritzchens Fritz 20x 小核原图一键切换。", False),
    ("kurnal_intel_meteor_compute", "kurnal_intel_meteor_compute.webp", "Intel Meteor Lake-U Compute Tile (2P+8E Intel 4 EUV, 8.00x4.94 mm, Kurnal)", "Intel Meteor Lake-U 2P+8E 计算砖 (首款 Intel 4 EUV, Kurnal)",
     "Intel", "cpu", "Redwood Cove (2P) + Crestmont (8E) + 12MB L3", "Intel 4", 2023, 39.5, 8.00, 4.94, 5.2, "Color-Enhanced Die Shot", "Intel Meteor Lake",
     "Calibrated 8.00 x 4.94 mm (39.5 mm2) Intel 4 EUV Meteor Lake-U 2P+8E Compute Tile housing 2 top Redwood Cove P-cores, central 12 MB L3 ring, and two bottom 4-core Crestmont clusters.",
     "首款量产 Intel 4 EUV 2P+8E 计算砖（约 39.5 mm2）：顶部为 2 颗 Redwood Cove 大核，中央为 12 MB L3 环，底部为 2 组 4 核 Crestmont 小核簇。", False),
    ("kurnal_intel_lunar_compute", "kurnal_intel_lunar_compute.webp", "Intel Lunar Lake Compute Tile (TSMC N3B, 8.58x16.27 mm, Kurnal)", "Intel Lunar Lake N3B 计算砖单芯片实拍 (Kurnal)",
     "Intel", "cpu", "Lion Cove (4P) + Skymont (4LPE) + 8-Core Xe2 + NPU4", "TSMC N3B", 2024, 139.6, 16.27, 8.58, 17.8, "Color-Enhanced Die Shot", "Intel Lunar Lake",
     "Calibrated 16.27 x 8.58 mm (139.6 mm2) isolated TSMC N3B Compute Tile (horizontally mirrored vs package shot: 4x Lion Cove + L3 on left, 4x Skymont LP-E + NPU4 + Media/Display in center, 8-core Xe2-LPG GPU on right).",
     "精确标定 16.27 x 8.58 mm 的孤立 N3B 计算砖（与全封装图为左右镜像）：左侧为 4 颗 Lion Cove 大核 + 12MB L3，中部为 4 颗 Skymont 小核、Display、NPU 4 与 Media/SLC，右侧为 8 核 Xe2-LPG 核显。", False),
    ("kurnal_intel_arrow_compute", "kurnal_intel_arrow_compute.webp", "Intel Arrow Lake-S Compute Tile (TSMC N3B, 7.82x15.01 mm, Kurnal)", "Intel Arrow Lake-S N3B 计算砖单芯片实拍 (Kurnal)",
     "Intel", "cpu", "Lion Cove (8P) + Skymont (16E) + 36MB L3", "TSMC N3B", 2024, 117.4, 15.01, 7.82, 17.8, "Color-Enhanced Die Shot", "Intel Arrow Lake",
     "Calibrated 15.01 x 7.82 mm (117.4 mm2) desktop Compute Tile on TSMC N3B displaying interleaved Lion Cove P-cores and 4-core Skymont clusters along the L3 ring.",
     "精确标定 15.01 x 7.82 mm 的桌面端 N3B 计算砖，清晰展现交错排布的 8 颗 Lion Cove 大核与 4 组 16 核 Skymont 簇。", False),
    ("kurnal_intel_dg2_512", "kurnal_intel_dg2_512.webp", "Intel Arc Alchemist ACM-G10 (DG2-512, 32 Xe-Cores, Kurnal)", "Intel Arc 锐炫 ACM-G10 (A770, 32 Xe 核, Kurnal)",
     "Intel", "gpu", "Xe-HPG (32 Xe-Cores / 512 EU + 16MB L2 + 256-bit GDDR6)", "TSMC N6", 2022, 406.0, 24.8, 16.4, 21.7, "Color-Enhanced Die Shot", "Intel ACM-G10",
     "Intel's 406 mm2 discrete gaming GPU on TSMC N6 with 32 Xe-Cores packing XMX matrix arrays and hardware ray tracing.",
     "TSMC N6 工艺 406 mm2 独立显卡核心，32 组 Xe 核心集成 XMX 矩阵引擎与光追单元。", False),
    ("kurnal_intel_sapphire_rapids", "kurnal_intel_sapphire_rapids.webp", "Intel Xeon Sapphire Rapids XCC Tile (15-Core EMIB, Kurnal)", "Intel 至强 Sapphire Rapids 单颗 15 核 Tile (Kurnal)",
     "Intel", "cpu", "Golden Cove Server (15C + AMX + EMIB Links)", "Intel 7", 2023, 417.6, 20.31, 20.56, 25.0, "Optical Die Shot", "Intel Sapphire Rapids",
     "Calibrated 20.31 x 20.56 mm (417.6 mm2) single compute tile; four such tiles join via EMIB bridges to build a 60-core Xeon Max/SP.",
     "单颗面积即高达 417.6 mm2 的服务器 Tile，通过 EMIB 硅桥四片互连组成 60 核至强。", False),
    # NVIDIA
    ("kurnal_nvidia_gb202", "kurnal_nvidia_gb202.webp", "NVIDIA GB202 (RTX 5090 Blackwell, 750 mm2, Kurnal)", "NVIDIA GB202 (RTX 5090 Blackwell 750 mm2 巨芯, Kurnal)",
     "NVIDIA", "gpu", "Blackwell (192 SM / 12 GPC + 128MB L2 + 512-bit GDDR7)", "TSMC 4N", 2025, 750.0, 24.2, 31.0, 92.2, "Annotated Die Shot", "NVIDIA GB202",
     "Near-reticle 750 mm2 Blackwell flagship featuring 192 SMs across 12 GPCs, a massive central L2 spine, and 512-bit PAM3 GDDR7 PHYs wrapping the perimeter.",
     "逼近光罩极限的 750 mm2 RTX 5090 旗舰芯片，集成 192 组 SM、巨型中央 L2 缓存与 512-bit GDDR7 PHY。", True),
    ("kurnal_nvidia_ad102", "kurnal_nvidia_ad102.webp", "NVIDIA AD102 (RTX 4090, 96MB L2 Spine, Kurnal)", "NVIDIA AD102 (RTX 4090 96MB L2 脊柱标注图, Kurnal)",
     "NVIDIA", "gpu", "Ada Lovelace (144 SM / 12 GPC + 96MB L2 + 384-bit GDDR6X)", "TSMC 4N", 2022, 608.5, 24.0, 25.4, 76.3, "Annotated Die Shot", "NVIDIA AD102",
     "Stripped floorplan capture of RTX 4090 AD102 revealing the gigantic 96 MB central L2 cache wall (~36 mm2) and 12 GPC array. Compare directly with Fritzchens Fritz's IR scan!",
     "清晰展示 AD102 中央约 36 mm2 的 96 MB 巨型 L2 缓存墙与 12 组 GPC；可与 Fritzchens Fritz 红外图切换对照。", True),
    ("kurnal_nvidia_ga100", "kurnal_nvidia_ga100.webp", "NVIDIA GA100 (A100, Kurnal View)", "NVIDIA GA100 (A100 826 mm2 视图, Kurnal)",
     "NVIDIA", "gpu", "Ampere HPC (128 SM + 40MB L2 + 6x HBM2e)", "TSMC N7", 2020, 826.0, 25.0, 33.0, 54.2, "Optical Die Shot", "NVIDIA GA100",
     "Kurnal's high-detail capture of NVIDIA A100 GA100; compare side-by-side with the Wikimedia Commons CC-BY capture.",
     "Kurnal 出品的 A100 GA100 实拍，支持与 Wikimedia Commons 原图双源切换对比。", False),
    ("kurnal_nvidia_ga102", "kurnal_nvidia_ga102.webp", "NVIDIA GA102 (RTX 3090 Stripped Floorplan, Kurnal)", "NVIDIA GA102 (RTX 3090 剥离电路原图, Kurnal)",
     "NVIDIA", "gpu", "Ampere (84 SM / 7 GPC + 6MB L2 + 384-bit GDDR6X)", "Samsung 8N", 2020, 628.4, 24.4, 25.7, 28.3, "Color-Enhanced Die Shot", "NVIDIA GA102",
     "Clean circuit-level capture of Samsung 8N GA102 showing all 7 GPCs and slim 6 MB L2 versus AD102's 96 MB L2. Switch to Fritzchens Fritz's IR capture to compare!",
     "三星 8N GA102 清晰电路实拍，与 AD102 对比可见 L2 缓存从 6 MB 暴增至 96 MB 的震撼变化。", False),
    ("kurnal_nvidia_gb10", "kurnal_nvidia_gb10.webp", "NVIDIA GB10 Grace Blackwell Desktop SoC (20-Core ARM + Blackwell, Kurnal)", "NVIDIA GB10 (10x X925 + 10x A725 + Blackwell GPU, Kurnal)",
     "NVIDIA", "apu", "10x Cortex-X925 + 10x A725 (N3E) + Blackwell GPU Chiplet", "TSMC N3E + 4N", 2025, 290.0, 25.75, 11.26, 50.0, "Annotated Die Shot", "NVIDIA GB10",
     "Co-designed with MediaTek: pairs a 20-core ARM CPU die (two 5x X925 + 5x A725 clusters with 16MB + 8MB L3!) directly with a Blackwell GPU die via NVLink-C2C!",
     "与联发科联合设计的双芯桌面 AI 超级计算芯片：左侧 ARM 计算砖集成 10 颗 X925（分 16MB 与 8MB L3 双簇）与 10 颗 A725，经由 NVLink-C2C 直连右侧 Blackwell GPU！", False),
    ("kurnal_nvidia_tu102", "kurnal_nvidia_tu102.webp", "NVIDIA TU102 (RTX 2080 Ti, 754 mm2 Giant, Kurnal)", "NVIDIA TU102 (RTX 2080 Ti 754 mm2 巨芯, Kurnal)",
     "NVIDIA", "gpu", "Turing (72 SM / 6 GPC + 6MB L2 + 384-bit GDDR6)", "TSMC 12FFN", 2018, 754.0, 24.5, 30.8, 18.6, "Optical Die Shot", "NVIDIA TU102",
     "Massive 754 mm2 first-gen ray-tracing flagship on TSMC 12FFN.",
     "TSMC 12FFN 上面积高达 754 mm2 的初代光追消费级卡皇。", False),
    ("kurnal_nvidia_thor", "kurnal_nvidia_thor.webp", "NVIDIA Drive Thor (14x Neoverse V3AE + Blackwell AI GPU, Kurnal)", "NVIDIA Thor 车载超算芯片 (Neoverse V3AE + Blackwell, Kurnal)",
     "NVIDIA", "gpu", "14x Neoverse V3AE + Blackwell Automotive GPU", "TSMC 4N", 2025, 580.0, 29.0, 20.0, 70.0, "Color-Enhanced Die Shot", "NVIDIA Thor",
     "Automotive AI superchip pairing 14 ARM Neoverse V3AE cores (upper right) with a huge Blackwell FP4/FP8 inference engine.",
     "新一代车载自动驾驶超算芯片，右上角清晰排布 14 核 Neoverse V3AE CPU 与巨型 Blackwell 推理阵列。", False),
    # Qualcomm, MediaTek, Samsung, Xiaomi, Huawei, Google, Loongson, Tesla, Ampere
    ("kurnal_qc_8elite", "kurnal_qc_8elite.webp", "Qualcomm Snapdragon 8 Elite SM8750 (Oryon Gen 2, Kurnal)", "高通骁龙 8 至尊版 SM8750 标注实拍 (Kurnal)",
     "Qualcomm", "cpu", "2x Oryon-L + 6x Oryon-M (24MB L2) + Adreno 830", "TSMC N3E", 2024, 124.1, 11.8, 10.5, 24.0, "Annotated Die Shot", "Snapdragon 8 Elite",
     "Mobile debut of Qualcomm's custom Oryon core on TSMC N3E with dual 12 MB shared L2 clusters (24 MB total L2) and sliced Adreno 830 GPU.",
     "高通自研 Oryon 手机首发，TSMC N3E 工艺配备双 12 MB 簇共享 L2（合计 24 MB）与切片式 Adreno 830 GPU。", False),
    ("kurnal_qc_xelite", "kurnal_qc_xelite.webp", "Qualcomm Snapdragon X Elite SC8380 (12x Oryon, Kurnal)", "高通骁龙 X Elite (12核 Oryon PC 芯片, Kurnal)",
     "Qualcomm", "cpu", "12x Oryon (3x 4C Clusters, 42MB Cache) + Adreno X1", "TSMC N4P", 2024, 169.6, 13.0, 13.0, 27.0, "Color-Enhanced Die Shot", "Snapdragon X Elite",
     "169.6 mm2 Windows-on-ARM laptop SoC clearly showing three symmetric 4-core Oryon clusters around 12 MB L2 blocks.",
     "169.6 mm2 WoA 笔记本芯片，三组对称 4 核 Oryon 集群与 12 MB 共享 L2 结构十分规整。", False),
    ("kurnal_qc_8elite_gen5", "kurnal_qc_8elite_gen5.webp", "Qualcomm Snapdragon 8 Elite Gen 5 SM8850 (Oryon 3rd Gen, Kurnal)", "高通骁龙 8 至尊版 Gen 5 SM8850 标注实拍 (Kurnal)",
     "Qualcomm", "cpu", "2x Oryon 3rd Gen (4.61 GHz) + 6x Oryon-M + Adreno 840", "TSMC N3P", 2025, 126.0, 11.9, 10.6, 26.0, "Annotated Die Shot", "Snapdragon 8 Elite Gen 5",
     "TSMC N3P 3rd-gen Oryon mobile flagship featuring 4.61 GHz prime cores with SME, 24 MB L2, and 1.2 GHz Adreno 840.",
     "TSMC N3P 第三代自研 Oryon 手机旗舰，双超大核冲至 4.61 GHz 并新增 SME 矩阵单元。", False),
    ("kurnal_mtk_d9400", "kurnal_mtk_d9400.webp", "MediaTek Dimensity 9400 MT6991 (Cortex-X925 + Immortalis-G925, Kurnal)", "联发科天玑 9400 标注实拍 (Cortex-X925, Kurnal)",
     "MediaTek", "cpu", "1x Cortex-X925 + 3x X4 + 4x A720 + 12MB L3 + 10MB SLC", "TSMC N3E", 2024, 150.0, 12.7, 11.8, 29.1, "Annotated Die Shot", "Dimensity 9400",
     "All-big-core TSMC N3E flagship pairing 1x Cortex-X925 (2 MB L2), 3x X4, 4x A720, 12 MB L3, 10 MB SLC, and 12-core Immortalis-G925.",
     "全大核 N3E 旗舰，采用 1x X925 + 3x X4 + 4x A720 组合，配备 12 MB L3 与 10 MB 系统缓存。", False),
    ("kurnal_mtk_d9500", "kurnal_mtk_d9500.webp", "MediaTek Dimensity 9500 MT6993 (ARM C1-Ultra @ 4.21 GHz, Kurnal)", "联发科天玑 9500 标注实拍 (ARM C1-Ultra 4.21 GHz, Kurnal)",
     "MediaTek", "cpu", "1x C1-Ultra (4.21 GHz) + 3x C1-Prem + 4x C1-Pro + 16MB L3", "TSMC N3P", 2025, 152.0, 13.0, 11.7, 31.0, "Annotated Die Shot", "Dimensity 9500",
     "TSMC N3P mobile powerhouse pushing ARM's C1-Ultra to 4.21 GHz with 16 MB L3 and Mali G1-Ultra MP12.",
     "TSMC N3P 手机旗舰，将 ARM C1-Ultra 推至 4.21 GHz 高频并配备 16 MB L3 缓存。", False),
    ("kurnal_samsung_e2600", "kurnal_samsung_e2600.webp", "Samsung Exynos 2600 (First Commercial 2nm SF2 GAA SoC, Kurnal)", "三星 Exynos 2600 首款商用 2nm SF2 标注实拍 (Kurnal)",
     "Samsung", "cpu", "1x C1-Ultra (3.8 GHz) + C1-Pro + 16MB L3 + 24MB SLC + Xclipse 960", "Samsung SF2", 2026, 141.2, 12.95, 10.90, 28.0, "Annotated Die Shot", "Exynos 2600",
     "Calibrated 12.95 x 10.90 mm (141.2 mm2) historic first commercial 2nm GAA mobile SoC (Samsung SF2), sporting C1-Ultra, 16 MB L3, 24 MB SLC, and RDNA 4-based Xclipse 960 GPU.",
     "精确尺寸 12.95 x 10.90 mm 的全球首款商用 2nm GAA 手机芯片（三星 SF2），集成 C1-Ultra、16 MB L3、24 MB SLC 与基于 RDNA 4 的 Xclipse 960 GPU。", False),
    ("kurnal_samsung_e2400", "kurnal_samsung_e2400.webp", "Samsung Exynos 2400 (10-Core Cortex-X4 + Xclipse 940, Kurnal)", "三星 Exynos 2400 标注实拍 (Cortex-X4, Kurnal)",
     "Samsung", "cpu", "1x X4 + 5x A720 + 4x A520 + RDNA 3 Xclipse 940", "Samsung SF4", 2024, 137.0, 12.6, 10.9, 20.0, "Annotated Die Shot", "Exynos 2400",
     "10-core Samsung 4LPP+ (SF4) mobile SoC with compact 1.24 mm2 Cortex-X4 core and 6-WGP RDNA 3 Xclipse 940 GPU.",
     "三星 SF4 工艺十核手机 SoC，可直观观察 1.24 mm2 紧凑型 Cortex-X4 大核与 6-WGP RDNA 3 GPU。", False),
    ("kurnal_xiaomi_xring_o1", "kurnal_xiaomi_xring_o1.webp", "Xiaomi XRING O1 (2x Cortex-X925 @ 3.9 GHz + 16-Core G925, Kurnal)", "小米玄戒 O1 标注实拍 (双 Cortex-X925, Kurnal)",
     "Xiaomi", "cpu", "2x Cortex-X925 + 6x A725 + 2x A520 + 16MB L3 + G925 MP16", "TSMC N3E", 2025, 109.0, 10.5, 10.4, 19.0, "Annotated Die Shot", "Xiaomi XRING O1",
     "Xiaomi's flagship 3nm N3E SoC featuring dual Cortex-X925 cores sharing 16 MB L3, 16-core Immortalis-G925 GPU, and custom 3-core ISP. Great case study in mobile ARM physical backend tuning.",
     "小米自研 3nm N3E 旗舰 SoC，集成双 Cortex-X925、16 MB L3、16 核 Immortalis-G925 GPU 与自研影像 ISP，是研究 ARM 不同厂商后端实现差异的绝佳样本。", False),
    ("kurnal_huawei_k9000s", "kurnal_huawei_k9000s.webp", "HiSilicon Kirin 9000S (TaiShan V120 + Maleoon 910, Kurnal)", "华为麒麟 9000S 标注实拍 (泰山 V120, Kurnal)",
     "Huawei", "cpu", "4x TaiShan V120 (SMT) + 4x A510 + Maleoon 910 + 5G Modem", "SMIC N+2", 2023, 107.0, 10.4, 10.3, 15.0, "Annotated Die Shot", "Kirin 9000S",
     "Landmark DUV 7nm-class SoC integrating custom SMT-capable TaiShan V120 cores, Maleoon 910 GPU, Ascend NPU, and integrated 5G baseband.",
     "国产 7nm 级工艺里程碑 SoC，集成支持超线程的自研泰山 V120 大核、马良 910 GPU 与 5G 基带。", False),
    ("kurnal_huawei_k9030", "kurnal_huawei_k9030.webp", "HiSilicon Kirin 9030 (10.94x12.95 mm Annotated, Kurnal)", "华为麒麟 9030 标注实拍 (10.94x12.95 mm, Kurnal)",
     "Huawei", "cpu", "TaiShan Next + 12MB L3 + 12MB SLC + Maleoon 935", "SMIC N+3", 2025, 141.7, 10.94, 12.95, 18.0, "Annotated Die Shot", "Kirin 9030",
     "Calibrated 10.94 x 12.95 mm (141.7 mm2) next-gen Kirin SoC with 12 MB L3, 12 MB SLC, Ascend NPU, and Maleoon 935 GPU.",
     "精确尺寸 10.94 x 12.95 mm 的新一代麒麟旗舰 SoC，配备 12 MB L3、12 MB SLC 与马良 935 GPU。", False),
    ("kurnal_google_tensor_g4", "kurnal_google_tensor_g4.webp", "Google Tensor G4 (Cortex-X4 + Custom TPU, Kurnal)", "Google Tensor G4 实拍 (Cortex-X4 + 自研 TPU, Kurnal)",
     "Google", "cpu", "1x Cortex-X4 + 3x A720 + 4x A520 + Google TPU", "Samsung SF4", 2024, 104.0, 11.1, 9.4, 15.0, "Color-Enhanced Die Shot", "Google Tensor G4",
     "Google's Pixel 9 SoC emphasizing on-die TPU AI silicon over peak CPU cache/clock density, illustrating why backend implementation heavily shapes ARM CPU PPA.",
     "谷歌 Pixel 9 芯片，将大量硅片面积倾斜至自研 TPU 与影像引擎，CPU 缓存与后端频率相对保守。", False),
    ("kurnal_loongson_3a6000", "kurnal_loongson_3a6000.webp", "Loongson 3A6000 (4x LA664, 11.59x9.98 mm, Kurnal)", "龙芯 3A6000 实拍 (11.59x9.98 mm, Kurnal)",
     "Loongson", "cpu", "4x LA664 6-Wide LoongArch (SMT) + 16MB L3 + DDR4", "12nm FinFET class", 2023, 115.7, 11.59, 9.98, 4.0, "Optical Die Shot", "Loongson 3A6000",
     "Calibrated 11.59 x 9.98 mm (115.7 mm2) die shot of Loongson 3A6000! Four giant symmetric LA664 cores + 16 MB L3 dominate the die.",
     "精确标定 11.59 x 9.98 mm（115.7 mm2）的龙芯 3A6000 实拍，四颗对称 6 发射 LA664 核心与 16 MB 共享 L3 极其工整。", False),
    ("kurnal_tesla_fsd", "kurnal_tesla_fsd.webp", "Tesla FSD Hardware 3 (HW3) Autonomous AI SoC (Dual NPU, Kurnal)", "特斯拉 FSD HW3 自动驾驶芯片实拍 (双 NPU 巨阵, Kurnal)",
     "Tesla", "gpu", "Dual 96x96 MAC NPUs (32MB SRAM each) + 12x ARM Cortex-A72 CPU", "Samsung 14nm LPC", 2019, 260.0, 20.5, 12.7, 6.0, "Color-Enhanced Die Shot", "Tesla FSD",
     "Textbook AI inference floorplan on Samsung 14nm: two enormous symmetric NPU MAC + 32 MB SRAM arrays fill over 60% of the entire 260 mm2 HW3 die.",
     "极具代表性的三星 14nm 专用 AI 推理布局：两组对称巨型 MAC 阵列与各 32 MB 本地 SRAM 占据 260 mm2 HW3 全芯超 60% 面积。", False),
    ("kurnal_ampere_altra", "kurnal_ampere_altra.webp", "Ampere Altra 80-Core Cloud ARM Server CPU (Kurnal)", "Ampere Altra 80 核云原生 ARM 服务器实拍 (Kurnal)",
     "Ampere", "cpu", "80x Neoverse N1 + 1MB L2/core + 8-Ch DDR4 + 128x PCIe 4.0", "TSMC N7", 2020, 560.0, 22.4, 25.0, 32.0, "Optical Die Shot", "Ampere Altra",
     "Massive 560 mm2 monolithic cloud server CPU packing 80 single-threaded Neoverse N1 cores in a clean 2D coherent mesh.",
     "560 mm2 单芯片云原生服务器处理器，80 颗 Neoverse N1 核心整齐排布于二维一致性网格中。", False),
]

for row in kurnal_defs:
    slug, fn, name, nameZh, vend, cat, arch, node, yr, area, w, h, tr, stype, cg, sEn, sZh, feat = row
    art, ag, lic, plat, surl = stage_meta(slug)
    DIESHOTS.append(mk_shot(slug, fn, name, nameZh, vend, cat, arch, node, yr, area, w, h, tr, stype, cg, art, ag, lic, plat, surl, sEn, sZh, [], feat))

for row in BATCH3_DIESHOTS:
    slug, fn, name, nameZh, vend, cat, arch, node, yr, area, w, h, tr, stype, cg, sEn, sZh, feat = row
    if slug == "kurnal_intel_edram_64mb":
        cat = "memory"
    art, ag, lic, plat, surl = batch3_meta(slug)
    DIESHOTS.append(mk_shot(slug, fn, name, nameZh, vend, cat, arch, node, yr, area, w, h, tr, stype, cg, art, ag, lic, plat, surl, sEn, sZh, [], feat))

# --- 40 VISUALLY-AUDITED BATCH 4 SHOTS (8EE6, OLD XEON/CORE, AMD BULLDOZER/EXCAVATOR, MEMORY DIES) ---
for row in BATCH4_DIESHOTS:
    slug, fn, name, nameZh, vend, cat, arch, node, yr, area, w, h, tr, stype, cg, sEn, sZh, feat = row
    art, ag, lic, plat, surl = batch4_meta(slug)
    DIESHOTS.append(mk_shot(slug, fn, name, nameZh, vend, cat, arch, node, yr, area, w, h, tr, stype, cg, art, ag, lic, plat, surl, sEn, sZh, [], feat))

DIESHOT_BY_SLUG = {d["slug"]: d for d in DIESHOTS}

# Attach visually verified floorplan regions for 18 flagship dies + full-library audited regions
from flagship_regions_18 import FLAGSHIP_REGIONS_18  # noqa: E402

def _poly_area_norm(pts):
    acc = 0.0
    for i in range(len(pts)):
        x1, y1 = pts[i]
        x2, y2 = pts[(i + 1) % len(pts)]
        acc += x1 * y2 - x2 * y1
    return abs(acc) / 2.0

def _attach_regions(slug_map, overwrite=False):
    for slug, regs in slug_map.items():
        shot = DIESHOT_BY_SLUG.get(slug)
        if not shot or not regs:
            continue
        if shot.get("regions") and not overwrite:
            continue
        da = float(shot.get("dieAreaMm2") or 0)
        norm_regs = []
        for r in regs:
            pts = [[round(max(0.0, min(1.0, float(p[0]))), 3), round(max(0.0, min(1.0, float(p[1]))), 3)] for p in r.get("points", [])]
            if len(pts) < 3:
                continue
            area_mm2 = r.get("areaMm2")
            if area_mm2 is None and da > 0:
                area_mm2 = round(_poly_area_norm(pts) * da, 1)
            norm_regs.append({
                "label": str(r["label"]).replace("\u2014", "-").replace("\u2013", "-"),
                "labelZh": str(r["labelZh"]).replace("\u2014", "-").replace("\u2013", "-"),
                "type": r.get("type", "cpu"),
                "areaMm2": round(float(area_mm2 or 0), 1),
                "shape": "polygon",
                "points": pts,
            })
        if norm_regs:
            shot["regions"] = norm_regs

_attach_regions(FLAGSHIP_REGIONS_18, overwrite=True)
HAND_AUDITED_GOLD_SLUGS = {
    "intel_arrow_lake",
    "intel_skylake_sp_xcc",
    "intel_coffee_lake_9900k",
    "intel_rocket_lake_cypress",
    "kurnal_intel_arrow_compute",
    "kurnal_apple_a20pro",
    "intel_lunar_lake_poly",
    "intel_raptor_lake_13900k_labelled",
    "kurnal_intel_lunar_compute",
}
ALL_DIE_REGIONS_JSON = Path(__file__).resolve().parent / "all_die_regions.json"
if ALL_DIE_REGIONS_JSON.exists():
    _all_regions_payload = {
        k: v for k, v in json.loads(ALL_DIE_REGIONS_JSON.read_text(encoding="utf-8")).items()
        if k not in HAND_AUDITED_GOLD_SLUGS
    }
    _attach_regions(_all_regions_payload, overwrite=True)

# ==============================================================================
# 2. EXPANDED 49-VARIANT CPU SINGLE-CORE PPA DATASET (ALL REAL BACKEND & CACHE CONFIGS)
# ==============================================================================
# Every SPECint2017 score & clock comes directly from David Huang's benchview.hjc.im (2026-04)
# except explicitly noted Geekerwan/estimated mobile variants (Dimensity 9400 / 9500).
# Area definitions: Only L1 (core + L1I/D), With L2 (+ private L2 or cluster L2/N), With L3 (+ per-core L3/SLC share).
# Note: On Loongson 3A6000, Kurnal's calibrated 115.7 mm2 die refines LA664 area to 4.95 / 5.65 / 8.85 mm2!

CPU_PPA = [
    # --- APPLE SILICON (9 real implementations) ---
    {
        "core_id": "apple_m5_s", "vendor": "Apple", "arch_group": "Apple M5 S-Core",
        "implementer": "Apple M5 (4.61 GHz)", "microarch": "Apple M5 S-Core", "core_type": "P-Core",
        "reference_chip": "Apple M5 (macOS 26.4, 16K page)", "isa": "ARM64", "foundry": "TSMC",
        "process_node": "TSMC N3P", "node_logic_density": 224.6, "year": 2025,
        "clock_ghz": 4.61, "specint2017_1t": 15.40, "specfp2017_1t": 16.90, "core_power_w": 5.8,
        "area_only_l1_mm2": 2.35, "area_with_l2_mm2": 3.55, "area_with_l3_mm2": 4.45,
        "cache_config": "4MB L2/c (16MB/4) + 3MB SLC", "is_best_for_arch": True, "is_best_for_vendor": True,
        "area_source": "A19 Pro N3P 98.7 mm2 die shot scaled to M5 S-Core",
        "spec_source": "David Huang benchview.hjc.im (Public Domain, 2026-04)",
        "notes_en": "Flagship 10-wide ARMv9.2 S-core on TSMC N3P achieving 15.4 SPECint (3.34/GHz); macOS 16K page adds ~3-4% vs 4K Linux.",
        "notes_zh": "TSMC N3P 旗舰 10 宽 S 大核，SPECint2017 达 15.4（3.34/GHz）；注：macOS 16K 页约比 4K Linux 高 3-4%。"
    },
    {
        "core_id": "apple_m5pro_p_mid", "vendor": "Apple", "arch_group": "Apple M5 Mid-P",
        "implementer": "Apple M5 Pro (P-Mid @ 4.38 GHz)", "microarch": "Apple M5 Pro Mid P-Core", "core_type": "P-Core",
        "reference_chip": "Apple M5 Pro (P-core, macOS 26.4)", "isa": "ARM64", "foundry": "TSMC",
        "process_node": "TSMC N3P", "node_logic_density": 224.6, "year": 2026,
        "clock_ghz": 4.38, "specint2017_1t": 10.30, "specfp2017_1t": 11.40, "core_power_w": 3.4,
        "area_only_l1_mm2": 1.48, "area_with_l2_mm2": 2.15, "area_with_l3_mm2": 2.75,
        "cache_config": "Cluster L2 + SLC share", "is_best_for_arch": True, "is_best_for_vendor": False,
        "area_source": "M5 Pro N3P middle-tier core estimate",
        "spec_source": "David Huang benchview.hjc.im (Public Domain, 2026-04)",
        "notes_en": "Apple's brand-new middle P-core tier introduced in M5 Pro (2.35 SPECint/GHz at high multi-core area efficiency).",
        "notes_zh": "M5 Pro 新增的中核档位（2.35/GHz），在显著缩小单核面积的同时兼顾多线程高吞吐。"
    },
    {
        "core_id": "apple_m5_e", "vendor": "Apple", "arch_group": "Apple M5 E-Core",
        "implementer": "Apple M5 (E-Core @ 3.05 GHz)", "microarch": "Apple M5 E-Core", "core_type": "E-Core",
        "reference_chip": "Apple M5 (E-core, macOS 26.4)", "isa": "ARM64", "foundry": "TSMC",
        "process_node": "TSMC N3P", "node_logic_density": 224.6, "year": 2025,
        "clock_ghz": 3.05, "specint2017_1t": 6.99, "specfp2017_1t": 7.60, "core_power_w": 1.15,
        "area_only_l1_mm2": 0.88, "area_with_l2_mm2": 1.24, "area_with_l3_mm2": 1.58,
        "cache_config": "1MB L2/c (4MB/4) + 1MB SLC", "is_best_for_arch": True, "is_best_for_vendor": True,
        "area_source": "A19 Pro / M5 N3P E-core breakdown",
        "spec_source": "David Huang benchview.hjc.im (Public Domain, 2026-04)",
        "notes_en": "Huge E-core jump: 6.99 SPECint at 3.05 GHz (~6.08 SPECint/W and 7.94 SPECint/mm2 Only-L1!).",
        "notes_zh": "苹果小核大跃升：3.05 GHz 跑出 6.99 分，纯核面积效率达 7.94 SPECint/mm2、能效超 6.0/W。"
    },
    {
        "core_id": "apple_m4_p", "vendor": "Apple", "arch_group": "Apple M4 P-Core",
        "implementer": "Apple M4 Pro (4.51 GHz)", "microarch": "Apple M4 P-Core", "core_type": "P-Core",
        "reference_chip": "Apple M4 Pro (macOS 15.1, 16K)", "isa": "ARM64", "foundry": "TSMC",
        "process_node": "TSMC N3E", "node_logic_density": 215.6, "year": 2024,
        "clock_ghz": 4.51, "specint2017_1t": 13.70, "specfp2017_1t": 15.20, "core_power_w": 5.4,
        "area_only_l1_mm2": 2.15, "area_with_l2_mm2": 3.25, "area_with_l3_mm2": 4.00,
        "cache_config": "4MB L2/c (16MB/4) + 2.4MB SLC", "is_best_for_arch": True, "is_best_for_vendor": False,
        "area_source": "Kurnal M4 165.9 mm2 N3E die shot measurement",
        "spec_source": "David Huang benchview.hjc.im (Public Domain)",
        "notes_en": "10-wide decode + SME on TSMC N3E; 6.37 SPECint/mm2 Only-L1.",
        "notes_zh": "TSMC N3E 10 宽大核并集成 SME 矩阵加速，纯核面积效率 6.37 SPECint/mm2。"
    },
    {
        "core_id": "apple_m4_e", "vendor": "Apple", "arch_group": "Apple M4 E-Core",
        "implementer": "Apple M4 Pro (E-Core @ 2.59 GHz)", "microarch": "Apple M4 E-Core", "core_type": "E-Core",
        "reference_chip": "Apple M4 Pro (E-core)", "isa": "ARM64", "foundry": "TSMC",
        "process_node": "TSMC N3E", "node_logic_density": 215.6, "year": 2024,
        "clock_ghz": 2.59, "specint2017_1t": 5.16, "specfp2017_1t": 5.65, "core_power_w": 0.85,
        "area_only_l1_mm2": 0.82, "area_with_l2_mm2": 1.16, "area_with_l3_mm2": 1.50,
        "cache_config": "1MB L2/c (4MB/4) + 1MB SLC", "is_best_for_arch": True, "is_best_for_vendor": False,
        "area_source": "Kurnal M4 N3E die shot measurement",
        "spec_source": "David Huang benchview.hjc.im (Public Domain)",
        "notes_en": "Sub-1W efficiency benchmark at 6.07 SPECint/W.",
        "notes_zh": "不到 1W 实现 5.16 分，每瓦性能高达 6.07 SPECint/W。"
    },
    {
        "core_id": "apple_m3_p", "vendor": "Apple", "arch_group": "Apple M3 P-Core",
        "implementer": "Apple M3 Pro (4.05 GHz)", "microarch": "Apple M3 P-Core (Everest)", "core_type": "P-Core",
        "reference_chip": "Apple M3 Pro (macOS 14.1, 16K)", "isa": "ARM64", "foundry": "TSMC",
        "process_node": "TSMC N3B", "node_logic_density": 220.0, "year": 2023,
        "clock_ghz": 4.05, "specint2017_1t": 11.80, "specfp2017_1t": 13.10, "core_power_w": 4.8,
        "area_only_l1_mm2": 1.82, "area_with_l2_mm2": 2.92, "area_with_l3_mm2": 3.55,
        "cache_config": "4MB L2/c (16MB/4) + 2MB SLC", "is_best_for_arch": True, "is_best_for_vendor": False,
        "area_source": "Kurnal M3 146 mm2 N3B die shot",
        "spec_source": "David Huang benchview.hjc.im (Public Domain)",
        "notes_en": "Compact 1.82 mm2 N3B P-core taking advantage of N3B's tighter 0.0199 um2 SRAM.",
        "notes_zh": "受益于 N3B 更致密的微缩，纯核心面积紧缩至 1.82 mm2。"
    },
    {
        "core_id": "apple_m2_p", "vendor": "Apple", "arch_group": "Apple M2 P-Core",
        "implementer": "Apple M2 Pro (Linux 16K)", "microarch": "Apple M2 P-Core (Avalanche)", "core_type": "P-Core",
        "reference_chip": "Apple M2 Pro (Linux 16K page)", "isa": "ARM64", "foundry": "TSMC",
        "process_node": "TSMC N5P", "node_logic_density": 137.6, "year": 2023,
        "clock_ghz": 3.50, "specint2017_1t": 9.95, "specfp2017_1t": 11.20, "core_power_w": 4.1,
        "area_only_l1_mm2": 2.68, "area_with_l2_mm2": 4.08, "area_with_l3_mm2": 4.78,
        "cache_config": "4MB L2/c (16MB/4) + 2MB SLC", "is_best_for_arch": True, "is_best_for_vendor": False,
        "area_source": "Kurnal M2 155.2 mm2 N5P die shot",
        "spec_source": "David Huang benchview.hjc.im (Public Domain, Linux 16K)",
        "notes_en": "N5P baseline; Linux 16K (9.95) matches macOS (10.0) closely.",
        "notes_zh": "TSMC N5P 基准，原生 Linux 16K 成绩（9.95）与 macOS（10.0）几乎一致。"
    },
    {
        "core_id": "apple_m1_p_linux", "vendor": "Apple", "arch_group": "Apple M1 P-Core",
        "implementer": "Apple M1 Max (Linux 4K/16K)", "microarch": "Apple M1 P-Core (Linux)", "core_type": "P-Core",
        "reference_chip": "Apple M1 Max (Linux)", "isa": "ARM64", "foundry": "TSMC",
        "process_node": "TSMC N5", "node_logic_density": 137.6, "year": 2020,
        "clock_ghz": 3.23, "specint2017_1t": 8.40, "specfp2017_1t": 9.75, "core_power_w": 3.6,
        "area_only_l1_mm2": 2.46, "area_with_l2_mm2": 3.66, "area_with_l3_mm2": 4.36,
        "cache_config": "3MB L2/c (12MB/4) + 2MB SLC", "is_best_for_arch": False, "is_best_for_vendor": False,
        "area_source": "Direct measurement on Fritzchens Fritz M1 poly die shot",
        "spec_source": "David Huang benchview.hjc.im (Public Domain, Linux)",
        "notes_en": "Linux 4K-equivalent baseline (8.40) on the exact same M1 Max hardware that scores 9.20 on macOS 16K.",
        "notes_zh": "同硬件 Linux 下得分 8.40，与 macOS 16K（9.20）直接对比可量化系统页大小影响。"
    },
    {
        "core_id": "apple_m1_p_macos", "vendor": "Apple", "arch_group": "Apple M1 P-Core",
        "implementer": "Apple M1 Max (macOS 16K)", "microarch": "Apple M1 P-Core (macOS)", "core_type": "P-Core",
        "reference_chip": "Apple M1 Max (macOS 12.6, 16K)", "isa": "ARM64", "foundry": "TSMC",
        "process_node": "TSMC N5", "node_logic_density": 137.6, "year": 2020,
        "clock_ghz": 3.23, "specint2017_1t": 9.20, "specfp2017_1t": 10.20, "core_power_w": 3.6,
        "area_only_l1_mm2": 2.46, "area_with_l2_mm2": 3.66, "area_with_l3_mm2": 4.36,
        "cache_config": "3MB L2/c (12MB/4) + 2MB SLC", "is_best_for_arch": True, "is_best_for_vendor": False,
        "area_source": "Direct measurement on Fritzchens Fritz M1 poly die shot",
        "spec_source": "David Huang benchview.hjc.im (Public Domain, macOS 16K)",
        "notes_en": "Peak M1 score on macOS 16K page (2.85/GHz), directly measured on our local M1 polysilicon die shot.",
        "notes_zh": "macOS 16K 下 M1 峰值成绩（2.85/GHz），面积基于本站 M1 多晶硅原图实测。"
    },

    # --- ARM LICENSED CORES ACROSS DIFFERENT BACKEND IMPLEMENTERS (10 real variants!) ---
    {
        "core_id": "arm_c1u_d9500", "vendor": "ARM", "arch_group": "ARM C1-Ultra",
        "implementer": "MediaTek Dimensity 9500 (TSMC N3P)", "microarch": "ARM C1-Ultra (Dimensity 9500)", "core_type": "P-Core",
        "reference_chip": "Dimensity 9500 (4.21 GHz, 16M L3)", "isa": "ARM64", "foundry": "TSMC",
        "process_node": "TSMC N3P", "node_logic_density": 224.6, "year": 2025,
        "clock_ghz": 4.21, "specint2017_1t": 13.10, "specfp2017_1t": 15.10, "core_power_w": 7.4,
        "area_only_l1_mm2": 2.40, "area_with_l2_mm2": 3.25, "area_with_l3_mm2": 4.18,
        "cache_config": "2MB L2 + 16MB L3 (N3P)", "is_best_for_arch": True, "is_best_for_vendor": True,
        "area_source": "Kurnal Dimensity 9500 152 mm2 N3P die shot",
        "spec_source": "Geekerwan SPECint2017 (+10% vs X925) normalized to benchview scale",
        "notes_en": "Strongest C1-Ultra physical backend (TSMC N3P @ 4.21 GHz) pushing ~13.1 SPECint; noticeably higher peak power (~7.4W) than Samsung SF2's 3.8 GHz tuning.",
        "notes_zh": "C1-Ultra 最强后端实现（联发科 TSMC N3P @ 4.21 GHz），单核冲上约 13.1，但高频峰值功耗也升至约 7.4W。"
    },
    {
        "core_id": "arm_c1u_e2600", "vendor": "ARM", "arch_group": "ARM C1-Ultra",
        "implementer": "Samsung Exynos 2600 (SF2 2nm)", "microarch": "ARM C1-Ultra (Exynos 2600)", "core_type": "P-Core",
        "reference_chip": "Samsung Exynos 2600 (3.8 GHz, 3M L2+16M L3)", "isa": "ARM64", "foundry": "Samsung Foundry",
        "process_node": "Samsung SF2", "node_logic_density": 231.0, "year": 2026,
        "clock_ghz": 3.80, "specint2017_1t": 11.90, "specfp2017_1t": 13.60, "core_power_w": 5.1,
        "area_only_l1_mm2": 2.32, "area_with_l2_mm2": 3.30, "area_with_l3_mm2": 4.18,
        "cache_config": "3MB L2 + 16MB L3 + 24MB SLC", "is_best_for_arch": False, "is_best_for_vendor": False,
        "area_source": "Kurnal Exynos 2600 141.2 mm2 SF2 die shot",
        "spec_source": "David Huang benchview.hjc.im (Public Domain, 2026-03)",
        "notes_en": "First commercial 2nm GAA mobile backend (Samsung SF2 @ 3.8 GHz): achieves superb 3.13 SPECint/GHz IPC with 3 MB private L2 at lower 5.1W power.",
        "notes_zh": "首款商用三星 2nm SF2 后端实现（3.8 GHz），3 MB L2 带来极高的 3.13/GHz IPC，且功耗控制在 5.1W。"
    },
    {
        "core_id": "arm_x925_gb10_16m", "vendor": "ARM", "arch_group": "ARM Cortex-X925",
        "implementer": "NVIDIA GB10 (16MB L3 Cluster)", "microarch": "ARM Cortex-X925 (GB10 16M L3)", "core_type": "P-Core",
        "reference_chip": "NVIDIA GB10 (3.9 GHz, 2M L2+16M L3)", "isa": "ARM64", "foundry": "TSMC",
        "process_node": "TSMC N3E", "node_logic_density": 215.6, "year": 2025,
        "clock_ghz": 3.90, "specint2017_1t": 12.00, "specfp2017_1t": 13.80, "core_power_w": 5.6,
        "area_only_l1_mm2": 2.48, "area_with_l2_mm2": 3.22, "area_with_l3_mm2": 4.15,
        "cache_config": "2MB L2 + 16MB L3 (2.67MB/c)", "is_best_for_arch": True, "is_best_for_vendor": False,
        "area_source": "Kurnal GB10 & Dimensity 9400 N3E die shots",
        "spec_source": "David Huang benchview.hjc.im (Public Domain, 2025-11)",
        "notes_en": "Peak measured X925 backend (3.08/GHz on 4K Linux!). Outperforms GB10's own 8MB-L3 cluster (+8.1%) and Xiaomi O1 sustained (+23%).",
        "notes_zh": "实测最强 Cortex-X925 后端与缓存配置（4K Linux 下达 3.08/GHz），比同芯片 8MB L3 簇高 8.1%。"
    },
    {
        "core_id": "arm_x925_gb10_8m", "vendor": "ARM", "arch_group": "ARM Cortex-X925",
        "implementer": "NVIDIA GB10 (8MB L3 Cluster)", "microarch": "ARM Cortex-X925 (GB10 8M L3)", "core_type": "P-Core",
        "reference_chip": "NVIDIA GB10 (3.9 GHz, 2M L2+8M L3)", "isa": "ARM64", "foundry": "TSMC",
        "process_node": "TSMC N3E", "node_logic_density": 215.6, "year": 2025,
        "clock_ghz": 3.90, "specint2017_1t": 11.10, "specfp2017_1t": 12.80, "core_power_w": 5.4,
        "area_only_l1_mm2": 2.48, "area_with_l2_mm2": 3.22, "area_with_l3_mm2": 3.68,
        "cache_config": "2MB L2 + 8MB L3 (1.33MB/c)", "is_best_for_arch": False, "is_best_for_vendor": False,
        "area_source": "Kurnal GB10 N3E die shot (8MB L3 cluster)",
        "spec_source": "David Huang benchview.hjc.im (Public Domain, 2025-11)",
        "notes_en": "Controlled cache experiment on the EXACT same GB10 die: cutting L3 from 16 MB to 8 MB saves 0.47 mm2/core but slashes SPECint from 12.0 to 11.1 (-7.5% IPC)!",
        "notes_zh": "同一颗 GB10 芯片内的完美缓存对照：L3 从 16 MB 减半至 8 MB 虽省下 0.47 mm2/核，但 SPECint 直接从 12.0 跌至 11.1（-7.5%）！"
    },
    {
        "core_id": "arm_x925_xring_o1", "vendor": "ARM", "arch_group": "ARM Cortex-X925",
        "implementer": "Xiaomi XRING O1 (3.4 GHz sust.)", "microarch": "ARM Cortex-X925 (Xiaomi O1)", "core_type": "P-Core",
        "reference_chip": "Xiaomi XRING O1 (3.4 GHz sustained, 2M L2+16M L3)", "isa": "ARM64", "foundry": "TSMC",
        "process_node": "TSMC N3E", "node_logic_density": 215.6, "year": 2025,
        "clock_ghz": 3.40, "specint2017_1t": 9.77, "specfp2017_1t": 11.20, "core_power_w": 4.2,
        "area_only_l1_mm2": 2.52, "area_with_l2_mm2": 3.26, "area_with_l3_mm2": 4.18,
        "cache_config": "2MB L2 + 16MB L3 (Mobile)", "is_best_for_arch": False, "is_best_for_vendor": False,
        "area_source": "Kurnal Xiaomi XRING O1 109 mm2 N3E die shot",
        "spec_source": "David Huang benchview.hjc.im (Public Domain, 2025-05)",
        "notes_en": "Xiaomi's mobile physical backend (2.87/GHz sustained at 3.4 GHz vs GB10's 3.08/GHz): shows how mobile memory latency & backend tuning separate identical ARM IP by >20% in raw score.",
        "notes_zh": "小米玄戒 O1 移动端后端（3.4 GHz 持续稳频，2.87/GHz）：直观说明同为 X925 IP，不同厂商物理后端与访存子系统可带来显著性能差异。"
    },
    {
        "core_id": "arm_x925_d9400", "vendor": "ARM", "arch_group": "ARM Cortex-X925",
        "implementer": "MediaTek Dimensity 9400 (3.63 GHz)", "microarch": "ARM Cortex-X925 (Dimensity 9400)", "core_type": "P-Core",
        "reference_chip": "Dimensity 9400 (3.63 GHz, 2M L2+12M L3)", "isa": "ARM64", "foundry": "TSMC",
        "process_node": "TSMC N3E", "node_logic_density": 215.6, "year": 2024,
        "clock_ghz": 3.63, "specint2017_1t": 10.65, "specfp2017_1t": 12.10, "core_power_w": 5.3,
        "area_only_l1_mm2": 2.48, "area_with_l2_mm2": 3.22, "area_with_l3_mm2": 4.02,
        "cache_config": "2MB L2 + 12MB L3 + 10MB SLC", "is_best_for_arch": False, "is_best_for_vendor": False,
        "area_source": "Kurnal Dimensity 9400 150 mm2 N3E die shot",
        "spec_source": "Geekerwan / public Dimensity 9400 SPECint2017 scaled",
        "notes_en": "MediaTek's 3.63 GHz mobile X925 backend (12 MB L3 + 10 MB SLC) sitting right between Xiaomi O1 sustained and desktop GB10.",
        "notes_zh": "天玑 9400 移动端 3.63 GHz 后端（12 MB L3 + 10 MB SLC），性能介于玄戒 O1 稳频版与桌面级 GB10 之间。"
    },
    {
        "core_id": "arm_c1pro_e2600", "vendor": "ARM", "arch_group": "ARM C1-Pro",
        "implementer": "Samsung Exynos 2600 (SF2)", "microarch": "ARM C1-Pro (Exynos 2600)", "core_type": "E-Core",
        "reference_chip": "Exynos 2600 (C1-Pro @ 3.2 GHz)", "isa": "ARM64", "foundry": "Samsung Foundry",
        "process_node": "Samsung SF2", "node_logic_density": 231.0, "year": 2026,
        "clock_ghz": 3.20, "specint2017_1t": 7.16, "specfp2017_1t": 8.00, "core_power_w": 2.1,
        "area_only_l1_mm2": 0.96, "area_with_l2_mm2": 1.38, "area_with_l3_mm2": 1.85,
        "cache_config": "1MB L2 + 16MB L3 share", "is_best_for_arch": True, "is_best_for_vendor": True,
        "area_source": "Kurnal Exynos 2600 SF2 die shot",
        "spec_source": "David Huang benchview.hjc.im (Public Domain, 2026-03)",
        "notes_en": "Compact 2nm middle/efficiency core hitting 2.24 SPECint/GHz and 7.46 SPECint/mm2 Only-L1.",
        "notes_zh": "2nm 中小核实现 2.24/GHz 与 7.46 SPECint/mm2 纯核面积效率。"
    },
    {
        "core_id": "arm_x4_e2400", "vendor": "ARM", "arch_group": "ARM Cortex-X4",
        "implementer": "Samsung Exynos 2400 (SF4)", "microarch": "ARM Cortex-X4 (Exynos 2400)", "core_type": "P-Core",
        "reference_chip": "Exynos 2400 (3.21 GHz, 2M L2+8M L3)", "isa": "ARM64", "foundry": "Samsung Foundry",
        "process_node": "Samsung SF4", "node_logic_density": 136.5, "year": 2023,
        "clock_ghz": 3.21, "specint2017_1t": 8.20, "specfp2017_1t": 9.40, "core_power_w": 4.3,
        "area_only_l1_mm2": 1.24, "area_with_l2_mm2": 2.02, "area_with_l3_mm2": 2.68,
        "cache_config": "2MB L2 + 8MB L3", "is_best_for_arch": True, "is_best_for_vendor": False,
        "area_source": "Kurnal Exynos 2400 SF4 die shot",
        "spec_source": "David Huang benchview.hjc.im (Public Domain)",
        "notes_en": "Remarkably compact 1.24 mm2 core logic on 4nm-class silicon (6.61 SPECint/mm2 Only-L1).",
        "notes_zh": "4nm 工艺上极度紧凑的 1.24 mm2 大核，纯核面积效率达 6.61 SPECint/mm2。"
    },
    {
        "core_id": "arm_a725_gb10_16m", "vendor": "ARM", "arch_group": "ARM Cortex-A725",
        "implementer": "NVIDIA GB10 (16MB L3)", "microarch": "ARM Cortex-A725 (GB10 16M L3)", "core_type": "E-Core",
        "reference_chip": "NVIDIA GB10 (A725 @ 2.8 GHz, 16M L3)", "isa": "ARM64", "foundry": "TSMC",
        "process_node": "TSMC N3E", "node_logic_density": 215.6, "year": 2025,
        "clock_ghz": 2.80, "specint2017_1t": 6.06, "specfp2017_1t": 6.70, "core_power_w": 1.6,
        "area_only_l1_mm2": 0.86, "area_with_l2_mm2": 1.12, "area_with_l3_mm2": 1.65,
        "cache_config": "512KB L2 + 16MB L3", "is_best_for_arch": True, "is_best_for_vendor": False,
        "area_source": "Kurnal GB10 & Xiaomi O1 N3E die shots",
        "spec_source": "David Huang benchview.hjc.im (Public Domain, 2025-11)",
        "notes_en": "Compact N3E middle core delivering 2.16/GHz and 7.05 SPECint/mm2 Only-L1.",
        "notes_zh": "紧凑型 N3E 中核，纯核面积效率达 7.05 SPECint/mm2。"
    },
    {
        "core_id": "arm_v3ae_thor", "vendor": "ARM", "arch_group": "ARM Neoverse V3AE",
        "implementer": "NVIDIA Drive Thor (4N @ 2.6 GHz)", "microarch": "ARM Neoverse V3AE (Thor)", "core_type": "P-Core",
        "reference_chip": "NVIDIA Thor (2.6 GHz, 1M L2+16M SLC)", "isa": "ARM64", "foundry": "TSMC",
        "process_node": "TSMC 4N", "node_logic_density": 146.0, "year": 2025,
        "clock_ghz": 2.60, "specint2017_1t": 6.80, "specfp2017_1t": 8.20, "core_power_w": 3.4,
        "area_only_l1_mm2": 2.10, "area_with_l2_mm2": 2.85, "area_with_l3_mm2": 3.70,
        "cache_config": "1MB L2 + 16MB SLC (No L3)", "is_best_for_arch": True, "is_best_for_vendor": False,
        "area_source": "Kurnal NVIDIA Thor die shot",
        "spec_source": "David Huang benchview.hjc.im (Public Domain, 2025-11)",
        "notes_en": "Automotive safety-rated Neoverse V3AE running conservative 2.6 GHz clocks without dedicated L3 (2.62/GHz).",
        "notes_zh": "车规级 Neoverse V3AE，运行在保守 2.6 GHz 且无独立 L3（2.62/GHz）。"
    },

    # --- AMD ZEN 2/3/4/4c/5/5c ACROSS DESKTOP, 3D V-CACHE, AND MOBILE CACHE CONFIGS (15 real variants!) ---
    {
        "core_id": "amd_zen5_9800x3d_oc", "vendor": "AMD", "arch_group": "AMD Zen 5 (3D V-Cache)",
        "implementer": "Ryzen 7 9800X3D @ 5.7 GHz (96MB L3)", "microarch": "AMD Zen 5 3D V-Cache (9800X3D OC)", "core_type": "P-Core",
        "reference_chip": "Ryzen 7 9800X3D @ 5.7 GHz (96MB L3)", "isa": "x86_64", "foundry": "TSMC",
        "process_node": "TSMC N4P", "node_logic_density": 146.0, "year": 2024,
        "clock_ghz": 5.70, "specint2017_1t": 13.80, "specfp2017_1t": 16.90, "core_power_w": 16.2,
        "area_only_l1_mm2": 3.02, "area_with_l2_mm2": 3.88, "area_with_l3_mm2": 9.82,
        "cache_config": "1MB L2 + 12MB/c L3 (64MB 3D stack)", "is_best_for_arch": True, "is_best_for_vendor": True,
        "area_source": "Zen 5 70.6 mm2 CCD + 36 mm2 3D V-Cache die (+4.5 mm2/core silicon)",
        "spec_source": "David Huang benchview.hjc.im (Public Domain)",
        "notes_en": "Peak x86 1T score (13.8 @ 5.7 GHz, 2.42/GHz = +9.5% IPC over 9950X!). Notice how counting the 3D-stacked 64 MB L3 die inflates With-L3 silicon to 9.82 mm2/core.",
        "notes_zh": "桌面 x86 单核巅峰（5.7 GHz 达 13.8 分，IPC 比 9950X 高 9.5%！）；计入下方 3D 堆叠 64 MB L3 硅片后 With-L3 升至 9.82 mm2/核。"
    },
    {
        "core_id": "amd_zen5_9800x3d_stock", "vendor": "AMD", "arch_group": "AMD Zen 5 (3D V-Cache)",
        "implementer": "Ryzen 7 9800X3D Stock (5.2 GHz)", "microarch": "AMD Zen 5 3D V-Cache (9800X3D Stock)", "core_type": "P-Core",
        "reference_chip": "Ryzen 7 9800X3D Stock (5.2 GHz, 96MB L3)", "isa": "x86_64", "foundry": "TSMC",
        "process_node": "TSMC N4P", "node_logic_density": 146.0, "year": 2024,
        "clock_ghz": 5.20, "specint2017_1t": 12.50, "specfp2017_1t": 15.60, "core_power_w": 13.0,
        "area_only_l1_mm2": 3.02, "area_with_l2_mm2": 3.88, "area_with_l3_mm2": 9.82,
        "cache_config": "1MB L2 + 12MB/c L3 (3D V-Cache)", "is_best_for_arch": False, "is_best_for_vendor": False,
        "area_source": "Zen 5 CCD + 3D V-Cache die",
        "spec_source": "David Huang benchview.hjc.im (Public Domain)",
        "notes_en": "Matches 5.7 GHz 9950X at 500 MHz lower clock (2.40/GHz) thanks to 96 MB L3.",
        "notes_zh": "凭 96 MB 巨型 L3 在低 500 MHz 频率下几乎追平 5.7 GHz 9950X（2.40/GHz）。"
    },
    {
        "core_id": "amd_zen5_9950x", "vendor": "AMD", "arch_group": "AMD Zen 5",
        "implementer": "Ryzen 9 9950X (32MB L3 Desktop)", "microarch": "AMD Zen 5 (9950X 32M L3)", "core_type": "P-Core",
        "reference_chip": "Ryzen 9 9950X (5.7 GHz, 32MB L3)", "isa": "x86_64", "foundry": "TSMC",
        "process_node": "TSMC N4P", "node_logic_density": 146.0, "year": 2024,
        "clock_ghz": 5.70, "specint2017_1t": 12.60, "specfp2017_1t": 15.80, "core_power_w": 15.5,
        "area_only_l1_mm2": 3.02, "area_with_l2_mm2": 3.88, "area_with_l3_mm2": 5.32,
        "cache_config": "1MB L2 + 4MB/c L3 (32MB/8)", "is_best_for_arch": True, "is_best_for_vendor": False,
        "area_source": "Direct measurement on Fritzchens Fritz & Kurnal 70.6 mm2 Zen 5 CCD",
        "spec_source": "David Huang benchview.hjc.im (Public Domain)",
        "notes_en": "Best non-X3D Zen 5 representative (2.21/GHz). Iso-node normalized from N4P to N3E, Only-L1 shrinks to ~2.05 mm2, rivaling Apple M4!",
        "notes_zh": "非 X3D 最强 Zen 5 代表（2.21/GHz）；同工艺归一化至 N3E 后纯核等效 2.05 mm2，面积效率直追 Apple M4。"
    },
    {
        "core_id": "amd_zen5_strix_halo", "vendor": "AMD", "arch_group": "AMD Zen 5",
        "implementer": "AI Max+ 395 Strix Halo (32MB L3)", "microarch": "AMD Zen 5 (Strix Halo 32M L3)", "core_type": "P-Core",
        "reference_chip": "Ryzen AI Max+ 395 (5.1 GHz, 32MB L3)", "isa": "x86_64", "foundry": "TSMC",
        "process_node": "TSMC N4P", "node_logic_density": 146.0, "year": 2025,
        "clock_ghz": 5.10, "specint2017_1t": 10.60, "specfp2017_1t": 13.60, "core_power_w": 11.2,
        "area_only_l1_mm2": 3.02, "area_with_l2_mm2": 3.88, "area_with_l3_mm2": 5.32,
        "cache_config": "1MB L2 + 4MB/c L3 (256b LPDDR5X)", "is_best_for_arch": False, "is_best_for_vendor": False,
        "area_source": "Strix Halo Zen 5 CCD (N4P)",
        "spec_source": "David Huang benchview.hjc.im (Public Domain, 2025-04)",
        "notes_en": "Mobile workstation Zen 5 CCD keeping full 32 MB L3 (2.08/GHz) paired with 256-bit LPDDR5X.",
        "notes_zh": "保留完整 32 MB L3 与 256-bit LPDDR5X 的移动端工作站芯片（2.08/GHz），显著强于 16 MB L3 轻薄本版本。"
    },
    {
        "core_id": "amd_zen5_hx370", "vendor": "AMD", "arch_group": "AMD Zen 5",
        "implementer": "AI 9 HX 370 Strix Point (16MB L3)", "microarch": "AMD Zen 5 (HX 370 16M L3)", "core_type": "P-Core",
        "reference_chip": "Ryzen AI 9 HX 370 (5.1 GHz, 16MB L3)", "isa": "x86_64", "foundry": "TSMC",
        "process_node": "TSMC N4P", "node_logic_density": 146.0, "year": 2024,
        "clock_ghz": 5.10, "specint2017_1t": 9.90, "specfp2017_1t": 12.20, "core_power_w": 10.5,
        "area_only_l1_mm2": 3.02, "area_with_l2_mm2": 3.88, "area_with_l3_mm2": 5.20,
        "cache_config": "1MB L2 + 16MB L3 / 4P", "is_best_for_arch": False, "is_best_for_vendor": False,
        "area_source": "Kurnal Strix Point 225.6 mm2 N4P die shot",
        "spec_source": "David Huang benchview.hjc.im (Public Domain)",
        "notes_en": "Same 5.1 GHz clock as Strix Halo, but cutting CCX L3 from 32 MB to 16 MB drops SPECint from 10.6 to 9.90 (-6.6% IPC!).",
        "notes_zh": "与 Strix Halo 同为 5.1 GHz，但 L3 从 32 MB 砍半至 16 MB 导致 SPECint 从 10.6 跌至 9.90（-6.6% IPC）。"
    },
    {
        "core_id": "amd_zen5c_h350", "vendor": "AMD", "arch_group": "AMD Zen 5c",
        "implementer": "Ryzen 7 H 350 Krackan (3.5 GHz)", "microarch": "AMD Zen 5c (H 350 @ 3.5 GHz)", "core_type": "E-Core",
        "reference_chip": "Ryzen 7 H 350 (Zen 5c @ 3.5 GHz)", "isa": "x86_64", "foundry": "TSMC",
        "process_node": "TSMC N4P", "node_logic_density": 146.0, "year": 2025,
        "clock_ghz": 3.50, "specint2017_1t": 7.42, "specfp2017_1t": 9.30, "core_power_w": 3.6,
        "area_only_l1_mm2": 1.58, "area_with_l2_mm2": 2.22, "area_with_l3_mm2": 2.75,
        "cache_config": "1MB L2 (HD) + 8MB L3 / 4c", "is_best_for_arch": True, "is_best_for_vendor": True,
        "area_source": "Kurnal Strix Point / Krackan N4P die analysis",
        "spec_source": "David Huang benchview.hjc.im (Public Domain, 2025-11)",
        "notes_en": "Best measured Zen 5c config (2.12/GHz with 2 MB L3/core on DDR5-5600), beating HX 370's 1 MB/c Zen 5c by +13%!",
        "notes_zh": "实测最强 Zen 5c 配置（2.12/GHz，DDR5-5600 + 每核 2 MB L3），比 HX 370 上的 Zen 5c 快 13%。"
    },
    {
        "core_id": "amd_zen5c_hx370", "vendor": "AMD", "arch_group": "AMD Zen 5c",
        "implementer": "AI 9 HX 370 Strix (3.3 GHz, 8M/8c)", "microarch": "AMD Zen 5c (HX 370 @ 3.3 GHz)", "core_type": "E-Core",
        "reference_chip": "Ryzen AI 9 HX 370 (Zen 5c @ 3.3 GHz)", "isa": "x86_64", "foundry": "TSMC",
        "process_node": "TSMC N4P", "node_logic_density": 146.0, "year": 2024,
        "clock_ghz": 3.30, "specint2017_1t": 6.58, "specfp2017_1t": 8.45, "core_power_w": 3.2,
        "area_only_l1_mm2": 1.58, "area_with_l2_mm2": 2.22, "area_with_l3_mm2": 2.62,
        "cache_config": "1MB L2 (HD) + 8MB L3 / 8c", "is_best_for_arch": False, "is_best_for_vendor": False,
        "area_source": "Kurnal Strix Point 225.6 mm2 N4P die shot",
        "spec_source": "David Huang benchview.hjc.im (Public Domain)",
        "notes_en": "8 Zen 5c cores sharing an 8 MB L3 (1 MB/core) in ultra-compact 2.62 mm2 With-L3 footprint.",
        "notes_zh": "8 颗 Zen 5c 共享 8 MB L3，含 L3 总面积压低至 2.62 mm2。"
    },
    {
        "core_id": "amd_zen4_7950x", "vendor": "AMD", "arch_group": "AMD Zen 4",
        "implementer": "Ryzen 9 7950X3D non-X3D (32MB L3)", "microarch": "AMD Zen 4 (Desktop 32M L3)", "core_type": "P-Core",
        "reference_chip": "Ryzen 9 7950X3D (non-X3D CCD @ 5.7 GHz)", "isa": "x86_64", "foundry": "TSMC",
        "process_node": "TSMC N5", "node_logic_density": 137.6, "year": 2022,
        "clock_ghz": 5.70, "specint2017_1t": 11.60, "specfp2017_1t": 13.80, "core_power_w": 16.5,
        "area_only_l1_mm2": 2.62, "area_with_l2_mm2": 3.84, "area_with_l3_mm2": 5.28,
        "cache_config": "1MB L2 + 4MB/c L3 (32MB/8)", "is_best_for_arch": True, "is_best_for_vendor": False,
        "area_source": "AMD official 3.84 mm2 w/ L2 + Kurnal Zen 4 71 mm2 CCD",
        "spec_source": "David Huang benchview.hjc.im (Public Domain)",
        "notes_en": "AMD officially confirmed 3.84 mm2 With-L2 on TSMC N5.",
        "notes_zh": "AMD 官方公布含 1 MB L2 面积 3.84 mm2（TSMC N5），32 MB L3 桌面基准。"
    },
    {
        "core_id": "amd_zen4_7950x3d", "vendor": "AMD", "arch_group": "AMD Zen 4",
        "implementer": "Ryzen 9 7950X3D X3D (96MB L3)", "microarch": "AMD Zen 4 (3D V-Cache 5.2 GHz)", "core_type": "P-Core",
        "reference_chip": "Ryzen 9 7950X3D (X3D CCD @ 5.2 GHz)", "isa": "x86_64", "foundry": "TSMC",
        "process_node": "TSMC N5", "node_logic_density": 137.6, "year": 2023,
        "clock_ghz": 5.20, "specint2017_1t": 11.50, "specfp2017_1t": 13.90, "core_power_w": 13.5,
        "area_only_l1_mm2": 2.62, "area_with_l2_mm2": 3.84, "area_with_l3_mm2": 9.78,
        "cache_config": "1MB L2 + 12MB/c L3 (3D V-Cache)", "is_best_for_arch": False, "is_best_for_vendor": False,
        "area_source": "Zen 4 CCD + 36 mm2 3D V-Cache stack",
        "spec_source": "David Huang benchview.hjc.im (Public Domain)",
        "notes_en": "+8.6% IPC lift (2.21 vs 2.04/GHz) from 3D V-Cache offsets the 500 MHz lower frequency.",
        "notes_zh": "3D V-Cache 带来 +8.6% IPC 增幅（2.21 vs 2.04/GHz），几乎抵消 500 MHz 降频。"
    },
    {
        "core_id": "amd_zen4_8700g", "vendor": "AMD", "arch_group": "AMD Zen 4",
        "implementer": "Ryzen 7 8700G Phoenix (16MB L3)", "microarch": "AMD Zen 4 (8700G 16M L3)", "core_type": "P-Core",
        "reference_chip": "Ryzen 7 8700G (5.1 GHz, 16MB L3)", "isa": "x86_64", "foundry": "TSMC",
        "process_node": "TSMC N4", "node_logic_density": 146.0, "year": 2024,
        "clock_ghz": 5.10, "specint2017_1t": 9.65, "specfp2017_1t": 11.70, "core_power_w": 11.5,
        "area_only_l1_mm2": 2.55, "area_with_l2_mm2": 3.72, "area_with_l3_mm2": 4.44,
        "cache_config": "1MB L2 + 2MB/c L3 (16MB/8)", "is_best_for_arch": False, "is_best_for_vendor": False,
        "area_source": "Kurnal Phoenix1 176.8 mm2 N4 die shot",
        "spec_source": "David Huang benchview.hjc.im (Public Domain, 2025-11)",
        "notes_en": "Desktop Phoenix APU with half the L3 (16 MB) drops IPC from 2.04 to 1.89/GHz (-7.3%).",
        "notes_zh": "L3 减半至 16 MB 的桌面 Phoenix APU，IPC 从 2.04 降至 1.89/GHz（-7.3%）。"
    },
    {
        "core_id": "amd_zen4c_phoenix2", "vendor": "AMD", "arch_group": "AMD Zen 4c",
        "implementer": "AMD Zen 4c (TSMC N5/N4 Compact E-Core)", "microarch": "AMD Zen 4c (E-Core)", "core_type": "E-Core",
        "reference_chip": "Ryzen Z1 / Phoenix2 (Zen 4c @ 3.3 GHz)", "isa": "x86_64", "foundry": "TSMC",
        "process_node": "TSMC N5", "node_logic_density": 137.6, "year": 2023,
        "clock_ghz": 3.30, "specint2017_1t": 6.10, "specfp2017_1t": 7.50, "core_power_w": 3.4,
        "area_only_l1_mm2": 1.54, "area_with_l2_mm2": 2.48, "area_with_l3_mm2": 3.22,
        "cache_config": "1MB L2 (HD) + 2MB/c L3", "is_best_for_arch": True, "is_best_for_vendor": False,
        "area_source": "AMD official 2.48 mm2 w/ L2 (-35% vs Zen 4) + Kurnal Phoenix2",
        "spec_source": "Public Zen 4c SPECint2017 measurements",
        "notes_en": "Identical IPC to Zen 4 inside 35% less area on the exact same node via HD standard cells.",
        "notes_zh": "同节点通过 HD 高密单元库将面积猛降 35%（2.48 mm2 含 L2），同时保持完整 IPC。"
    },
    {
        "core_id": "amd_zen3_5950x", "vendor": "AMD", "arch_group": "AMD Zen 3",
        "implementer": "Ryzen 9 5950X (32MB L3)", "microarch": "AMD Zen 3 (5950X 32M L3)", "core_type": "P-Core",
        "reference_chip": "Ryzen 9 5950X (4.9 GHz, 32MB L3)", "isa": "x86_64", "foundry": "TSMC",
        "process_node": "TSMC N7", "node_logic_density": 91.2, "year": 2020,
        "clock_ghz": 4.90, "specint2017_1t": 9.15, "specfp2017_1t": 11.10, "core_power_w": 14.8,
        "area_only_l1_mm2": 2.86, "area_with_l2_mm2": 3.72, "area_with_l3_mm2": 6.08,
        "cache_config": "512KB L2 + 4MB/c L3 (32MB/8)", "is_best_for_arch": True, "is_best_for_vendor": False,
        "area_source": "80.7 mm2 Vermeer CCD breakdown",
        "spec_source": "David Huang benchview.hjc.im (Public Domain)",
        "notes_en": "Unified 8-core 32 MB L3 on TSMC N7 (1.87/GHz).",
        "notes_zh": "TSMC N7 统一 8 核 32 MB L3 基准（1.87/GHz）。"
    },
    {
        "core_id": "amd_zen3_5800x3d", "vendor": "AMD", "arch_group": "AMD Zen 3",
        "implementer": "Ryzen 7 5800X3D (96MB L3)", "microarch": "AMD Zen 3 (5800X3D 96M L3)", "core_type": "P-Core",
        "reference_chip": "Ryzen 7 5800X3D (4.5 GHz, 96MB L3)", "isa": "x86_64", "foundry": "TSMC",
        "process_node": "TSMC N7", "node_logic_density": 91.2, "year": 2022,
        "clock_ghz": 4.50, "specint2017_1t": 9.11, "specfp2017_1t": 11.20, "core_power_w": 12.2,
        "area_only_l1_mm2": 2.86, "area_with_l2_mm2": 3.72, "area_with_l3_mm2": 10.60,
        "cache_config": "512KB L2 + 12MB/c L3 (3D V-Cache)", "is_best_for_arch": False, "is_best_for_vendor": False,
        "area_source": "Vermeer CCD + 36 mm2 7nm 3D V-Cache",
        "spec_source": "David Huang benchview.hjc.im (Public Domain)",
        "notes_en": "First 3D V-Cache CPU boosts Zen 3 IPC +8.4% (2.02 vs 1.87/GHz).",
        "notes_zh": "初代 3D V-Cache 将 Zen 3 IPC 推高 8.4%（2.02 vs 1.87/GHz）。"
    },
    {
        "core_id": "amd_zen2_3600", "vendor": "AMD", "arch_group": "AMD Zen 2",
        "implementer": "Ryzen 5 3600 (32MB L3 Desktop)", "microarch": "AMD Zen 2 (3600 16M/CCX)", "core_type": "P-Core",
        "reference_chip": "Ryzen 5 3600 (4.2 GHz, 16M/CCX)", "isa": "x86_64", "foundry": "TSMC",
        "process_node": "TSMC N7", "node_logic_density": 91.2, "year": 2019,
        "clock_ghz": 4.20, "specint2017_1t": 6.57, "specfp2017_1t": 8.20, "core_power_w": 11.2,
        "area_only_l1_mm2": 2.35, "area_with_l2_mm2": 3.13, "area_with_l3_mm2": 5.56,
        "cache_config": "512KB L2 + 4MB/c L3", "is_best_for_arch": True, "is_best_for_vendor": False,
        "area_source": "Direct measurement on local Fritzchens Fritz Zen 2 CCD IR",
        "spec_source": "David Huang benchview.hjc.im (Public Domain)",
        "notes_en": "Directly measured from our local Zen 2 CCD IR die shot; 4 MB L3/core nearly doubles core size.",
        "notes_zh": "基于本站 Zen 2 CCD 红外原图实测，4 MB L3/核令单核总面积几乎翻倍。"
    },
    {
        "core_id": "amd_zen2_steamdeck", "vendor": "AMD", "arch_group": "AMD Zen 2",
        "implementer": "Steam Deck Aerith (4MB L3)", "microarch": "AMD Zen 2 (Steam Deck 4M L3)", "core_type": "P-Core",
        "reference_chip": "Steam Deck (3.5 GHz, 4MB L3)", "isa": "x86_64", "foundry": "TSMC",
        "process_node": "TSMC N7", "node_logic_density": 91.2, "year": 2022,
        "clock_ghz": 3.50, "specint2017_1t": 4.90, "specfp2017_1t": 6.10, "core_power_w": 4.2,
        "area_only_l1_mm2": 2.35, "area_with_l2_mm2": 3.13, "area_with_l3_mm2": 3.74,
        "cache_config": "512KB L2 + 1MB/c L3 (4MB/4)", "is_best_for_arch": False, "is_best_for_vendor": False,
        "area_source": "Direct measurement on local Steam Deck Aerith poly die shot",
        "spec_source": "David Huang benchview.hjc.im (Public Domain)",
        "notes_en": "4x smaller L3 (4 MB vs 16 MB/CCX) cuts IPC from 1.56 to 1.40/GHz (-10.5%) while saving 1.82 mm2/core.",
        "notes_zh": "基于本站 Steam Deck 原图：L3 缩减至 1/4（4 MB），省下 1.82 mm2/核但 IPC 降低 10.5%。"
    },

    # --- INTEL COUGAR/LION/REDWOOD/RAPTOR COVE + DARKMONT/SKYMONT/CRESTMONT/GRACEMONT (14 real variants!) ---
    {
        "core_id": "intel_lion_270k_plus", "vendor": "Intel", "arch_group": "Intel Lion Cove",
        "implementer": "Core Ultra 7 270K Plus (36MB L3)", "microarch": "Intel Lion Cove (270K Plus)", "core_type": "P-Core",
        "reference_chip": "Core Ultra 7 270K Plus (5.5 GHz, 36MB L3)", "isa": "x86_64", "foundry": "TSMC",
        "process_node": "TSMC N3B", "node_logic_density": 220.0, "year": 2025,
        "clock_ghz": 5.50, "specint2017_1t": 11.60, "specfp2017_1t": 14.50, "core_power_w": 16.0,
        "area_only_l1_mm2": 3.43, "area_with_l2_mm2": 4.53, "area_with_l3_mm2": 5.52,
        "cache_config": "3MB L2 + 3MB/c L3 (Arrow Lake Refresh)", "is_best_for_arch": True, "is_best_for_vendor": True,
        "area_source": "Kurnal Arrow Lake 117.4 mm2 N3B Compute Tile",
        "spec_source": "David Huang benchview.hjc.im (Public Domain, 2026)",
        "notes_en": "Best measured Lion Cove desktop implementation (2.11/GHz), recovering ~4.5% IPC over original 265K via faster fabric/L3.",
        "notes_zh": "实测最强 Lion Cove 桌面实现（2.11/GHz），凭借更优总线下行延迟与 36 MB L3 较 265K 提升 4.5%。"
    },
    {
        "core_id": "intel_lion_265k", "vendor": "Intel", "arch_group": "Intel Lion Cove",
        "implementer": "Core Ultra 7 265K (30MB L3)", "microarch": "Intel Lion Cove (265K)", "core_type": "P-Core",
        "reference_chip": "Core Ultra 7 265K (5.5 GHz, 30MB L3)", "isa": "x86_64", "foundry": "TSMC",
        "process_node": "TSMC N3B", "node_logic_density": 220.0, "year": 2024,
        "clock_ghz": 5.50, "specint2017_1t": 11.10, "specfp2017_1t": 13.90, "core_power_w": 16.0,
        "area_only_l1_mm2": 3.43, "area_with_l2_mm2": 4.53, "area_with_l3_mm2": 5.52,
        "cache_config": "3MB L2 + 3MB/c L3 (Arrow Lake-S)", "is_best_for_arch": False, "is_best_for_vendor": False,
        "area_source": "Kurnal Arrow Lake N3B Compute Tile",
        "spec_source": "David Huang benchview.hjc.im (Public Domain)",
        "notes_en": "Original Arrow Lake-S launch tuning (2.02/GHz) impacted by off-tile DRAM latency.",
        "notes_zh": "首发版 Arrow Lake-S（2.02/GHz），跨 Tile 内存延迟拖累了部分 SPECint 表现。"
    },
    {
        "core_id": "intel_lion_258v", "vendor": "Intel", "arch_group": "Intel Lion Cove",
        "implementer": "Core Ultra 7 258V Lunar Lake (2.5M L2)", "microarch": "Intel Lion Cove (Lunar Lake 258V)", "core_type": "P-Core",
        "reference_chip": "Core Ultra 7 258V (4.8 GHz, 2.5M L2+12M L3)", "isa": "x86_64", "foundry": "TSMC",
        "process_node": "TSMC N3B", "node_logic_density": 220.0, "year": 2024,
        "clock_ghz": 4.80, "specint2017_1t": 9.46, "specfp2017_1t": 11.80, "core_power_w": 8.2,
        "area_only_l1_mm2": 3.43, "area_with_l2_mm2": 4.35, "area_with_l3_mm2": 5.34,
        "cache_config": "2.5MB L2 + 12MB L3 (On-Pkg LPDDR5X)", "is_best_for_arch": False, "is_best_for_vendor": False,
        "area_source": "Kurnal & Fritzchens Fritz Lunar Lake N3B die shots",
        "spec_source": "David Huang benchview.hjc.im (Public Domain)",
        "notes_en": "Mobile Lunar Lake trims L2 to 2.5 MB and slashes power nearly in half (8.2W vs 16W) while keeping 1.97/GHz.",
        "notes_zh": "移动端 Lunar Lake 将 L2 缩为 2.5 MB、单核功耗近乎腰斩（8.2W），同时保持 1.97/GHz。"
    },
    {
        "core_id": "intel_skymont_270k_plus", "vendor": "Intel", "arch_group": "Intel Skymont",
        "implementer": "Core Ultra 7 270K Plus (4.7 GHz + L3)", "microarch": "Intel Skymont (270K Plus E)", "core_type": "E-Core",
        "reference_chip": "Core Ultra 7 270K Plus (E-core @ 4.7 GHz)", "isa": "x86_64", "foundry": "TSMC",
        "process_node": "TSMC N3B", "node_logic_density": 220.0, "year": 2025,
        "clock_ghz": 4.70, "specint2017_1t": 9.40, "specfp2017_1t": 11.10, "core_power_w": 4.8,
        "area_only_l1_mm2": 1.10, "area_with_l2_mm2": 1.73, "area_with_l3_mm2": 2.02,
        "cache_config": "1MB L2/c (4MB/4) + 0.75MB L3/c", "is_best_for_arch": True, "is_best_for_vendor": True,
        "area_source": "Kurnal Arrow Lake N3B Compute Tile",
        "spec_source": "David Huang benchview.hjc.im (Public Domain, 2026)",
        "notes_en": "Area-efficiency monster! Hits 9.40 SPECint (2.00/GHz!) inside 1.10 mm2 Only-L1 = 8.55 SPECint/mm2 (#1 in the entire dataset!).",
        "notes_zh": "全库面积效率之王！在 1.10 mm2 纯核内跑出 9.40 分（2.00/GHz），纯核效率达 8.55 SPECint/mm2！"
    },
    {
        "core_id": "intel_skymont_265k", "vendor": "Intel", "arch_group": "Intel Skymont",
        "implementer": "Core Ultra 7 265K (4.6 GHz + L3)", "microarch": "Intel Skymont (265K E)", "core_type": "E-Core",
        "reference_chip": "Core Ultra 7 265K (E-core @ 4.6 GHz)", "isa": "x86_64", "foundry": "TSMC",
        "process_node": "TSMC N3B", "node_logic_density": 220.0, "year": 2024,
        "clock_ghz": 4.60, "specint2017_1t": 8.95, "specfp2017_1t": 10.60, "core_power_w": 4.6,
        "area_only_l1_mm2": 1.10, "area_with_l2_mm2": 1.73, "area_with_l3_mm2": 2.02,
        "cache_config": "1MB L2/c + 0.75MB L3/c", "is_best_for_arch": False, "is_best_for_vendor": False,
        "area_source": "Kurnal Arrow Lake N3B Compute Tile",
        "spec_source": "David Huang benchview.hjc.im (Public Domain)",
        "notes_en": "Arrow Lake-S launch E-core scoring 8.95 SPECint (8.14 SPECint/mm2 Only-L1).",
        "notes_zh": "首发版 265K 小核，纯核面积效率高达 8.14 SPECint/mm2。"
    },
    {
        "core_id": "intel_skymont_258v_lpe", "vendor": "Intel", "arch_group": "Intel Skymont",
        "implementer": "Lunar Lake 258V LP-E (No L3!)", "microarch": "Intel Skymont LP-E (258V No L3)", "core_type": "E-Core",
        "reference_chip": "Core Ultra 7 258V (LP E-core @ 3.7 GHz, No L3)", "isa": "x86_64", "foundry": "TSMC",
        "process_node": "TSMC N3B", "node_logic_density": 220.0, "year": 2024,
        "clock_ghz": 3.70, "specint2017_1t": 6.38, "specfp2017_1t": 7.50, "core_power_w": 2.1,
        "area_only_l1_mm2": 1.10, "area_with_l2_mm2": 1.73, "area_with_l3_mm2": 1.73,
        "cache_config": "1MB L2/c (4MB/4), NO L3", "is_best_for_arch": False, "is_best_for_vendor": False,
        "area_source": "Kurnal Lunar Lake N3B Compute Tile",
        "spec_source": "David Huang benchview.hjc.im (Public Domain)",
        "notes_en": "Identical Skymont microarchitecture without L3 access: IPC drops from 2.00 to 1.72/GHz (-14%) while power drops to 2.1W!",
        "notes_zh": "同为 Skymont 核心但无 L3 缓存（With L3 = With L2 = 1.73 mm2）：IPC 从 2.00 降至 1.72/GHz（-14%），换取 2.1W 极低功耗。"
    },
    {
        "core_id": "intel_cougar_358h", "vendor": "Intel", "arch_group": "Intel Cougar Cove",
        "implementer": "Panther Lake 358H (LPDDR5X-8533)", "microarch": "Intel Cougar Cove (358H 18A)", "core_type": "P-Core",
        "reference_chip": "Core Ultra X7 358H (Intel 18A, 4.8 GHz)", "isa": "x86_64", "foundry": "Intel Foundry",
        "process_node": "Intel 18A", "node_logic_density": 184.2, "year": 2026,
        "clock_ghz": 4.80, "specint2017_1t": 10.30, "specfp2017_1t": 12.10, "core_power_w": 11.5,
        "area_only_l1_mm2": 3.18, "area_with_l2_mm2": 4.08, "area_with_l3_mm2": 5.02,
        "cache_config": "2.5MB L2 + 3MB/c L3 (LPDDR5X)", "is_best_for_arch": True, "is_best_for_vendor": False,
        "area_source": "Intel 18A RibbonFET + PowerVia scaled estimate",
        "spec_source": "David Huang benchview.hjc.im (Public Domain, 2026-02)",
        "notes_en": "First HVM Intel 18A (RibbonFET + PowerVia) P-core delivering 2.15 SPECint/GHz on LPDDR5X-8533.",
        "notes_zh": "首款量产 Intel 18A 大核（Panther Lake 358H），LPDDR5X-8533 下 IPC 达 2.15/GHz。"
    },
    {
        "core_id": "intel_cougar_386h", "vendor": "Intel", "arch_group": "Intel Cougar Cove",
        "implementer": "Panther Lake 386H (DDR5-5600)", "microarch": "Intel Cougar Cove (386H DDR5)", "core_type": "P-Core",
        "reference_chip": "Core Ultra 7 386H (Intel 18A, 4.9 GHz)", "isa": "x86_64", "foundry": "Intel Foundry",
        "process_node": "Intel 18A", "node_logic_density": 184.2, "year": 2026,
        "clock_ghz": 4.90, "specint2017_1t": 10.00, "specfp2017_1t": 11.80, "core_power_w": 12.0,
        "area_only_l1_mm2": 3.18, "area_with_l2_mm2": 4.08, "area_with_l3_mm2": 5.02,
        "cache_config": "2.5MB L2 + 3MB/c L3 (DDR5-5600)", "is_best_for_arch": False, "is_best_for_vendor": False,
        "area_source": "Intel 18A scaled estimate",
        "spec_source": "David Huang benchview.hjc.im (Public Domain, 2026-02)",
        "notes_en": "Same 18A Cougar Cove core on DDR5-5600 SO-DIMM trails LPDDR5X-8533 358H by ~5% in IPC (2.04 vs 2.15/GHz).",
        "notes_zh": "同为 18A Cougar Cove，但受限于插槽 DDR5-5600 延迟与带宽，IPC 较 358H 低约 5%。"
    },
    {
        "core_id": "intel_darkmont_358h_e", "vendor": "Intel", "arch_group": "Intel Darkmont",
        "implementer": "Panther Lake 358H E-Core (w/ L3)", "microarch": "Intel Darkmont E-Core (358H 18A)", "core_type": "E-Core",
        "reference_chip": "Core Ultra X7 358H (E-core @ 3.5 GHz)", "isa": "x86_64", "foundry": "Intel Foundry",
        "process_node": "Intel 18A", "node_logic_density": 184.2, "year": 2026,
        "clock_ghz": 3.50, "specint2017_1t": 7.15, "specfp2017_1t": 8.50, "core_power_w": 2.6,
        "area_only_l1_mm2": 1.02, "area_with_l2_mm2": 1.58, "area_with_l3_mm2": 1.86,
        "cache_config": "1MB L2/c + 0.75MB L3/c", "is_best_for_arch": True, "is_best_for_vendor": False,
        "area_source": "Intel 18A scaled from Skymont",
        "spec_source": "David Huang benchview.hjc.im (Public Domain, 2026-02)",
        "notes_en": "Intel 18A evolution of Skymont hitting 2.04 SPECint/GHz at 2.6W (7.01 SPECint/mm2 Only-L1).",
        "notes_zh": "Intel 18A 工艺 Darkmont 小核，3.5 GHz 实现 2.04/GHz 与 7.01 SPECint/mm2 纯核效率。"
    },
    {
        "core_id": "intel_darkmont_358h_lpe", "vendor": "Intel", "arch_group": "Intel Darkmont",
        "implementer": "Panther Lake 358H LP-E (No L3)", "microarch": "Intel Darkmont LP-E (358H No L3)", "core_type": "E-Core",
        "reference_chip": "Core Ultra X7 358H (LPE @ 3.3 GHz, No L3)", "isa": "x86_64", "foundry": "Intel Foundry",
        "process_node": "Intel 18A", "node_logic_density": 184.2, "year": 2026,
        "clock_ghz": 3.30, "specint2017_1t": 6.23, "specfp2017_1t": 7.30, "core_power_w": 1.8,
        "area_only_l1_mm2": 1.02, "area_with_l2_mm2": 1.58, "area_with_l3_mm2": 1.58,
        "cache_config": "1MB L2/c, NO L3", "is_best_for_arch": False, "is_best_for_vendor": False,
        "area_source": "Intel 18A scaled",
        "spec_source": "David Huang benchview.hjc.im (Public Domain, 2026-02)",
        "notes_en": "L3-less LP-E island drops IPC by 7.6% (1.89 vs 2.04/GHz) while running at just 1.8W.",
        "notes_zh": "无 L3 的超低功耗岛版 Darkmont，IPC 低 7.6% 但功耗降至仅 1.8W。"
    },
    {
        "core_id": "intel_redwood_155h", "vendor": "Intel", "arch_group": "Intel Redwood Cove",
        "implementer": "Meteor Lake 155H (Intel 4)", "microarch": "Intel Redwood Cove (155H)", "core_type": "P-Core",
        "reference_chip": "Core Ultra 7 155H (4.8 GHz)", "isa": "x86_64", "foundry": "Intel Foundry",
        "process_node": "Intel 4", "node_logic_density": 122.8, "year": 2023,
        "clock_ghz": 4.80, "specint2017_1t": 8.44, "specfp2017_1t": 10.20, "core_power_w": 13.8,
        "area_only_l1_mm2": 3.85, "area_with_l2_mm2": 5.05, "area_with_l3_mm2": 6.45,
        "cache_config": "2MB L2 + 3MB/c L3 (Tile DRAM latency)", "is_best_for_arch": True, "is_best_for_vendor": False,
        "area_source": "Kurnal Meteor Lake 68.1 mm2 Intel 4 compute tile",
        "spec_source": "David Huang benchview.hjc.im (Public Domain)",
        "notes_en": "Intel 4 shrink of Raptor Cove (-36% w/ L2), though cross-tile SoC memory latency penalized SPECint.",
        "notes_zh": "Raptor Cove 的 Intel 4 微缩版，面积缩小 36%，但跨 Tile 内存延迟拖累了 SPECint。"
    },
    {
        "core_id": "intel_crestmont_155h", "vendor": "Intel", "arch_group": "Intel Crestmont",
        "implementer": "Meteor Lake 155H (Intel 4)", "microarch": "Intel Crestmont (155H)", "core_type": "E-Core",
        "reference_chip": "Core Ultra 7 155H (E-core @ 3.8 GHz)", "isa": "x86_64", "foundry": "Intel Foundry",
        "process_node": "Intel 4", "node_logic_density": 122.8, "year": 2023,
        "clock_ghz": 3.80, "specint2017_1t": 5.55, "specfp2017_1t": 6.20, "core_power_w": 3.5,
        "area_only_l1_mm2": 0.78, "area_with_l2_mm2": 1.05, "area_with_l3_mm2": 1.40,
        "cache_config": "512KB L2/c + 0.75MB L3/c", "is_best_for_arch": True, "is_best_for_vendor": False,
        "area_source": "Kurnal Meteor Lake Intel 4 compute tile",
        "spec_source": "David Huang benchview.hjc.im (Public Domain)",
        "notes_en": "Ultra-tiny 0.78 mm2 Only-L1 core on Intel 4.",
        "notes_zh": "Intel 4 上极紧凑的 0.78 mm2 纯核小核。"
    },
    {
        "core_id": "intel_raptor_13900k", "vendor": "Intel", "arch_group": "Intel Raptor Cove",
        "implementer": "Core i9-13900K (Intel 7 HP)", "microarch": "Intel Raptor Cove (13900K)", "core_type": "P-Core",
        "reference_chip": "Core i9-13900K (5.8 GHz, 36MB L3)", "isa": "x86_64", "foundry": "Intel Foundry",
        "process_node": "Intel 7", "node_logic_density": 65.0, "year": 2022,
        "clock_ghz": 5.80, "specint2017_1t": 11.50, "specfp2017_1t": 13.70, "core_power_w": 26.5,
        "area_only_l1_mm2": 5.45, "area_with_l2_mm2": 7.85, "area_with_l3_mm2": 9.55,
        "cache_config": "2MB L2 + 3MB/c L3", "is_best_for_arch": True, "is_best_for_vendor": False,
        "area_source": "Direct measurement on 13900K Labelled & Kurnal die shots",
        "spec_source": "David Huang benchview.hjc.im (Public Domain)",
        "notes_en": "Tall HP cell library hits 5.8 GHz at the cost of 9.55 mm2 With-L3 and 26.5W 1T power.",
        "notes_zh": "高库高性能单元换取 5.8 GHz 高频，含 L3 面积达 9.55 mm2、单核峰值 26.5W。"
    },
    {
        "core_id": "intel_gracemont_13900k", "vendor": "Intel", "arch_group": "Intel Gracemont",
        "implementer": "Core i9-13900K (Intel 7 HD)", "microarch": "Intel Gracemont (13900K)", "core_type": "E-Core",
        "reference_chip": "Core i9-13900K (E-core @ 4.3 GHz)", "isa": "x86_64", "foundry": "Intel Foundry",
        "process_node": "Intel 7", "node_logic_density": 100.0, "year": 2022,
        "clock_ghz": 4.30, "specint2017_1t": 7.30, "specfp2017_1t": 7.90, "core_power_w": 5.4,
        "area_only_l1_mm2": 1.12, "area_with_l2_mm2": 1.68, "area_with_l3_mm2": 2.12,
        "cache_config": "1MB L2/c (4MB/4) + 0.75MB L3/c", "is_best_for_arch": True, "is_best_for_vendor": False,
        "area_source": "Direct measurement on 13900K Labelled & Fritzchens Fritz 20x DIC",
        "spec_source": "David Huang benchview.hjc.im (Public Domain)",
        "notes_en": "4 Gracemont cores + 4 MB L2 equal one Raptor Cove P-core on Intel 7.",
        "notes_zh": "4 颗 Gracemont 加 4 MB L2 面积等于 1 颗 Raptor Cove 大核。"
    },

    # --- QUALCOMM ORYON (4 real configs) ---
    {
        "core_id": "qc_oryon3_x2_p", "vendor": "Qualcomm", "arch_group": "Qualcomm Oryon 3rd Gen",
        "implementer": "Snapdragon X2 Elite Extreme (4.7 GHz)", "microarch": "Qualcomm Oryon 3rd Gen P-Core", "core_type": "P-Core",
        "reference_chip": "Snapdragon X2 Elite Extreme (X2E94100)", "isa": "ARM64", "foundry": "TSMC",
        "process_node": "TSMC N3P", "node_logic_density": 224.6, "year": 2026,
        "clock_ghz": 4.70, "specint2017_1t": 13.00, "specfp2017_1t": 14.80, "core_power_w": 6.8,
        "area_only_l1_mm2": 1.92, "area_with_l2_mm2": 2.98, "area_with_l3_mm2": 3.66,
        "cache_config": "3MB L2/c + 2MB SLC", "is_best_for_arch": True, "is_best_for_vendor": True,
        "area_source": "Kurnal SM8850 Oryon 3rd Gen N3P die shot scaled",
        "spec_source": "David Huang benchview.hjc.im (Public Domain, 2026-04)",
        "notes_en": "3rd-gen Oryon on TSMC N3P hits 13.0 SPECint (2.77/GHz) and 6.77 SPECint/mm2 Only-L1.",
        "notes_zh": "TSMC N3P 第三代自研 Oryon 将 WoA 单核推至 13.0（6.77 SPECint/mm2 纯核效率）。"
    },
    {
        "core_id": "qc_oryon3_x2_e", "vendor": "Qualcomm", "arch_group": "Qualcomm Oryon 3rd Gen E",
        "implementer": "Snapdragon X2 Elite Extreme (E-Core)", "microarch": "Qualcomm Oryon 3rd Gen E-Core", "core_type": "E-Core",
        "reference_chip": "Snapdragon X2 Elite Extreme (E-core @ 3.6 GHz)", "isa": "ARM64", "foundry": "TSMC",
        "process_node": "TSMC N3P", "node_logic_density": 224.6, "year": 2026,
        "clock_ghz": 3.60, "specint2017_1t": 6.93, "specfp2017_1t": 7.80, "core_power_w": 2.4,
        "area_only_l1_mm2": 1.15, "area_with_l2_mm2": 1.85, "area_with_l3_mm2": 2.25,
        "cache_config": "Cluster shared L2 + SLC", "is_best_for_arch": True, "is_best_for_vendor": True,
        "area_source": "Kurnal SM8850 Oryon-M N3P die shot",
        "spec_source": "David Huang benchview.hjc.im (Public Domain, 2026-04)",
        "notes_en": "Compact Oryon 3rd-gen efficiency core scoring 6.93 at 3.6 GHz.",
        "notes_zh": "第三代 Oryon 能效核，3.6 GHz 跑出 6.93 分。"
    },
    {
        "core_id": "qc_oryon2_8e_p", "vendor": "Qualcomm", "arch_group": "Qualcomm Oryon 2nd Gen",
        "implementer": "Snapdragon 8 Elite for Galaxy (4.47 GHz)", "microarch": "Qualcomm Oryon-L (SD 8 Elite)", "core_type": "P-Core",
        "reference_chip": "Snapdragon 8 Elite for Galaxy", "isa": "ARM64", "foundry": "TSMC",
        "process_node": "TSMC N3E", "node_logic_density": 215.6, "year": 2024,
        "clock_ghz": 4.47, "specint2017_1t": 11.10, "specfp2017_1t": 12.60, "core_power_w": 5.2,
        "area_only_l1_mm2": 1.68, "area_with_l2_mm2": 2.55, "area_with_l3_mm2": 3.08,
        "cache_config": "12MB Cluster L2 + SLC", "is_best_for_arch": True, "is_best_for_vendor": False,
        "area_source": "Kurnal Snapdragon 8 Elite SM8750 124.1 mm2 N3E die shot",
        "spec_source": "David Huang benchview.hjc.im (Public Domain, 2026-04)",
        "notes_en": "Compact 1.68 mm2 mobile Oryon-L achieving 6.61 SPECint/mm2 Only-L1.",
        "notes_zh": "1.68 mm2 紧凑型二代自研大核，纯核面积效率 6.61 SPECint/mm2。"
    },
    {
        "core_id": "qc_oryon2_8e_e", "vendor": "Qualcomm", "arch_group": "Qualcomm Oryon 2nd Gen E",
        "implementer": "Snapdragon 8 Elite (Oryon-M @ 3.53 GHz)", "microarch": "Qualcomm Oryon-M (SD 8 Elite)", "core_type": "E-Core",
        "reference_chip": "Snapdragon 8 Elite (E-core @ 3.53 GHz)", "isa": "ARM64", "foundry": "TSMC",
        "process_node": "TSMC N3E", "node_logic_density": 215.6, "year": 2024,
        "clock_ghz": 3.53, "specint2017_1t": 6.34, "specfp2017_1t": 7.10, "core_power_w": 2.3,
        "area_only_l1_mm2": 1.18, "area_with_l2_mm2": 1.88, "area_with_l3_mm2": 2.28,
        "cache_config": "2MB L2/c (12MB/6) + SLC", "is_best_for_arch": True, "is_best_for_vendor": False,
        "area_source": "Kurnal SM8750 N3E die shot",
        "spec_source": "David Huang benchview.hjc.im (Public Domain)",
        "notes_en": "6-core Oryon-M cluster sharing 12 MB L2.",
        "notes_zh": "6 核共享 12 MB L2 的 Oryon-M 能效簇。"
    },

    # --- HUAWEI KUNPENG & LOONGSON ---
    {
        "core_id": "huawei_tsv120", "vendor": "Huawei", "arch_group": "Huawei TaiShan V120",
        "implementer": "Kunpeng Server (2.9 GHz, 2M L2+32M L3)", "microarch": "Huawei TaiShan V120 (Kunpeng)", "core_type": "P-Core",
        "reference_chip": "Kunpeng (TSV120 @ 2.9 GHz, 2M L2+32M L3)", "isa": "ARM64", "foundry": "SMIC / 7nm-class",
        "process_node": "7nm-class FinFET", "node_logic_density": 89.0, "year": 2023,
        "clock_ghz": 2.90, "specint2017_1t": 6.00, "specfp2017_1t": 6.90, "core_power_w": 4.8,
        "area_only_l1_mm2": 3.15, "area_with_l2_mm2": 4.45, "area_with_l3_mm2": 6.10,
        "cache_config": "2MB L2 + 32MB L3 share", "is_best_for_arch": True, "is_best_for_vendor": True,
        "area_source": "Kurnal Kirin 9000S & Kunpeng TaiShan V120 breakdown",
        "spec_source": "David Huang benchview.hjc.im (Public Domain)",
        "notes_en": "Custom SMT-capable ARMv8 server core achieving strong 2.07 SPECint/GHz IPC on 7nm-class silicon.",
        "notes_zh": "支持超线程的自研泰山 V120 核心，7nm 级工艺实现 2.07/GHz 的扎实 IPC。"
    },
    {
        "core_id": "loongson_la664", "vendor": "Loongson", "arch_group": "Loongson LA664",
        "implementer": "Loongson 3A6000 (2.5 GHz, 115.7 mm2)", "microarch": "Loongson LA664 (3A6000)", "core_type": "P-Core",
        "reference_chip": "Loongson 3A6000 (2.5 GHz, 16MB L3)", "isa": "LoongArch", "foundry": "Mature 12nm-class",
        "process_node": "12nm FinFET class", "node_logic_density": 36.0, "year": 2023,
        "clock_ghz": 2.50, "specint2017_1t": 4.29, "specfp2017_1t": 4.95, "core_power_w": 5.5,
        "area_only_l1_mm2": 4.95, "area_with_l2_mm2": 5.65, "area_with_l3_mm2": 8.85,
        "cache_config": "256KB L2 + 4MB/c L3 (16MB/4)", "is_best_for_arch": True, "is_best_for_vendor": True,
        "area_source": "Direct measurement on Kurnal 3A6000 9.98x11.59 mm (115.7 mm2) die shot",
        "spec_source": "David Huang benchview.hjc.im (Public Domain, GCC 12)",
        "notes_en": "Refined using Kurnal's exact 115.7 mm2 3A6000 die shot: 6-wide LoongArch core hits 1.72 SPECint/GHz on 12nm-class silicon (~0.83 mm2 iso-N3E Only-L1!).",
        "notes_zh": "依据 Kurnal 精确测量的 115.7 mm2 3A6000 原图修正面积：12nm 级工艺跑出 1.72/GHz，归一化至 N3E 后纯核等效仅约 0.83 mm2。"
    },
]

# Apply Batch 3 multi-SPEC (2006/2017/2026) upgrades, insert new flagship/classic cores, and attach SRAM macro density + process jump links
for row in CPU_PPA:
    if row["core_id"] == "apple_m5_s":
        row["is_best_for_vendor"] = False
    upg = EXISTING_PPA_SPEC_UPGRADES.get(row["core_id"], {})
    for k, v in upg.items():
        row[k] = v

# Insert new cores (Apple M6, XRING O3, XRING O1 Peak, Tensor G4, Golden Cove, Skylake/Haswell/Sandy Bridge, Zen 1)
CPU_PPA = BATCH3_NEW_CPU_PPA[:2] + CPU_PPA + BATCH3_NEW_CPU_PPA[2:]

for row in CPU_PPA:
    sram_den, proc_q = NODE_META_MAP.get(row["process_node"], (28.0, row["process_node"]))
    row["node_sram_density"] = sram_den
    row["process_link_query"] = proc_q
    row["nm_tier"] = classify_nm_tier(row["process_node"])
    row.setdefault("spec2026_source", row["spec_source"])
    # Attach default architecture bounding boxes & die shot
    arch_default = CPU_ARCH_BOXES.get(row["arch_group"])
    if arch_default:
        row["die_shot_slug"] = arch_default[0]
        row["bboxes"] = arch_default[1]
    else:
        raise ValueError(f"Missing CPU_ARCH_BOXES entry for arch_group: {row['arch_group']}")
    # Apply explicit AMD CCD / Zen 4c / variant die shot & provenance clarifications
    clar = AMD_SOURCE_CLARIFICATIONS.get(row["core_id"])
    if clar:
        for k, v in clar.items():
            row[k] = v
    assert row["die_shot_slug"] in DIESHOT_BY_SLUG, f"Unknown CPU die_shot_slug: {row['die_shot_slug']}"

# Reuse the verified 35 GPU & Silicon IP rows from existing CSV + attach calibrated bounding boxes
old_ip_csv = DATA_DIR / "silicon_ip_gpu_v0_5_0.csv"
SILICON_IP = []
with open(old_ip_csv, encoding="utf-8") as f:
    for r in csv.DictReader(f):
        box_cfg = SILICON_IP_BOXES.get(r["id"])
        assert box_cfg is not None, f"Missing SILICON_IP_BOXES entry for {r['id']}"
        assert box_cfg["die_shot_slug"] in DIESHOT_BY_SLUG, f"Unknown IP die_shot_slug: {box_cfg['die_shot_slug']}"
        SILICON_IP.append({
            "id": r["id"],
            "category": r["category"],
            "chip": r["chip"],
            "vendor": r["vendor"],
            "block": r["block"],
            "blockZh": r["blockZh"],
            "process_node": r["process_node"],
            "nm_tier": classify_nm_tier(r["process_node"]),
            "area_mm2": float(r["area_mm2"]),
            "unit_metric": r["unit_metric"],
            "normalized_metric": float(r["normalized_metric"]),
            "normalized_label": r["normalized_label"],
            "bandwidth_or_scale": r["bandwidth_or_scale"],
            "source": r["source"],
            "notes_en": r["notes_en"],
            "notes_zh": r["notes_zh"],
            "die_shot_slug": box_cfg["die_shot_slug"],
            "is_exact_die": box_cfg["is_exact_die"],
            "bboxes": box_cfg["bboxes"],
            "verify_note_en": box_cfg["verify_note_en"],
            "verify_note_zh": box_cfg["verify_note_zh"],
        })

# Write CSV exports
def write_csv(path, rows, fieldnames):
    with open(path, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=fieldnames)
        w.writeheader()
        for r in rows:
            w.writerow({k: r.get(k, "") for k in fieldnames})

write_csv(
    DATA_DIR / "dieshots_v0_5_0.csv",
    DIESHOTS,
    ["slug", "chipGroup", "name", "nameZh", "vendor", "category", "architecture", "processNode", "nmTier", "year",
     "dieAreaMm2", "dieWidthMm", "dieHeightMm", "transistorsB", "shotType", "image", "artist", "artistGroup",
     "license", "sourcePlatform", "sourceUrl", "summaryEn", "summaryZh"],
)
(DATA_DIR / "dieshots_v0_5_0.json").write_text(json.dumps(DIESHOTS, indent=2, ensure_ascii=False), encoding="utf-8")

write_csv(
    DATA_DIR / "cpu_ppa_v0_5_0.csv",
    CPU_PPA,
    ["core_id", "vendor", "arch_group", "implementer", "microarch", "core_type", "reference_chip", "isa", "foundry",
     "process_node", "nm_tier", "node_logic_density", "node_sram_density", "process_link_query", "year", "clock_ghz",
     "specint2017_1t", "specfp2017_1t", "spec2026_int", "spec2026_fp", "spec2006_int", "core_power_w",
     "area_only_l1_mm2", "area_with_l2_mm2", "area_with_l3_mm2", "cache_config", "is_best_for_arch", "is_best_for_vendor",
     "die_shot_slug", "area_source", "spec_source", "spec2026_source", "notes_en", "notes_zh"],
)

bundle = {
    "version": "v0.7.0",
    "dieshots": DIESHOTS,
    "cpuPpa": CPU_PPA,
    "siliconIp": SILICON_IP,
}
JS_OUT.write_text("window.INSIGHTS_SILICON = " + json.dumps(bundle, indent=2, ensure_ascii=False) + ";\n", encoding="utf-8")

# Sync updated CSVs to report/v5/ if present
REPORT_V5 = ROOT / "report" / "v5"
if REPORT_V5.exists():
    shutil.copy2(DATA_DIR / "dieshots_v0_5_0.csv", REPORT_V5 / "dieshots_v0_5_0.csv")
    shutil.copy2(DATA_DIR / "cpu_ppa_v0_5_0.csv", REPORT_V5 / "cpu_ppa_v0_5_0.csv")

# Verify zero stray unused files in docs/assets/img/dieshots
used_imgs = {Path(d["image"]).name for d in DIESHOTS}
for fp in IMG_DIR.glob("*.*"):
    if fp.name not in used_imgs:
        fp.unlink()

print(f"Built v0.5.1 datasets: dieshots={len(DIESHOTS)}, cpu_ppa={len(CPU_PPA)}, silicon_ip={len(SILICON_IP)}")
print("Unique artist groups:", sorted({d["artistGroup"] for d in DIESHOTS}))
print("Multi-source chip groups:", sorted({g for g in {d["chipGroup"] for d in DIESHOTS} if g and sum(1 for d in DIESHOTS if d["chipGroup"] == g) > 1}))

# Contours always come from scripts/annotations/*.json (pixel-accurate, one file per die).
# This overrides the regions and bboxes assembled above.
import apply_annotations  # noqa: E402

apply_annotations.main()
