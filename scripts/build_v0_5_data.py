"""Build v0.5.0 normalized semiconductor process datasets from v0.4.2 baseline + 2025-2026 disclosures."""
import csv
import json
from pathlib import Path

ROOT = Path(r"D:\Project\Web\InsightsLake")
DATA_DIR = ROOT / "docs" / "assets" / "data"
REPORT_V5 = ROOT / "report" / "v5"
REPORT_V5.mkdir(parents=True, exist_ok=True)


def bohr_logic_density(cpp_nm, ch_nm, break_extra=0):
    if not cpp_nm or not ch_nm:
        return ""
    cpp = float(cpp_nm)
    ch = float(ch_nm)
    be = float(break_extra or 0)
    nand2 = 0.6 * (4.0 / ((3.0 + be) * cpp * ch))
    sff = 0.4 * (32.0 / ((19.0 + be) * cpp * ch))
    return f"{(nand2 + sff) * 1_000_000:.4f}"


def read_csv(path):
    with path.open("r", encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        return reader.fieldnames, list(reader)


def write_csv(path, fieldnames, rows):
    with path.open("w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames, extrasaction="ignore")
        writer.writeheader()
        writer.writerows(rows)


def main():
    # 1. Raw sources v0.5.0
    src_fields, src_rows = read_csv(DATA_DIR / "raw_sources_v0_4_2.csv")
    new_sources = [
        {
            "source_id": "src_tsmc_symposium_2025_a14_a16",
            "source_url": "https://pr.tsmc.com/english/news/3220",
            "source_title": "TSMC Unveils A14 Logic Technology and NanoFlex Pro at 2025 North America Technology Symposium",
            "source_publisher": "TSMC",
            "source_date": "2025-04",
            "accessed_date": "2026-12-18",
            "source_level": "official",
            "trust_rank_1_5": "5",
            "license_or_terms": "Public press release; cite URL.",
            "source_quote_or_note": "Official TSMC A14 disclosure: up to +15% speed or -30% power and >1.20x logic density vs N2, NanoFlex Pro standard cell architecture, 2028 HVM target.",
        },
        {
            "source_id": "src_vlsi_2025_2026_sram_scaling",
            "source_url": "https://www.tomshardware.com/tech-industry/semiconductors/tsmc-a14-sram-scaling-and-intel-18a-p-vlsi",
            "source_title": "VLSI 2025/2026 Leading-Edge SRAM Scaling: TSMC A14 0.017um2 Bitcell, A16 Direct Backside Contacts, Intel 18A-P Backside NBL Cap",
            "source_publisher": "IEEE VLSI / Semiconductor Media Summary",
            "source_date": "2026-06",
            "accessed_date": "2026-12-18",
            "source_level": "conference/media-analysis",
            "trust_rank_1_5": "4",
            "license_or_terms": "Public technical summary; cite URL.",
            "source_quote_or_note": "Summarizes TSMC A14 ~0.017 um2 HD 6T SRAM bitcell (~48 Mb/mm2 target), A16 SPR Direct Backside Contacts (~95% yield on 256Mb test macro), and Intel 18A-P 4-12% SRAM macro shrink via backside decoupling.",
        },
        {
            "source_id": "src_intel_foundry_direct_2025_2026",
            "source_url": "https://www.intel.com/content/www/us/en/foundry/process.html",
            "source_title": "Intel Foundry Process Roadmap: 18A HVM (Panther Lake), 18A-P, and 14A PowerDirect",
            "source_publisher": "Intel Foundry",
            "source_date": "2026-04",
            "accessed_date": "2026-12-18",
            "source_level": "official",
            "trust_rank_1_5": "5",
            "license_or_terms": "Public webpage; cite URL.",
            "source_quote_or_note": "Confirms Intel 18A HVM shipping in Panther Lake (2026), 18A-P ~+8% perf/W extension, and 14A RibbonFET 2 + PowerDirect + Turbo Cells roadmap.",
        },
        {
            "source_id": "src_samsung_sf2p_hypercell_2026",
            "source_url": "https://semiconductor.samsung.com/foundry/process-technology/logic-node/",
            "source_title": "Samsung Foundry SF2 HVM (Exynos 2600) and SF2P Hyper Cell DTCO Update",
            "source_publisher": "Samsung Foundry / SemiAnalysis",
            "source_date": "2026-03",
            "accessed_date": "2026-12-18",
            "source_level": "official/media-analysis",
            "trust_rank_1_5": "4",
            "license_or_terms": "Public webpage; cite URL.",
            "source_quote_or_note": "SF2 enters volume production (Exynos 2600); SF2P adds +12% performance, -25% power, -8% area via double-height Hyper Cells and reduced Vt mismatch.",
        },
        {
            "source_id": "src_rapidus_pdk_2026",
            "source_url": "https://www.rapidus.inc/news_topics/",
            "source_title": "Rapidus 2HP PDK v1.0 Delivery and IIM-1 Pilot Line Progress",
            "source_publisher": "Rapidus",
            "source_date": "2026-04",
            "accessed_date": "2026-12-18",
            "source_level": "official",
            "trust_rank_1_5": "5",
            "license_or_terms": "Public webpage; cite URL.",
            "source_quote_or_note": "Confirms 2nm GAA 2HP PDK customer delivery in 2026 ahead of 2027 mass production target; exact PDK CPP/CH remains NDA.",
        },
    ]
    existing_src_ids = {r["source_id"] for r in src_rows}
    for s in new_sources:
        if s["source_id"] not in existing_src_ids:
            src_rows.append(s)
    write_csv(DATA_DIR / "raw_sources_v0_5_0.csv", src_fields, src_rows)
    write_csv(REPORT_V5 / "raw_sources_v0_5_0.csv", src_fields, src_rows)

    # 2. Main comparison CSV v0.5.0
    cmp_fields, cmp_rows = read_csv(DATA_DIR / "cgp_ch_density_sram_compare_v0_4_2.csv")

    # Update existing rows with 2026 clarifications
    for row in cmp_rows:
        rid = row["record_id"]
        if rid == "tsmc_n3p_n3p_finfet_ppa_optimized_library_not_public_020":
            row["notes"] = (
                "In HVM since Q4 2024 (powers Apple M5 / A19 and Qualcomm X2 Elite). "
                "224.6 MTr/mm2 normalized from N3E x 1.04 optical shrink. Exact PDK CPP/CH remains private."
            )
        elif rid == "samsung_foundry_sf2_sf2_hd_xhd_xhd_lower_area_library_enabled_049":
            row["sram_bitcell_um2"] = "0.020"
            row["notes"] = (
                "Shipping in Exynos 2600 (2026 HVM). Uses 2nd-gen MBCFET GAA with xHD library; "
                "231 MTr/mm2 is TechInsights/media summary estimate; exact CPP/CH not publicly disclosed."
            )
        elif rid == "rapidus_2hp_hd_h138g45_leaked_075":
            row["notes"] = (
                "v0.5.0 note: Rapidus delivered 2HP PDK to lead customers in Q1 2026 targeting 2027 HVM. "
                "H138G45 (237.31 MTr/mm2) remains a low-confidence leaked comparison row, not official PDK."
            )

    # Add 2025-2026 updated nodes to the main compare table
    new_compare_rows = [
        {
            "record_id": "tsmc_a14_hd_nanoflex_pro_2026_076",
            "foundry": "TSMC",
            "process_family": "A14 family",
            "process_node": "A14",
            "variant_node": "A14 HD (NanoFlex Pro est.)",
            "library_bucket": "HD",
            "library_option_raw": "2nd-gen GAA + NanoFlex Pro; ~1.20x N2 logic density",
            "structure": "2nd-gen Nanosheet GAA",
            "cpp_cgp_nm": "",
            "cell_height_nm": "",
            "track_count": "",
            "diffusion_break_model": "SDB/breakless roadmap est.",
            "break_extra_cpp": "0",
            "logic_density_calculated_mtr_mm2": "",
            "logic_density_reported_mtr_mm2": "285.0",
            "sram_bitcell_um2": "0.017",
            "sram_density_compare_mb_mm2": "48.0",
            "sram_density_compare_basis": "VLSI/symposium targeted HD SRAM macro density (~0.017 um2 bitcell breaks 0.021 um2 wall)",
            "sram_reported_mb_mm2": "48.0",
            "sram_compare_confidence": "3",
            "geometry_confidence": "0",
            "logic_density_confidence": "2",
            "sram_confidence": "3",
            "overall_confidence": "2",
            "source_id": "src_tsmc_symposium_2025_a14_a16",
            "source_url": "https://pr.tsmc.com/english/news/3220",
            "geometry_source_id": "src_tsmc_symposium_2025_a14_a16",
            "geometry_source_url": "https://pr.tsmc.com/english/news/3220",
            "sram_source_id": "src_vlsi_2025_2026_sram_scaling",
            "sram_source_url": "https://www.tomshardware.com/tech-industry/semiconductors/tsmc-a14-sram-scaling-and-intel-18a-p-vlsi",
            "sram_density_compare_source_id": "src_vlsi_2025_2026_sram_scaling",
            "sram_density_compare_source_url": "https://www.tomshardware.com/tech-industry/semiconductors/tsmc-a14-sram-scaling-and-intel-18a-p-vlsi",
            "density_source_id": "src_tsmc_symposium_2025_a14_a16",
            "density_source_url": "https://pr.tsmc.com/english/news/3220",
            "review_required": "true",
            "review_reason": "roadmap_estimate_no_public_cpp_ch",
            "notes": "v0.5.0 added: TSMC A14 (2028 HVM) breaks the 8-year 0.021 um2 6T SRAM wall down to ~0.017 um2 (~48 Mb/mm2 macro target). 285 MTr/mm2 is normalized from N2 HD x 1.20x official density claim.",
        },
        {
            "record_id": "tsmc_a16_spr_hpc_2026_077",
            "foundry": "TSMC",
            "process_family": "A16 family",
            "process_node": "A16",
            "variant_node": "A16 SPR (Backside Power est.)",
            "library_bucket": "HPC",
            "library_option_raw": "Nanosheet GAA + Super Power Rail (SPR) + Direct Backside Contacts",
            "structure": "Nanosheet GAA + SPR BSPDN",
            "cpp_cgp_nm": "",
            "cell_height_nm": "",
            "track_count": "",
            "diffusion_break_model": "SDB/SPR roadmap est.",
            "break_extra_cpp": "0",
            "logic_density_calculated_mtr_mm2": "",
            "logic_density_reported_mtr_mm2": "259.0",
            "sram_bitcell_um2": "0.021",
            "sram_density_compare_mb_mm2": "38.1",
            "sram_density_compare_basis": "N2-class 0.021 um2 bitcell with Direct Backside Contacts (DBC) inside array (~95% 256Mb macro yield)",
            "sram_reported_mb_mm2": "38.1",
            "sram_compare_confidence": "4",
            "geometry_confidence": "0",
            "logic_density_confidence": "2",
            "sram_confidence": "4",
            "overall_confidence": "3",
            "source_id": "src_tsmc_official_a16",
            "source_url": "https://www.tsmc.com/english/dedicatedFoundry/technology/logic/l_A16",
            "geometry_source_id": "src_tsmc_official_a16",
            "geometry_source_url": "https://www.tsmc.com/english/dedicatedFoundry/technology/logic/l_A16",
            "sram_source_id": "src_vlsi_2025_2026_sram_scaling",
            "sram_source_url": "https://www.tomshardware.com/tech-industry/semiconductors/tsmc-a14-sram-scaling-and-intel-18a-p-vlsi",
            "sram_density_compare_source_id": "src_vlsi_2025_2026_sram_scaling",
            "sram_density_compare_source_url": "https://www.tomshardware.com/tech-industry/semiconductors/tsmc-a14-sram-scaling-and-intel-18a-p-vlsi",
            "density_source_id": "src_tsmc_symposium_2025_a14_a16",
            "density_source_url": "https://pr.tsmc.com/english/news/3220",
            "review_required": "true",
            "review_reason": "roadmap_estimate_no_public_cpp_ch",
            "notes": "v0.5.0 added: A16 combines N2P nanosheet with Super Power Rail (backside power) for AI/HPC. 259 MTr/mm2 is normalized from N2 HD x ~1.10x official chip density gain.",
        },
        {
            "record_id": "tsmc_n2p_hd_2026_078",
            "foundry": "TSMC",
            "process_family": "N2 family",
            "process_node": "N2P",
            "variant_node": "N2P HD (N2 opt. comparable)",
            "library_bucket": "HD",
            "library_option_raw": "N2P performance/power extension (+5% speed / -5-10% power vs N2)",
            "structure": "GAA / nanosheet",
            "cpp_cgp_nm": "48",
            "cell_height_nm": "130",
            "track_count": "",
            "diffusion_break_model": "SDB/breakless formula assumption",
            "break_extra_cpp": "0",
            "logic_density_calculated_mtr_mm2": bohr_logic_density(48, 130, 0),
            "logic_density_reported_mtr_mm2": "236.2",
            "sram_bitcell_um2": "0.021",
            "sram_density_compare_mb_mm2": "38.1",
            "sram_density_compare_basis": "Inherits TSMC N2 0.021 um2 HD bitcell and 38.1 Mb/mm2 macro density",
            "sram_reported_mb_mm2": "38.1",
            "sram_compare_confidence": "4",
            "geometry_confidence": "2",
            "logic_density_confidence": "2",
            "sram_confidence": "4",
            "overall_confidence": "2",
            "source_id": "src_tsmc_official_n2",
            "source_url": "https://www.tsmc.com/english/dedicatedFoundry/technology/logic/l_2nm",
            "geometry_source_id": "src_semiwiki_forum_2nm_leaked_density_2025",
            "geometry_source_url": "https://semiwiki.com/forum/threads/2nm-leaked-logic-density-comparison-from-x-rapidus-tsmc-intel-samsung.23528/",
            "sram_source_id": "src_tsmc_research_n2_sram_2025",
            "sram_source_url": "https://research.tsmc.com/page/memory/4.html",
            "sram_density_compare_source_id": "src_tsmc_research_n2_sram_2025",
            "sram_density_compare_source_url": "https://research.tsmc.com/page/memory/4.html",
            "density_source_id": "src_tsmc_official_n2",
            "density_source_url": "https://www.tsmc.com/english/dedicatedFoundry/technology/logic/l_2nm",
            "review_required": "true",
            "review_reason": "low_confidence_geometry_inherited_from_n2_leak",
            "notes": "v0.5.0 added: N2P enters production in 2H 2026 as design-rule compatible N2 extension; geometry inherits N2 H130G48 leaked comparable basis.",
        },
        {
            "record_id": "tsmc_n2_hp_nanoflex_est_079",
            "foundry": "TSMC",
            "process_family": "N2 family",
            "process_node": "N2",
            "variant_node": "N2 HP (NanoFlex wide-sheet est.)",
            "library_bucket": "HP",
            "library_option_raw": "Estimated NanoFlex tall/wide-nanosheet HP library (~H160G48 class)",
            "structure": "GAA / nanosheet",
            "cpp_cgp_nm": "48",
            "cell_height_nm": "160",
            "track_count": "",
            "diffusion_break_model": "SDB/breakless formula assumption",
            "break_extra_cpp": "0",
            "logic_density_calculated_mtr_mm2": bohr_logic_density(48, 160, 0),
            "logic_density_reported_mtr_mm2": "191.9",
            "sram_bitcell_um2": "0.021",
            "sram_density_compare_mb_mm2": "38.1",
            "sram_density_compare_basis": "TSMC N2 Research HD SRAM macro density reference",
            "sram_reported_mb_mm2": "38.1",
            "sram_compare_confidence": "4",
            "geometry_confidence": "1",
            "logic_density_confidence": "1",
            "sram_confidence": "4",
            "overall_confidence": "2",
            "source_id": "src_tsmc_official_n2",
            "source_url": "https://www.tsmc.com/english/dedicatedFoundry/technology/logic/l_2nm",
            "geometry_source_id": "src_semiwiki_forum_2nm_leaked_density_2025",
            "geometry_source_url": "https://semiwiki.com/forum/threads/2nm-leaked-logic-density-comparison-from-x-rapidus-tsmc-intel-samsung.23528/",
            "sram_source_id": "src_tsmc_research_n2_sram_2025",
            "sram_source_url": "https://research.tsmc.com/page/memory/4.html",
            "sram_density_compare_source_id": "src_tsmc_research_n2_sram_2025",
            "sram_density_compare_source_url": "https://research.tsmc.com/page/memory/4.html",
            "density_source_id": "src_semiwiki_forum_2nm_leaked_density_2025",
            "density_source_url": "https://semiwiki.com/forum/threads/2nm-leaked-logic-density-comparison-from-x-rapidus-tsmc-intel-samsung.23528/",
            "review_required": "true",
            "review_reason": "estimated_hp_cell_height_not_official_pdk",
            "notes": "v0.5.0 added: Modeling row contrasting NanoFlex HP wider-sheet cell height (~160nm) against N2 HD (130nm).",
        },
        {
            "record_id": "intel_foundry_intel_18a_p_hd_2026_080",
            "foundry": "Intel Foundry",
            "process_family": "Intel 18A family",
            "process_node": "Intel 18A-P",
            "variant_node": "18A-P HD (PowerBoost + BS-Cap)",
            "library_bucket": "HD",
            "library_option_raw": "160CH HD + PowerVia + PowerBoost + Backside NBL Cap SRAM shrink",
            "structure": "RibbonFET GAA + PowerVia",
            "cpp_cgp_nm": "50",
            "cell_height_nm": "160",
            "track_count": "",
            "diffusion_break_model": "SDB/PowerVia approximation",
            "break_extra_cpp": "0",
            "logic_density_calculated_mtr_mm2": bohr_logic_density(50, 160, 0),
            "logic_density_reported_mtr_mm2": "184.2",
            "sram_bitcell_um2": "0.021",
            "sram_density_compare_mb_mm2": "36.5",
            "sram_density_compare_basis": "Estimated macro density applying mid-range ~6.5% VLSI backside NBL capacitor macro shrink over 18A 34.3 Mb/mm2",
            "sram_reported_mb_mm2": "36.5",
            "sram_compare_confidence": "2",
            "geometry_confidence": "3",
            "logic_density_confidence": "2",
            "sram_confidence": "3",
            "overall_confidence": "3",
            "source_id": "src_intel_foundry_direct_2025_2026",
            "source_url": "https://www.intel.com/content/www/us/en/foundry/process.html",
            "geometry_source_id": "src_tomshardware_intel_18a_vlsi2025",
            "geometry_source_url": "https://www.tomshardware.com/tech-industry/semiconductors/intel-details-18a-process-technology-boosts-performance-by-25-percent-or-lowers-power-consumption-by-36-percent",
            "sram_source_id": "src_vlsi_2025_2026_sram_scaling",
            "sram_source_url": "https://www.tomshardware.com/tech-industry/semiconductors/tsmc-a14-sram-scaling-and-intel-18a-p-vlsi",
            "sram_density_compare_source_id": "src_vlsi_2025_2026_sram_scaling",
            "sram_density_compare_source_url": "https://www.tomshardware.com/tech-industry/semiconductors/tsmc-a14-sram-scaling-and-intel-18a-p-vlsi",
            "density_source_id": "src_intel_foundry_direct_2025_2026",
            "density_source_url": "https://www.intel.com/content/www/us/en/foundry/process.html",
            "review_required": "true",
            "review_reason": "sram_macro_shrink_estimated_from_vlsi_range",
            "notes": "v0.5.0 added: 18A-P design-rule compatible extension (+8% perf/W). VLSI disclosures detail 4-12% SRAM macro area reduction by relocating NBL decoupling capacitors to backside metal.",
        },
        {
            "record_id": "intel_foundry_intel_14a_hd_2026_081",
            "foundry": "Intel Foundry",
            "process_family": "Intel 14A family",
            "process_node": "Intel 14A",
            "variant_node": "14A HD (PowerDirect + High-NA est.)",
            "library_bucket": "HD",
            "library_option_raw": "RibbonFET 2 + PowerDirect direct backside contact + Turbo Cells",
            "structure": "RibbonFET 2 GAA + PowerDirect",
            "cpp_cgp_nm": "",
            "cell_height_nm": "",
            "track_count": "",
            "diffusion_break_model": "SDB/PowerDirect roadmap est.",
            "break_extra_cpp": "0",
            "logic_density_calculated_mtr_mm2": "",
            "logic_density_reported_mtr_mm2": "240.0",
            "sram_bitcell_um2": "0.021",
            "sram_density_compare_mb_mm2": "38.5",
            "sram_density_compare_basis": "Roadmap estimate combining 0.021 um2 bitcell with PowerDirect backside contact macro efficiency",
            "sram_reported_mb_mm2": "38.5",
            "sram_compare_confidence": "2",
            "geometry_confidence": "0",
            "logic_density_confidence": "2",
            "sram_confidence": "2",
            "overall_confidence": "2",
            "source_id": "src_intel_foundry_direct_2025_2026",
            "source_url": "https://www.intel.com/content/www/us/en/foundry/process.html",
            "geometry_source_id": "src_intel_foundry_direct_2025_2026",
            "geometry_source_url": "https://www.intel.com/content/www/us/en/foundry/process.html",
            "sram_source_id": "src_vlsi_2025_2026_sram_scaling",
            "sram_source_url": "https://www.tomshardware.com/tech-industry/semiconductors/tsmc-a14-sram-scaling-and-intel-18a-p-vlsi",
            "sram_density_compare_source_id": "src_vlsi_2025_2026_sram_scaling",
            "sram_density_compare_source_url": "https://www.tomshardware.com/tech-industry/semiconductors/tsmc-a14-sram-scaling-and-intel-18a-p-vlsi",
            "density_source_id": "src_intel_foundry_direct_2025_2026",
            "density_source_url": "https://www.intel.com/content/www/us/en/foundry/process.html",
            "review_required": "true",
            "review_reason": "roadmap_estimate_no_public_cpp_ch",
            "notes": "v0.5.0 added: Intel 14A targets 2027 risk / 2028 HVM with High-NA EUV and PowerDirect. 240 MTr/mm2 normalized from 18A HD H160G50 x ~1.30x official chip density gain.",
        },
        {
            "record_id": "samsung_foundry_sf2p_xhd_hypercell_2026_082",
            "foundry": "Samsung Foundry",
            "process_family": "2nm family",
            "process_node": "SF2P",
            "variant_node": "SF2P xHD / Hyper Cell",
            "library_bucket": "UHD",
            "library_option_raw": "2nd-gen 2nm MBCFET + double-height Hyper Cells (-8% area vs SF2)",
            "structure": "MBCFET / nanosheet GAA",
            "cpp_cgp_nm": "",
            "cell_height_nm": "",
            "track_count": "",
            "diffusion_break_model": "SDB/MBCFET roadmap est.",
            "break_extra_cpp": "0",
            "logic_density_calculated_mtr_mm2": "",
            "logic_density_reported_mtr_mm2": "250.0",
            "sram_bitcell_um2": "0.020",
            "sram_density_compare_mb_mm2": "",
            "sram_density_compare_basis": "Focuses on -14% Vt mismatch and -18% Vmin tail reduction; no public macro Mb/mm2 disclosed",
            "sram_reported_mb_mm2": "",
            "sram_compare_confidence": "0",
            "geometry_confidence": "0",
            "logic_density_confidence": "2",
            "sram_confidence": "2",
            "overall_confidence": "2",
            "source_id": "src_samsung_sf2p_hypercell_2026",
            "source_url": "https://semiconductor.samsung.com/foundry/process-technology/logic-node/",
            "geometry_source_id": "src_samsung_sf2p_hypercell_2026",
            "geometry_source_url": "https://semiconductor.samsung.com/foundry/process-technology/logic-node/",
            "sram_source_id": "src_vlsi_2025_2026_sram_scaling",
            "sram_source_url": "https://www.tomshardware.com/tech-industry/semiconductors/tsmc-a14-sram-scaling-and-intel-18a-p-vlsi",
            "sram_density_compare_source_id": "",
            "sram_density_compare_source_url": "",
            "density_source_id": "src_samsung_sf2p_hypercell_2026",
            "density_source_url": "https://semiconductor.samsung.com/foundry/process-technology/logic-node/",
            "review_required": "true",
            "review_reason": "roadmap_estimate_no_public_cpp_ch;no_public_sram_macro_density",
            "notes": "v0.5.0 added: Samsung SF2P delivers +12% performance, -25% power, -8% area vs SF2 using Hyper Cells in xHD libraries; 250 MTr/mm2 is derived from SF2 231 / 0.92.",
        },
    ]

    existing_cmp_ids = {r["record_id"] for r in cmp_rows}
    for nr in new_compare_rows:
        if nr["record_id"] not in existing_cmp_ids:
            cmp_rows.append(nr)

    write_csv(DATA_DIR / "cgp_ch_density_sram_compare_v0_5_0.csv", cmp_fields, cmp_rows)
    write_csv(REPORT_V5 / "cgp_ch_density_sram_compare_v0_5_0.csv", cmp_fields, cmp_rows)

    # 3. Also produce derived_metrics_v0_5_0.csv, process_observations_v0_5_0.csv, data_quality_report_v0_5_0.csv
    obs_fields, obs_rows = read_csv(DATA_DIR / "process_observations_v0_4_2.csv")
    existing_obs_ids = {r["record_id"] for r in obs_rows}
    for nr in new_compare_rows:
        if nr["record_id"] not in existing_obs_ids:
            obs_row = {k: "" for k in obs_fields}
            obs_row.update({
                "record_id": nr["record_id"],
                "foundry": nr["foundry"],
                "process_family": nr["process_family"],
                "process_node_raw": nr["process_node"],
                "process_node": nr["process_node"],
                "process_node_normalized": nr["process_node"],
                "variant_node": nr["variant_node"],
                "structure": nr["structure"],
                "library_bucket": nr["library_bucket"],
                "library_option_raw": nr["library_option_raw"],
                "cpp_cgp_nm": nr["cpp_cgp_nm"],
                "cell_height_nm": nr["cell_height_nm"],
                "diffusion_break_model": nr["diffusion_break_model"],
                "break_extra_cpp": nr["break_extra_cpp"],
                "logic_density_reported_mtr_mm2": nr["logic_density_reported_mtr_mm2"],
                "sram_bitcell_um2": nr["sram_bitcell_um2"],
                "sram_reported_mb_mm2": nr["sram_reported_mb_mm2"],
                "sram_density_compare_mb_mm2": nr["sram_density_compare_mb_mm2"],
                "sram_density_compare_basis": nr["sram_density_compare_basis"],
                "sram_density_compare_source_id": nr["sram_density_compare_source_id"],
                "sram_density_compare_confidence": nr["sram_compare_confidence"],
                "geometry_confidence": nr["geometry_confidence"],
                "logic_density_confidence": nr["logic_density_confidence"],
                "sram_confidence": nr["sram_confidence"],
                "overall_confidence": nr["overall_confidence"],
                "source_id": nr["source_id"],
                "geometry_source_id": nr["geometry_source_id"],
                "sram_source_id": nr["sram_source_id"],
                "density_source_id": nr["density_source_id"],
                "notes": nr["notes"],
                "created_at": "2026-12-18",
                "updated_at": "2026-12-18",
            })
            obs_rows.append(obs_row)
    write_csv(DATA_DIR / "process_observations_v0_5_0.csv", obs_fields, obs_rows)
    write_csv(REPORT_V5 / "process_observations_v0_5_0.csv", obs_fields, obs_rows)

    dm_fields, dm_rows = read_csv(DATA_DIR / "derived_metrics_v0_4_2.csv")
    existing_dm_ids = {r["record_id"] for r in dm_rows}
    for nr in new_compare_rows:
        if nr["record_id"] not in existing_dm_ids:
            sram_cell = nr["sram_bitcell_um2"]
            sram_ideal = f"{1.0 / float(sram_cell):.4f}" if sram_cell else ""
            dm_rows.append({
                "record_id": nr["record_id"],
                "formula_version": "bohr_stdcell_density_v0_5_0_nand2_3cpp_sff_19cpp_break_extra",
                "cpp_cgp_nm": nr["cpp_cgp_nm"],
                "cell_height_nm": nr["cell_height_nm"],
                "break_extra_cpp": nr["break_extra_cpp"],
                "sram_bitcell_um2": sram_cell,
                "logic_density_calculated_mtr_mm2": nr["logic_density_calculated_mtr_mm2"],
                "sram_ideal_mb_mm2": sram_ideal,
                "sram_density_compare_mb_mm2": nr["sram_density_compare_mb_mm2"],
                "sram_density_compare_basis": nr["sram_density_compare_basis"],
                "calculation_inputs": f"cpp_cgp_nm={nr['cpp_cgp_nm']};cell_height_nm={nr['cell_height_nm']};break_extra_cpp={nr['break_extra_cpp']};sram_bitcell_um2={sram_cell}",
                "assumption_note": "Logic density formula: 0.6*NAND2 + 0.4*SFF; SRAM macro compare density preferred over 1/bitcell ideal.",
                "is_estimated": "true",
                "review_required": nr["review_required"],
                "review_reason": nr["review_reason"],
                "created_at": "2026-12-18",
                "updated_at": "2026-12-18",
            })
    write_csv(DATA_DIR / "derived_metrics_v0_5_0.csv", dm_fields, dm_rows)
    write_csv(REPORT_V5 / "derived_metrics_v0_5_0.csv", dm_fields, dm_rows)

    dq_fields, dq_rows = read_csv(DATA_DIR / "data_quality_report_v0_4_2.csv")
    next_id = len(dq_rows) + 1
    for nr in new_compare_rows:
        if nr["review_required"] == "true":
            dq_rows.append({
                "check_id": f"DQ{next_id:04d}",
                "severity": "info",
                "record_id": nr["record_id"],
                "foundry": nr["foundry"],
                "process_family": nr["process_family"],
                "variant_node": nr["variant_node"],
                "issue_type": "review_required",
                "issue_detail": nr["review_reason"],
                "suggested_action": "review 2025-2026 roadmap/conference disclosure basis before treating as PDK geometry",
            })
            next_id += 1
    write_csv(DATA_DIR / "data_quality_report_v0_5_0.csv", dq_fields, dq_rows)
    write_csv(REPORT_V5 / "data_quality_report_v0_5_0.csv", dq_fields, dq_rows)

    # 4. Regenerate docs/assets/js/process-data.js with v0.5.0 CSV embedded
    csv_text = (DATA_DIR / "cgp_ch_density_sram_compare_v0_5_0.csv").read_text(encoding="utf-8")
    (ROOT / "docs" / "assets" / "js" / "process-data.js").write_text(
        f"window.PROCESS_CSV = {json.dumps(csv_text)};\n",
        encoding="utf-8",
    )

    print(
        f"Built v0.5.0 datasets: compare={len(cmp_rows)} rows, "
        f"observations={len(obs_rows)} rows, sources={len(src_rows)} rows, dq={len(dq_rows)} rows"
    )


if __name__ == "__main__":
    main()
