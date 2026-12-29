"""카드 목록용 작은 그림(720×405 WebP)을 만든다: python scripts/make-thumbs.py  (Pillow 필요)
원본은 src/assets/img/ 그대로 두고, 상세 페이지는 원본을 쓴다. 카드는 위쪽 기준 16:9 로 잘라 보이므로 같은 영역을 자른다."""
import json
from pathlib import Path

from PIL import Image

img = Path("src/assets/img")
out = img / "thumb"
out.mkdir(exist_ok=True)
for w in json.load(open("src/_data/works.json", encoding="utf-8")):
    im = Image.open(img / w["image"]).convert("RGB")
    h = round(im.width * 9 / 16)
    im = im.crop((0, 0, im.width, min(h, im.height)))
    im = im.resize((720, round(720 * im.height / im.width)), Image.LANCZOS)
    im.save(out / (Path(w["image"]).stem + ".webp"), "WEBP", quality=80, method=6)
# 상세 페이지용: 원본과 같은 크기의 WebP(손실 압축 품질 85) — <picture> 로 먼저 내려 주고 원본은 대체용
for w in json.load(open("src/_data/works.json", encoding="utf-8")):
    for f in w["figures"]:
        src = img / f["src"]
        Image.open(src).convert("RGB").save(img / (src.stem + ".webp"), "WEBP", quality=85, method=6)
print("done")
