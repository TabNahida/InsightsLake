"""Mark which CPU scores can be traced to a published benchview result.

benchview_totals.json is a snapshot of David Huang's public tables. A score counts as traced only if
a result for that chip exists there and rounds to the same number. Everything else keeps its value but
is flagged, so the site never presents a scaled or second-hand figure as a benchview measurement.
benchview has no SPECfp2017 or SPECint2006 table, so those two suites are never traced here.
"""
import json
from pathlib import Path

SNAP = json.loads((Path(__file__).resolve().parent / "benchview_totals.json").read_text(encoding="utf-8"))
SUITES = {"int2017": "specint2017_1t", "int2026": "spec2026_int", "fp2026": "spec2026_fp"}

# Numbers that happen to equal a different chip's result, or that were taken from a different SKU.
NOT_THIS_CHIP = {
    "apple_m6_p": {"int2017"}, "intel_skylake_6700k": {"int2017"}, "intel_haswell_4790k": {"int2017"},
    "intel_cougar_358h": {"int2026", "fp2026"},
}
PROXY = {"intel_darkmont_358h_e", "intel_darkmont_358h_lpe"}  # SPECrate2026 measured on the 386H

GONE = f"Not on benchview (checked {SNAP['checked']}): unverified estimate"
SOURCE_2017 = {
    "apple_m6_s": "Estimate: no published SPEC CPU 2017 result found. Close to the M5 S-core score scaled by its SPECrate2026 gain",
    "apple_m6_p": "Estimate: no published SPEC CPU 2017 result found. Close to the M5 Pro P-core score scaled by its SPECrate2026 gain",
}


def _on_benchview(suite, value):
    return any(abs(total - value) <= 0.0061 for total, _ in SNAP["suites"][suite].values())


def publish(rows):
    for row in rows:
        cid = row["core_id"]
        traced = [s for s, field in SUITES.items()
                  if s not in NOT_THIS_CHIP.get(cid, ()) and _on_benchview(s, row[field])]
        if cid in PROXY:
            traced = [s for s in traced if s == "int2017"]
        row["scores_traced"] = traced
        if cid in SOURCE_2017:
            row["spec_source"] = SOURCE_2017[cid]
        src = row["spec2026_source"]
        if cid not in PROXY and "int2026" not in traced and "benchview" in src and not src.startswith("Not on benchview"):
            row["spec2026_source"] = GONE
