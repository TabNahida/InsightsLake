"""Die-shot annotation toolkit. Coordinates are ORIGINAL IMAGE PIXELS everywhere.

  python scripts/annotate.py info  SLUG
  python scripts/annotate.py view  SLUG OUT [x0 y0 x1 y1] [--ov] [--g regions|cpu|ip] [--only 0,3]
  python scripts/annotate.py snap  SLUG [--r 8] [--dry] [--only g:i,g:i]
  python scripts/annotate.py check SLUG

scripts/annotations/SLUG.json is the single source of truth for every contour:
  dieBox: [x0,y0,x1,y1]   physical die outline inside the image
  regions: [{label,labelZh,type,points}]      floorplan regions shown in the gallery
  contours: {key: [{label,labelZh,color,points}]}   CPU PPA / silicon IP contours
"""
import argparse, json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ANN = ROOT / "scripts" / "annotations"
IMG = ROOT / "docs" / "assets" / "img" / "dieshots"
COL = dict(cpu="#2dd4bf", ecore="#38bdf8", gpu="#4ade80", npu="#c084fc", cache="#fbbf24",
           mem="#fb923c", io="#fb7185", other="#cbd5e1")


def load(slug):
    return json.loads((ANN / f"{slug}.json").read_text(encoding="utf-8"))


def save(slug, d):
    (ANN / f"{slug}.json").write_text(dumps(d), encoding="utf-8")


def dumps(d):
    """Compact but diff-friendly: one contour per line."""
    j = lambda v: json.dumps(v, ensure_ascii=False)
    head = [f'  {j(k)}: {j(v)}' for k, v in d.items() if k not in ("regions", "contours")]
    regs = "  \"regions\": [\n" + ",\n".join("    " + j(r) for r in d["regions"]) + "\n  ]"
    cs = []
    for k, v in d.get("contours", {}).items():
        cs.append(f"    {j(k)}: [\n" + ",\n".join("      " + j(b) for b in v) + "\n    ]")
    head.append(regs)
    head.append('  "contours": {' + ("\n" + ",\n".join(cs) + "\n  " if cs else "") + "}")
    return "{\n" + ",\n".join(head) + "\n}\n"


def image(d):
    return Image.open(IMG / d["image"]).convert("RGB")


def iter_items(d):
    for i, r in enumerate(d["regions"]):
        yield "regions", i, r
    for k, bs in d.get("contours", {}).items():
        for i, b in enumerate(bs):
            yield k, i, b


def area(p):
    return abs(sum(p[i][0] * p[(i + 1) % len(p)][1] - p[(i + 1) % len(p)][0] * p[i][1] for i in range(len(p)))) / 2


def mm2(d, p):
    if not d.get("dieAreaMm2"):
        return None
    x0, y0, x1, y1 = d["dieBox"]
    return area(p) / ((x1 - x0) * (y1 - y0)) * d["dieAreaMm2"]


def font(s):
    for f in ("consola.ttf", "arial.ttf", "DejaVuSansMono.ttf"):
        try:
            return ImageFont.truetype(f, s)
        except OSError:
            pass
    return ImageFont.load_default()


def view(slug, out, box=None, ov=False, group=None, only=None, maxpx=1400):
    d = load(slug)
    im = image(d)
    W, H = im.size
    x0, y0, x1, y1 = box or (0, 0, W, H)
    x0, y0, x1, y1 = max(0, x0), max(0, y0), min(W, x1), min(H, y1)
    s = min(maxpx / max(x1 - x0, y1 - y0), 6)
    c = im.crop((x0, y0, x1, y1)).resize((round((x1 - x0) * s), round((y1 - y0) * s)), Image.LANCZOS)
    M = 44
    cv = Image.new("RGB", (c.width + 2 * M, c.height + 2 * M), "#fff")
    cv.paste(c, (M, M))
    dr = ImageDraw.Draw(cv, "RGBA")
    f = font(15)
    span = max(x1 - x0, y1 - y0)
    step = next(t for t in (10, 20, 25, 50, 100, 200, 250, 500) if span / t <= 22)
    sub = step / 5
    X = lambda v: M + (v - x0) * s
    Y = lambda v: M + (v - y0) * s
    v = np.ceil(x0 / sub) * sub
    while v <= x1:
        big = abs(v / step - round(v / step)) < 1e-6
        for a, b in ((M - (9 if big else 4), M), (M + c.height, M + c.height + (9 if big else 4))):
            dr.line((X(v), a, X(v), b), fill="#000")
        if big:
            t = str(int(round(v)))
            for yy in (M - 28, M + c.height + 11):
                dr.text((X(v) - f.getlength(t) / 2, yy), t, fill="#000", font=f)
            if not ov:
                dr.line((X(v), M, X(v), M + c.height), fill=(255, 255, 255, 70))
        v += sub
    v = np.ceil(y0 / sub) * sub
    while v <= y1:
        big = abs(v / step - round(v / step)) < 1e-6
        for a, b in ((M - (9 if big else 4), M), (M + c.width, M + c.width + (9 if big else 4))):
            dr.line((a, Y(v), b, Y(v)), fill="#000")
        if big:
            t = str(int(round(v)))
            dr.text((1, Y(v) - 8), t, fill="#000", font=f)
            dr.text((M + c.width + 10, Y(v) - 8), t, fill="#000", font=f)
            if not ov:
                dr.line((M, Y(v), M + c.width, Y(v)), fill=(255, 255, 255, 70))
        v += sub
    if ov:
        g2 = font(17)
        for g, i, r in iter_items(d):
            if group and g != group:
                continue
            if not group and g != "regions":
                continue
            if only and i not in only:
                continue
            p = [(X(a), Y(b)) for a, b in r["points"]]
            col = r.get("color") or COL.get(r.get("type"), "#fff")
            dr.line(p + [p[0]], fill="#000", width=4)
            dr.line(p + [p[0]], fill=col, width=2)
            tx, ty = min(a for a, _ in p), min(b for _, b in p)
            tx, ty = max(tx, M), max(ty, M)
            if tx < M + c.width - 20 and ty < M + c.height - 10 and max(a for a, _ in p) > M and max(b for _, b in p) > M:
                dr.text((tx + 5, ty + 4), f"{i} {r['label'][:26]}", fill=col, font=g2, stroke_width=2, stroke_fill="#000")
    cv.save(out, quality=88)
    print(out, cv.size, f"scale {s:.2f} view px per image px")


def edge_maps(im):
    """Boundary strength for vertical (gx) and horizontal (gy) lines, plus thin-white-line maps."""
    a = np.asarray(im).astype(np.float32)
    lab = np.stack([a[..., 0] * .3 + a[..., 1] * .59 + a[..., 2] * .11, a[..., 0] - a[..., 1], (a[..., 0] + a[..., 1]) / 2 - a[..., 2]], -1)
    k = 3
    def grad(ax):
        c = np.cumsum(np.insert(lab, 0, 0, axis=ax), axis=ax)
        n = lab.shape[ax]
        g = np.zeros(lab.shape[:2], np.float32)
        t = lambda i, j: np.take(c, range(i, j), axis=ax)
        left = (np.take(c, range(k, n - k + 1), axis=ax) - np.take(c, range(0, n - 2 * k + 1), axis=ax)) / k
        right = (np.take(c, range(2 * k, n + 1), axis=ax) - np.take(c, range(k, n - k + 1), axis=ax)) / k
        m = np.abs(right - left).sum(-1)
        sl = [slice(None)] * 2
        sl[ax] = slice(k, k + m.shape[ax])
        g[tuple(sl)] = m
        return g
    white = (a.min(-1) > 175).astype(np.float32)
    return grad(1), grad(0), white


def snap(slug, r=8, dry=False, only=None):
    d = load(slug)
    im = image(d)
    W, H = im.size
    gx, gy, white = edge_maps(im)
    tot = 0
    for g, i, reg in iter_items(d):
        if only and f"{g}:{i}" not in only:
            continue
        p = [list(map(float, q)) for q in reg["points"]]
        n = len(p)
        new = [q[:] for q in p]
        msg = []
        for e in range(n):
            a, b = p[e], p[(e + 1) % n]
            for ax in (0, 1):  # ax 0: vertical edge (x const)
                if abs(a[ax] - b[ax]) <= 1.5 and abs(a[1 - ax] - b[1 - ax]) >= 24:
                    lo, hi = sorted((a[1 - ax], b[1 - ax]))
                    pad = min(6, (hi - lo) * .1)
                    lo, hi = int(max(0, lo + pad)), int(min((H, W)[ax], hi - pad))
                    if hi - lo < 10:
                        continue
                    pos = (a[ax] + b[ax]) / 2
                    lim = (W, H)[ax]
                    if pos < 3 or pos > lim - 3:
                        continue
                    M = (gx, gy)[ax]
                    best = (-1, pos)
                    base = None
                    cand = []
                    for t in range(int(max(1, round(pos) - r)), int(min(lim - 2, round(pos) + r)) + 1):
                        line = M[lo:hi, t] if ax == 0 else M[t, lo:hi]
                        w = white[lo:hi, t] if ax == 0 else white[t, lo:hi]
                        # median rewards boundaries that run the full edge, not isolated bright cells
                        sc = .6 * np.median(line) + .4 * min(line.mean(), 2.5 * np.median(line) + 5)
                        frac = w.mean()
                        if frac > .6:
                            sc = 400 * frac  # annotator's drawn white separator wins outright
                        cand.append((sc * (1 - .035 * abs(t - pos)), t, frac))
                    best = max(cand)
                    if best[2] > .6:  # centre of the white line
                        ts = [t for sc, t, fr in cand if fr > .6 and abs(t - best[1]) <= 6]
                        tt = sum(ts) / len(ts) + .5
                    else:
                        tt = best[1]
                    if best[0] < 12:
                        continue
                    if abs(tt - pos) > .4:
                        msg.append(f"{'xy'[ax]}{pos:.0f}->{tt:.0f}")
                        tot += 1
                    new[e][ax] = tt
                    new[(e + 1) % n][ax] = tt
        if msg:
            print(f"{g}:{i} {reg['label'][:30]}: " + " ".join(msg))
        reg["points"] = [[int(round(x)), int(round(y))] for x, y in new]
    print(f"{tot} edges moved" + (" (dry)" if dry else ""))
    if not dry:
        save(slug, d)


def check(slug):
    d = load(slug)
    W, H = image(d).size
    ok = True
    def bad(m):
        nonlocal ok
        ok = False
        print("PROBLEM", m)
    x0, y0, x1, y1 = d["dieBox"]
    if not (0 <= x0 < x1 <= W and 0 <= y0 < y1 <= H):
        bad(f"dieBox {d['dieBox']} vs image {W}x{H}")
    try:
        from shapely.geometry import Polygon
    except ImportError:
        Polygon = None
    for g, i, r in iter_items(d):
        p = r["points"]
        if len(p) < 4: bad(f"{g}:{i} <4 points")
        if any(not (0 <= x <= W and 0 <= y <= H) for x, y in p): bad(f"{g}:{i} outside image")
        for a, b in zip(p, p[1:] + p[:1]):
            if a == b: bad(f"{g}:{i} duplicate vertex {a}")
            dx, dy = abs(a[0] - b[0]), abs(a[1] - b[1])
            if 0 < min(dx, dy) <= 4: bad(f"{g}:{i} nearly-straight edge {a}-{b}")
        if g == "regions" and r.get("type") not in COL: bad(f"{g}:{i} type {r.get('type')}")
        if not r.get("label") or not r.get("labelZh"): bad(f"{g}:{i} label missing")
        for s in (r.get("label", ""), r.get("labelZh", "")):
            if "\u2014" in s or "\u2013" in s: bad(f"{g}:{i} em/en dash")
        if Polygon and not Polygon(p).is_valid: bad(f"{g}:{i} self-intersecting")
        a = mm2(d, p)
        print(f"  {g}:{i:<2} {r.get('type', ''):6} {len(p):2}v {'' if a is None else f'{a:7.2f} mm2'} {r['label']}")
    if Polygon:
        R = [(i, r, Polygon(r["points"])) for i, r in enumerate(d["regions"])]
        for a in range(len(R)):
            for b in range(a + 1, len(R)):
                if R[a][2].is_valid and R[b][2].is_valid:
                    ov = R[a][2].intersection(R[b][2]).area
                    m = min(R[a][2].area, R[b][2].area)
                    if .01 < ov / m < .97:
                        bad(f"regions {R[a][0]} / {R[b][0]} partially overlap ({ov / m:.0%} of the smaller)")
    print("OK" if ok else "FIX THE PROBLEMS ABOVE")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser()
    ap.add_argument("cmd"); ap.add_argument("slug"); ap.add_argument("rest", nargs="*")
    ap.add_argument("--ov", action="store_true"); ap.add_argument("--g"); ap.add_argument("--only")
    ap.add_argument("--r", type=int, default=8); ap.add_argument("--dry", action="store_true")
    a = ap.parse_args()
    if a.cmd == "info":
        print((ANN / f"{a.slug}.json").read_text(encoding="utf-8")); print("image size", image(load(a.slug)).size)
    elif a.cmd == "view":
        view(a.slug, a.rest[0], tuple(map(int, a.rest[1:5])) if len(a.rest) >= 5 else None, a.ov, a.g,
             set(map(int, a.only.split(","))) if a.only else None)
    elif a.cmd == "snap":
        snap(a.slug, a.r, a.dry, set(a.only.split(",")) if a.only else None)
    elif a.cmd == "check":
        check(a.slug)
