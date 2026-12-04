#!/usr/bin/env python3
"""
bds-safezone.py — tô đỏ vùng bị giao diện TikTok che lên khung hình 1080×1920 (hoặc ảnh cùng tỉ lệ) để kiểm tra bố cục.

  python3 scripts/bds-safezone.py khung1.jpg khung2.jpg ... -o outputs/bds/<ep>-safezone.jpg

Safe zone TikTok (khớp SAFE trong src/bds/brand.ts):
  trên 250px (Following / For You) · dưới 450px (tên kênh, caption, nhạc, thanh menu)
  phải 140px từ y=370 trở xuống (avatar, tim, bình luận, lưu, chia sẻ) · trái 60px (lề)
"""
import argparse

from PIL import Image, ImageDraw

W, H = 1080, 1920
TOP, BOTTOM, LEFT, RIGHT, ICON_TOP = 250, 450, 60, 140, 370


def overlay(path: str) -> Image.Image:
    im = Image.open(path).convert('RGB')
    k = im.width / W
    ov = Image.new('RGBA', im.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(ov)
    red = (255, 40, 40, 90)
    d.rectangle([0, 0, im.width, TOP * k], fill=red)
    d.rectangle([0, (H - BOTTOM) * k, im.width, im.height], fill=red)
    d.rectangle([(W - RIGHT) * k, ICON_TOP * k, im.width, (H - BOTTOM) * k], fill=red)
    d.rectangle([0, TOP * k, LEFT * k, (H - BOTTOM) * k], fill=(255, 40, 40, 45))
    d.rectangle([LEFT * k, TOP * k, (W - RIGHT) * k, (H - BOTTOM) * k], outline=(0, 255, 120, 255), width=max(2, int(3 * k)))
    out = im.convert('RGBA')
    out.alpha_composite(ov)
    return out.convert('RGB')


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('images', nargs='+')
    ap.add_argument('-o', '--out', required=True)
    ap.add_argument('--height', type=int, default=760, help='chiều cao mỗi khung trong ảnh ghép')
    a = ap.parse_args()
    ims = [overlay(p) for p in a.images]
    ims = [im.resize((round(im.width * a.height / im.height), a.height)) for im in ims]
    gap = 12
    sheet = Image.new('RGB', (sum(i.width for i in ims) + gap * (len(ims) + 1), a.height + 2 * gap), (20, 20, 20))
    x = gap
    for im in ims:
        sheet.paste(im, (x, gap))
        x += im.width + gap
    sheet.save(a.out, quality=88)
    print(f'Xong: {a.out}')


if __name__ == '__main__':
    main()
