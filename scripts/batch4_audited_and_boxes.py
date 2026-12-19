"""Batch 4 visually-audited die shots (40 passed, 10 rejected) + verified IP & CPU core bounding boxes."""

BATCH4_REJECTED = {
    "commons_amd_athlon64_venice",
    "commons_intel_4004",
    "commons_intel_pentium_pro",
    "commons_intel_coppermine_p3",
    "commons_intel_nehalem_w3520",
    "commons_mem_hbm2_vega64",
    "commons_mem_samsung_ddr",
    "commons_mem_gddr5_980ti",
    "commons_mem_ti_tms4116",
    "commons_mem_st_25p20_flash",
}

# 40 visually-audited Batch 4 die shots (total archive: 174 + 40 = 214)
BATCH4_DIESHOTS = [
    # --- 2026 FLAGSHIP: SNAPDRAGON 8 ELITE EXTREME GEN 6 (SM8975 / 8EE6) ---
    (
        "kurnal_qc_8ee6", "kurnal_qc_8ee6.webp",
        "Qualcomm Snapdragon 8 Elite Extreme Gen 6 SM8975 (TSMC N2P 2nm, 5.01 GHz, Kurnal)",
        "高通骁龙 8 Elite Extreme Gen 6 (SM8975 / 8EE6, TSMC N2P 2nm) 标注实拍 (Kurnal)",
        "Qualcomm", "cpu", "2x Oryon-L (5.01 GHz) + 6x Oryon-M (3.74 GHz) + 16MB L2 + 8MB SLC + Adreno 850 + X105 5G",
        "TSMC N2P", 2026, 133.2, 10.75, 12.39, 35.0, "Annotated Die Shot", "Snapdragon 8 Elite Gen 6",
        "Calibrated 10.75 x 12.39 mm (133.2 mm2) 2026 TSMC N2P (2nm) mobile flagship pushing dual Oryon-L prime cores past 5.01 GHz with 16 MB L2, 8 MB SLC, 3-slice Adreno 850 @ 1.45 GHz, dual Hexagon V83 NPU, and LPDDR5X/6 PHYs.",
        "精确标定 10.75 x 12.39 mm（133.2 mm2）的 2026 年 TSMC N2P 2nm 旗舰 8EE6（SM8975），双 Oryon-L 大核突破 5.01 GHz，配备 16 MB L2、8 MB SLC、三切片 Adreno 850（1.45 GHz）与 X105 5G 基带。",
        True,
    ),

    # --- AMD "CONSTRUCTION EQUIPMENT" (农具系列: BULLDOZER / EXCAVATOR) & CLASSIC K7/K10/JAGUAR ---
    (
        "commons_amd_interlagos_core", "commons_amd_interlagos_core.jpg",
        "AMD Opteron 6212 Interlagos (Bulldozer 32nm CMT Module Die Shot, cole8888)",
        "AMD 推土机 Bulldozer (Opteron 6212 Interlagos 32nm) 实拍 (cole8888)",
        "AMD", "classic", "Bulldozer CMT Modules (Shared Fetch/Decode/FPU + 2x Int Cores + 2MB L2)",
        "GF 32nm SOI", 2011, 315.0, 17.5, 18.0, 1.20, "Optical Die Shot", "AMD Bulldozer Interlagos",
        "Classic 32nm SOI Bulldozer ('Construction Equipment' gen 1) Orochi/Interlagos die showing clustered multi-thread (CMT) dual-integer modules sharing a front-end and 256-bit FlexFP unit.",
        "AMD 经典“农具系列”初代推土机（Bulldozer 32nm SOI）硅片实拍，完整展现双整数核共享前端与浮点单元的 CMT 模块化结构。",
        False,
    ),
    (
        "commons_amd_interlagos_nb", "commons_amd_interlagos_nb.jpg",
        "AMD Opteron 6212 Interlagos Northbridge & HyperTransport Slice (Bulldozer, cole8888)",
        "AMD 推土机 Interlagos 北桥与 HyperTransport 互连区实拍 (cole8888)",
        "AMD", "io", "Bulldozer Uncore: Dual-Ch DDR3 IMC + 4x HyperTransport 3.1 Links",
        "GF 32nm SOI", 2011, 62.0, 17.5, 3.5, 0.25, "Optical Die Shot", "AMD Bulldozer Interlagos",
        "Dedicated high-magnification strip of the Bulldozer Interlagos memory controller and HyperTransport 3.1 uncore edge.",
        "推土机 Interlagos 芯片边缘内存控制器与四路 HyperTransport 3.1 高速总线的高倍显微实拍。",
        False,
    ),
    (
        "kurnal_amd_bristol_ridge", "kurnal_amd_bristol_ridge.webp",
        "AMD Bristol Ridge (Excavator 4-Core Final 'Construction' APU, 28nm, Kurnal)",
        "AMD Bristol Ridge (挖掘机 Excavator 末代农具四核 APU, 28nm, Kurnal)",
        "AMD", "apu", "2x Excavator CMT Modules (4 Threads) + 8-CU GCN 3 GPU + DDR4",
        "GF 28nm SHP", 2016, 250.0, 13.0, 19.2, 3.10, "Optical Die Shot", "AMD Bristol Ridge",
        "Final generation of AMD's Bulldozer/Piledriver/Steamroller/Excavator lineage (28nm SHP, 3.1B Tr), using HD libraries to shrink Excavator modules by ~23% before the Zen revolution.",
        "AMD“农具系列”终章挖掘机（Excavator）四核桌面 APU（28nm SHP，31 亿晶体管），通过高密单元库大幅压缩核心面积，是迈向 Zen 架构前的最后演进。",
        False,
    ),
    (
        "kurnal_amd_stoney_ridge", "kurnal_amd_stoney_ridge.webp",
        "AMD Stoney Ridge (Excavator 2-Core Budget APU, 124.2 mm2, Kurnal)",
        "AMD Stoney Ridge (挖掘机 Excavator 双核轻薄 APU, 124.2 mm2, Kurnal)",
        "AMD", "apu", "1x Excavator CMT Module (2 Cores + 1MB L2) + 3-CU GCN 3 GPU",
        "GF 28nm SHP", 2016, 124.2, 10.12, 12.27, 1.45, "Optical Die Shot", "AMD Stoney Ridge",
        "Calibrated 10.12 x 12.27 mm (124.2 mm2) single-module Excavator APU clearly isolating one complete 28nm CMT module in the upper-right quadrant.",
        "精确标定 10.12 x 12.27 mm（124.2 mm2）的单模块挖掘机 APU，右上象限可清晰观察单组 Excavator 双核模块的物理占比。",
        False,
    ),
    (
        "commons_amd_phenom_k10", "commons_amd_phenom_k10.jpg",
        "AMD Phenom K10 Agena (First Native Quad-Core x86, 65nm SOI, 285 mm2)",
        "AMD 羿龙 Phenom K10 Agena (首款原生四核 x86, 65nm SOI) 实拍",
        "AMD", "classic", "4x K10 Stars Cores + 512KB L2/c + 2MB Shared L3 + DDR2 IMC",
        "AMD 65nm SOI", 2007, 285.0, 15.8, 18.0, 0.45, "Optical Die Shot", "AMD Phenom K10",
        "Classic 285 mm2 monolithic native quad-core K10 die featuring four symmetric cores flanking the central 2 MB shared L3 cache and integrated memory controller.",
        "285 mm2 经典原生四核 K10 硅片，四颗 Stars 核心对称环绕中央共享 L3 缓存与整合内存控制器。",
        False,
    ),
    (
        "commons_amd_athlonxp_barton", "commons_amd_athlonxp_barton.jpg",
        "AMD Athlon XP Barton (K7 130nm + 512KB L2, Pauli Rautakorpi)",
        "AMD 速龙 Athlon XP Barton (K7 130nm + 512KB L2) 实拍 (Pauli Rautakorpi)",
        "AMD", "classic", "K7 3-Wide Superscalar + 128KB L1 + 512KB On-Die L2",
        "AMD 130nm Cu", 2003, 101.0, 12.2, 8.3, 0.0543, "Optical Die Shot", "AMD Athlon XP",
        "Legendary 54.3M-transistor Barton core where the doubled 512 KB L2 SRAM array clearly occupies the left third of the die; compare directly with Thoroughbred's 256 KB L2.",
        "5430 万晶体管的一代超频神 U Barton 实拍，左侧三分之一面积为翻倍至 512 KB 的 L2 缓存，可与 Thoroughbred 直观对比。",
        False,
    ),
    (
        "commons_amd_athlonxp_tbred", "commons_amd_athlonxp_tbred.jpg",
        "AMD Athlon XP Thoroughbred (K7 130nm + 256KB L2, Pauli Rautakorpi)",
        "AMD 速龙 Athlon XP Thoroughbred (K7 130nm + 256KB L2) 实拍 (Pauli Rautakorpi)",
        "AMD", "classic", "K7 3-Wide Superscalar + 128KB L1 + 256KB On-Die L2",
        "AMD 130nm Cu", 2002, 84.0, 10.6, 7.9, 0.0372, "Optical Die Shot", "AMD Athlon XP",
        "Compact 84 mm2 130nm K7 die with 256 KB L2 on the left edge, pairing cleanly with Barton to illustrate the silicon area of 256 KB of 130nm SRAM (~17 mm2).",
        "84 mm2 的 130nm K7 核心，与 Barton 同为 130nm 工艺但 L2 为 256 KB，两者面积差（17 mm2）正是 256 KB 130nm SRAM 的真实大小。",
        False,
    ),
    (
        "kurnal_amd_kabini", "kurnal_amd_kabini.webp",
        "AMD Kabini (4x Jaguar Low-Power x86 SoC, 28nm, Kurnal)",
        "AMD Kabini (美洲豹 Jaguar 四核低功耗 SoC, 28nm, Kurnal)",
        "AMD", "apu", "4x Jaguar Cores + 2MB L2 + 2-CU GCN + Integrated FCH",
        "TSMC 28nm", 2013, 107.0, 10.4, 10.3, 0.90, "Optical Die Shot", "AMD Kabini",
        "First true single-chip x86 SoC integrating Southbridge FCH with 4 compact Jaguar cores (the exact microarchitecture that powered PS4 and Xbox One).",
        "AMD 首款真正意义上的单芯片 x86 SoC，集成了后来驱动 PS4/Xbox One 的四核 Jaguar 紧凑架构与南桥。",
        False,
    ),
    (
        "kurnal_amd_a9_9820", "kurnal_amd_a9_9820.webp",
        "AMD A9-9820 / Xbox One 8C Jaguar APU (380.3 mm2, Kurnal)",
        "AMD A9-9820 (Xbox One 同源 8 核 Jaguar 巨芯 380.3 mm2, Kurnal)",
        "AMD", "apu", "8x Jaguar Cores (2x 4C) + 12-CU GCN + 32MB On-Die eSRAM",
        "TSMC 28nm", 2013, 380.3, 17.17, 22.15, 5.00, "Optical Die Shot", "AMD Xbox One APU",
        "Calibrated 17.17 x 22.15 mm (380.3 mm2, 5B Tr) Xbox One Durango silicon salvaged for desktop A9-9820, featuring two huge 16 MB eSRAM blocks at the bottom.",
        "精确标定 17.17 x 22.15 mm（50 亿晶体管）的 Xbox One 同源芯片，底部两块巨型对称 16 MB eSRAM 阵列极具辨识度。",
        False,
    ),
    (
        "kurnal_amd_picasso", "kurnal_amd_picasso.webp",
        "AMD Ryzen 3000G/U Picasso (Zen+ 12LP Monolithic APU, 210 mm2, Kurnal)",
        "AMD Picasso 锐龙 3000G/U (Zen+ 12nm 单芯 APU) 实拍 (Kurnal)",
        "AMD", "apu", "4x Zen+ Cores + 4MB L3 + 11-CU Vega iGPU",
        "GF 12LP", 2019, 210.0, 11.2, 18.8, 4.94, "Optical Die Shot", "AMD Picasso",
        "GlobalFoundries 12LP refinement of Raven Ridge pairing a 4-core Zen+ CCX with 11-CU Vega graphics.",
        "GF 12LP 工艺 Zen+ 桌面/轻薄本单芯 APU，四核 Zen+ 与 11 CU Vega 核显紧凑排列。",
        False,
    ),
    (
        "kurnal_amd_mendocino", "kurnal_amd_mendocino.webp",
        "AMD Ryzen 7020 Mendocino (TSMC N6 Zen 2 + RDNA 2, 100 mm2, Kurnal)",
        "AMD Mendocino 锐龙 7020 (TSMC N6 超紧凑 Zen 2 + RDNA 2) 实拍 (Kurnal)",
        "AMD", "apu", "4x Zen 2 Cores + 4MB L3 + 2-CU RDNA 2 + LPDDR5",
        "TSMC N6", 2022, 100.0, 10.3, 9.7, 4.50, "Optical Die Shot", "AMD Mendocino",
        "Ultra-cost-optimized 100 mm2 TSMC N6 laptop SoC proving how small a quad-core Zen 2 + RDNA 2 + LPDDR5 chip becomes on mature EUV silicon.",
        "仅 100 mm2 的 TSMC N6 极致成本优化 SoC，以极小硅片整合四核 Zen 2、RDNA 2 核显与 LPDDR5。",
        False,
    ),

    # --- CLASSIC INTEL OLD XEON & OLD CORE (16 newly audited real silicon dies!) ---
    (
        "commons_intel_coppermine_t", "commons_intel_coppermine_t.jpg",
        "Intel Pentium III Coppermine-T (180nm P6 + 256KB On-Die L2, Martijn Boer)",
        "Intel 奔腾 III Coppermine-T (180nm 首代片上全速 L2) 实拍 (Martijn Boer)",
        "Intel", "classic", "P6 Out-of-Order + SSE + 256KB Full-Speed On-Die L2",
        "Intel 180nm", 2000, 95.0, 10.9, 8.7, 0.0281, "Optical Die Shot", "Intel Pentium III",
        "Museum-grade top-down capture of the 28.1M-transistor Pentium III Coppermine-T where the 256 KB full-speed on-die L2 SRAM fills the right third of the die.",
        "2810 万晶体管的经典奔腾 III Coppermine-T 顶视显微照，右侧规整的 256 KB 片上全速 L2 缓存清晰可见。",
        False,
    ),
    (
        "commons_intel_xeon_tulsa", "commons_intel_xeon_tulsa.jpg",
        "Intel Xeon 7130M Tulsa (65nm NetBurst + Giant 16MB L3, 435 mm2, cole8888)",
        "Intel 老至强 Xeon 7130M Tulsa (65nm 16MB 巨型 L3 怪兽) 实拍 (cole8888)",
        "Intel", "classic", "2x NetBurst HT Cores + 2MB L2 + Massive 16MB Shared L3",
        "Intel 65nm", 2006, 435.0, 20.0, 21.8, 1.328, "Optical Die Shot", "Intel Xeon Tulsa",
        "Breathtaking 1.33B-transistor 65nm server relic: two NetBurst cores sit at the top while an enormous 16 MB L3 SRAM ocean consumes over 60% of the 435 mm2 die!",
        "13.3 亿晶体管的 65nm 老至强奇观：顶部仅两颗 NetBurst 核心，下方 16 MB 巨型三级缓存海洋吞噬了整颗 435 mm2 硅片超 60% 面积！",
        False,
    ),
    (
        "commons_intel_xeon_woodcrest", "commons_intel_xeon_woodcrest.jpg",
        "Intel Xeon 5150 Woodcrest (65nm First Core 2 Server Xeon, 143 mm2, Cole L)",
        "Intel 老至强 Xeon 5150 Woodcrest (65nm 初代酷睿 2 架构) 实拍 (Cole L)",
        "Intel", "classic", "2x Core (Conroe/Woodcrest) 4-Wide Cores + 4MB Shared L2",
        "Intel 65nm", 2006, 143.0, 13.7, 10.4, 0.291, "Optical Die Shot", "Intel Core 2 Woodcrest",
        "Historic 2006 Core microarchitecture debut (291M Tr): swept away NetBurst overnight with a 4-wide pipeline and 4 MB Smart Cache L2 occupying the left half of the die.",
        "2006 年横扫 NetBurst 的初代酷睿 2（Conroe/Woodcrest）老至强实拍，左侧近半面积为 4 MB 共享二级缓存。",
        False,
    ),
    (
        "commons_intel_wolfdale_e8400", "commons_intel_wolfdale_e8400.jpg",
        "Intel Core 2 Duo E8400 Wolfdale (45nm HKMG + 6MB L2, 107 mm2, Martijn Boer)",
        "Intel 老酷睿 Core 2 Duo E8400 Wolfdale (45nm HKMG) 实拍 (Martijn Boer)",
        "Intel", "classic", "2x Penryn/Wolfdale Cores (SSE4.1) + 6MB Shared L2",
        "Intel 45nm HKMG", 2008, 107.0, 12.3, 8.7, 0.410, "Optical Die Shot", "Intel Core 2 Wolfdale",
        "Beloved 410M-transistor 45nm High-K Metal Gate legend (Core 2 Duo E8400): 6 MB L2 occupies the entire left half while two razor-tight cores occupy the right.",
        "4.1 亿晶体管的一代神 U 酷睿 2 E8400（首批 45nm HKMG 高 K 金属栅极），左侧 6 MB 共享 L2 与右侧双核比例分明。",
        False,
    ),
    (
        "commons_intel_westmere_ex_c", "commons_intel_westmere_ex_c.jpg",
        "Intel Xeon E7-2850 Westmere-EX (10C 32nm Server, cole8888 Multi-Source)",
        "Intel 老至强 Xeon E7-2850 Westmere-EX (10 核 32nm) 实拍 (cole8888)",
        "Intel", "cpu", "10x Westmere Cores + 24-30MB Shared L3 + Dual Ring",
        "Intel 32nm HKMG", 2011, 512.0, 25.2, 20.3, 2.60, "Optical Die Shot", "Intel Westmere-EX",
        "High-contrast optical capture of Xeon E7 Westmere-EX pairing directly with Kurnal's Westmere-EX capture in the multi-source inspector.",
        "老至强 E7 Westmere-EX 的另一高清实拍源（cole8888），可与 Kurnal 同芯版本在详情页一键对比。",
        False,
    ),
    (
        "kurnal_intel_cooper_lake_sp", "kurnal_intel_cooper_lake_sp.webp",
        "Intel Xeon Cooper Lake-SP (28C 14nm++ + BF16 AI, Kurnal)",
        "Intel 至强 Cooper Lake-SP (28 核 14nm++ 新增 BF16) 实拍 (Kurnal)",
        "Intel", "cpu", "28x Cooper Lake Cores (AVX-512 BF16) + 38.5MB L3 + 6x UPI",
        "Intel 14nm++", 2020, 694.0, 31.8, 21.8, 8.00, "Optical Die Shot", "Intel Cooper Lake-SP",
        "4-socket/8-socket 28-core Xeon server giant adding hardware BFloat16 matrix acceleration to Intel's 14nm++ Skylake mesh.",
        "面向四路/八路服务器的 28 核至强巨芯，在 14nm++ 网格架构上首次引入硬件 BFloat16 AI 加速指令。",
        False,
    ),
    (
        "kurnal_intel_broadwell_10c", "kurnal_intel_broadwell_10c.webp",
        "Intel Xeon E5 Broadwell-EP LCC (10-Core, 250.3 mm2, Kurnal)",
        "Intel 老至强 Broadwell-EP LCC 10 核实拍 (250.3 mm2, Kurnal)",
        "Intel", "cpu", "10x Broadwell Cores + 25MB L3 + Quad-Ch DDR4",
        "Intel 14nm FinFET", 2016, 250.3, 15.28, 16.38, 3.20, "Optical Die Shot", "Intel Broadwell-EP LCC",
        "Calibrated 15.28 x 16.38 mm (250.3 mm2) 10-core Broadwell-EP/E die powering Xeon E5-2640 v4 and Core i7-6950X HEDT.",
        "精确标定 15.28 x 16.38 mm 的 10 核 Broadwell-EP 硅片，同款模具亦用于一代桌面十核旗舰 i7-6950X。",
        False,
    ),
    (
        "kurnal_intel_broadwell_15c", "kurnal_intel_broadwell_15c.webp",
        "Intel Xeon E5 Broadwell-EP MCC (15-Core, 314.8 mm2, Kurnal)",
        "Intel 老至强 Broadwell-EP MCC 15 核实拍 (314.8 mm2, Kurnal)",
        "Intel", "cpu", "15x Broadwell Cores + 37.5MB L3 + Dual Ring Bus",
        "Intel 14nm FinFET", 2016, 314.8, 16.31, 19.30, 4.70, "Optical Die Shot", "Intel Broadwell-EP MCC",
        "Calibrated 16.31 x 19.30 mm (314.8 mm2) mid-core-count 15-core Broadwell-EP server die sitting cleanly between 10C LCC and 24C HCC.",
        "精确标定 16.31 x 19.30 mm 的 15 核中规模 Broadwell 至强硅片，与 10 核、24 核构成完整三挡位家族对比。",
        False,
    ),
    (
        "kurnal_intel_haswell_12c", "kurnal_intel_haswell_12c.webp",
        "Intel Xeon E5 Haswell-EP MCC (12-Core, 483.4 mm2, Kurnal)",
        "Intel 老至强 Haswell-EP MCC 12 核实拍 (483.4 mm2, Kurnal)",
        "Intel", "cpu", "12x Haswell Cores + 30MB L3 + Dual Ring + Quad-Ch DDR4",
        "Intel 22nm FinFET", 2014, 483.4, 20.14, 24.00, 3.84, "Optical Die Shot", "Intel Haswell-EP MCC",
        "Calibrated 20.14 x 24.00 mm (483.4 mm2) classic E5-2680 v3 12-core Xeon die that pioneered DDR4 in data centers.",
        "精确标定 20.14 x 24.00 mm 的“洋垃圾神 U”E5-2680 v3 同源 12 核 Haswell-EP 硅片。",
        False,
    ),
    (
        "kurnal_intel_ivy_bridge_6c", "kurnal_intel_ivy_bridge_6c.webp",
        "Intel Xeon E5 Ivy Bridge-EP LCC (6-Core, 255.9 mm2, Kurnal)",
        "Intel 老至强 Ivy Bridge-EP LCC 6 核实拍 (255.9 mm2, Kurnal)",
        "Intel", "cpu", "6x Ivy Bridge Cores + 15MB L3 + 40x PCIe 3.0",
        "Intel 22nm FinFET", 2013, 255.9, 17.08, 14.98, 1.86, "Optical Die Shot", "Intel Ivy Bridge-EP LCC",
        "Calibrated 17.08 x 14.98 mm (255.9 mm2) 6-core 22nm server/HEDT die (Core i7-4960X & Xeon E5-1650 v2).",
        "精确标定 17.08 x 14.98 mm 的 6 核 22nm 老至强/HEDT 硅片（i7-4960X / E5-1650 v2）。",
        False,
    ),
    (
        "kurnal_intel_ivy_bridge_15c", "kurnal_intel_ivy_bridge_15c.webp",
        "Intel Xeon E7 Ivy Bridge-EX (15-Core 3-Column, 539.6 mm2, Kurnal)",
        "Intel 老至强 Ivy Bridge-EX 15 核三列巨芯实拍 (539.6 mm2, Kurnal)",
        "Intel", "cpu", "15x Ivy Bridge Cores + 37.5MB L3 + Triple Ring Bus",
        "Intel 22nm FinFET", 2014, 539.6, 21.26, 25.38, 4.31, "Optical Die Shot", "Intel Ivy Bridge-EX",
        "Calibrated 21.26 x 25.38 mm (539.6 mm2, 4.31B Tr) 22nm 15-core enterprise monster featuring three columns of cores and 37.5 MB L3.",
        "精确标定 21.26 x 25.38 mm（43.1 亿晶体管）的 15 核 22nm 企业级巨芯，三列核心夹带 37.5 MB 三级缓存。",
        False,
    ),
    (
        "kurnal_intel_broadwell_gt4", "kurnal_intel_broadwell_gt4.webp",
        "Intel Broadwell-U 2C + Iris GT3 (14nm Dual-Core Mobile, Kurnal)",
        "Intel 酷睿 Broadwell-U 双核 + 高配核显实拍 (14nm, Kurnal)",
        "Intel", "cpu", "2x Broadwell Cores + 4MB L3 + 48-EU Iris 6100",
        "Intel 14nm FinFET", 2015, 133.0, 17.2, 7.7, 1.90, "Optical Die Shot", "Intel Broadwell-U",
        "Slim 14nm laptop die where the 48-EU Iris GPU occupies the entire right half beside two Broadwell CPU cores.",
        "狭长型 14nm 轻薄本处理器实拍，右侧一半面积为 48 EU 锐炬核显，左侧为两颗 Broadwell 核心。",
        False,
    ),
    (
        "kurnal_intel_kaby_lake_2c", "kurnal_intel_kaby_lake_2c.webp",
        "Intel Kaby Lake-U 2C GT2 (7th-Gen Core i5/i7 Mobile, Kurnal)",
        "Intel 七代酷睿 Kaby Lake-U 双核 GT2 实拍 (14nm+, Kurnal)",
        "Intel", "cpu", "2x Kaby Lake Cores + 4MB L3 + 24-EU HD 620 + 4K VP9/HEVC",
        "Intel 14nm+", 2016, 102.0, 11.2, 9.1, 1.45, "Optical Die Shot", "Intel Kaby Lake-U 2C",
        "Mainstream 7th-gen ultrabook die introducing hardware 10-bit HEVC/VP9 decode on refined 14nm+ FinFET.",
        "七代酷睿轻薄本主力双核芯片，14nm+ 工艺并升级 10-bit HEVC/VP9 硬件编解码引擎。",
        False,
    ),
    (
        "kurnal_intel_braswell_n3160", "kurnal_intel_braswell_n3160.webp",
        "Intel Celeron N3160 Braswell (4x Airmont 14nm Atom SoC, 71.7 mm2, Kurnal)",
        "Intel 赛扬 N3160 Braswell (14nm Airmont 四核小核, 71.7 mm2, Kurnal)",
        "Intel", "cpu", "4x Airmont Atom Cores + 2MB L2 + 16-EU Gen8 GPU",
        "Intel 14nm FinFET", 2016, 71.7, 8.52, 8.42, 0.90, "Optical Die Shot", "Intel Braswell",
        "Calibrated 8.52 x 8.42 mm (71.7 mm2) square 14nm Atom-class SoC connecting Intel's Bonnell Atom heritage to modern Gracemont/Skymont E-cores.",
        "精确标定 8.52 x 8.42 mm 的 14nm Airmont 四核低功耗 SoC，是衔接初代凌动与现代 Gracemont/Skymont 小核的关键代际。",
        False,
    ),
    (
        "kurnal_intel_x58", "kurnal_intel_x58.webp",
        "Intel X58 Tylersburg IOH Northbridge (Nehalem 36x PCIe 2.0 + QPI, Kurnal)",
        "Intel X58 经典北桥芯片实拍 (Nehalem 双路 QPI + 36x PCIe 2.0, Kurnal)",
        "Intel", "io", "2x QPI Links + 36 Lanes PCIe 2.0 I/O Hub",
        "Intel 65nm", 2008, 128.0, 13.0, 9.8, 0.25, "Optical Die Shot", "Intel X58",
        "Legendary X58 chipset that paired with Nehalem/Westmere Xeons and Core i7-920; massive PCIe 2.0 & QPI SerDes arrays wrap left and right edges.",
        "陪伴一代玩家与 X5650 折腾党的传奇 X58 北桥实拍，左右两侧密布 36 条 PCIe 2.0 与 QPI 物理层。",
        False,
    ),
    (
        "kurnal_intel_ich10", "kurnal_intel_ich10.webp",
        "Intel ICH10 Southbridge (Classic Core 2 / X58 Platform I/O Hub, Kurnal)",
        "Intel ICH10 经典南桥芯片实拍 (SATA / USB / PCIe, Kurnal)",
        "Intel", "io", "6x SATA-II + 12x USB 2.0 + 6x PCIe 1.1 + Gigabit MAC",
        "Intel 130nm/90nm", 2008, 72.0, 8.6, 8.4, 0.08, "Optical Die Shot", "Intel ICH10",
        "Classic peripheral southbridge showcasing how legacy I/O pad rings completely surround a relatively small digital logic core.",
        "经典酷睿 2 与 X58 时代主力南桥实拍，直观呈现外围 I/O 焊盘环如何完全包围内部数字逻辑。",
        False,
    ),

    # --- CLASSIC APPLE A4 / A8 / A9 / A11 / A12X ---
    (
        "kurnal_apple_a4", "kurnal_apple_a4.webp",
        "Apple A4 (First Apple-Branded iPhone 4 / iPad SoC, 45nm, Kurnal)",
        "Apple A4 (初代 iPhone 4 / iPad 里程碑芯片, 45nm, Kurnal)",
        "Apple", "classic", "1x Intrinsity-Tuned Cortex-A8 (1 GHz) + PowerVR SGX535",
        "Samsung 45nm", 2010, 53.3, 7.3, 7.3, 0.20, "Optical Die Shot", "Apple A4",
        "Apple's inaugural 2010 custom-tuned mobile SoC (53.3 mm2), marking the very start of Apple's 16-year silicon journey from A4 to 2nm A20 Pro.",
        "2010 年 iPhone 4 首发苹果自研起点 A4 芯片（53.3 mm2），由此开启通向 2nm A20 Pro 的十六年传奇。",
        False,
    ),
    (
        "kurnal_apple_a8", "kurnal_apple_a8.webp",
        "Apple A8 Typhoon (First TSMC 20nm Apple SoC, 89 mm2, Kurnal)",
        "Apple A8 (苹果首批转向台积电 TSMC 20nm 实拍, 89 mm2, Kurnal)",
        "Apple", "cpu", "2x Typhoon ARM64 Cores + 4MB L3 + PowerVR GX6450",
        "TSMC 20nm", 2014, 89.0, 10.5, 8.5, 2.00, "Optical Die Shot", "Apple A8",
        "2B-transistor TSMC 20nm landmark that kicked off Apple's decade-long foundry partnership with TSMC.",
        "20 亿晶体管 TSMC 20nm 里程碑芯片，正式开启苹果与台积电长达十余年的深度代工合作。",
        False,
    ),
    (
        "kurnal_apple_a9", "kurnal_apple_a9.webp",
        "Apple A9 Twister (Dual-Foundry Samsung 14nm / TSMC 16nm, Kurnal)",
        "Apple A9 Twister (著名“芯片门”双代工厂对比世代, Kurnal)",
        "Apple", "cpu", "2x Twister ARM64 Cores + 4MB L3 + PowerVR GT7600",
        "TSMC 16FF / Samsung 14LPE", 2015, 104.5, 9.3, 11.2, 2.00, "Optical Die Shot", "Apple A9",
        "Famous 2015 'Chipgate' SoC fabricated simultaneously on Samsung 14nm (96 mm2) and TSMC 16nm (104.5 mm2), delivering a rare real-world foundry comparison.",
        "历史上唯一同时交由三星 14nm（96 mm2）与台积电 16nm（104.5 mm2）双代工的苹果旗舰芯片，成为研究工艺密度与功耗的绝佳教材。",
        False,
    ),
    (
        "kurnal_apple_a11", "kurnal_apple_a11.webp",
        "Apple A11 Bionic (First Apple Custom GPU + Neural Engine, 10nm, Kurnal)",
        "Apple A11 仿生 (首款苹果自研 GPU 与初代神经网络引擎, Kurnal)",
        "Apple", "cpu", "2x Monsoon P + 4x Mistral E + 3-Core Custom GPU + 2-Core ANE",
        "TSMC N10", 2017, 87.7, 8.2, 10.7, 4.30, "Optical Die Shot", "Apple A11",
        "4.3B-transistor TSMC 10nm milestone debuting Apple's first in-house GPU architecture and first Neural Engine (600 GOPS).",
        "43 亿晶体管 TSMC 10nm 里程碑，首次换装苹果全自研 GPU 并引入初代神经网络引擎。",
        False,
    ),
    (
        "kurnal_apple_a12x", "kurnal_apple_a12x.webp",
        "Apple A12X / A12Z Bionic (Precursor to Apple M1, 122 mm2, Kurnal)",
        "Apple A12X / A12Z 仿生 (Apple M1 前身 4大4小 122 mm2, Kurnal)",
        "Apple", "cpu", "4x Vortex P + 4x Tempest E + 8-Core GPU + 128-bit LPDDR4X",
        "TSMC N7", 2018, 122.0, 12.2, 10.0, 10.0, "Optical Die Shot", "Apple A12X",
        "10B-transistor TSMC N7 tablet/DTK powerhouse that laid the exact 4P+4E + 8-GPU + 128-bit floorplan template for Apple M1.",
        "100 亿晶体管 TSMC N7 芯片，曾用于苹果 Mac 开发者过渡套件，直接奠定了 M1 的 4P+4E+8GPU 布局模板。",
        False,
    ),

    # --- DEDICATED MEMORY / DRAM / HMC / SRAM CHIPS (7 brand-new + 2 re-categorized = 9 real memory dies!) ---
    (
        "kurnal_intel_hmc_dram", "kurnal_intel_hmc_dram.webp",
        "Micron / Intel 3D-Stacked HMC DRAM Die (Knights Landing MCDRAM, 93.9 mm2, Kurnal)",
        "美光/Intel 3D 堆叠 HMC 高带宽 DRAM 内存芯片实拍 (93.9 mm2, Kurnal)",
        "Micron", "memory", "3D-Stacked Hybrid Memory Cube (8-Vault 1T-1C DRAM + TSV Rows)",
        "Micron 20nm-class DRAM", 2016, 93.9, 8.57, 10.96, 2.50, "Optical Die Shot", "Micron HMC DRAM",
        "Calibrated 8.57 x 10.96 mm (93.9 mm2) 3D-stacked DRAM memory die from Knights Landing's 16 GB MCDRAM package (490 GB/s!), clearly showing uniform 1T-1C DRAM banks bisected by TSV logic spines.",
        "精确标定 8.57 x 10.96 mm 的 3D 堆叠高带宽 HMC DRAM 实拍（Knights Landing 490 GB/s 片上 MCDRAM），整齐的 1T-1C 存储阵列与贯穿 TSV 硅通孔带一目了然。",
        True,
    ),
    (
        "kurnal_intel_hmc_base", "kurnal_intel_hmc_base.webp",
        "Micron / Intel HMC 3D Memory Logic Base Die (TSV Vault Controllers, 106.9 mm2, Kurnal)",
        "美光/Intel HMC 3D 内存底层逻辑 Base Die 实拍 (106.9 mm2, Kurnal)",
        "Micron", "memory", "16-Vault HMC Logic Base Die + High-Speed SerDes + TSV Array",
        "28nm Logic Process", 2016, 106.9, 8.75, 12.22, 1.50, "Optical Die Shot", "Micron HMC DRAM",
        "Calibrated 8.75 x 12.22 mm (106.9 mm2) active logic base die sitting beneath the 3D-stacked DRAM layers: the direct architectural cousin of modern HBM3E/HBM4 logic base dies!",
        "精确标定 8.75 x 12.22 mm 的 3D 内存底层有源逻辑控制芯片，集成多通道 Vault 控制器与高速串行接口，堪称现代 HBM4 逻辑 Base Die 的先驱。",
        False,
    ),
    (
        "commons_mem_micron_sdram_16m", "commons_mem_micron_sdram_16m.jpg",
        "Micron MT48LC16M8A2 128Mbit SDRAM Memory Array (John McMaster / Siliconpr0n)",
        "美光 Micron MT48LC16M8A2 128Mbit SDRAM 内存阵列实拍 (Siliconpr0n)",
        "Micron", "memory", "128Mbit (16Mx8) Synchronous DRAM Bank Checkerboard",
        "Micron 150nm-class DRAM", 2001, 42.0, 8.0, 5.2, 0.134, "Optical Die Shot", "Micron SDRAM",
        "Textbook high-magnification Siliconpr0n die photo showcasing DRAM's ultra-regular 1T-1C sub-array checkerboard (~80% array efficiency vs <25% in logic CPUs).",
        "教科书级 Siliconpr0n 显微实拍，完整呈现 DRAM 高度规整的 1T-1C 存储子阵列棋盘格结构。",
        False,
    ),
    (
        "commons_mem_micron_sdram_4m", "commons_mem_micron_sdram_4m.jpg",
        "Micron MT48LC4M16A2 64Mbit SDRAM Spine & Sense-Amps (John McMaster / Siliconpr0n)",
        "美光 Micron MT48LC4M16A2 64Mbit SDRAM 中央灵敏放大器与焊盘实拍 (Siliconpr0n)",
        "Micron", "memory", "64Mbit (4Mx16) SDRAM Center Bond-Pad Spine + Sense Amplifiers",
        "Micron 180nm-class DRAM", 2000, 34.0, 7.6, 4.5, 0.067, "Optical Die Shot", "Micron SDRAM",
        "Close-up of Micron SDRAM's Lead-On-Chip (LOC) central bond-pad spine running straight down the middle between left and right DRAM bank halves to minimize trace inductance.",
        "清晰展示现代 DRAM 标志性的中央焊盘脊（LOC）与左右对称灵敏放大器阵列，用于大幅缩短内部字线/位线延迟。",
        False,
    ),
    (
        "commons_mem_micron_mt4c1024", "commons_mem_micron_mt4c1024.jpg",
        "Micron MT4C1024 4Mbit Fast-Page DRAM Full Die (ZeptoBars)",
        "美光 Micron MT4C1024 4Mbit 经典 DRAM 全芯片实拍 (ZeptoBars)",
        "Micron", "memory", "4Mbit (1Mx4) Fast-Page Mode DRAM (32 Sub-Arrays)",
        "Micron 0.5um DRAM", 1994, 48.0, 10.2, 4.7, 0.0042, "Optical Die Shot", "Micron MT4C1024",
        "Crystal-clear full-die ZeptoBars capture showing 32 rectangular DRAM capacitor sub-arrays divided by horizontal/vertical row decoders and central bond pads.",
        "ZeptoBars 高清全芯片实拍，32 块规整的 DRAM 电容子阵列被行列译码器与中央焊盘脊整齐切分。",
        False,
    ),
    (
        "commons_mem_sanyo_1m_dram", "commons_mem_sanyo_1m_dram.jpg",
        "Sanyo Fast 1Mbit DRAM Full Die (Dual-Bank Topology, Wikimedia)",
        "三洋 Sanyo 1Mbit 高速 DRAM 全芯片实拍 (双存储体拓扑)",
        "Sanyo", "memory", "1Mbit Fast-Page DRAM + Dual Symmetric Trench/Stacked Banks",
        "0.8um DRAM", 1991, 44.0, 9.5, 4.6, 0.0011, "Optical Die Shot", "Sanyo 1M DRAM",
        "Ultra-clean full-die optical photo illustrating how over 75% of a DRAM chip is pure repetitive capacitor cells with peripheral decoders squeezed onto the ends.",
        "极其清晰的全芯片实拍，超过 75% 面积由纯存储电容单元铺满，外围译码与接口电路被压缩到两侧边缘。",
        False,
    ),
    (
        "commons_mem_cypress_sram", "commons_mem_cypress_sram.jpg",
        "Cypress CY62147BV18 4Mbit High-Speed Async 6T SRAM Full Die (Epop)",
        "赛普拉斯 Cypress 4Mbit 独立高速 6T SRAM 芯片实拍 (Epop)",
        "Cypress", "memory", "4Mbit (256Kx16) Standalone 6T CMOS Static RAM",
        "180nm CMOS SRAM", 2001, 24.5, 4.8, 5.1, 0.026, "Optical Die Shot", "Cypress 6T SRAM",
        "Standalone 6-transistor SRAM die (~26M transistors for just 4 Mbits!) contrasting directly against 1T-1C DRAM dies of the same era to visualize SRAM's 5-6x cell area cost.",
        "独立 6T SRAM 芯片实拍（仅 4 Mbit 就消耗约 2600 万晶体管），与同代 1T-1C DRAM 并置即可直观看到 6T 静态存储的面积代价。",
        False,
    ),
]

import re

# Standardized nm-tier grouping helper (strict digit-boundary regex so 32nm/22nm/14nm/45nm NEVER match 2nm/4n/5nm!)
def classify_nm_tier(node: str) -> str:
    s = (node or "").lower()
    if re.search(r"(?<![a-z0-9])(a14|a16|14a|n2p?|sf2p?|18a|2hp|2nm)(?![a-z0-9])", s):
        return "2nm"
    if re.search(r"(?<![a-z0-9])(n3[pebx]?|sf3p?|3ga[ep]?|3nm)(?![a-z0-9])", s):
        return "3nm"
    if re.search(r"(?<![a-z0-9])(n4[px]?|4n[px]?|n5[px]?|sf4[px]?|4lp[epx]?|5lp[epx]?|intel 4|intel 3|4nm|5nm)(?![a-z0-9])", s):
        return "4/5nm"
    if re.search(r"(?<![a-z0-9])(n6|n7[pe+]?|n10|intel 7|intel 10nm|10nm|7lp[px]?|6lp[px]?|8n|8lp[px]?|n\+[123]|7nm|6nm)(?![a-z0-9])", s) or ("10nm" in s and not re.search(r"\d10nm", s)):
        return "7nm"
    if re.search(r"(?<![a-z0-9])(12lp\+?|\d?12ffn?|12nm|14nm\+*|14lp[px]?|16ff[c+]?|16nm)(?![a-z0-9])", s) and not re.search(r"(110nm|112nm)", s):
        return "12/14nm"
    if re.search(r"(?<![a-z0-9])(20nm|22nm|22f[dx]?|28nm|28f[dx]?|28hpc\+?|32nm)(?![a-z0-9])", s):
        return "22-32nm"
    return "classic"


# Verified Bounding Boxes for ALL 35 Silicon IP blocks (visually calibrated on Grids 01-24!)
# Format per IP id:
#   die_shot_slug: local audited die shot slug
#   is_exact_die: True if measured on that exact chip's die shot, False if illustrating equivalent block on sibling/reference die
#   bboxes: list of {x, y, w, h, label, labelZh, color}
#   verify_note_en / verify_note_zh: transparent verification note shown in the interactive modal
SILICON_IP_BOXES = {
    "gpu_gb202_sm": {
        "die_shot_slug": "kurnal_nvidia_gb202", "is_exact_die": True,
        "bboxes": [{"x": 0.075, "y": 0.068, "w": 0.065, "h": 0.076, "label": "1x Blackwell SM (~2.85 mm2 active)", "labelZh": "单组 Blackwell SM (~2.85 mm2)", "color": "#4ade80"}],
        "verify_note_en": "Highlighted 1 SM inside GPC #1 (upper-left of 750 mm2 GB202; 12 GPCs x 16 SMs = 192 SMs). Drag your own ruler box over any SM cell to cross-check!",
        "verify_note_zh": "框选位于 750 mm2 GB202 左上 GPC #1 内的单组 SM（全芯 12 GPC x 16 SM = 192 SM），可直接在图上拉框复测验证！",
    },
    "gpu_ad102_sm": {
        "die_shot_slug": "kurnal_nvidia_ad102", "is_exact_die": True,
        "bboxes": [{"x": 0.082, "y": 0.064, "w": 0.064, "h": 0.072, "label": "1x Ada SM (~2.62 mm2 active)", "labelZh": "单组 Ada SM (~2.62 mm2)", "color": "#4ade80"}],
        "verify_note_en": "Highlighted 1 SM inside GPC #1 on Kurnal's 608.5 mm2 AD102 die (12 GPCs x 12 SMs = 144 SMs).",
        "verify_note_zh": "框选位于 608.5 mm2 AD102 左上 GPC #1 内的单组 Ada SM（全芯 144 SM）。",
    },
    "gpu_gh100_sm": {
        "die_shot_slug": "kurnal_nvidia_ga100", "is_exact_die": False,
        "bboxes": [{"x": 0.100, "y": 0.055, "w": 0.082, "h": 0.056, "label": "Compute SM Cell (GA100 826mm2 ref)", "labelZh": "计算型 SM 单元 (GA100 参考布局)", "color": "#4ade80"}],
        "verify_note_en": "Shown on sibling datacenter GA100 die (826 mm2) illustrating a full FP64/Tensor compute SM cell; GH100 on TSMC 4N measures 3.35 mm2 per SM.",
        "verify_note_zh": "基于同系列数据中心 GA100（826 mm2）展示全速 FP64/Tensor 计算 SM 位置；TSMC 4N 的 GH100 单 SM 为 3.35 mm2。",
    },
    "gpu_ga102_sm": {
        "die_shot_slug": "kurnal_nvidia_ga102", "is_exact_die": True,
        "bboxes": [{"x": 0.072, "y": 0.066, "w": 0.060, "h": 0.115, "label": "1x Ampere SM (~4.45 mm2)", "labelZh": "单组 Ampere SM (~4.45 mm2)", "color": "#4ade80"}],
        "verify_note_en": "Direct measurement on 628.4 mm2 GA102 die (7 GPCs x 12 SMs = 84 SMs). Box area = 0.060 x 0.115 x 628.4 = ~4.34 mm2.",
        "verify_note_zh": "直接标注于 628.4 mm2 GA102 原图（全芯 84 SM），框选物理面积约 4.34-4.45 mm2。",
    },
    "gpu_tu104_sm": {
        "die_shot_slug": "nvidia_tu104_rtx2080", "is_exact_die": True,
        "bboxes": [{"x": 0.082, "y": 0.085, "w": 0.112, "h": 0.098, "label": "1x Turing SM (~6.10 mm2)", "labelZh": "单组 Turing SM (~6.10 mm2)", "color": "#4ade80"}],
        "verify_note_en": "Direct measurement on Fritzchens Fritz's 545 mm2 TU104 polysilicon shot (48 SMs). Box area = 0.112 x 0.098 x 545 = ~5.98 mm2.",
        "verify_note_zh": "直接实测于 Fritzchens Fritz 545 mm2 TU104 多晶硅原图（48 SM），框选实测面积约 6.0-6.1 mm2。",
    },
    "gpu_navi48_wgp": {
        "die_shot_slug": "kurnal_amd_navi21", "is_exact_die": False,
        "bboxes": [{"x": 0.195, "y": 0.068, "w": 0.145, "h": 0.062, "label": "1x RDNA Dual-CU WGP (Navi 21 ref)", "labelZh": "单组 RDNA 双 CU WGP (Navi 21 参考)", "color": "#f97316"}],
        "verify_note_en": "Shown on Navi 21 (520 mm2, 40 WGPs) as RDNA WGP floorplan reference; Navi 48 (TSMC N4P, 357 mm2, 32 WGPs) expands RT/WMMA to ~5.95 mm2 per WGP.",
        "verify_note_zh": "基于 Navi 21（40 WGP）展示 RDNA 双 CU 工作组处理器物理形态；N4P 的 Navi 48（32 WGP）强化光追/矩阵后单 WGP 约 5.95 mm2。",
    },
    "gpu_navi31_wgp": {
        "die_shot_slug": "kurnal_amd_navi21", "is_exact_die": False,
        "bboxes": [{"x": 0.195, "y": 0.140, "w": 0.145, "h": 0.062, "label": "1x RDNA WGP Block (Navi 21 ref)", "labelZh": "单组 RDNA WGP (Navi 21 参考)", "color": "#f97316"}],
        "verify_note_en": "Reference RDNA WGP unit on Navi 21 (40 WGPs); Navi 31 GCD shrinks 48 WGPs onto TSMC N5 (306 mm2) at ~3.95 mm2 per WGP.",
        "verify_note_zh": "以 Navi 21 展示 RDNA WGP 单元结构；TSMC N5 的 Navi 31 GCD 在 306 mm2 内集成 48 WGP（约 3.95 mm2/WGP）。",
    },
    "gpu_bmg_xe2": {
        "die_shot_slug": "kurnal_intel_dg2_512", "is_exact_die": False,
        "bboxes": [{"x": 0.105, "y": 0.105, "w": 0.115, "h": 0.118, "label": "1x Intel Xe-Core (~5.6 mm2 class)", "labelZh": "单组 Intel Xe 核心 (~5.6 mm2 级)", "color": "#60a5fa"}],
        "verify_note_en": "Highlighted 1 discrete Xe-Core on Intel DG2-512 (406 mm2, 32 Xe-Cores, box ~5.51 mm2); Battlemage BMG-G21 Xe2-Core measures 5.65 mm2 on TSMC N5.",
        "verify_note_zh": "标注于 Intel DG2-512（406 mm2，32 Xe 核，单核框选约 5.51 mm2）；TSMC N5 的 BMG-G21 Xe2 核心实测 5.65 mm2。",
    },
    "gpu_m4_core": {
        "die_shot_slug": "kurnal_apple_m4", "is_exact_die": True,
        "bboxes": [{"x": 0.095, "y": 0.048, "w": 0.165, "h": 0.105, "label": "1x Apple AGX G16 Core (~2.95 mm2)", "labelZh": "单核 Apple AGX G16 (~2.95 mm2)", "color": "#38bdf8"}],
        "verify_note_en": "Direct measurement on Kurnal's 165.9 mm2 Apple M4 die (10 GPU cores arranged 2x5 across the top). Box area = ~2.88 mm2.",
        "verify_note_zh": "直接标注于 165.9 mm2 Apple M4 实拍（顶部 2x5 共 10 颗 GPU 核心），框选实测约 2.88-2.95 mm2。",
    },
    "gpu_m1_core": {
        "die_shot_slug": "apple_m1_poly", "is_exact_die": True,
        "bboxes": [{"x": 0.525, "y": 0.062, "w": 0.140, "h": 0.185, "label": "1x Apple AGX G13 Core (~3.10 mm2)", "labelZh": "单核 Apple AGX G13 (~3.10 mm2)", "color": "#38bdf8"}],
        "verify_note_en": "Direct measurement on Fritzchens Fritz's 118.9 mm2 Apple M1 polysilicon shot (8 GPU cores in upper-right). Box area = 0.140 x 0.185 x 118.9 = 3.08 mm2!",
        "verify_note_zh": "直接实测于 Fritzchens Fritz 118.9 mm2 M1 多晶硅原图（右上 8 核 GPU），框选实测 3.08 mm2，误差 <1%！",
    },
    "npu_m4_ane": {
        "die_shot_slug": "kurnal_apple_m4", "is_exact_die": True,
        "bboxes": [{"x": 0.460, "y": 0.635, "w": 0.250, "h": 0.255, "label": "16-Core Apple Neural Engine (~11.2 mm2)", "labelZh": "16 核 Apple 神经网络引擎 (~11.2 mm2)", "color": "#a78bfa"}],
        "verify_note_en": "Direct measurement on 165.9 mm2 Apple M4 die (lower-center 16-core ANE + SRAM scratchpad). Box area = ~10.6-11.2 mm2.",
        "verify_note_zh": "直接标注于 165.9 mm2 Apple M4 中下部 16 核神经网络引擎与本地 SRAM 区，约 11.2 mm2。",
    },
    "npu_lnl_npu4": {
        "die_shot_slug": "kurnal_intel_lunar_compute", "is_exact_die": True,
        "bboxes": [{"x": 0.275, "y": 0.065, "w": 0.235, "h": 0.425, "label": "Intel NPU 4 (6 Engines + 9MB SRAM, ~14.5 mm2)", "labelZh": "Intel NPU 4 (6 引擎 + 9MB SRAM, ~14.5 mm2)", "color": "#a78bfa"}],
        "verify_note_en": "Direct measurement on Kurnal's 139.6 mm2 Lunar Lake compute tile (center-top 6 neural engines + scratchpad). Box area = ~13.9-14.5 mm2.",
        "verify_note_zh": "直接实测于 139.6 mm2 Lunar Lake 计算瓦片中上部 NPU 4 阵列，框选面积约 13.9-14.5 mm2。",
    },
    "pcie_adl_gen5": {
        "die_shot_slug": "intel_raptor_lake_13900k_labelled", "is_exact_die": True,
        "bboxes": [{"x": 0.014, "y": 0.165, "w": 0.048, "h": 0.195, "label": "PCIe 5.0 x8 PHY Half (~2.40 mm2)", "labelZh": "PCIe 5.0 x8 PHY (~2.40 mm2)", "color": "#fb7185"}],
        "verify_note_en": "Directly overlaid on 13900K's left PCIe 5.0 edge strip (8 lanes = half of the x16 PCIe 5.0 PHY). Box area = 0.048 x 0.195 x 257 = ~2.41 mm2!",
        "verify_note_zh": "直接框选于 13900K 左侧 PCIe 5.0 物理层（x16 的一半即 8 通道），框选面积 2.41 mm2 与标称 2.40 mm2 吻合！",
    },
    "pcie_adl_gen4": {
        "die_shot_slug": "intel_raptor_lake_13900k_labelled", "is_exact_die": True,
        "bboxes": [{"x": 0.014, "y": 0.520, "w": 0.045, "h": 0.150, "label": "DMI 4.0 / PCIe 4.0 x8 PHY (~1.70 mm2)", "labelZh": "DMI 4.0 / PCIe 4.0 x8 PHY (~1.70 mm2)", "color": "#fb7185"}],
        "verify_note_en": "Directly overlaid on the adjacent DMI 4.0 / PCIe 4.0 x8 strip on the exact same Intel 7 die (~1.73 mm2 vs 2.41 mm2 for Gen5 x8!).",
        "verify_note_zh": "直接框选于同芯片相邻的 DMI 4.0 / PCIe 4.0 x8 物理层（约 1.73 mm2），肉眼即可对比同制程 Gen5 比 Gen4 大 36%！",
    },
    "pcie_raphael_gen5": {
        "die_shot_slug": "amd_zen5_iod_poly_ff", "is_exact_die": True,
        "bboxes": [{"x": 0.025, "y": 0.840, "w": 0.810, "h": 0.145, "label": "PCIe 5.0 x28 PHY + Ctrl (~14.2 mm2)", "labelZh": "PCIe 5.0 x28 PHY 与控制器 (~14.2 mm2)", "color": "#fb7185"}],
        "verify_note_en": "Direct measurement along the bottom edge of Fritzchens Fritz's 122 mm2 TSMC N6 Zen 4/5 cIOD. Box area = 0.810 x 0.145 x 122 = 14.33 mm2!",
        "verify_note_zh": "直接实测于 122 mm2 TSMC N6 Zen 4/5 cIOD 底部整排 28 通道 PCIe 5.0 PHY，框选面积 14.33 mm2！",
    },
    "pcie_genoa_gen5": {
        "die_shot_slug": "amd_zen5_iod_poly_ff", "is_exact_die": False,
        "bboxes": [{"x": 0.025, "y": 0.840, "w": 0.810, "h": 0.145, "label": "AMD N6 PCIe 5.0 SerDes Architecture (0.50 mm2/lane)", "labelZh": "AMD N6 PCIe 5.0 SerDes 架构参考 (0.50 mm2/lane)", "color": "#fb7185"}],
        "verify_note_en": "Uses the identical TSMC N6 PCIe 5.0 SerDes macro seen on client cIOD (0.50-0.51 mm2/lane), scaled to 128 lanes (64.0 mm2) across EPYC Genoa's 397 mm2 sIOD.",
        "verify_note_zh": "与桌面 N6 cIOD 采用完全同源的 32 GT/s PCIe 5.0 SerDes 宏单元（0.50 mm2/lane），在 397 mm2 服务器 sIOD 上扩展至 128 通道合计 64.0 mm2。",
    },
    "pcie_matisse_gen4": {
        "die_shot_slug": "amd_zen2_matisse_iod_ir", "is_exact_die": True,
        "bboxes": [{"x": 0.050, "y": 0.850, "w": 0.790, "h": 0.140, "label": "PCIe 4.0 x24 PHY + Ctrl (~13.8 mm2)", "labelZh": "PCIe 4.0 x24 PHY 与控制器 (~13.8 mm2)", "color": "#fb7185"}],
        "verify_note_en": "Direct measurement on Fritzchens Fritz's 125 mm2 GF 12LP Matisse cIOD IR shot. Box area = 0.790 x 0.140 x 125 = 13.83 mm2!",
        "verify_note_zh": "直接实测于 Fritzchens Fritz 125 mm2 12LP Matisse cIOD 红外原图底部，框选面积 13.83 mm2（误差 0.2%）！",
    },
    "pcie_ad102_gen4": {
        "die_shot_slug": "kurnal_nvidia_ad102", "is_exact_die": True,
        "bboxes": [{"x": 0.180, "y": 0.910, "w": 0.225, "h": 0.072, "label": "PCIe 4.0 x16 Endpoint PHY (~5.2 mm2)", "labelZh": "PCIe 4.0 x16 端点 PHY (~5.2 mm2)", "color": "#fb7185"}],
        "verify_note_en": "Directly boxed around the labeled 'PCIE4.0 X16 PHY' at the bottom-left edge of Kurnal's 608.5 mm2 AD102 die.",
        "verify_note_zh": "直接框选于 608.5 mm2 AD102 原图左下角标明的 PCIE 4.0 X16 PHY 区域。",
    },
    "pcie_gb202_gen5": {
        "die_shot_slug": "kurnal_nvidia_gb202", "is_exact_die": True,
        "bboxes": [{"x": 0.240, "y": 0.942, "w": 0.260, "h": 0.048, "label": "PCIe 5.0 x16 Endpoint PHY (~6.2 mm2)", "labelZh": "PCIe 5.0 x16 端点 PHY (~6.2 mm2)", "color": "#fb7185"}],
        "verify_note_en": "Bottom-edge host interface strip on 750 mm2 GB202 upgraded from PCIe 4.0 to PCIe 5.0 x16 (~6.2 mm2).",
        "verify_note_zh": "框选于 750 mm2 GB202 底部 PCIe 5.0 x16 端点接口区（约 6.2 mm2）。",
    },
    "mem_adl_ddr5": {
        "die_shot_slug": "intel_raptor_lake_13900k_labelled", "is_exact_die": True,
        "bboxes": [
            {"x": 0.115, "y": 0.045, "w": 0.115, "h": 0.120, "label": "DDR5 PHY (~6.8 mm2)", "labelZh": "DDR5 物理层 (~6.8 mm2)", "color": "#fbbf24"},
            {"x": 0.115, "y": 0.165, "w": 0.115, "h": 0.445, "label": "Dual-Ch Memory Controller (~9.9 mm2)", "labelZh": "双通道内存控制器 (~9.9 mm2)", "color": "#f59e0b"},
        ],
        "verify_note_en": "Directly boxed over both the labeled DDR5 Physical Layer and Memory Controller on 257 mm2 Intel 13900K (total ~16.7 mm2).",
        "verify_note_zh": "直接框选于 13900K 原图左上角标明的 DDR5 物理层与内存控制器两块区域（合计 16.7 mm2）。",
    },
    "mem_raphael_ddr5": {
        "die_shot_slug": "amd_zen5_iod_poly_ff", "is_exact_die": True,
        "bboxes": [{"x": 0.835, "y": 0.050, "w": 0.155, "h": 0.870, "label": "Dual-Ch DDR5 PHY + MC (~18.4 mm2)", "labelZh": "双通道 DDR5 PHY + 控制器 (~18.4 mm2)", "color": "#fbbf24"}],
        "verify_note_en": "Direct measurement along the entire right edge of Fritzchens Fritz's 122 mm2 TSMC N6 Zen 4/5 cIOD (~16.5-18.4 mm2 incl. MC logic).",
        "verify_note_zh": "直接框选于 122 mm2 TSMC N6 Zen 4/5 cIOD 右侧整条双通道 DDR5 PHY 与内存控制器（约 18.4 mm2）。",
    },
    "mem_genoa_ddr5": {
        "die_shot_slug": "amd_zen5_iod_poly_ff", "is_exact_die": False,
        "bboxes": [{"x": 0.835, "y": 0.050, "w": 0.155, "h": 0.870, "label": "AMD N6 DDR5 Channel Macro (0.138 mm2/bit)", "labelZh": "AMD N6 DDR5 通道宏参考 (0.138 mm2/bit)", "color": "#fbbf24"}],
        "verify_note_en": "Shows AMD's N6 DDR5 PHY+MC channel architecture on client cIOD (~8.8-9.2 mm2/ch); EPYC Genoa packs 12 channels (106 mm2) along its 397 mm2 sIOD.",
        "verify_note_zh": "以桌面 N6 cIOD 展示 AMD N6 DDR5 单通道结构（约 8.8 mm2/通道），EPYC Genoa 12 通道合计 106 mm2。",
    },
    "mem_matisse_ddr4": {
        "die_shot_slug": "amd_zen2_matisse_iod_ir", "is_exact_die": True,
        "bboxes": [{"x": 0.015, "y": 0.040, "w": 0.185, "h": 0.810, "label": "Dual-Ch DDR4 PHY + MC (~20.8 mm2)", "labelZh": "双通道 DDR4 PHY + 控制器 (~20.8 mm2)", "color": "#fbbf24"}],
        "verify_note_en": "Direct measurement along the left edge of Fritzchens Fritz's 125 mm2 GF 12LP Matisse cIOD IR shot (~19-20.8 mm2).",
        "verify_note_zh": "直接框选于 125 mm2 12LP Matisse cIOD 左侧双通道 DDR4 PHY + 控制器区域（约 20.8 mm2）。",
    },
    "mem_m1_lp4x": {
        "die_shot_slug": "apple_m1_poly", "is_exact_die": True,
        "bboxes": [{"x": 0.025, "y": 0.875, "w": 0.720, "h": 0.095, "label": "128-bit LPDDR4X PHY + MC (~8.1 mm2)", "labelZh": "128-bit LPDDR4X 物理层 (~8.1 mm2)", "color": "#fbbf24"}],
        "verify_note_en": "Direct measurement along Apple M1's bottom memory PHY edge (118.9 mm2 die; box = 0.720 x 0.095 x 118.9 = 8.13 mm2!).",
        "verify_note_zh": "直接实测于 118.9 mm2 Apple M1 底部内存 PHY 带，框选面积 8.13 mm2 与实测 8.1 mm2 高度一致！",
    },
    "mem_m2_lp5": {
        "die_shot_slug": "kurnal_apple_m2", "is_exact_die": True,
        "bboxes": [{"x": 0.025, "y": 0.885, "w": 0.945, "h": 0.095, "label": "128-bit LPDDR5-6400 PHY + MC (~14.0 mm2)", "labelZh": "128-bit LPDDR5-6400 物理层 (~14.0 mm2)", "color": "#fbbf24"}],
        "verify_note_en": "Direct measurement along Apple M2's expanded bottom LPDDR5 PHY + MC strip (155.2 mm2 die; box = ~13.93 mm2 vs 8.1 mm2 on M1!).",
        "verify_note_zh": "直接实测于 155.2 mm2 Apple M2 底部显著增宽的 LPDDR5 物理层带（13.9-14.0 mm2，较 M1 暴涨 73%）。",
    },
    "mem_m4_lp5x": {
        "die_shot_slug": "kurnal_apple_m4", "is_exact_die": True,
        "bboxes": [{"x": 0.018, "y": 0.055, "w": 0.088, "h": 0.850, "label": "128-bit LPDDR5X-7500 PHY + MC (~12.4 mm2)", "labelZh": "128-bit LPDDR5X 物理层 (~12.4 mm2)", "color": "#fbbf24"}],
        "verify_note_en": "Direct measurement along Apple M4's left LPDDR5X memory PHY ribbon (165.9 mm2 N3E die; box = 0.088 x 0.850 x 165.9 = 12.41 mm2!).",
        "verify_note_zh": "直接实测于 165.9 mm2 Apple M4 左侧 LPDDR5X 物理层带，框选面积 12.41 mm2！",
    },
    "mem_ad102_g6x": {
        "die_shot_slug": "kurnal_nvidia_ad102", "is_exact_die": True,
        "bboxes": [
            {"x": 0.008, "y": 0.065, "w": 0.060, "h": 0.870, "label": "Left GDDR6X PHY (128-bit)", "labelZh": "左侧 GDDR6X PHY (128-bit)", "color": "#fbbf24"},
            {"x": 0.932, "y": 0.065, "w": 0.060, "h": 0.870, "label": "Right GDDR6X PHY (128-bit)", "labelZh": "右侧 GDDR6X PHY (128-bit)", "color": "#fbbf24"},
            {"x": 0.080, "y": 0.008, "w": 0.840, "h": 0.044, "label": "Top GDDR6X PHY (128-bit)", "labelZh": "顶部 GDDR6X PHY (128-bit)", "color": "#fbbf24"},
        ],
        "verify_note_en": "Multi-strip ring highlight of all twelve 32-bit GDDR6X PAM4 PHYs (384-bit total) wrapping the Left, Right, and Top perimeter of 608.5 mm2 AD102 (~44 mm2 combined).",
        "verify_note_zh": "三边联合框选 608.5 mm2 AD102 左、右、顶三缘的 12 组 32-bit GDDR6X PHY（共 384-bit，合计约 44 mm2）。",
    },
    "mem_gb202_g7": {
        "die_shot_slug": "kurnal_nvidia_gb202", "is_exact_die": True,
        "bboxes": [
            {"x": 0.008, "y": 0.020, "w": 0.058, "h": 0.955, "label": "Left GDDR7 PHY", "labelZh": "左侧 GDDR7 PHY", "color": "#fbbf24"},
            {"x": 0.934, "y": 0.020, "w": 0.058, "h": 0.955, "label": "Right GDDR7 PHY", "labelZh": "右侧 GDDR7 PHY", "color": "#fbbf24"},
            {"x": 0.075, "y": 0.008, "w": 0.850, "h": 0.040, "label": "Top GDDR7 PHY", "labelZh": "顶部 GDDR7 PHY", "color": "#fbbf24"},
        ],
        "verify_note_en": "Multi-strip ring highlight of all sixteen 32-bit GDDR7 PAM3 PHYs (512-bit total) wrapping Left, Right, and Top edges of 750 mm2 GB202 (~48 mm2 combined).",
        "verify_note_zh": "三边联合框选 750 mm2 GB202 左、右、顶三缘的 16 组 32-bit GDDR7 PAM3 显存 PHY（共 512-bit，合计约 48 mm2）。",
    },
    "mem_navi31_g6": {
        "die_shot_slug": "kurnal_amd_navi21", "is_exact_die": False,
        "bboxes": [
            {"x": 0.015, "y": 0.045, "w": 0.085, "h": 0.900, "label": "Left GDDR6 PHY Bank (128-bit)", "labelZh": "左侧 GDDR6 PHY 组", "color": "#fbbf24"},
            {"x": 0.900, "y": 0.045, "w": 0.085, "h": 0.900, "label": "Right GDDR6 PHY Bank (128-bit)", "labelZh": "右侧 GDDR6 PHY 组", "color": "#fbbf24"},
        ],
        "verify_note_en": "Illustrated on monolithic Navi 21's side GDDR6 PHY banks; Navi 31 split these identical 64-bit GDDR6 PHYs (~6.4 mm2 each) onto 6 separate TSMC N6 MCD chiplets.",
        "verify_note_zh": "以 Navi 21 两侧 GDDR6 PHY 直观展示显存边缘占比；Navi 31 将每组 64-bit PHY（6.4 mm2）拆分至 6 颗独立 N6 MCD 小芯片。",
    },
    "mem_gh100_hbm3": {
        "die_shot_slug": "kurnal_nvidia_ga100", "is_exact_die": False,
        "bboxes": [{"x": 0.015, "y": 0.055, "w": 0.075, "h": 0.285, "label": "1x 1024-bit HBM PHY Stack (GA100 ref)", "labelZh": "单堆栈 1024-bit HBM PHY (GA100 参考)", "color": "#2dd4bf"}],
        "verify_note_en": "Highlighted 1 of the 6 razor-slim 1024-bit HBM PHY stacks on NVIDIA GA100's left CoWoS edge (7nm ~16 mm2; shrinks to 12.3 mm2 on 4N GH100 = 0.012 mm2/bit!).",
        "verify_note_zh": "框选 NVIDIA GA100 左侧 6 组 HBM 堆栈接口中的单组 1024-bit PHY（4N GH100 上仅 12.3 mm2 = 0.012 mm2/bit，密度达 DDR5 的 10 倍！）。",
    },
    "mem_mi300_hbm3": {
        "die_shot_slug": "kurnal_nvidia_ga100", "is_exact_die": False,
        "bboxes": [{"x": 0.910, "y": 0.055, "w": 0.075, "h": 0.285, "label": "1x 1024-bit HBM3 PHY Stack (CoWoS ref)", "labelZh": "单堆栈 1024-bit HBM3 PHY 参考", "color": "#2dd4bf"}],
        "verify_note_en": "CoWoS micro-bump HBM PHY stack reference (1024-bit shoreline); AMD MI300X places 8 stacks (14.8 mm2 each) on its TSMC N6 active base IOD.",
        "verify_note_zh": "CoWoS 微凸块 1024-bit HBM 接口参考；AMD MI300X 在底层 6nm 有源 IOD 上部署了 8 组（每组 14.8 mm2）。",
    },
    "d2d_ucie_adv": {
        "die_shot_slug": "kurnal_amd_strix_halo_cpu", "is_exact_die": False,
        "bboxes": [{"x": 0.045, "y": 0.015, "w": 0.905, "h": 0.072, "label": "High-Density Fan-Out D2D Shoreline (IFOP/UCIe class)", "labelZh": "高密扇出 D2D 互连岸线 (IFOP/UCIe 级)", "color": "#2dd4bf"}],
        "verify_note_en": "Illustrated on AMD Strix Halo's fan-out IFOP shoreline (top edge): sub-1 mm2/Tbps advanced-package links occupy only a sliver along one die edge.",
        "verify_note_zh": "以 Strix Halo 顶部高密扇出互连边缘直观展示先进封装 D2D 岸线占比（<1 mm2/Tbps）。",
    },
    "d2d_apple_uf": {
        "die_shot_slug": "kurnal_apple_m2pro", "is_exact_die": False,
        "bboxes": [{"x": 0.015, "y": 0.890, "w": 0.970, "h": 0.095, "label": "Full-Edge UltraFusion Interconnect Shoreline", "labelZh": "整边贯穿 UltraFusion 硅桥互连区", "color": "#2dd4bf"}],
        "verify_note_en": "Shows how Apple's 2.5 TB/s UltraFusion bridge spans an entire ~20 mm edge of a Max die (~14.5 mm2 = 0.73 mm2/Tbps).",
        "verify_note_zh": "展示 Apple UltraFusion 2.5 TB/s 硅桥沿 Max 芯片整条长边展开的物理形态（约 14.5 mm2）。",
    },
    "d2d_amd_gmi3": {
        "die_shot_slug": "kurnal_amd_zen5_ccd", "is_exact_die": True,
        "bboxes": [{"x": 0.045, "y": 0.022, "w": 0.620, "h": 0.095, "label": "GMI3 / IFOP3 Organic D2D (~3.8 mm2)", "labelZh": "GMI3 / IFOP3 有机基板互连 (~3.8 mm2)", "color": "#2dd4bf"}],
        "verify_note_en": "Direct measurement on Kurnal's 70.6 mm2 AMD Zen 5 CCD: explicitly labeled 'GMI3/IFOP3 #1 & #2' at the top edge (~3.8-4.1 mm2 = 5.4% of CCD).",
        "verify_note_zh": "直接标注于 70.6 mm2 Zen 5 CCD 顶部明确标出的 GMI3/IFOP3 #1/#2 互连区（约 3.8 mm2，占单 CCD 面积 5.4%）。",
    },
    "d2d_nvlink4": {
        "die_shot_slug": "kurnal_nvidia_nvlink2", "is_exact_die": False,
        "bboxes": [
            {"x": 0.020, "y": 0.060, "w": 0.290, "h": 0.880, "label": "Long-Reach NVLink SerDes Bank (Left)", "labelZh": "长距 NVLink SerDes 阵 (左)", "color": "#2dd4bf"},
            {"x": 0.690, "y": 0.060, "w": 0.290, "h": 0.880, "label": "Long-Reach NVLink SerDes Bank (Right)", "labelZh": "长距 NVLink SerDes 阵 (右)", "color": "#2dd4bf"},
        ],
        "verify_note_en": "Visualized on Kurnal's NVIDIA NVSwitch SerDes die (18 long-reach NVLink ports); on GH100 4N, 18 NVLink 4.0 links consume 34.0 mm2 (4.72 mm2/Tbps).",
        "verify_note_zh": "以 NVIDIA NVSwitch 18 端口 SerDes 硅片直观展示长距板级 NVLink PHY 占比；4N GH100 18 路 NVLink 4.0 合计 34.0 mm2。",
    },
}

# Verified 3-Boundary Nested Bounding Boxes (Only L1 / +L2 / +L3) for CPU PPA families
# Keyed by arch_group (or specific core_id override) so EVERY single one of the 65 CPU rows has a real clickable verification view!
CPU_ARCH_BOXES = {
    "Apple M6 S-Core": ("kurnal_apple_a20pro", [
        {"x": 0.245, "y": 0.675, "w": 0.220, "h": 0.145, "label": "Only L1 (A20 Pro / M6 P-Core #1)", "labelZh": "Only L1 (A20 Pro / M6 大核 #1)", "color": "#14b8a6"},
        {"x": 0.245, "y": 0.560, "w": 0.220, "h": 0.260, "label": "With L2 (+Cluster L2)", "labelZh": "With L2 (+共享 L2)", "color": "#38bdf8"},
        {"x": 0.245, "y": 0.440, "w": 0.220, "h": 0.380, "label": "With L3 (+SLC Share)", "labelZh": "With L3 (+SLC 分摊)", "color": "#f59e0b"},
    ]),
    "Apple M6 Mid-P": ("kurnal_apple_a20pro", [
        {"x": 0.530, "y": 0.680, "w": 0.215, "h": 0.125, "label": "Only L1 (N2 Core Ref)", "labelZh": "Only L1 (N2 核心参考)", "color": "#14b8a6"},
        {"x": 0.530, "y": 0.560, "w": 0.215, "h": 0.245, "label": "With L2", "labelZh": "With L2", "color": "#38bdf8"},
        {"x": 0.530, "y": 0.450, "w": 0.215, "h": 0.355, "label": "With L3 (+SLC)", "labelZh": "With L3 (+SLC)", "color": "#f59e0b"},
    ]),
    "Apple M5 S-Core": ("kurnal_apple_a19pro", [
        {"x": 0.175, "y": 0.770, "w": 0.175, "h": 0.150, "label": "Only L1 (A19 Pro / M5 P-Core #1)", "labelZh": "Only L1 (N3P S/P 大核 #1)", "color": "#14b8a6"},
        {"x": 0.175, "y": 0.680, "w": 0.175, "h": 0.240, "label": "With L2 (+Cluster L2)", "labelZh": "With L2 (+共享 L2)", "color": "#38bdf8"},
        {"x": 0.175, "y": 0.590, "w": 0.175, "h": 0.330, "label": "With L3 (+SLC Share)", "labelZh": "With L3 (+SLC 分摊)", "color": "#f59e0b"},
    ]),
    "Apple M5 Mid-P": ("kurnal_apple_a19pro", [
        {"x": 0.355, "y": 0.770, "w": 0.175, "h": 0.150, "label": "Only L1 (N3P P-Core #2 Ref)", "labelZh": "Only L1 (N3P 大核参考)", "color": "#14b8a6"},
        {"x": 0.355, "y": 0.680, "w": 0.175, "h": 0.240, "label": "With L2", "labelZh": "With L2", "color": "#38bdf8"},
        {"x": 0.355, "y": 0.600, "w": 0.175, "h": 0.320, "label": "With L3 (+SLC)", "labelZh": "With L3 (+SLC)", "color": "#f59e0b"},
    ]),
    "Apple M5 E-Core": ("kurnal_apple_a19pro", [
        {"x": 0.375, "y": 0.530, "w": 0.125, "h": 0.115, "label": "Only L1 (N3P E-Core #2)", "labelZh": "Only L1 (N3P 小核 #2)", "color": "#14b8a6"},
        {"x": 0.375, "y": 0.530, "w": 0.185, "h": 0.115, "label": "With L2 (+E-Cluster L2)", "labelZh": "With L2 (+小核簇 L2)", "color": "#38bdf8"},
        {"x": 0.375, "y": 0.530, "w": 0.235, "h": 0.115, "label": "With L3 (+SLC)", "labelZh": "With L3 (+SLC)", "color": "#f59e0b"},
    ]),
    "Apple M4 P-Core": ("kurnal_apple_m4", [
        {"x": 0.095, "y": 0.330, "w": 0.155, "h": 0.088, "label": "Only L1 (M4 P-Core 2.15 mm2)", "labelZh": "Only L1 (M4 大核 2.15 mm2)", "color": "#14b8a6"},
        {"x": 0.095, "y": 0.330, "w": 0.225, "h": 0.088, "label": "With L2 (+4MB/c Cluster L2)", "labelZh": "With L2 (+4MB/核 L2)", "color": "#38bdf8"},
        {"x": 0.095, "y": 0.330, "w": 0.285, "h": 0.088, "label": "With L3 (+SLC Share)", "labelZh": "With L3 (+SLC 分摊)", "color": "#f59e0b"},
    ]),
    "Apple M4 E-Core": ("kurnal_apple_m4", [
        {"x": 0.115, "y": 0.595, "w": 0.100, "h": 0.055, "label": "Only L1 (M4 E-Core 0.82 mm2)", "labelZh": "Only L1 (M4 小核 0.82 mm2)", "color": "#14b8a6"},
        {"x": 0.115, "y": 0.595, "w": 0.145, "h": 0.055, "label": "With L2 (1.16 mm2)", "labelZh": "With L2 (1.16 mm2)", "color": "#38bdf8"},
        {"x": 0.115, "y": 0.595, "w": 0.190, "h": 0.055, "label": "With L3 (+SLC 1.50 mm2)", "labelZh": "With L3 (+SLC 1.50 mm2)", "color": "#f59e0b"},
    ]),
    "Apple M3 P-Core": ("kurnal_apple_m3", [
        {"x": 0.100, "y": 0.350, "w": 0.150, "h": 0.085, "label": "Only L1 (M3 Everest 1.82 mm2)", "labelZh": "Only L1 (M3 大核 1.82 mm2)", "color": "#14b8a6"},
        {"x": 0.100, "y": 0.350, "w": 0.235, "h": 0.085, "label": "With L2 (2.92 mm2)", "labelZh": "With L2 (2.92 mm2)", "color": "#38bdf8"},
        {"x": 0.100, "y": 0.350, "w": 0.285, "h": 0.085, "label": "With L3 (3.55 mm2)", "labelZh": "With L3 (3.55 mm2)", "color": "#f59e0b"},
    ]),
    "Apple M2 P-Core": ("kurnal_apple_m2", [
        {"x": 0.100, "y": 0.420, "w": 0.165, "h": 0.105, "label": "Only L1 (M2 Avalanche 2.68 mm2)", "labelZh": "Only L1 (M2 大核 2.68 mm2)", "color": "#14b8a6"},
        {"x": 0.100, "y": 0.420, "w": 0.250, "h": 0.105, "label": "With L2 (4.08 mm2)", "labelZh": "With L2 (4.08 mm2)", "color": "#38bdf8"},
        {"x": 0.100, "y": 0.420, "w": 0.295, "h": 0.105, "label": "With L3 (4.78 mm2)", "labelZh": "With L3 (4.78 mm2)", "color": "#f59e0b"},
    ]),
    "Apple M1 P-Core": ("apple_m1_poly", [
        {"x": 0.125, "y": 0.560, "w": 0.165, "h": 0.130, "label": "Only L1 (Firestorm 2.46 mm2)", "labelZh": "Only L1 (Firestorm 2.46 mm2)", "color": "#14b8a6"},
        {"x": 0.125, "y": 0.560, "w": 0.245, "h": 0.130, "label": "With L2 (+3MB/c Cluster L2)", "labelZh": "With L2 (+3MB/核共享 L2)", "color": "#38bdf8"},
        {"x": 0.125, "y": 0.560, "w": 0.295, "h": 0.130, "label": "With L3 (+2MB SLC Share)", "labelZh": "With L3 (+2MB SLC 分摊)", "color": "#f59e0b"},
    ]),
    "ARM C1-Ultra": ("kurnal_xiaomi_xring_o3", [
        {"x": 0.595, "y": 0.175, "w": 0.105, "h": 0.145, "label": "Only L1 (C1-Ultra #1 @ 4.35 GHz)", "labelZh": "Only L1 (玄戒 O3 C1-Ultra #1)", "color": "#14b8a6"},
        {"x": 0.595, "y": 0.125, "w": 0.105, "h": 0.195, "label": "With L2 (+2MB Private L2)", "labelZh": "With L2 (+2MB 私有 L2)", "color": "#38bdf8"},
        {"x": 0.495, "y": 0.125, "w": 0.205, "h": 0.195, "label": "With L3 (+16MB L3 Share)", "labelZh": "With L3 (+16MB L3 分摊)", "color": "#f59e0b"},
    ]),
    "ARM C1-Premium": ("kurnal_xiaomi_xring_o3", [
        {"x": 0.215, "y": 0.190, "w": 0.088, "h": 0.125, "label": "Only L1 (C1-Prem #2 1.56 mm2)", "labelZh": "Only L1 (玄戒 O3 C1-Prem #2)", "color": "#14b8a6"},
        {"x": 0.215, "y": 0.190, "w": 0.118, "h": 0.125, "label": "With L2 (+1MB L2)", "labelZh": "With L2 (+1MB L2)", "color": "#38bdf8"},
        {"x": 0.215, "y": 0.190, "w": 0.195, "h": 0.125, "label": "With L3 (+L3/SLC Share)", "labelZh": "With L3 (+L3/SLC 分摊)", "color": "#f59e0b"},
    ]),
    "ARM C1-Pro": ("kurnal_samsung_e2600", [
        {"x": 0.525, "y": 0.340, "w": 0.075, "h": 0.140, "label": "Only L1 (SF2 C1-Pro #1, 0.96 mm2)", "labelZh": "Only L1 (Exynos 2600 C1-Pro #1)", "color": "#14b8a6"},
        {"x": 0.525, "y": 0.275, "w": 0.075, "h": 0.205, "label": "With L2 (1.38 mm2)", "labelZh": "With L2 (1.38 mm2)", "color": "#38bdf8"},
        {"x": 0.525, "y": 0.200, "w": 0.075, "h": 0.280, "label": "With L3 (1.85 mm2)", "labelZh": "With L3 (1.85 mm2)", "color": "#f59e0b"},
    ]),
    "ARM Cortex-X925": ("kurnal_xiaomi_xring_o1", [
        {"x": 0.325, "y": 0.315, "w": 0.165, "h": 0.145, "label": "Only L1 (XRING O1 X925 #1)", "labelZh": "Only L1 (玄戒 O1 X925 #1)", "color": "#14b8a6"},
        {"x": 0.325, "y": 0.270, "w": 0.165, "h": 0.190, "label": "With L2 (+2MB L2)", "labelZh": "With L2 (+2MB L2)", "color": "#38bdf8"},
        {"x": 0.325, "y": 0.180, "w": 0.165, "h": 0.280, "label": "With L3 (+16MB L3 Share)", "labelZh": "With L3 (+16MB L3 分摊)", "color": "#f59e0b"},
    ]),
    "ARM Cortex-X4": ("kurnal_samsung_e2400", [
        {"x": 0.295, "y": 0.140, "w": 0.115, "h": 0.085, "label": "Only L1 (SF4 Cortex-X4 1.24 mm2)", "labelZh": "Only L1 (Exynos 2400 X4 1.24 mm2)", "color": "#14b8a6"},
        {"x": 0.295, "y": 0.140, "w": 0.115, "h": 0.135, "label": "With L2 (2.02 mm2)", "labelZh": "With L2 (2.02 mm2)", "color": "#38bdf8"},
        {"x": 0.295, "y": 0.140, "w": 0.115, "h": 0.185, "label": "With L3 (2.68 mm2)", "labelZh": "With L3 (2.68 mm2)", "color": "#f59e0b"},
    ]),
    "ARM Cortex-A725": ("kurnal_xiaomi_xring_o1", [
        {"x": 0.315, "y": 0.025, "w": 0.095, "h": 0.080, "label": "Only L1 (Cortex-A725 0.86 mm2)", "labelZh": "Only L1 (Cortex-A725 0.86 mm2)", "color": "#14b8a6"},
        {"x": 0.315, "y": 0.025, "w": 0.095, "h": 0.110, "label": "With L2 (1.12 mm2)", "labelZh": "With L2 (1.12 mm2)", "color": "#38bdf8"},
        {"x": 0.315, "y": 0.025, "w": 0.095, "h": 0.165, "label": "With L3 (1.65 mm2)", "labelZh": "With L3 (1.65 mm2)", "color": "#f59e0b"},
    ]),
    "ARM Neoverse V3AE": ("kurnal_nvidia_thor", [
        {"x": 0.180, "y": 0.120, "w": 0.085, "h": 0.065, "label": "Only L1 (Thor V3AE 2.10 mm2)", "labelZh": "Only L1 (Thor V3AE 2.10 mm2)", "color": "#14b8a6"},
        {"x": 0.180, "y": 0.120, "w": 0.115, "h": 0.065, "label": "With L2 (2.85 mm2)", "labelZh": "With L2 (2.85 mm2)", "color": "#38bdf8"},
        {"x": 0.180, "y": 0.120, "w": 0.145, "h": 0.065, "label": "With L3/SLC (3.70 mm2)", "labelZh": "With L3/SLC (3.70 mm2)", "color": "#f59e0b"},
    ]),
    "AMD Zen 5 (3D V-Cache)": ("kurnal_amd_zen5_ccd", [
        {"x": 0.720, "y": 0.165, "w": 0.255, "h": 0.195, "label": "Only L1 (Zen 5 Core #5, 3.02 mm2)", "labelZh": "Only L1 (Zen 5 核心 #5, 3.02 mm2)", "color": "#14b8a6"},
        {"x": 0.648, "y": 0.165, "w": 0.327, "h": 0.195, "label": "With L2 (+1MB L2, 3.88 mm2)", "labelZh": "With L2 (+1MB L2, 3.88 mm2)", "color": "#38bdf8"},
        {"x": 0.500, "y": 0.165, "w": 0.475, "h": 0.195, "label": "With Base L3 (+3D V-Cache below = 9.82 mm2)", "labelZh": "含基础 L3 (+下方 3D 堆叠 L3 = 9.82 mm2)", "color": "#f59e0b"},
    ]),
    "AMD Zen 5": ("kurnal_amd_zen5_ccd", [
        {"x": 0.720, "y": 0.165, "w": 0.255, "h": 0.195, "label": "Only L1 (Zen 5 Core #5, 3.02 mm2)", "labelZh": "Only L1 (Zen 5 核心 #5, 3.02 mm2)", "color": "#14b8a6"},
        {"x": 0.648, "y": 0.165, "w": 0.327, "h": 0.195, "label": "With L2 (+1MB L2, 3.88 mm2)", "labelZh": "With L2 (+1MB L2, 3.88 mm2)", "color": "#38bdf8"},
        {"x": 0.500, "y": 0.165, "w": 0.475, "h": 0.195, "label": "With L3 (+4MB/c L3, 5.32 mm2)", "labelZh": "With L3 (+4MB/核 L3, 5.32 mm2)", "color": "#f59e0b"},
    ]),
    "AMD Zen 5c": ("kurnal_amd_strix_point", [
        {"x": 0.160, "y": 0.050, "w": 0.165, "h": 0.068, "label": "Only L1 (Strix Point Zen 5c, 1.58 mm2)", "labelZh": "Only L1 (Strix Point Zen 5c, 1.58 mm2)", "color": "#14b8a6"},
        {"x": 0.160, "y": 0.050, "w": 0.230, "h": 0.068, "label": "With L2 (+1MB HD L2, 2.22 mm2)", "labelZh": "With L2 (+1MB HD L2, 2.22 mm2)", "color": "#38bdf8"},
        {"x": 0.160, "y": 0.050, "w": 0.305, "h": 0.068, "label": "With L3 (2.62-2.75 mm2)", "labelZh": "With L3 (2.62-2.75 mm2)", "color": "#f59e0b"},
    ]),
    "AMD Zen 4": ("kurnal_amd_zen4_ccd", [
        {"x": 0.735, "y": 0.175, "w": 0.240, "h": 0.185, "label": "Only L1 (Raphael Zen 4 CCD, 2.62 mm2)", "labelZh": "Only L1 (Zen 4 CCD 核心, 2.62 mm2)", "color": "#14b8a6"},
        {"x": 0.635, "y": 0.175, "w": 0.340, "h": 0.185, "label": "With L2 (AMD Official 3.84 mm2)", "labelZh": "With L2 (AMD 官方 3.84 mm2)", "color": "#38bdf8"},
        {"x": 0.500, "y": 0.175, "w": 0.475, "h": 0.185, "label": "With L3 (+4MB/c L3, 5.28 mm2)", "labelZh": "With L3 (+4MB/核 L3, 5.28 mm2)", "color": "#f59e0b"},
    ]),
    "AMD Zen 4c": ("kurnal_amd_phoenix2", [
        {"x": 0.165, "y": 0.215, "w": 0.215, "h": 0.095, "label": "Only L1 (Phoenix 2 Zen 4c, 1.54 mm2)", "labelZh": "Only L1 (Phoenix 2 Zen 4c, 1.54 mm2)", "color": "#14b8a6"},
        {"x": 0.165, "y": 0.215, "w": 0.305, "h": 0.095, "label": "With L2 (Bergamo/PHX2 2.48 mm2)", "labelZh": "With L2 (官方 Bergamo/PHX2 2.48 mm2)", "color": "#38bdf8"},
        {"x": 0.165, "y": 0.215, "w": 0.415, "h": 0.095, "label": "With L3 (+2MB/c L3, 3.22 mm2)", "labelZh": "With L3 (+2MB/核 L3, 3.22 mm2)", "color": "#f59e0b"},
    ]),
    "AMD Zen 3": ("kurnal_amd_cezanne", [
        {"x": 0.165, "y": 0.085, "w": 0.155, "h": 0.120, "label": "Only L1 (Zen 3 Core, 2.86 mm2)", "labelZh": "Only L1 (Zen 3 核心, 2.86 mm2)", "color": "#14b8a6"},
        {"x": 0.165, "y": 0.085, "w": 0.205, "h": 0.120, "label": "With L2 (+512KB L2, 3.72 mm2)", "labelZh": "With L2 (+512KB L2, 3.72 mm2)", "color": "#38bdf8"},
        {"x": 0.165, "y": 0.085, "w": 0.335, "h": 0.120, "label": "With L3 (Unified L3 Share)", "labelZh": "With L3 (共享 L3 分摊)", "color": "#f59e0b"},
    ]),
    "AMD Zen 2": ("amd_zen2_matisse_ccd_ir", [
        {"x": 0.045, "y": 0.110, "w": 0.175, "h": 0.195, "label": "Only L1 (Matisse CCD Zen 2, 2.35 mm2)", "labelZh": "Only L1 (Matisse CCD Zen 2, 2.35 mm2)", "color": "#14b8a6"},
        {"x": 0.045, "y": 0.110, "w": 0.240, "h": 0.195, "label": "With L2 (+512KB L2, 3.13 mm2)", "labelZh": "With L2 (+512KB L2, 3.13 mm2)", "color": "#38bdf8"},
        {"x": 0.045, "y": 0.110, "w": 0.435, "h": 0.195, "label": "With L3 (+4MB/c L3, 5.56 mm2)", "labelZh": "With L3 (+4MB/核 L3, 5.56 mm2)", "color": "#f59e0b"},
    ]),
    "AMD Zen 1": ("kurnal_amd_pinnacle_ridge", [
        {"x": 0.045, "y": 0.250, "w": 0.115, "h": 0.210, "label": "Only L1 (Zen 1/Zen+ Core, 4.90 mm2)", "labelZh": "Only L1 (Zen 1 核心, 4.90 mm2)", "color": "#14b8a6"},
        {"x": 0.045, "y": 0.250, "w": 0.165, "h": 0.210, "label": "With L2 (+512KB L2, 7.00 mm2)", "labelZh": "With L2 (+512KB L2, 7.00 mm2)", "color": "#38bdf8"},
        {"x": 0.045, "y": 0.250, "w": 0.245, "h": 0.210, "label": "With L3 (+2MB/c L3, 11.0 mm2)", "labelZh": "With L3 (+2MB/核 L3, 11.0 mm2)", "color": "#f59e0b"},
    ]),
    "Intel Lion Cove": ("kurnal_intel_arrow_compute", [
        {"x": 0.015, "y": 0.040, "w": 0.140, "h": 0.220, "label": "Only L1 (Lion Cove N3B, 3.43 mm2)", "labelZh": "Only L1 (Lion Cove N3B, 3.43 mm2)", "color": "#14b8a6"},
        {"x": 0.015, "y": 0.040, "w": 0.140, "h": 0.295, "label": "With L2 (+3MB L2, 4.53 mm2)", "labelZh": "With L2 (+3MB L2, 4.53 mm2)", "color": "#38bdf8"},
        {"x": 0.015, "y": 0.040, "w": 0.140, "h": 0.375, "label": "With L3 (+3MB/c L3, 5.52 mm2)", "labelZh": "With L3 (+3MB/核 L3, 5.52 mm2)", "color": "#f59e0b"},
    ]),
    "Intel Skymont": ("kurnal_intel_arrow_compute", [
        {"x": 0.285, "y": 0.040, "w": 0.068, "h": 0.140, "label": "Only L1 (Skymont N3B, 1.10 mm2)", "labelZh": "Only L1 (Skymont N3B, 1.10 mm2)", "color": "#14b8a6"},
        {"x": 0.285, "y": 0.040, "w": 0.068, "h": 0.225, "label": "With L2 (+1MB/c L2, 1.73 mm2)", "labelZh": "With L2 (+1MB/核 L2, 1.73 mm2)", "color": "#38bdf8"},
        {"x": 0.285, "y": 0.040, "w": 0.068, "h": 0.275, "label": "With L3 (+0.75MB/c L3, 2.02 mm2)", "labelZh": "With L3 (+0.75MB/核 L3, 2.02 mm2)", "color": "#f59e0b"},
    ]),
    "Intel Cougar Cove": ("kurnal_intel_arrow_compute", [
        {"x": 0.015, "y": 0.040, "w": 0.135, "h": 0.210, "label": "Only L1 (18A Cougar Cove Ref, 3.18 mm2)", "labelZh": "Only L1 (18A Cougar Cove 参考, 3.18 mm2)", "color": "#14b8a6"},
        {"x": 0.015, "y": 0.040, "w": 0.135, "h": 0.280, "label": "With L2 (4.08 mm2)", "labelZh": "With L2 (4.08 mm2)", "color": "#38bdf8"},
        {"x": 0.015, "y": 0.040, "w": 0.135, "h": 0.355, "label": "With L3 (5.02 mm2)", "labelZh": "With L3 (5.02 mm2)", "color": "#f59e0b"},
    ]),
    "Intel Darkmont": ("kurnal_intel_arrow_compute", [
        {"x": 0.285, "y": 0.040, "w": 0.064, "h": 0.135, "label": "Only L1 (18A Darkmont Ref, 1.02 mm2)", "labelZh": "Only L1 (18A Darkmont 参考, 1.02 mm2)", "color": "#14b8a6"},
        {"x": 0.285, "y": 0.040, "w": 0.064, "h": 0.215, "label": "With L2 (1.58 mm2)", "labelZh": "With L2 (1.58 mm2)", "color": "#38bdf8"},
        {"x": 0.285, "y": 0.040, "w": 0.064, "h": 0.260, "label": "With L3 (1.86 mm2)", "labelZh": "With L3 (1.86 mm2)", "color": "#f59e0b"},
    ]),
    "Intel Redwood Cove": ("kurnal_intel_meteor_compute", [
        {"x": 0.080, "y": 0.080, "w": 0.220, "h": 0.240, "label": "Only L1 (Intel 4 Redwood Cove, 3.85 mm2)", "labelZh": "Only L1 (Intel 4 大核, 3.85 mm2)", "color": "#14b8a6"},
        {"x": 0.080, "y": 0.080, "w": 0.220, "h": 0.320, "label": "With L2 (5.05 mm2)", "labelZh": "With L2 (5.05 mm2)", "color": "#38bdf8"},
        {"x": 0.080, "y": 0.080, "w": 0.220, "h": 0.415, "label": "With L3 (6.45 mm2)", "labelZh": "With L3 (6.45 mm2)", "color": "#f59e0b"},
    ]),
    "Intel Crestmont": ("kurnal_intel_meteor_compute", [
        {"x": 0.620, "y": 0.080, "w": 0.095, "h": 0.120, "label": "Only L1 (Intel 4 Crestmont, 0.78 mm2)", "labelZh": "Only L1 (Intel 4 小核, 0.78 mm2)", "color": "#14b8a6"},
        {"x": 0.620, "y": 0.080, "w": 0.095, "h": 0.165, "label": "With L2 (1.05 mm2)", "labelZh": "With L2 (1.05 mm2)", "color": "#38bdf8"},
        {"x": 0.620, "y": 0.080, "w": 0.095, "h": 0.220, "label": "With L3 (1.40 mm2)", "labelZh": "With L3 (1.40 mm2)", "color": "#f59e0b"},
    ]),
    "Intel Raptor Cove": ("intel_raptor_lake_13900k_labelled", [
        {"x": 0.225, "y": 0.155, "w": 0.098, "h": 0.215, "label": "Only L1 (Raptor Cove P-Core, 5.45 mm2)", "labelZh": "Only L1 (Raptor Cove 大核, 5.45 mm2)", "color": "#14b8a6"},
        {"x": 0.225, "y": 0.075, "w": 0.098, "h": 0.295, "label": "With L2 (+2MB L2, 7.85 mm2)", "labelZh": "With L2 (+2MB L2, 7.85 mm2)", "color": "#38bdf8"},
        {"x": 0.225, "y": 0.075, "w": 0.098, "h": 0.375, "label": "With L3 (+3MB L3, 9.55 mm2)", "labelZh": "With L3 (+3MB L3, 9.55 mm2)", "color": "#f59e0b"},
    ]),
    "Intel Gracemont": ("intel_raptor_lake_13900k_labelled", [
        {"x": 0.618, "y": 0.180, "w": 0.056, "h": 0.078, "label": "Only L1 (Gracemont E-Core, 1.12 mm2)", "labelZh": "Only L1 (Gracemont 小核, 1.12 mm2)", "color": "#14b8a6"},
        {"x": 0.618, "y": 0.085, "w": 0.056, "h": 0.173, "label": "With L2 (+1MB/c L2, 1.68 mm2)", "labelZh": "With L2 (+1MB/核 L2, 1.68 mm2)", "color": "#38bdf8"},
        {"x": 0.618, "y": 0.085, "w": 0.056, "h": 0.255, "label": "With L3 (+0.75MB/c L3, 2.12 mm2)", "labelZh": "With L3 (+0.75MB/核 L3, 2.12 mm2)", "color": "#f59e0b"},
    ]),
    "Intel Golden Cove": ("kurnal_intel_alder_lake", [
        {"x": 0.215, "y": 0.145, "w": 0.110, "h": 0.220, "label": "Only L1 (Golden Cove, 5.30 mm2)", "labelZh": "Only L1 (Golden Cove 大核, 5.30 mm2)", "color": "#14b8a6"},
        {"x": 0.215, "y": 0.075, "w": 0.110, "h": 0.290, "label": "With L2 (+1.25MB L2, 6.95 mm2)", "labelZh": "With L2 (+1.25MB L2, 6.95 mm2)", "color": "#38bdf8"},
        {"x": 0.215, "y": 0.075, "w": 0.110, "h": 0.365, "label": "With L3 (+3MB L3, 8.65 mm2)", "labelZh": "With L3 (+3MB L3, 8.65 mm2)", "color": "#f59e0b"},
    ]),
    "Intel Skylake": ("kurnal_intel_coffee_lake_8c", [
        {"x": 0.165, "y": 0.085, "w": 0.105, "h": 0.335, "label": "Only L1 (Skylake 14nm, 6.45 mm2)", "labelZh": "Only L1 (Skylake 14nm, 6.45 mm2)", "color": "#14b8a6"},
        {"x": 0.165, "y": 0.085, "w": 0.105, "h": 0.385, "label": "With L2 (+256KB L2, 7.40 mm2)", "labelZh": "With L2 (+256KB L2, 7.40 mm2)", "color": "#38bdf8"},
        {"x": 0.165, "y": 0.085, "w": 0.105, "h": 0.545, "label": "With L3 (+2MB L3, 10.65 mm2)", "labelZh": "With L3 (+2MB L3, 10.65 mm2)", "color": "#f59e0b"},
    ]),
    "Intel Haswell": ("kurnal_intel_haswell_8c", [
        {"x": 0.120, "y": 0.160, "w": 0.220, "h": 0.125, "label": "Only L1 (Haswell 22nm, 9.80 mm2)", "labelZh": "Only L1 (Haswell 22nm, 9.80 mm2)", "color": "#14b8a6"},
        {"x": 0.120, "y": 0.160, "w": 0.260, "h": 0.125, "label": "With L2 (+256KB L2, 11.4 mm2)", "labelZh": "With L2 (+256KB L2, 11.4 mm2)", "color": "#38bdf8"},
        {"x": 0.120, "y": 0.160, "w": 0.375, "h": 0.125, "label": "With L3 (+2.5MB L3, 16.5 mm2)", "labelZh": "With L3 (+2.5MB L3, 16.5 mm2)", "color": "#f59e0b"},
    ]),
    "Intel Sandy Bridge": ("kurnal_intel_sandy_bridge_e", [
        {"x": 0.065, "y": 0.215, "w": 0.235, "h": 0.215, "label": "Only L1 (Sandy Bridge 32nm, 14.2 mm2)", "labelZh": "Only L1 (Sandy Bridge 32nm, 14.2 mm2)", "color": "#14b8a6"},
        {"x": 0.065, "y": 0.215, "w": 0.270, "h": 0.215, "label": "With L2 (+256KB L2, 16.4 mm2)", "labelZh": "With L2 (+256KB L2, 16.4 mm2)", "color": "#38bdf8"},
        {"x": 0.065, "y": 0.215, "w": 0.380, "h": 0.215, "label": "With L3 (+2.5MB L3, 23.1 mm2)", "labelZh": "With L3 (+2.5MB L3, 23.1 mm2)", "color": "#f59e0b"},
    ]),
    "Qualcomm Oryon 3rd Gen": ("kurnal_qc_8elite_gen5", [
        {"x": 0.360, "y": 0.060, "w": 0.130, "h": 0.125, "label": "Only L1 (Oryon 3rd P, 1.92 mm2)", "labelZh": "Only L1 (三代 Oryon 大核, 1.92 mm2)", "color": "#14b8a6"},
        {"x": 0.360, "y": 0.060, "w": 0.205, "h": 0.125, "label": "With L2 (2.98 mm2)", "labelZh": "With L2 (2.98 mm2)", "color": "#38bdf8"},
        {"x": 0.360, "y": 0.060, "w": 0.255, "h": 0.125, "label": "With L3 (+SLC, 3.66 mm2)", "labelZh": "With L3 (+SLC, 3.66 mm2)", "color": "#f59e0b"},
    ]),
    "Qualcomm Oryon 3rd Gen E": ("kurnal_qc_8elite_gen5", [
        {"x": 0.620, "y": 0.060, "w": 0.095, "h": 0.095, "label": "Only L1 (Oryon 3rd E, 1.15 mm2)", "labelZh": "Only L1 (三代 Oryon 能效核, 1.15 mm2)", "color": "#14b8a6"},
        {"x": 0.620, "y": 0.060, "w": 0.150, "h": 0.095, "label": "With L2 (1.85 mm2)", "labelZh": "With L2 (1.85 mm2)", "color": "#38bdf8"},
        {"x": 0.620, "y": 0.060, "w": 0.185, "h": 0.095, "label": "With L3 (2.25 mm2)", "labelZh": "With L3 (2.25 mm2)", "color": "#f59e0b"},
    ]),
    "Qualcomm Oryon 2nd Gen": ("kurnal_qc_8elite", [
        {"x": 0.340, "y": 0.070, "w": 0.125, "h": 0.110, "label": "Only L1 (Oryon-L N3E, 1.68 mm2)", "labelZh": "Only L1 (二代 Oryon-L, 1.68 mm2)", "color": "#14b8a6"},
        {"x": 0.340, "y": 0.070, "w": 0.190, "h": 0.110, "label": "With L2 (2.55 mm2)", "labelZh": "With L2 (2.55 mm2)", "color": "#38bdf8"},
        {"x": 0.340, "y": 0.070, "w": 0.230, "h": 0.110, "label": "With L3 (+SLC, 3.08 mm2)", "labelZh": "With L3 (+SLC, 3.08 mm2)", "color": "#f59e0b"},
    ]),
    "Qualcomm Oryon 2nd Gen E": ("kurnal_qc_8elite", [
        {"x": 0.600, "y": 0.070, "w": 0.095, "h": 0.095, "label": "Only L1 (Oryon-M N3E, 1.18 mm2)", "labelZh": "Only L1 (二代 Oryon-M, 1.18 mm2)", "color": "#14b8a6"},
        {"x": 0.600, "y": 0.070, "w": 0.155, "h": 0.095, "label": "With L2 (1.88 mm2)", "labelZh": "With L2 (1.88 mm2)", "color": "#38bdf8"},
        {"x": 0.600, "y": 0.070, "w": 0.190, "h": 0.095, "label": "With L3 (2.28 mm2)", "labelZh": "With L3 (2.28 mm2)", "color": "#f59e0b"},
    ]),
    "Huawei TaiShan V120": ("kurnal_huawei_kunpeng930", [
        {"x": 0.095, "y": 0.105, "w": 0.088, "h": 0.125, "label": "Only L1 (TaiShan V120, 3.15 mm2)", "labelZh": "Only L1 (泰山 V120, 3.15 mm2)", "color": "#14b8a6"},
        {"x": 0.095, "y": 0.105, "w": 0.125, "h": 0.125, "label": "With L2 (4.45 mm2)", "labelZh": "With L2 (4.45 mm2)", "color": "#38bdf8"},
        {"x": 0.095, "y": 0.105, "w": 0.175, "h": 0.125, "label": "With L3 (6.10 mm2)", "labelZh": "With L3 (6.10 mm2)", "color": "#f59e0b"},
    ]),
    "Loongson LA664": ("kurnal_loongson_3a6000", [
        {"x": 0.055, "y": 0.075, "w": 0.195, "h": 0.235, "label": "Only L1 (LA664 Core, 4.95 mm2)", "labelZh": "Only L1 (龙芯 LA664, 4.95 mm2)", "color": "#14b8a6"},
        {"x": 0.055, "y": 0.075, "w": 0.240, "h": 0.235, "label": "With L2 (+256KB L2, 5.65 mm2)", "labelZh": "With L2 (+256KB L2, 5.65 mm2)", "color": "#38bdf8"},
        {"x": 0.055, "y": 0.075, "w": 0.435, "h": 0.235, "label": "With L3 (+4MB/c L3, 8.85 mm2)", "labelZh": "With L3 (+4MB/核 L3, 8.85 mm2)", "color": "#f59e0b"},
    ]),
}

# Explicit AMD CCD & Zen 4c / 5c source provenance clarifications (applied to CPU_PPA)
AMD_SOURCE_CLARIFICATIONS = {
    "amd_zen4c_phoenix2": {
        "die_shot_slug": "kurnal_amd_phoenix2",
        "area_source": "AMD ISSCC/Hot Chips Bergamo Zen 4c CCD (TSMC N5: 2.48 mm2 With-L2, -35% vs Zen 4) + Kurnal Phoenix 2 (TSMC N4, 9.06x15.01 mm = 136 mm2 APU die shot)",
        "notes_en": "Dual-verified Zen 4c source: AMD officially disclosed 2.48 mm2 With-L2 on Bergamo N5 Zen 4c CCD (-35.4% vs 3.84 mm2 Zen 4), cross-verified on Kurnal's Phoenix 2 N4 die shot (4x Zen 4c cores below 2x Zen 4).",
        "notes_zh": "双源核验 Zen 4c 面积：AMD 官方在 ISSCC/Hot Chips 公布 Bergamo N5 Zen 4c CCD 含 L2 为 2.48 mm2（比 Zen 4 缩减 35.4%），并经 Kurnal Phoenix 2 N4 实拍图（下方 4 颗 Zen 4c）交叉印证。",
    },
    "amd_zen4_7950x": {
        "die_shot_slug": "kurnal_amd_zen4_ccd",
        "area_source": "AMD Official Raphael/Genoa Zen 4 CCD (TSMC N5, 71 mm2 CCD, 3.84 mm2 With-L2) + Kurnal Zen4-cpu-die",
    },
    "amd_zen4_8700g": {
        "die_shot_slug": "kurnal_amd_phoenix1",
        "area_source": "Kurnal Phoenix 1 Monolithic APU (TSMC N4, 15.91x11.11 mm = 176.8 mm2, 16 MB L3)",
        "bboxes": [
            {"x": 0.080, "y": 0.055, "w": 0.245, "h": 0.115, "label": "Only L1 (Phoenix 1 Zen 4, 2.55 mm2)", "labelZh": "Only L1 (Phoenix 1 Zen 4, 2.55 mm2)", "color": "#14b8a6"},
            {"x": 0.080, "y": 0.055, "w": 0.330, "h": 0.115, "label": "With L2 (+1MB L2, 3.72 mm2)", "labelZh": "With L2 (+1MB L2, 3.72 mm2)", "color": "#38bdf8"},
            {"x": 0.080, "y": 0.055, "w": 0.415, "h": 0.115, "label": "With L3 (+2MB/c L3, 4.44 mm2)", "labelZh": "With L3 (+2MB/核 L3, 4.44 mm2)", "color": "#f59e0b"},
        ],
    },
    "amd_zen5_9950x": {
        "die_shot_slug": "kurnal_amd_zen5_ccd",
        "area_source": "Fritzchens Fritz Poly + Kurnal 9900XCPU Granite Ridge Zen 5 CCD (TSMC N4P, 70.6 mm2, 32 MB L3)",
    },
    "amd_zen5_strix_halo": {
        "die_shot_slug": "kurnal_amd_strix_halo_cpu",
        "area_source": "Kurnal Strix Halo Zen 5 CCD (LYHalo-CPU-Die, TSMC N4P, 32 MB L3 + Fan-Out IFOP)",
        "bboxes": [
            {"x": 0.710, "y": 0.140, "w": 0.250, "h": 0.200, "label": "Only L1 (Strix Halo Zen 5 #5, 3.02 mm2)", "labelZh": "Only L1 (Strix Halo Zen 5 #5)", "color": "#14b8a6"},
            {"x": 0.635, "y": 0.140, "w": 0.325, "h": 0.200, "label": "With L2 (+1MB L2, 3.88 mm2)", "labelZh": "With L2 (+1MB L2, 3.88 mm2)", "color": "#38bdf8"},
            {"x": 0.500, "y": 0.140, "w": 0.460, "h": 0.200, "label": "With L3 (+4MB/c L3, 5.32 mm2)", "labelZh": "With L3 (+4MB/核 L3, 5.32 mm2)", "color": "#f59e0b"},
        ],
    },
    "amd_zen5_hx370": {
        "die_shot_slug": "kurnal_amd_strix_point",
        "area_source": "Kurnal Strix Point Monolithic APU (12.06x18.71 mm = 225.6 mm2, TSMC N4P, 16 MB L3)",
        "bboxes": [
            {"x": 0.080, "y": 0.370, "w": 0.240, "h": 0.115, "label": "Only L1 (Strix Point Zen 5, 3.02 mm2)", "labelZh": "Only L1 (Strix Point Zen 5 大核)", "color": "#14b8a6"},
            {"x": 0.080, "y": 0.370, "w": 0.315, "h": 0.115, "label": "With L2 (+1MB L2, 3.88 mm2)", "labelZh": "With L2 (+1MB L2, 3.88 mm2)", "color": "#38bdf8"},
            {"x": 0.080, "y": 0.370, "w": 0.430, "h": 0.115, "label": "With L3 (+16MB L3/4P, 5.20 mm2)", "labelZh": "With L3 (+16MB L3/4大核, 5.20 mm2)", "color": "#f59e0b"},
        ],
    },
    "amd_zen5c_h350": {
        "die_shot_slug": "kurnal_amd_strix_point",
        "area_source": "Kurnal Strix Point / Krackan N4P Monolithic APU (8x Zen 5c HD cores + 8 MB L3)",
    },
    "amd_zen5c_hx370": {
        "die_shot_slug": "kurnal_amd_strix_point",
        "area_source": "Kurnal Strix Point Monolithic APU (12.06x18.71 mm = 225.6 mm2, 8x Zen 5c cluster)",
    },
    "amd_zen3_5950x": {
        "die_shot_slug": "kurnal_amd_cezanne",
        "area_source": "AMD Vermeer Zen 3 CCD (80.7 mm2, 32 MB L3) + Kurnal Cezanne N7 APU (12.91x13.91 mm)",
    },
    "amd_zen2_3600": {
        "die_shot_slug": "amd_zen2_matisse_ccd_ir",
        "area_source": "Direct measurement on Fritzchens Fritz Matisse Zen 2 CCD IR (TSMC N7, 74 mm2, 32 MB L3)",
    },
    "amd_zen2_steamdeck": {
        "die_shot_slug": "steamdeck_aerith",
        "area_source": "Direct measurement on Fritzchens Fritz Steam Deck Aerith APU (TSMC N7, 4 MB L3)",
        "bboxes": [
            {"x": 0.085, "y": 0.095, "w": 0.145, "h": 0.155, "label": "Only L1 (Aerith Zen 2, 2.35 mm2)", "labelZh": "Only L1 (Aerith Zen 2, 2.35 mm2)", "color": "#14b8a6"},
            {"x": 0.085, "y": 0.095, "w": 0.195, "h": 0.155, "label": "With L2 (+512KB L2, 3.13 mm2)", "labelZh": "With L2 (+512KB L2, 3.13 mm2)", "color": "#38bdf8"},
            {"x": 0.085, "y": 0.095, "w": 0.255, "h": 0.155, "label": "With L3 (+1MB/c L3, 3.74 mm2)", "labelZh": "With L3 (+1MB/核 L3, 3.74 mm2)", "color": "#f59e0b"},
        ],
    },
    "arm_c1u_e2600": {
        "die_shot_slug": "kurnal_samsung_e2600",
        "bboxes": [
            {"x": 0.775, "y": 0.330, "w": 0.175, "h": 0.175, "label": "Only L1 (Exynos 2600 C1-Ultra, 2.32 mm2)", "labelZh": "Only L1 (Exynos 2600 C1-Ultra)", "color": "#14b8a6"},
            {"x": 0.765, "y": 0.220, "w": 0.185, "h": 0.285, "label": "With L2 (+3MB Private L2, 3.30 mm2)", "labelZh": "With L2 (+3MB 私有 L2, 3.30 mm2)", "color": "#38bdf8"},
            {"x": 0.675, "y": 0.200, "w": 0.275, "h": 0.305, "label": "With L3 (+16MB L3 Share, 4.18 mm2)", "labelZh": "With L3 (+16MB L3 分摊, 4.18 mm2)", "color": "#f59e0b"},
        ],
    },
    "arm_c1u_d9500": {
        "die_shot_slug": "kurnal_mtk_d9500",
        "bboxes": [
            {"x": 0.630, "y": 0.340, "w": 0.145, "h": 0.165, "label": "Only L1 (Dimensity 9500 C1-Ultra, 2.40 mm2)", "labelZh": "Only L1 (天玑 9500 C1-Ultra)", "color": "#14b8a6"},
            {"x": 0.630, "y": 0.255, "w": 0.145, "h": 0.250, "label": "With L2 (+2MB L2, 3.25 mm2)", "labelZh": "With L2 (+2MB L2, 3.25 mm2)", "color": "#38bdf8"},
            {"x": 0.540, "y": 0.240, "w": 0.235, "h": 0.265, "label": "With L3 (+16MB L3 Share, 4.18 mm2)", "labelZh": "With L3 (+16MB L3 分摊, 4.18 mm2)", "color": "#f59e0b"},
        ],
    },
    "arm_x925_gb10_16m": {
        "die_shot_slug": "kurnal_nvidia_gb10",
        "bboxes": [
            {"x": 0.080, "y": 0.065, "w": 0.062, "h": 0.145, "label": "Only L1 (GB10 X925 #1, 2.48 mm2)", "labelZh": "Only L1 (GB10 X925 #1)", "color": "#14b8a6"},
            {"x": 0.080, "y": 0.065, "w": 0.062, "h": 0.205, "label": "With L2 (+2MB L2, 3.22 mm2)", "labelZh": "With L2 (+2MB L2, 3.22 mm2)", "color": "#38bdf8"},
            {"x": 0.080, "y": 0.065, "w": 0.062, "h": 0.300, "label": "With L3 (+16MB L3 Cluster, 4.15 mm2)", "labelZh": "With L3 (+16MB L3 簇, 4.15 mm2)", "color": "#f59e0b"},
        ],
    },
    "arm_x925_gb10_8m": {
        "die_shot_slug": "kurnal_nvidia_gb10",
        "bboxes": [
            {"x": 0.075, "y": 0.620, "w": 0.062, "h": 0.145, "label": "Only L1 (GB10 X925 8M Cluster, 2.48 mm2)", "labelZh": "Only L1 (GB10 X925 8M 簇)", "color": "#14b8a6"},
            {"x": 0.075, "y": 0.620, "w": 0.062, "h": 0.205, "label": "With L2 (+2MB L2, 3.22 mm2)", "labelZh": "With L2 (+2MB L2, 3.22 mm2)", "color": "#38bdf8"},
            {"x": 0.075, "y": 0.620, "w": 0.062, "h": 0.250, "label": "With L3 (+8MB L3 Cluster, 3.68 mm2)", "labelZh": "With L3 (+8MB L3 簇, 3.68 mm2)", "color": "#f59e0b"},
        ],
    },
    "arm_x925_d9400": {
        "die_shot_slug": "kurnal_mtk_d9400",
        "bboxes": [
            {"x": 0.580, "y": 0.340, "w": 0.145, "h": 0.165, "label": "Only L1 (Dimensity 9400 X925, 2.48 mm2)", "labelZh": "Only L1 (天玑 9400 X925)", "color": "#14b8a6"},
            {"x": 0.580, "y": 0.265, "w": 0.145, "h": 0.240, "label": "With L2 (+2MB L2, 3.22 mm2)", "labelZh": "With L2 (+2MB L2, 3.22 mm2)", "color": "#38bdf8"},
            {"x": 0.485, "y": 0.250, "w": 0.240, "h": 0.255, "label": "With L3 (+12MB L3 Share, 4.02 mm2)", "labelZh": "With L3 (+12MB L3 分摊, 4.02 mm2)", "color": "#f59e0b"},
        ],
    },
    "arm_x4_tensor_g4": {
        "die_shot_slug": "kurnal_google_tensor_g4",
        "bboxes": [
            {"x": 0.455, "y": 0.155, "w": 0.135, "h": 0.130, "label": "Only L1 (Tensor G4 Cortex-X4, 1.32 mm2)", "labelZh": "Only L1 (Tensor G4 X4)", "color": "#14b8a6"},
            {"x": 0.455, "y": 0.155, "w": 0.185, "h": 0.130, "label": "With L2 (+1MB L2, 1.98 mm2)", "labelZh": "With L2 (+1MB L2, 1.98 mm2)", "color": "#38bdf8"},
            {"x": 0.455, "y": 0.155, "w": 0.255, "h": 0.155, "label": "With L3 (+8MB L3 Share, 2.65 mm2)", "labelZh": "With L3 (+8MB L3 分摊, 2.65 mm2)", "color": "#f59e0b"},
        ],
    },
    "intel_lion_258v": {
        "die_shot_slug": "kurnal_intel_lunar_compute",
        "bboxes": [
            {"x": 0.038, "y": 0.440, "w": 0.080, "h": 0.265, "label": "Only L1 (Lunar Lake Lion Cove #1, 3.43 mm2)", "labelZh": "Only L1 (Lunar Lake 大核 #1)", "color": "#14b8a6"},
            {"x": 0.038, "y": 0.440, "w": 0.080, "h": 0.340, "label": "With L2 (+2.5MB L2, 4.35 mm2)", "labelZh": "With L2 (+2.5MB L2, 4.35 mm2)", "color": "#38bdf8"},
            {"x": 0.038, "y": 0.355, "w": 0.080, "h": 0.425, "label": "With L3 (+3MB/c L3, 5.34 mm2)", "labelZh": "With L3 (+3MB/核 L3, 5.34 mm2)", "color": "#f59e0b"},
        ],
    },
    "intel_skymont_258v_lpe": {
        "die_shot_slug": "kurnal_intel_lunar_compute",
        "bboxes": [
            {"x": 0.045, "y": 0.155, "w": 0.068, "h": 0.145, "label": "Only L1 (Lunar Lake Skymont LP-E, 1.10 mm2)", "labelZh": "Only L1 (Lunar Lake LP-E 小核)", "color": "#14b8a6"},
            {"x": 0.045, "y": 0.155, "w": 0.068, "h": 0.220, "label": "With L2 = With L3 (No L3! 1.73 mm2)", "labelZh": "With L2 = With L3 (无 L3! 1.73 mm2)", "color": "#38bdf8"},
        ],
    },
}
