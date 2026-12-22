"""Turn traced contours into the published CPU PPA and silicon IP area tables.

apply_annotations.py calls apply(). Areas are never typed in by hand here: every measured row is
derived from its contours, so moving a contour moves the table, the charts and the ranking.

CPU rows, contours c0 / c1 / c2:
    Only L1 = c0
    With L2 = Only L1 + (c1 - c0) * l2
    With L3 = With L2 + share * l3 + stack
`share` is c2 - c1 when the third contour extends the second, or c2 itself when the shared cache is
drawn as a separate block. l2 / l3 rescale a drawn share to the per-core capacity in cache_config.

Three rules keep vendors comparable:
  * L2 always includes its tags and control logic. A private L2 does so by its outline. An L2 shared by a
    cluster is summed from the gallery regions named in CLUSTER_L2 and divided by the cores sharing it.
  * With L3 counts a CPU L3 only. Chips without one (NO_L3) get With L3 = With L2: a system level cache
    also serves the GPU, NPU and the rest of the chip, so it is not charged to a core.
  * A matrix unit (AMX / SME) shared by a cluster is not part of any core. MATRIX reports it separately.
"""

import json
import re
from pathlib import Path

V_CACHE = 36 / 8  # 36 mm2 stacked V-Cache die shared by eight cores

MEASURED, SIBLING, ESTIMATE = "measured", "sibling", "estimate"
EXTERNAL = "external"  # traced on a photo of the real chip that the site links to but does not host

# Everything not listed is measured directly with no rescaling.
CPU = {
    # The core is not on any die in the gallery: the published estimate stays.
    "apple_m5pro_p_mid": {"basis": ESTIMATE},
    # Contours not yet retraced, so the earlier figures stay.
    "huawei_tsv120": {"basis": ESTIMATE},
    # Traced on SemiAnalysis' M6 photo, see annotations/external/.
    "apple_m6_s": {"basis": EXTERNAL},
    "apple_m6_p": {"basis": EXTERNAL},
    # Same core design on a sibling die.
    "apple_m5_s": {"basis": SIBLING, "on": "A19 Pro"},
    "apple_m5_e": {"basis": SIBLING, "on": "A19 Pro"},
    "apple_m4_p": {"basis": SIBLING, "on": "base M4"},
    "apple_m4_e": {"basis": SIBLING, "on": "base M4"},
    "apple_m3_p": {"basis": SIBLING, "on": "base M3"},
    "apple_m2_p": {"basis": SIBLING, "on": "base M2"},
    "apple_m1_p_linux": {"basis": SIBLING, "on": "base M1"},
    "apple_m1_p_macos": {"basis": SIBLING, "on": "base M1"},
    "qc_oryon3_x2_p": {"basis": SIBLING, "on": "Snapdragon 8 Elite Gen 5"},
    "qc_oryon3_x2_e": {"basis": SIBLING, "on": "Snapdragon 8 Elite Gen 5"},
    "amd_zen5_9800x3d_oc": {"basis": SIBLING, "on": "the standard Zen 5 CCD", "stack": V_CACHE},
    "amd_zen5_9800x3d_stock": {"basis": SIBLING, "on": "the standard Zen 5 CCD", "stack": V_CACHE},
    "amd_zen4_7950x3d": {"basis": SIBLING, "on": "the standard Zen 4 CCD", "stack": V_CACHE},
    "amd_zen5c_h350": {"basis": SIBLING, "on": "Strix Point", "l3": 2 / 1},
    "amd_zen4c_phoenix2": {"l3": 2 / (16 / 6)},
    "amd_zen3_5950x": {"basis": SIBLING, "on": "Cezanne", "l3": 4 / 2},
    "amd_zen3_5800x3d": {"basis": SIBLING, "on": "Cezanne", "l3": 4 / 2, "stack": V_CACHE},
    "intel_redwood_155h": {"basis": SIBLING, "on": "the 2P+8E Meteor Lake tile"},
    "intel_crestmont_155h": {"basis": SIBLING, "on": "the 2P+8E Meteor Lake tile"},
    "intel_golden_1235u": {"basis": SIBLING, "on": "desktop Alder Lake-S"},
    "intel_skylake_6700k": {"basis": SIBLING, "on": "Coffee Lake 8C"},
    "intel_haswell_4790k": {"basis": SIBLING, "on": "Haswell-EP 8C", "l3": 2 / 2.5},
    "intel_sandy_2600k": {"basis": SIBLING, "on": "Sandy Bridge-E", "l3": 2 / 2.5},
    "amd_zen1_1800x": {"basis": SIBLING, "on": "Pinnacle Ridge (Zen+)"},
}


M6_CACHE = {
    "apple_m6_s": "1.5MB private L2 + 3.3MB shared L2/c (20MB/6), no L3",
    "apple_m6_p": "3.3MB shared L2/c (20MB/6), no L3",
}


def m6_areas():
    """M6 areas from the outlines in annotations/external. Returns {core_id: (l1, l2, l3)}, the AMX block and the record."""
    path = Path(__file__).resolve().parent / "annotations" / "external" / "apple_m6_semianalysis.json"
    d = json.loads(path.read_text(encoding="utf-8"))
    x0, y0, x1, y1 = d["dieBox"]
    k = d["dieAreaMm2"] / ((x1 - x0) * (y1 - y0))

    def mm2(name):
        p = d["blocks"][name]["points"]
        return abs(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(p, p[1:] + p[:1]))) / 2 * k

    shared_l2 = (mm2("shared_l2_a") + mm2("shared_l2_b") + mm2("shared_l2_tag")) / 6  # 20MB, 2 S-cores + 4 P-cores
    s, p = mm2("s_core"), mm2("p_core")
    s2, p2 = s + mm2("s_private_l2") + shared_l2, p + shared_l2
    return {"apple_m6_s": (s, s2, s2), "apple_m6_p": (p, p2, p2)}, mm2("sp_amx"), d


# Shared L2: gallery regions holding data arrays, tags and control on the reference die, the number of
# cores sharing them there, and a capacity factor when the listed chip has another L2 size per core.
_M2 = ("P-Cluster L2 (Left Bank)", "P-Cluster L2 (Upper Right Bank)", "P-Cluster L2 (Lower Right Bank)", "P-Cluster L2 Tag & Control")
_M3 = ("P-Cluster L2 (Left Bank)", "P-Cluster L2 (Right Bank)", "P-Cluster L2 Tag & Control")
_A19P = ("P-Cluster L2 Cache Array 1 (8MB)", "P-Cluster L2 Cache Array 2 (8MB)", "P-Cluster L2 Tag & Control")
CLUSTER_L2 = {
    "apple_m5_s": (_A19P, 4, 1),  # 16MB on both chips, shared by four S-cores on M5
    "apple_m5_e": (("E-Cluster L2 Cache Array (6MB)", "E-Cluster L2 Tag & Control"), 6, 1),  # 6MB, six cores on M5
    "apple_m4_p": (("P-Cluster L2 Cache (16MB)",), 4, 1),
    "apple_m4_e": (("E-Cluster L2 Cache (4MB) and Tags",), 4, 1),  # M4 Pro: 4MB for four E-cores
    "apple_m3_p": (_M3, 4, 1),
    "apple_m2_p": (_M2, 4, 1),
    "apple_m1_p_linux": (("P-Cluster L2 Cache (12MB)",), 4, 1),
    "apple_m1_p_macos": (("P-Cluster L2 Cache (12MB)",), 4, 1),
    "qc_oryon3_x2_p": (("Oryon-L L2 Cache (12 MB)",), 2, 3 / 6),
    "qc_oryon3_x2_e": (("Oryon-M L2 Cache (12 MB)",), 6, 1),
    "qc_oryon2_8e_p": (("Oryon-L L2 Cache (12 MB)",), 2, 1),
    "qc_oryon2_8e_e": (("Oryon-M L2 Cache (12 MB)",), 6, 1),
}
# On this die only the whole cluster outline (four cores, L2 and its control) is reliable.
WHOLE_CLUSTER = {"intel_gracemont_13900k": ("Gracemont E-Cluster 0 (4C incl. L2)", 4)}

NO_L3 = {
    "apple_m6_s", "apple_m6_p", "apple_m5_s", "apple_m5pro_p_mid", "apple_m5_e", "apple_m4_p", "apple_m4_e", "apple_m3_p",
    "apple_m2_p", "apple_m1_p_linux", "apple_m1_p_macos", "qc_oryon3_x2_p", "qc_oryon3_x2_e", "qc_oryon2_8e_p",
    "qc_oryon2_8e_e", "arm_v3ae_thor",
}
CACHE_CONFIG = {
    "apple_m5_s": "4MB L2/c (16MB/4), no L3",
    "apple_m5pro_p_mid": "Cluster L2, no L3",
    "apple_m5_e": "1MB L2/c (6MB/6), no L3",
    "apple_m4_p": "4MB L2/c (16MB/4), no L3",
    "apple_m4_e": "1MB L2/c (4MB/4), no L3",
    "apple_m3_p": "4MB L2/c (16MB/4), no L3",
    "apple_m2_p": "4MB L2/c (16MB/4), no L3",
    "apple_m1_p_linux": "3MB L2/c (12MB/4), no L3",
    "apple_m1_p_macos": "3MB L2/c (12MB/4), no L3",
    "qc_oryon3_x2_p": "3MB L2/c, no L3",
    "qc_oryon3_x2_e": "2MB L2/c (12MB/6), no L3",
    "qc_oryon2_8e_p": "6MB L2/c (12MB/2), no L3",
    "qc_oryon2_8e_e": "2MB L2/c (12MB/6), no L3",
    "arm_v3ae_thor": "1MB private L2, no L3",
}

# Cluster matrix units drawn as their own block: (region, cores sharing it on that die).
MATRIX = {
    "apple_m5_s": ("P-Cluster AMX", 2), "apple_m5_e": ("E-Cluster AMX", 4),
    "apple_m4_p": ("P-Cluster SME / AMX", 4), "apple_m4_e": ("E-Cluster SME / AMX and Uncore", 6),
    "apple_m3_p": ("P-Cluster AMX & Cluster Logic", 4), "apple_m2_p": ("P-Cluster AMX & Cluster Logic", 4),
    "apple_m1_p_linux": ("P-Cluster AMX", 4), "apple_m1_p_macos": ("P-Cluster AMX", 4),
    "qc_oryon3_x2_p": ("SME Unit (L Cluster)", 2), "qc_oryon3_x2_e": ("SME Unit (M Cluster)", 6),
}


def cpu_areas(core_id, a):
    """(only L1, with L2, with L3) in mm2 from contour areas `a`, or None for an estimate."""
    spec = CPU.get(core_id, {})
    if spec.get("basis") == ESTIMATE:
        return None
    l1 = a[0]
    l2 = l1 + (a[1] - a[0]) * spec.get("l2", 1)
    if len(a) < 3:
        return l1, l2, l2
    share = a[2] - a[1] if a[2] >= a[1] else a[2]
    return l1, l2, l2 + share * spec.get("l3", 1) + spec.get("stack", 0)


# The outer core + L2 outline follows printed or physical block edges on these dies, but nothing marks
# where core logic ends and L2 control logic begins. Only L1 is therefore a reading by eye.
SPLIT_BY_EYE = {
    "arm_c1u_d9500", "arm_c1u_e2600", "arm_c1pro_e2600", "arm_c1u_xring_o3", "arm_c1prem_xring_o3",
    "arm_x925_gb10_16m", "arm_x925_gb10_8m", "arm_a725_gb10_16m", "arm_x925_xring_o1", "arm_x925_xring_o1_peak",
    "arm_x4_e2400", "arm_x4_tensor_g4", "loongson_la664",
}

# Row notes that quote an area. {l1} {l2} {l3} are the published areas, {eff} is SPECint2017 / Only L1,
# {iso} is Only L1 scaled to N3E, {dl3} the L3 share, and "x.key" reads the same value from row x.
CPU_NOTES = {
    "apple_m6_s": ("Fastest core in the dataset on SPECrate2026: 9.81 INT (2.05/GHz) and 13.38 FP. {l1} mm2 Only-L1 on N2, slightly smaller than the M5 core. Its SPEC CPU 2017 scores are estimates.",
                   "全库 SPECrate2026 最快的核心：INT 9.81（2.05/GHz）、FP 13.38。N2 工艺下纯核 {l1} mm2，略小于 M5 大核。SPEC CPU 2017 成绩为估算值。"),
    "apple_m6_p": ("Middle-tier N2 core: SPECrate2026 INT 6.91 is 15.6% above the M5 Pro P-core (5.98), inside {l1} mm2 Only-L1. Its SPEC CPU 2017 scores are estimates.",
                   "2nm 中间档 P 核：SPECrate2026 INT 6.91，比 M5 Pro 的 P 核（5.98）高 15.6%，纯核 {l1} mm2。SPEC CPU 2017 成绩为估算值。"),
    "apple_m5_e": ("Huge E-core jump: 6.99 SPECint at 3.05 GHz (~6.08 SPECint/W and {eff} SPECint/mm2 Only-L1).",
                   "苹果小核大跃升：3.05 GHz 跑出 6.99 分，纯核面积效率达 {eff} SPECint/mm2、能效超 6.0/W。"),
    "apple_m4_p": ("10-wide decode on TSMC N3E; {l1} mm2 Only-L1 and {eff} SPECint/mm2. The cluster's SME / AMX unit is a separate block and is not counted.",
                   "TSMC N3E 10 宽译码大核，纯核 {l1} mm2，面积效率 {eff} SPECint/mm2。簇内共用的 SME / AMX 是独立模块，未计入。"),
    "apple_m3_p": ("N3B P-core at {l1} mm2 Only-L1, about the same size as the N5P M2 core ({apple_m2_p.l1} mm2) despite a denser node.",
                   "N3B 大核，纯核 {l1} mm2，工艺更密，面积却与 N5P 上的 M2 大核（{apple_m2_p.l1} mm2）相当。"),
    "arm_x925_gb10_8m": ("Controlled cache experiment on the same GB10 die: cutting L3 from 16 MB to 8 MB reduces the L3 share from {arm_x925_gb10_16m.dl3} to {dl3} mm2/core, and SPECint falls from 12.0 to 11.1 (-7.5% IPC).",
                         "同一颗 GB10 芯片内的缓存对照：L3 从 16 MB 减半至 8 MB，每核 L3 份额从 {arm_x925_gb10_16m.dl3} 降至 {dl3} mm2，SPECint 从 12.0 跌至 11.1（-7.5%）。"),
    "arm_c1pro_e2600": ("Compact 2nm middle/efficiency core: 2.24 SPECint/GHz in {l2} mm2 With-L2. The {eff} SPECint/mm2 Only-L1 figure depends on where the core/L2 line is drawn.",
                        "2nm 中小核，2.24/GHz，含 L2 面积 {l2} mm2。Only-L1 的 {eff} SPECint/mm2 取决于核心与 L2 分界画在哪里。"),
    "arm_x4_e2400": ("Cortex-X4 on 4nm-class silicon: {l1} mm2 Only-L1 and {l2} mm2 With-L2 ({eff} SPECint/mm2 Only-L1).",
                     "4nm 工艺上的 Cortex-X4：纯核 {l1} mm2，含 L2 {l2} mm2，纯核面积效率 {eff} SPECint/mm2。"),
    "arm_a725_gb10_16m": ("Compact N3E middle core delivering 2.16/GHz and {eff} SPECint/mm2 Only-L1.",
                          "紧凑型 N3E 中核，纯核面积效率达 {eff} SPECint/mm2。"),
    "amd_zen5_9800x3d_oc": ("Peak x86 1T score (13.8 @ 5.7 GHz, 2.42/GHz = +9.5% IPC over 9950X). Counting the 3D-stacked 64 MB L3 die takes With-L3 silicon to {l3} mm2/core.",
                            "桌面 x86 单核巅峰（5.7 GHz 达 13.8 分，IPC 比 9950X 高 9.5%）；计入 3D 堆叠的 64 MB L3 硅片后 With-L3 升至 {l3} mm2/核。"),
    "amd_zen5_9950x": ("Best non-X3D Zen 5 representative (2.21/GHz). Normalized from N4P to N3E, its {l1} mm2 Only-L1 core shrinks to ~{iso} mm2, smaller than the Apple M4 P-core ({apple_m4_p.l1} mm2).",
                       "非 X3D 最强 Zen 5 代表（2.21/GHz）；{l1} mm2 的纯核归一化至 N3E 后约 {iso} mm2，小于 Apple M4 大核（{apple_m4_p.l1} mm2）。"),
    "amd_zen5c_hx370": ("8 Zen 5c cores sharing an 8 MB L3 (1 MB/core), {l3} mm2 With-L3.",
                        "8 颗 Zen 5c 共享 8 MB L3（每核 1 MB），含 L3 面积 {l3} mm2。"),
    "amd_zen4_7950x": ("AMD's official With-L2 figure is 3.84 mm2 on TSMC N5; the contour here measures {l2} mm2.",
                       "AMD 官方公布含 1 MB L2 面积为 3.84 mm2（TSMC N5），本站轮廓实测 {l2} mm2。"),
    "amd_zen4c_phoenix2": ("AMD officially disclosed 2.48 mm2 With-L2 for Zen 4c on the Bergamo N5 CCD (-35.4% vs Zen 4's 3.84 mm2). The Phoenix 2 (N4) contour here measures {l2} mm2, {vs}% below our Zen 4 measurement.",
                           "AMD 官方公布 Bergamo N5 Zen 4c 含 L2 为 2.48 mm2（比 Zen 4 的 3.84 mm2 小 35.4%）。本站在 Phoenix 2（N4）上实测 {l2} mm2，比本站实测的 Zen 4 小 {vs}%。"),
    "amd_zen2_steamdeck": ("4x smaller L3 (4 MB vs 16 MB/CCX) cuts IPC from 1.56 to 1.40/GHz (-10.5%), with an L3 share of {dl3} instead of {amd_zen2_3600.dl3} mm2/core.",
                           "基于本站 Steam Deck 原图：L3 缩减至 1/4（4 MB），每核 L3 份额从 {amd_zen2_3600.dl3} 降至 {dl3} mm2，IPC 降低 10.5%。"),
    "amd_zen2_3600": ("Measured on our local Zen 2 CCD IR die shot; the 4 MB L3 share takes each core from {l2} to {l3} mm2.",
                      "基于本站 Zen 2 CCD 红外原图实测，每核 4 MB L3 令单核面积从 {l2} 增至 {l3} mm2。"),
    "intel_skymont_270k_plus": ("9.40 SPECint (2.00/GHz) inside {l1} mm2 Only-L1 = {eff} SPECint/mm2, among the best in the dataset.",
                                "在 {l1} mm2 纯核内跑出 9.40 分（2.00/GHz），纯核效率 {eff} SPECint/mm2，位居全库前列。"),
    "intel_skymont_265k": ("Arrow Lake-S launch E-core scoring 8.95 SPECint ({eff} SPECint/mm2 Only-L1).",
                           "首发版 265K 小核，纯核面积效率达 {eff} SPECint/mm2。"),
    "intel_skymont_258v_lpe": ("Identical Skymont microarchitecture without L3 access (With L3 = With L2 = {l2} mm2): IPC drops from 2.00 to 1.72/GHz (-14%) while power drops to 2.1W.",
                               "同为 Skymont 核心但无 L3 缓存（With L3 = With L2 = {l2} mm2）：IPC 从 2.00 降至 1.72/GHz（-14%），功耗降至 2.1W。"),
    "intel_darkmont_358h_e": ("Intel 18A evolution of Skymont hitting 2.04 SPECint/GHz at 2.6W ({eff} SPECint/mm2 Only-L1).",
                              "Intel 18A 工艺 Darkmont 小核，3.5 GHz 实现 2.04/GHz 与 {eff} SPECint/mm2 纯核效率。"),
    "intel_redwood_155h": ("Intel 4 shrink of Raptor Cove (-{vs}% With-L2 by our contours), though cross-tile SoC memory latency penalized SPECint.",
                           "Raptor Cove 的 Intel 4 微缩版，按本站轮廓含 L2 面积缩小 {vs}%，但跨 Tile 内存延迟拖累了 SPECint。"),
    "intel_crestmont_155h": ("Small {l1} mm2 Only-L1 core on Intel 4.", "Intel 4 上的紧凑小核，纯核 {l1} mm2。"),
    "intel_raptor_13900k": ("Tall HP cell library hits 5.8 GHz at the cost of {l3} mm2 With-L3 and 26.5W 1T power.",
                            "高库高性能单元换取 5.8 GHz 高频，含 L3 面积达 {l3} mm2、单核峰值 26.5W。"),
    "intel_gracemont_13900k": ("Four Gracemont cores with 4 MB L2 take {x4} mm2 on Intel 7, a little more than one Raptor Cove P-core with its 2 MB L2 ({intel_raptor_13900k.l2} mm2).",
                               "4 颗 Gracemont 加 4 MB L2 共 {x4} mm2，略大于 1 颗含 2 MB L2 的 Raptor Cove 大核（{intel_raptor_13900k.l2} mm2）。"),
    "qc_oryon3_x2_p": ("3rd-gen Oryon on TSMC N3P hits 13.0 SPECint (2.77/GHz) and {eff} SPECint/mm2 Only-L1.",
                       "TSMC N3P 第三代自研 Oryon 将 WoA 单核推至 13.0（{eff} SPECint/mm2 纯核效率）。"),
    "qc_oryon2_8e_p": ("Mobile Oryon-L at {l1} mm2 Only-L1 ({eff} SPECint/mm2); half of the 12 MB cluster L2 brings it to {l2} mm2.",
                       "二代自研大核，纯核 {l1} mm2（{eff} SPECint/mm2）；计入 12 MB 簇 L2 的一半后为 {l2} mm2。"),
    "loongson_la664": ("Measured on Kurnal's 115.7 mm2 3A6000 die shot: the 6-wide LoongArch core hits 1.72 SPECint/GHz on 12nm-class silicon (~{iso} mm2 Only-L1 normalized to N3E).",
                       "基于 Kurnal 115.7 mm2 的 3A6000 原图实测：12nm 级工艺跑出 1.72/GHz，归一化至 N3E 后纯核约 {iso} mm2。"),
    "arm_c1prem_xring_o3": ("High-efficiency ARM C1-Premium big core on XRING O3 delivering {eff} SPECint/mm2 Only-L1 inside {l1} mm2.",
                            "玄戒 O3 四颗 C1-Premium 大核兼顾单核吞吐与高面积效率，{l1} mm2 纯核跑出 {eff} SPECint/mm2。"),
    "intel_skylake_6700k": ("Iconic 14nm Skylake anchor (72.5 SPECint2006). Switch to Iso-N3E to see its {l1} mm2 of 14nm logic shrink to ~{iso} mm2.",
                            "经典的 14nm Skylake 历史锚点（SPECint2006 达 72.5）；切换 Iso-N3E 可看到 {l1} mm2 的 14nm 纯核折算后约 {iso} mm2。"),
    "intel_sandy_2600k": ("Canonical 2011 SPECint2006 anchor (49.0 @ 3.8 GHz) occupying about {l3} mm2 With-L3 on 32nm planar silicon.",
                          "2011 年 SPECint2006 基准锚点（49.0 分），32nm 平面工艺下含 L3 单核约 {l3} mm2。"),
    "amd_zen1_1800x": ("AMD's 2017 turnaround microarchitecture matching Haswell IPC inside a compact {l1} mm2 14nm-class logic footprint.",
                       "AMD 2017 年翻身之作 Zen 1，以 {l1} mm2 的 14nm 级纯核面积追平 Intel Haswell IPC。"),
}

def pct(new, old):
    return round((1 - new / old) * 100)


def publish_cpu(rows, contour_areas, shots):
    """Fill the three area columns, provenance and area-quoting notes of every CPU row."""
    vals = {}
    m6, m6_amx, m6_doc = m6_areas()

    def region(row, label):
        hits = [g["areaMm2"] for g in shots[row["die_shot_slug"]]["regions"] if g["label"] == label]
        assert len(hits) == 1, (row["core_id"], label, len(hits))
        return hits[0]

    for row in rows:
        cid = row["core_id"]
        spec = CPU.get(cid, {})
        basis = spec.get("basis", MEASURED)
        if basis == EXTERNAL:
            row["area_only_l1_mm2"], row["area_with_l2_mm2"], row["area_with_l3_mm2"] = (round(v, 2) for v in m6[cid])
            row["area_source"] = f"Traced on the M6 die photo by {m6_doc['credit']} ({m6_doc['sourceUrl']}), {m6_doc['dieAreaMm2']} mm2 die"
            row["cache_config"] = M6_CACHE[cid]
        got = None if basis == EXTERNAL else cpu_areas(cid, contour_areas[cid])
        if got and cid in CLUSTER_L2:
            labels, cores, scale = CLUSTER_L2[cid]
            l2 = got[0] + sum(region(row, x) for x in labels) / cores * scale
            got = (got[0], l2, l2 + got[2] - got[1])
        if got and cid in WHOLE_CLUSTER:
            label, cores = WHOLE_CLUSTER[cid]
            l2 = region(row, label) / cores
            got = (got[0], l2, l2 + got[2] - got[1])
        if got and cid in NO_L3:
            got = (got[0], got[1], got[1])
        if cid in NO_L3:
            row["area_with_l3_mm2"] = row["area_with_l2_mm2"]
        if cid in CACHE_CONFIG:
            row["cache_config"] = CACHE_CONFIG[cid]
        row["matrix_block_mm2"] = row["matrix_block_cores"] = None
        if basis == EXTERNAL:
            row["matrix_block_mm2"], row["matrix_block_cores"] = round(m6_amx, 2), 6
        elif cid in MATRIX:
            row["matrix_block_mm2"], row["matrix_block_cores"] = region(row, MATRIX[cid][0]), MATRIX[cid][1]
        if got:
            row["area_only_l1_mm2"], row["area_with_l2_mm2"], row["area_with_l3_mm2"] = (round(v, 2) for v in got)
            shot = shots[row["die_shot_slug"]]
            src = f"Contours traced on {shot['name']}, {shot['dieAreaMm2']} mm2"
            if basis == SIBLING:
                src += f" (same core design on {spec['on']})"
            if "l2" in spec or "l3" in spec:
                src += "; shared-cache slice scaled to this chip's capacity per core"
            if "stack" in spec:
                src += f"; plus {spec['stack']} mm2/core of stacked V-Cache"
            if cid == "amd_zen4c_phoenix2":
                src += "; AMD's Bergamo Zen 4c disclosure (2.48 mm2 With-L2) as cross-check, Phoenix 2 as the measured die"
            row["area_source"] = src
        row["area_basis"] = basis
        row["l1_split_by_eye"] = cid in SPLIT_BY_EYE
        l1, l2, l3 = row["area_only_l1_mm2"], row["area_with_l2_mm2"], row["area_with_l3_mm2"]
        iso = l1 * (0.82 * row["node_logic_density"] / 215.6 + 0.18 * row["node_sram_density"] / 31.8)
        score = row.get("specint2017_1t") or 0
        vals[cid] = {"l1": f"{l1:.2f}", "l2": f"{l2:.2f}", "l3": f"{l3:.2f}", "dl3": f"{l3 - l2:.2f}",
                     "eff": f"{score / l1:.2f}", "iso": f"{iso:.2f}", "x4": f"{l2 * 4:.2f}", "_l2": l2}
    vals["amd_zen4c_phoenix2"]["vs"] = pct(vals["amd_zen4c_phoenix2"]["_l2"], vals["amd_zen4_7950x"]["_l2"])
    vals["intel_redwood_155h"]["vs"] = pct(vals["intel_redwood_155h"]["_l2"], vals["intel_raptor_13900k"]["_l2"])
    for row in rows:
        cid = row["core_id"]
        if cid in CPU_NOTES:
            row["notes_en"], row["notes_zh"] = (_fill(t, vals[cid], vals) for t in CPU_NOTES[cid])
        en, zh = [], []
        spec = CPU.get(cid, {})
        if spec.get("basis") == ESTIMATE and cid != "huawei_tsv120":
            en.append("The table figures for this core are estimates, not taken from these contours.")
            zh.append("该核心的表中面积为估算值，并非取自这些轮廓。")
        if spec.get("basis") == EXTERNAL:
            en.append("The table figures were traced on SemiAnalysis' photo of the real M6, which is linked in the area source but not hosted here, so these contours do not match them.")
            zh.append("表中面积实测自 SemiAnalysis 拍摄的 M6 真实裸片照片，出处见面积来源，本站未转载该图，因此与这里的轮廓不对应。")
        if "l2" in spec:
            en.append(f"The table scales the L2 share by {spec['l2']:.2f} to match this chip's L2 per core.")
            zh.append(f"表中 L2 份额按 {spec['l2']:.2f} 倍折算，以匹配该芯片的每核 L2 容量。")
        if "l3" in spec:
            en.append(f"The table scales the L3 or SLC share by {spec['l3']:.2f} to match this chip's capacity per core.")
            zh.append(f"表中 L3 或 SLC 份额按 {spec['l3']:.2f} 倍折算，以匹配该芯片的每核容量。")
        if cid in CLUSTER_L2:
            cap = "" if CLUSTER_L2[cid][2] == 1 else f", then scaled by {CLUSTER_L2[cid][2]:.2f} to this chip's L2 per core"
            zap = "" if CLUSTER_L2[cid][2] == 1 else f"，再按 {CLUSTER_L2[cid][2]:.2f} 倍折算到该芯片的每核容量"
            en.append(f"The table adds 1/{CLUSTER_L2[cid][1]} of the whole shared L2, tags and control included{cap}; the drawn share is only illustrative.")
            zh.append(f"表中计入整块共享 L2（含标签与控制逻辑）的 1/{CLUSTER_L2[cid][1]}{zap}；图中所画份额仅作示意。")
        if cid in WHOLE_CLUSTER:
            en.append("With L2 in the table is a quarter of the whole four-core cluster, L2 control included.")
            zh.append("表中 With L2 取整个四核簇（含 L2 控制逻辑）的四分之一。")
        if cid in NO_L3:
            en.append("This chip has no CPU L3, so With L3 equals With L2. Its system level cache serves the whole chip and is not counted.")
            zh.append("该芯片没有 CPU L3，因此 With L3 等于 With L2；系统级缓存由整颗芯片共用，不计入。")
        if "stack" in spec:
            en.append(f"The table also adds {spec['stack']} mm2 per core for the stacked V-Cache die.")
            zh.append(f"表中另计入每核 {spec['stack']} mm2 的堆叠 V-Cache 硅片。")
        if cid in SPLIT_BY_EYE:
            en.append("The core/L2 dividing line is read by eye, so treat Only L1 as approximate; With L2 is not affected.")
            zh.append("核心与 L2 的分界为目测，Only L1 仅供参考；With L2 不受影响。")
        for k, extra in (("verify_note_en", en), ("verify_note_zh", zh)):
            if extra and row.get(k):
                sep = " " if k.endswith("en") else ""
                row[k] = row[k] + sep + sep.join(extra)


def _fill(text, own, vals):
    def sub(m):
        key = m.group(1)
        if "." in key:
            cid, k = key.split(".")
            return str(vals[cid][k])
        return str(own[key])
    return re.sub(r"\{([\w.]+)\}", sub, text)


# Silicon IP rows measured on their own die. `units` divides the outline (4 SMs in two TPCs, for example).
# `per` is what the normalised metric divides by; {a} is the area, {n} the normalised metric.
# Rows not listed here only have a reference contour from another chip, so their published figures stay.
IP = {
    "gpu_gb202_sm": dict(units=4, kind="unit", unit="SM", n=192, scope="with its share of TPC logic",
        label="192 SMs in {die} mm2 die", scale="{die} mm2 die / 92.2B Tr",
        en="Near-reticle {die} mm2 monolithic GPU. The 192 SMs with their shared TPC logic take about {sm_pct}% of the die, next to 96MB of L2 and 512-bit GDDR7.",
        zh="逼近光罩极限的 {die} mm2 单芯片 GPU。192 组 SM 连同 TPC 共用逻辑约占芯片面积 {sm_pct}%，其余为 96MB L2 与 512-bit GDDR7 等。"),
    "gpu_ad102_sm": dict(units=4, kind="unit", unit="SM", n=144, scope="with its share of TPC logic",
        label="144 SMs in {die} mm2 die", scale="{die} mm2 die / 76.3B Tr",
        en="SM footprint is {vs_ga102}% below Samsung 8N GA102 ({gpu_ga102_sm} mm2), while L2 cache grew to 96 MB (~36 mm2).",
        zh="单 SM 面积比三星 8N GA102（{gpu_ga102_sm} mm2）小 {vs_ga102}%，同时 L2 缓存增至 96 MB（约 36 mm2）。"),
    "gpu_ga102_sm": dict(kind="unit", unit="SM", n=84, label="84 SMs in {die} mm2 die", scale="{die} mm2 die / 28.3B Tr",
        en="Samsung 8N density constrained GA102 to 84 SMs and only 6 MB L2 cache inside a {die} mm2 die.",
        zh="受限于三星 8N 密度，{die} mm2 芯片内仅容纳 84 组 SM 与 6 MB L2 缓存。"),
    "gpu_tu104_sm": dict(units=2, kind="unit", unit="SM", n=48,
        en="Measured on our local TU104 polysilicon die shot: with the first RT and Tensor cores, half a TPC takes {a} mm2 on 12FFN.",
        zh="基于本站 TU104 多晶硅原图实测：加入初代光追与张量核后，12FFN 上半个 TPC（1 组 SM）为 {a} mm2。"),
    "gpu_m4_core": dict(kind="unit", unit="Core", n=10, label="10 GPU Cores (~{total} mm2) in {die} mm2 SoC",
        zh="基于 TBDR 瓦片渲染与动态缓存机制，单核集成了 128 个 FP32 ALU 与硬件光追，面积约 {a} mm2。"),
    "gpu_m1_core": dict(kind="unit", unit="Core", n=8, label="8 GPU Cores (~{total} mm2) in {die} mm2 SoC", scale="{die} mm2 SoC / 16B Tr",
        en="Measured directly from our local M1 polysilicon die shot: 8 GPU cores occupy ~{sm_pct}% of the entire M1 die, shared front-end not included.",
        zh="基于本站 M1 多晶硅原图实测：8 核 GPU 合计约 {total} mm2，占 M1 全芯片面积 {sm_pct}%，不含共用前端。"),
    "npu_m4_ane": dict(kind="tops", per=38, scale="{die_pct}% of {die} mm2 SoC",
        zh="专用张量/卷积加速器，含大片本地 SRAM 暂存区，仅占 M4 面积 {die_pct}%。"),
    "npu_lnl_npu4": dict(kind="tops", per=48, scale="{die_pct}% of {die} mm2 compute tile"),
    "pcie_adl_gen5": dict(kind="lane", per=8, scope="PHY only",
        en="{vs_gen4}% larger than Intel's own PCIe 4.0 x8 PHY on the exact same Intel 7 node due to 32 GT/s equalization and analog TX/RX overhead.",
        zh="在同一 Intel 7 节点上，因 32 GT/s 均衡与模拟收发开销，PCIe 5.0 PHY 面积比 PCIe 4.0 大 {vs_gen4}%。"),
    "pcie_adl_gen4": dict(kind="lane", per=8, scope="PHY only"),
    "pcie_raphael_gen5": dict(kind="lane", per=28, scope="PHY + lane logic", scale="{die_pct}% of 122 mm2 N6 cIOD",
        block=("PCIe 5.0 x28 PHY + Lane Logic", "PCIe 5.0 x28 PHY 与通道逻辑"),
        en="PCIe 5.0 SerDes lanes with the digital lane logic above them, on cost-effective TSMC N6. Root-complex controllers are not included.",
        zh="PCIe 5.0 SerDes 及其上方的数字通道逻辑，采用低成本 TSMC N6 工艺，不含根复合体控制器。"),
    "pcie_matisse_gen4": dict(kind="lane", per=24, scope="PHY only", scale="{die_pct}% of 125 mm2 12nm cIOD",
        block=("PCIe 4.0 x24 PHY", "PCIe 4.0 x24 PHY"),
        en="Measured from our local Matisse 12nm cIOD infrared shot. Per lane, N6 Gen5 ({pcie_raphael_gen5.n}, lane logic included) is only {lane_drop}% smaller than 12LP Gen4 ({n}) despite a far denser logic node.",
        zh="基于本站 Matisse cIOD 红外原图实测：按每通道计，N6 Gen5（{pcie_raphael_gen5.n}，含通道逻辑）只比 12nm Gen4（{n}）小 {lane_drop}%，远不及逻辑密度的提升。"),
    "pcie_ad102_gen4": dict(kind="lane", per=16, scope="PHY only", scale="{die_pct}% of {die} mm2 die",
        block=("PCIe 4.0 x16 PHY", "PCIe 4.0 x16 PHY"),
        en="The x16 PHY alone takes {a} mm2 on TSMC 4N; the endpoint controller beside it is not included.",
        zh="仅 x16 PHY 在 TSMC 4N 上就占 {a} mm2，旁边的端点控制器未计入。"),
    "pcie_gb202_gen5": dict(kind="lane", per=16, scope="PHY only", scale="{die_pct}% of {die} mm2 die",
        block=("PCIe 5.0 x16 PHY", "PCIe 5.0 x16 PHY"),
        en="Despite doubling the lane rate, the Gen5 x16 PHY on GB202 is smaller than AD102's Gen4 PHY ({pcie_ad102_gen4} mm2) on the same TSMC 4N node. The controller is not included.",
        zh="通道速率翻倍，但在同一 TSMC 4N 节点上，GB202 的 Gen5 x16 PHY 反而小于 AD102 的 Gen4 PHY（{pcie_ad102_gen4} mm2）。控制器未计入。"),
    "mem_adl_ddr5": dict(kind="bit", per=128, scope="PHY + MC",
        en="Supporting dual-protocol DDR4 + DDR5 across 128 data bits consumes {a} mm2 of PHY ribbon, wiring and controllers.",
        zh="同时兼容 DDR4/DDR5 双协议的 128-bit 内存子系统耗费 {a} mm2（含 PHY、走线与控制器）。"),
    "mem_raphael_ddr5": dict(kind="bit", per=128, scope="PHY + MC", scale="{die_pct}% of 122 mm2 N6 cIOD",
        en="Pure DDR5-only dual-channel interface on TSMC N6; occupies ~{die_pct}% of the entire client I/O die.",
        zh="纯 DDR5 双通道子系统占据整颗 122 mm2 N6 桌面 I/O Die 约 {die_pct}% 面积。"),
    "mem_matisse_ddr4": dict(kind="bit", per=128, scope="PHY + MC", scale="{die_pct}% of 125 mm2 12nm cIOD",
        en="Moving from GF 12LP DDR4 ({a} mm2) to TSMC N6 DDR5 ({mem_raphael_ddr5} mm2) made the memory interface {ddr_up}% larger, despite a 3.5x logic density jump.",
        zh="从 12nm DDR4（{a} mm2）到 N6 DDR5（{mem_raphael_ddr5} mm2），逻辑密度涨了 3.5 倍，内存接口面积反而增大 {ddr_up}%。"),
    "mem_m1_lp4x": dict(kind="bit", per=128, scope="PHY only", gbps=68.2, scale="68.2 GB/s ({per100} mm2 / 100GB/s)",
        block=("128-bit LPDDR4X-4266 PHY", "128-bit LPDDR4X 物理层"),
        en="On-package LPDDR4X keeps trace capacitance and ESD overhead low: {n} mm2 of PHY per data bit, without the memory controller.",
        zh="封装内直连 LPDDR4X 降低了走线电容与 ESD 开销，每 bit 仅 {n} mm2（只计 PHY，不含内存控制器）。"),
    "mem_m2_lp5": dict(kind="bit", per=128, scope="PHY + control strip", gbps=102.4, scale="102.4 GB/s ({per100} mm2 / 100GB/s)",
        block=("128-bit LPDDR5-6400 PHY + Control Strip", "128-bit LPDDR5-6400 物理层与控制条带"),
        en="Moving from LPDDR4X to LPDDR5-6400 on the same 5nm family took Apple's memory PHY from {mem_m1_lp4x} to {a} mm2 (+{lp_up}%).",
        zh="同在 5nm 工艺族，从 LPDDR4X 升级到 LPDDR5-6400 使苹果内存 PHY 从 {mem_m1_lp4x} mm2 增至 {a} mm2（+{lp_up}%）。"),
    "mem_m4_lp5x": dict(kind="bit", per=128, scope="PHY only", gbps=120, scale="120 GB/s ({per100} mm2 / 100GB/s)",
        block=("128-bit LPDDR5X-7500 PHY", "128-bit LPDDR5X-7500 物理层"),
        en="From N5P to N3E (~1.57x denser logic) the PHY went from {mem_m2_lp5} to {a} mm2 (-{lp_dn}%) while speed rose to 7500 MT/s. The M2 figure includes its control strip.",
        zh="从 N5P 到 N3E（逻辑密度 +57%），PHY 从 {mem_m2_lp5} mm2 降至 {a} mm2（-{lp_dn}%），速率升至 7500 MT/s。M2 的数值含控制条带。"),
    "mem_ad102_g6x": dict(kind="bit", per=384, scope="PHY only", gbps=1008, label="{n} mm2 per data bit (PHY only, {per100} mm2 / 100GB/s)",
        block=("384-bit GDDR6X PAM4 PHY", "384-bit GDDR6X PAM4 显存 PHY"),
        en="PAM4 signaling drives 1 TB/s across 384 bits without HBM, but the PHYs alone take {a} mm2 of edge perimeter silicon.",
        zh="PAM4 调制让 384-bit 显存跑出 1 TB/s 带宽，但仅 PHY 就沿芯片边缘占去 {a} mm2。"),
    "mem_gb202_g7": dict(kind="bit", per=512, scope="PHY only", gbps=1792, label="{n} mm2 per data bit (PHY only, {per100} mm2 / 100GB/s)",
        block=("512-bit GDDR7 PAM3 PHY", "512-bit GDDR7 PAM3 显存 PHY"),
        en="GDDR7 PAM3 reaches 1.79 TB/s and needs {g7_eff}% less PHY area per unit of bandwidth than GDDR6X, though more per bit.",
        zh="GDDR7 PAM3 在 28 Gbps 下实现 1.79 TB/s，单位带宽的 PHY 面积比 GDDR6X 少 {g7_eff}%，但每 bit 面积略高。"),
    "d2d_amd_gmi3": dict(kind="tbps", per=0.512, scale="~64 GB/s (0.51 Tbps) / {die_pct}% of CCD",
        block=("GMI3 Organic-Substrate D2D Link (one PHY)", "AMD GMI3 有机基板封装互连（单个 PHY）"),
        en="Standard organic package substrate (no silicon interposer) keeps packaging cheap, at ~{ucie_x}x the area per Tbps of UCIe Advanced. The CCD carries two of these PHYs.",
        zh="采用廉价有机基板走线省去硅中介层成本，单位带宽面积开销约为 UCIe 先进封装的 {ucie_x} 倍。每颗 CCD 有两个这样的 PHY。"),
}

IP_TEXT = {  # estimated rows whose notes compare against a measured one
    "gpu_gh100_sm": ("Estimate. Full-rate FP64 ALUs, a larger register file and 256KB of L1/shared memory make this SM larger than AD102's ({gpu_ad102_sm} mm2 measured).",
                     "估算值。因配备全速 FP64、更大寄存器堆与 256KB 共享内存，单 SM 大于 AD102（实测 {gpu_ad102_sm} mm2）。"),
}


def publish_ip(rows, contour_areas, shots):
    by = {r["id"]: r for r in rows}
    vals, raw = {}, {}
    for rid, s in IP.items():
        row = by[rid]
        a = sum(contour_areas[rid]) / s.get("units", 1)
        kind, per = s["kind"], s.get("per")
        norm = {"unit": lambda: s["n"], "tops": lambda: per}.get(kind, lambda: a / per)()
        nd = {"bit": 3, "lane": 2, "tbps": 2}.get(kind, 0)
        die = shots[row["die_shot_slug"]]["dieAreaMm2"]
        v = {"a": f"{a:.2f}", "n": f"{norm:.{nd}f}", "die": f"{die:g}", "die_pct": f"{a / die * 100:.1f}"}
        if kind == "unit":
            v["total"] = f"{a * s['n']:.1f}"
            v["sm_pct"] = f"{a * s['n'] / die * 100:.0f}"
        if "gbps" in s:
            v["per100"] = f"{a / s['gbps'] * 100:.1f}"
        vals[rid], raw[rid] = v, a
        row["area_mm2"] = round(a, 2)
        row["contour_units"] = s.get("units", 1)
        if kind == "unit":
            row["unit_metric"] = f"{a:.2f} mm2 / {s['unit']}"
        elif kind == "tops":
            row["unit_metric"] = f"{per / a:.2f} TOPS / mm2"
        else:
            name = {"bit": "bit", "lane": "lane", "tbps": "Tbps"}[kind]
            row["normalized_metric"] = round(norm, nd)
            row["unit_metric"] = f"{norm:.{nd}f} mm2 / {name}"
            row["normalized_label"] = {
                "bit": f"{norm:.3f} mm2 per data bit ({s.get('scope')})",
                "lane": f"{norm:.2f} mm2 per lane ({s.get('scope')})",
                "tbps": f"{norm:.2f} mm2 per Tbps (organic substrate)"}[kind]
        if "block" in s:
            row["block"], row["blockZh"] = s["block"]
        shot = shots[row["die_shot_slug"]]
        row["source"] = f"Contour traced on {shot['name']}, {shot['dieAreaMm2']} mm2"
    drop = lambda new, old: f"{(1 - raw[new] / raw[old]) * 100:.0f}"
    up = lambda new, old: f"{(raw[new] / raw[old] - 1) * 100:.0f}"
    vals["gpu_ad102_sm"]["vs_ga102"] = drop("gpu_ad102_sm", "gpu_ga102_sm")
    vals["pcie_adl_gen5"]["vs_gen4"] = up("pcie_adl_gen5", "pcie_adl_gen4")
    vals["pcie_matisse_gen4"]["lane_drop"] = f"{(1 - raw['pcie_raphael_gen5'] / 28 / (raw['pcie_matisse_gen4'] / 24)) * 100:.0f}"
    vals["mem_matisse_ddr4"]["ddr_up"] = up("mem_raphael_ddr5", "mem_matisse_ddr4")
    vals["mem_m2_lp5"]["lp_up"] = up("mem_m2_lp5", "mem_m1_lp4x")
    vals["mem_m4_lp5x"]["lp_dn"] = drop("mem_m4_lp5x", "mem_m2_lp5")
    vals["mem_gb202_g7"]["g7_eff"] = f"{(1 - raw['mem_gb202_g7'] / 1792 / (raw['mem_ad102_g6x'] / 1008)) * 100:.0f}"
    vals["d2d_amd_gmi3"]["ucie_x"] = f"{raw['d2d_amd_gmi3'] / 0.512 / 0.85:.1f}"
    fill = lambda t, rid: _fill(re.sub(r"\{(" + "|".join(IP) + r")\}", lambda m: vals[m.group(1)]["a"], t), vals.get(rid, {}), vals)
    for rid, s in IP.items():
        row = by[rid]
        for k, field in (("en", "notes_en"), ("zh", "notes_zh"), ("scale", "bandwidth_or_scale"), ("label", "normalized_label")):
            if k in s:
                row[field] = fill(s[k], rid)
    for rid, (en, zh) in IP_TEXT.items():
        by[rid]["notes_en"], by[rid]["notes_zh"] = fill(en, rid), fill(zh, rid)


def shot_text(cpu, ip):
    """Gallery captions that quote a table figure: (slug, regex around the figure, current text)."""
    c = {r["core_id"]: r for r in cpu}
    i = {r["id"]: f"{r['area_mm2']:.1f}" for r in ip}
    f = lambda cid, k: f"{c[cid][k]:.2f}"
    m4, rpl, x4 = f("apple_m4_p", "area_only_l1_mm2"), "intel_raptor_13900k", f("arm_x4_e2400", "area_with_l2_mm2")
    lp = round((float(i["mem_m2_lp5"]) / float(i["mem_m1_lp4x"]) - 1) * 100)
    n = r"[\d.]+"
    return [
        ("kurnal_apple_m4", rf"~{n} mm2 Only-L1", f"~{m4} mm2 Only-L1"),
        ("kurnal_apple_m4", rf"纯核约 {n} mm2", f"纯核约 {m4} mm2"),
        ("kurnal_samsung_e2400", rf"core \({n} mm2 with its 2 MB L2\)", f"core ({x4} mm2 with its 2 MB L2)"),
        ("kurnal_samsung_e2400", rf"含 2 MB L2 为 {n} mm2", f"含 2 MB L2 为 {x4} mm2"),
        ("intel_raptor_lake_13900k_labelled", rf"{n} mm2 Only-L1 / {n} mm2 With-L3",
         f"{f(rpl, 'area_only_l1_mm2')} mm2 Only-L1 / {f(rpl, 'area_with_l3_mm2')} mm2 With-L3"),
        ("amd_zen2_matisse_iod_ir", rf"DDR4 \({n} mm2\)", f"DDR4 ({i['mem_matisse_ddr4']} mm2)"),
        ("amd_zen2_matisse_iod_ir", rf"PCIe 4\.0 \({n} mm2\)", f"PCIe 4.0 ({i['pcie_matisse_gen4']} mm2)"),
        ("nvidia_tu104_rtx2080", rf"every {n} mm2 SM", f"every {i['gpu_tu104_sm']} mm2 SM"),
        ("nvidia_tu104_rtx2080", rf"SM 达 {n} mm2", f"SM 达 {i['gpu_tu104_sm']} mm2"),
        ("kurnal_apple_m2", rf"famous \+{n}%", f"famous +{lp}%"),
        ("kurnal_apple_m2", rf"增大 {n}%", f"增大 {lp}%"),
    ]
