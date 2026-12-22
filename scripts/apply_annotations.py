"""Publish scripts/annotations/*.json into the site's datasets.

Every contour on the site (gallery regions, CPU PPA boundaries, silicon IP boxes) comes from
scripts/annotations/<slug>.json, stored as original-image pixels. This script normalises them,
computes mm2 against the die outline (dieBox, not the photo frame), derives the CPU PPA and silicon
IP area tables from the same contours (area_tables.py) and rewrites docs/assets/js/silicon-data.js,
docs/assets/data/*_v0_5_0.{json,csv} and their copies in report/v5.

    python scripts/apply_annotations.py [--partial]
"""
import csv
import json
import re
import shutil
import sys
from pathlib import Path

import annotate as A
import area_tables as T
import outline_maps as O
import score_sources as S

ROOT = Path(__file__).resolve().parent.parent
JS = ROOT / "docs" / "assets" / "js" / "silicon-data.js"
DATA = ROOT / "docs" / "assets" / "data"
DIE_JSON = DATA / "dieshots_v0_5_0.json"
REPORT = ROOT / "report" / "v5"


def norm(points, size):
    w, h = size
    return [[round(x / w, 5), round(y / h, 5)] for x, y in points]


def rewrite_csv(name, rows, key):
    """Refresh an exported CSV in place, keeping its columns and row order."""
    path = DATA / name
    with open(path, encoding="utf-8", newline="") as f:
        reader = csv.DictReader(f)
        fields, order = list(reader.fieldnames), [r[key] for r in reader]
    if name.startswith("cpu_ppa"):
        fields += [c for c in ("area_basis", "l1_split_by_eye", "scores_traced", "spec2017_env", "spec2026_env", "matrix_block_mm2", "matrix_block_cores") if c not in fields]
    by = {r[key]: r for r in rows}
    assert sorted(by) == sorted(order), name
    with open(path, "w", encoding="utf-8", newline="") as f:
        w = csv.DictWriter(f, fieldnames=fields, extrasaction="ignore")
        w.writeheader()
        w.writerows({c: " ".join(v) if isinstance(v, list) and c == "scores_traced" else v for c, v in by[k].items()} for k in order)


def main():
    text = JS.read_text(encoding="utf-8")
    data = json.loads(text[text.index("{"):].rstrip().rstrip(";"))
    ann = {p.stem: json.loads(p.read_text(encoding="utf-8")) for p in A.ANN.glob("*.json")}

    for shot in data["dieshots"]:
        d = ann[shot["slug"]]
        size = d["imageSize"]
        x0, y0, x1, y1 = d["dieBox"]
        shot["imageSize"] = size
        shot["dieAreaMm2"] = d["dieAreaMm2"]
        if "dieSizeMm" in d:
            shot["dieWidthMm"], shot["dieHeightMm"] = d["dieSizeMm"]
        shot["dieBox"] = [round(x0 / size[0], 5), round(y0 / size[1], 5), round(x1 / size[0], 5), round(y1 / size[1], 5)]
        shot["regions"] = []
        for r in d["regions"]:
            mm2 = A.mm2(d, r["points"])
            shot["regions"].append({
                "label": r["label"], "labelZh": r["labelZh"], "type": r["type"],
                "areaMm2": None if mm2 is None else round(mm2, 2),
                "shape": "polygon", "points": norm(r["points"], size),
            })

    by_id = {}
    for slug, d in ann.items():
        for key, boxes in d["contours"].items():
            by_id[key] = (slug, d, boxes)
    alias = json.loads((A.ANN / "shared" / "contour_aliases.json").read_text(encoding="utf-8"))
    areas = {"cpu": {}, "ip": {}}
    for kind, rows, idf in (("cpu", data["cpuPpa"], "core_id"), ("ip", data["siliconIp"], "id")):
        for row in rows:
            if T.CPU.get(row.get("core_id"), {}).get("basis") == T.EXTERNAL:
                continue
            key = f"{kind}:{row[idf]}"
            slug, d, boxes = by_id[alias.get(key, key)]
            assert slug == row["die_shot_slug"], (key, slug, row["die_shot_slug"])
            row["bboxes"] = [{"shape": "polygon", "points": norm(b["points"], d["imageSize"]),
                              "label": b["label"], "labelZh": b["labelZh"], "color": b["color"]} for b in boxes]
            areas[kind][row[idf]] = [A.mm2(d, b["points"]) for b in boxes]
            note = d.get("notes", {}).get(alias.get(key, key))
            if note:
                row["verify_note_en"], row["verify_note_zh"] = note["en"], note["zh"]

    shots = {s["slug"]: s for s in data["dieshots"]}
    O.publish(data, T.m6_areas()[0])
    T.publish_cpu(data["cpuPpa"], areas["cpu"], shots)
    S.publish(data["cpuPpa"])
    T.publish_ip(data["siliconIp"], areas["ip"], shots)
    for slug, old, new in T.shot_text(data["cpuPpa"], data["siliconIp"]):
        hits = 0
        for k in ("summaryEn", "summaryZh"):
            shots[slug][k], n = re.subn(old, new, shots[slug][k])
            hits += n
        assert hits, (slug, old)

    row = lambda v: json.dumps(v, ensure_ascii=False, separators=(",", ":"))
    parts = [f'"version": {row(data["version"])}']
    for k in ("dieshots", "outlines", "cpuPpa", "siliconIp"):
        parts.append(f'"{k}": [\n' + ",\n".join(row(v) for v in data[k]) + "\n]")
    JS.write_text("window.INSIGHTS_SILICON = {\n" + ",\n".join(parts) + "\n};\n", encoding="utf-8")
    DIE_JSON.write_text("[\n" + ",\n".join(row(v) for v in data["dieshots"]) + "\n]\n", encoding="utf-8")
    rewrite_csv("cpu_ppa_v0_5_0.csv", data["cpuPpa"], "core_id")
    rewrite_csv("silicon_ip_gpu_v0_5_0.csv", data["siliconIp"], "id")
    rewrite_csv("dieshots_v0_5_0.csv", data["dieshots"], "slug")
    if REPORT.exists():
        for name in ("cpu_ppa_v0_5_0.csv", "silicon_ip_gpu_v0_5_0.csv", "dieshots_v0_5_0.csv", "dieshots_v0_5_0.json"):
            shutil.copy2(DATA / name, REPORT / name)
    print(f"published {sum(len(s['regions']) for s in data['dieshots'])} regions on {len(data['dieshots'])} dies, "
          f"{len(data['cpuPpa'])} CPU rows, {len(data['siliconIp'])} IP rows; js {JS.stat().st_size // 1024} KB")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    main()
