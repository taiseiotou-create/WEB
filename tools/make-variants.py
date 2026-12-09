#!/usr/bin/env python3
"""画像の「小さい版」を作る道具。

大きな画像をブラウザが小さな枠に縮めて表示すると、ざらついて見えることがある。
そこで images/ の中の WebP 画像ごとに、幅 640・1200・2000 ピクセルの小さい版を
ていねいに縮小して作り、どの画像にどの幅があるかを images/sizes.js に書き出す。
サイト側（script.js）はこの一覧を見て、表示する大きさに合った版をブラウザに選ばせる。

使い方: 画像を足したり差し替えたりしたら  python3 tools/make-variants.py
"""
import json, pathlib, re
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
WIDTHS = [640, 1200, 2000]
sizes = {}
for p in sorted((ROOT / "images").rglob("*.webp")):
    if re.search(r"-w\d+\.webp$", p.name):
        continue  # すでに小さい版
    im = Image.open(p)
    im = im.convert("RGBA" if "A" in im.getbands() else "RGB")   # 背景が透明な画像は、透明のまま縮める
    made = []
    for w in WIDTHS:
        if w >= im.width * 0.9:
            continue  # 元とほぼ同じ大きさなら作らない
        out = p.with_name(f"{p.stem}-w{w}.webp")
        if not out.exists() or out.stat().st_mtime < p.stat().st_mtime:
            im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(out, "WEBP", quality=90, method=6)
        made.append(w)
    sizes[p.relative_to(ROOT).as_posix()] = [im.width, made]
# 元の画像が消えた小さい版は片づける
for p in (ROOT / "images").rglob("*-w*.webp"):
    src = p.with_name(re.sub(r"-w\d+\.webp$", ".webp", p.name))
    if not src.exists():
        p.unlink()
(ROOT / "images" / "sizes.js").write_text(
    "// tools/make-variants.py が自動で書き出す一覧（手で編集しない）。画像ごとの [元の幅, 小さい版の幅]\n"
    "window.IMG_SIZES = " + json.dumps(sizes, ensure_ascii=False, separators=(",", ":")) + ";\n")
print(len(sizes), "images")
