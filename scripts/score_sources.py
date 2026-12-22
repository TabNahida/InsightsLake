"""Mark which CPU scores can be traced to a published benchview result, and how that result was built.

benchview_totals.json is a snapshot of David Huang's public tables. A score counts as traced only if
an entry with the same total AND the same clock exists there. Everything else keeps its value but is
flagged, so the site never presents a scaled or second-hand figure as a benchview measurement.
benchview has no SPECfp2017 or SPECint2006 table, so those two suites are never traced here.

SPEC scores depend on the compiler. benchview builds SPECrate2017 with GCC 12 and SPECrate2026 with
LLVM 22, so a gain seen in one suite must not be used to extrapolate the other.
"""
import json
import re
from pathlib import Path

SNAP = json.loads((Path(__file__).resolve().parent / "benchview_totals.json").read_text(encoding="utf-8"))
SUITES = {"int2017": "specint2017_1t", "int2026": "spec2026_int", "fp2026": "spec2026_fp"}

GONE = f"Not on benchview (checked {SNAP['checked']}): unverified estimate"
NO_2017 = (f"No published SPEC CPU 2017 result for this core (checked {SNAP['checked']}). An earlier version of this table "
           "extrapolated one from SPECrate2026, which uses another compiler, so it was removed")
UNPUBLISHED = {"apple_m6_s": NO_2017, "apple_m6_p": NO_2017}
SOURCE_2026 = {
    "apple_m4_e": "David Huang benchview.hjc.im, base M4 E-core at 2.89 GHz (proxy: this row is the M4 Pro E-core at 2.59 GHz)",
}


def _entry(suite, value, ghz):
    """Name of the benchview entry with this total and clock, or None."""
    if value is None:
        return None
    hits = [name for name, (total, mhz) in SNAP["suites"][suite].items()
            if abs(total - value) <= 0.0061 and abs(mhz / 1000 - ghz) <= 0.06]
    return hits[0] if hits else None


def _system(name):
    os = re.search(r"macOS [\d.]+", name)
    page = "16K page" if "16K page" in name else "4K page"
    return f"{os.group(0) if os else 'Linux on Hyper-V' if 'Hyper-V' in name else 'Linux'}, {page}"


def _env2017(name):
    march = "-march=znver3 (no native support in GCC 12)" if "znver3" in name else "-march as native as GCC 12 allows"
    return f"GCC 12 -Ofast -flto, {march}; {_system(name)}; benchview entry: {name}"


def _env2026(name, isa):
    target = ("AVX-512" if "AVX512" in name else "ARMv9.2 SVE" if "ARMv9.2 SVE" in name else "armv9.2-a without SVE" if "nosve" in name
              else "baseline armv8.4-a" if isa.startswith("ARM") else "baseline x86-64-v3")
    return f"LLVM 22 -O3 -flto, {target}; {_system(name)}; benchview entry: {name}"


def publish(rows):
    for row in rows:
        cid = row["core_id"]
        if cid in UNPUBLISHED:
            row["specint2017_1t"] = row["specfp2017_1t"] = row["spec2006_int"] = None
            row["spec_source"] = UNPUBLISHED[cid]
        found = {s: _entry(s, row[field], row["clock_ghz"]) for s, field in SUITES.items()}
        row["scores_traced"] = [s for s, name in found.items() if name]
        row["spec2017_env"] = _env2017(found["int2017"]) if found["int2017"] else ""
        row["spec2026_env"] = _env2026(found["int2026"], row["isa"]) if found["int2026"] else ""
        if cid in SOURCE_2026:
            row["spec2026_source"] = SOURCE_2026[cid]
        src = row["spec2026_source"]
        if not found["int2026"] and "benchview" in src and not re.search("^Not on benchview|386H|proxy", src):
            row["spec2026_source"] = GONE
