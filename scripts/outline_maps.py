"""Scale drawings of dies whose photo cannot be hosted here.

scripts/annotations/external/*.json holds block outlines traced on a photo that is linked but not
copied, because its owner gives no reuse licence. From those outlines this module draws an SVG block
map, so the verifier can show the real chip instead of a photo of some other die.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "scripts" / "annotations" / "external" / "apple_m6_semianalysis.json"
OUT = ROOT / "docs" / "assets" / "img" / "outlines" / "apple_m6_outline.svg"
SLUG = "apple_m6_outline"
FILL = {"s": "#7f2f2a", "p": "#6d5a1f", "e": "#24583a", "l2": "#3a4a63", "amx": "#6a3f1d", "slc": "#33383f",
        "gpu": "#26324f", "ane": "#553061"}


def load():
    return json.loads(SRC.read_text(encoding="utf-8"))


def _rect(points):
    xs, ys = zip(*points)
    return min(xs), min(ys), max(xs), max(ys)


def _shoelace(p):
    return abs(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(p, p[1:] + p[:1]))) / 2


def svg(d):
    w, h = d["imageSize"]
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" font-family="Arial, sans-serif">',
           f'<title>{d["chip"]} block outlines, drawn to scale</title>',
           f'<rect width="{w}" height="{h}" fill="#15171b"/>',
           f'<rect x="4" y="4" width="{w - 8}" height="{h - 8}" fill="none" stroke="#5b6472" stroke-width="8"/>']
    for b in d["blocks"].values():
        pts = " ".join(f"{x},{y}" for x, y in b["points"])
        x0, y0, x1, y1 = _rect(b["points"])
        size = min(52, (x1 - x0) * 1.7 / len(b["short"]), (y1 - y0) * 0.42)
        out.append(f'<polygon points="{pts}" fill="{FILL[b["type"]]}" stroke="#aab4c2" stroke-width="4"/>')
        out.append(f'<text x="{(x0 + x1) / 2:g}" y="{(y0 + y1) / 2:g}" fill="#eef2f6" font-size="{size:.0f}" text-anchor="middle" dominant-baseline="central">{b["short"]}</text>')
    out.append(f'<text x="2300" y="1500" fill="#8b9bb0" font-size="46" text-anchor="middle">Blank areas were not traced</text>')
    return "\n".join(out + ["</svg>", ""])


def _grow(core, target_px, up):
    """The core rectangle stretched into the shared L2 until it covers target_px, as an L2 share."""
    x0, y0, x1, y1 = _rect(core)
    height = target_px / (x1 - x0)
    y0, y1 = (y1 - height, y1) if up else (y0, y0 + height)
    return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]


def publish(data, areas):
    """Write the drawing, add it to the dataset and point both M6 rows at it. areas: {core_id: (l1, l2, l3)}."""
    d = load()
    w, h = d["imageSize"]
    k = d["dieAreaMm2"] / (w * h)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(svg(d), encoding="utf-8", newline="\n")
    mm_w = 12.8
    data["outlines"] = [{
        "slug": SLUG, "isDrawing": True,
        "name": "Apple M6 (scale drawing traced on the die photo)", "nameZh": "Apple M6（按裸片照片描出的等比轮廓图）",
        "image": f"assets/img/outlines/{OUT.name}", "imageSize": [w, h], "dieBox": [0, 0, 1, 1],
        "dieAreaMm2": d["dieAreaMm2"], "dieWidthMm": mm_w, "dieHeightMm": round(d["dieAreaMm2"] / mm_w, 2),
        "artist": d["credit"], "sourceUrl": d["sourceUrl"], "license": "Photo linked, not hosted: no reuse licence stated",
    }]
    B = d["blocks"]
    spec = {
        "apple_m6_s": ("s_core", True, "S-Core 1", "S 核 1", "1.5MB private L2 and 1/6 of the shared L2", "1.5MB 私有 L2 与共享 L2 的 1/6"),
        "apple_m6_p": ("p_core", False, "P-Core 1", "P 核 1", "1/6 of the shared L2", "共享 L2 的 1/6"),
    }
    for row in data["cpuPpa"]:
        if row["core_id"] not in spec:
            continue
        block, up, en, zh, l2en, l2zh = spec[row["core_id"]]
        core = B[block]["points"]
        assert abs(_shoelace(core) * k - areas[row["core_id"]][0]) < 0.01, row["core_id"]
        shapes = [(core, en, zh, "#14b8a6"),
                  (_grow(core, areas[row["core_id"]][1] / k, up), f"{en} + {l2en}", f"{zh} + {l2zh}", "#38bdf8")]
        row["die_shot_slug"] = SLUG
        row["bboxes"] = [{"shape": "polygon", "points": [[round(x / w, 5), round(y / h, 5)] for x, y in pts],
                          "label": a, "labelZh": b, "color": c} for pts, a, b, c in shapes]
        row["verify_note_en"] = (f"This is the M6 itself, drawn to scale from outlines traced on SemiAnalysis' die photo. The photo has no reuse licence, "
                                 f"so it is linked below and not copied here. The inner contour is {en} and the outer one adds {l2en}. "
                                 "The outer contour has the area used in the table; where it cuts the shared L2 is only illustrative.")
        row["verify_note_zh"] = (f"图中就是 M6 本身：按 SemiAnalysis 裸片照片上描出的轮廓等比绘制。该照片未注明可转载，因此只在下方给出链接，没有复制到本站。"
                                 f"内圈为 {zh}，外圈再加上 {l2zh}。外圈面积与表中一致，但它在共享 L2 上的切分位置仅作示意。")
