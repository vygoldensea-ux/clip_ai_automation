#!/usr/bin/env python3
"""
bds-lineart.py — tạo "bản vẽ nét vàng" (nền trong suốt) từ ảnh công trình, dùng cho mở đầu mô hình 3D (ep.hook3d.lines).

  python3 scripts/bds-lineart.py public/bds/ep003/otm-night.jpg public/bds/ep003/otm-night-lines.png
  # tuỳ chọn: --keep 0.12 (tỉ lệ điểm ảnh giữ làm nét, mặc định 12%) · --blur 1.4 (làm mềm trước khi tách nét) · --glow 5 (quầng sáng)

Ảnh ra cùng kích thước với ảnh vào → template đặt chồng khít lên ảnh thật (cùng focus / zoom).
"""
import argparse

import numpy as np
from PIL import Image, ImageFilter

GOLD = (255, 216, 102)


def sobel(a: np.ndarray) -> np.ndarray:
    p = np.pad(a, 1, mode='edge')
    gx = (p[:-2, 2:] + 2 * p[1:-1, 2:] + p[2:, 2:]) - (p[:-2, :-2] + 2 * p[1:-1, :-2] + p[2:, :-2])
    gy = (p[2:, :-2] + 2 * p[2:, 1:-1] + p[2:, 2:]) - (p[:-2, :-2] + 2 * p[:-2, 1:-1] + p[:-2, 2:])
    return np.hypot(gx, gy)


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('src')
    ap.add_argument('out')
    ap.add_argument('--keep', type=float, default=0.12, help='tỉ lệ điểm ảnh giữ làm nét (0.05–0.25)')
    ap.add_argument('--blur', type=float, default=1.4)
    ap.add_argument('--glow', type=float, default=5, help='bán kính quầng sáng vàng (0 = tắt)')
    a = ap.parse_args()

    im = Image.open(a.src).convert('L').filter(ImageFilter.GaussianBlur(a.blur))
    g = np.asarray(im, dtype=np.float32) / 255.0
    # cân bằng sáng cục bộ nhẹ để ảnh đêm / ngược sáng vẫn ra nét
    g = (g - g.mean()) / (g.std() + 1e-6)
    e = sobel(g)
    lo = np.quantile(e, 1 - a.keep)
    hi = np.quantile(e, 1 - a.keep * 0.25)
    alpha = np.clip((e - lo) / max(hi - lo, 1e-6), 0, 1)
    alpha_im = Image.fromarray((alpha * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(3))
    # quầng sáng vàng nướng sẵn vào ảnh (không dùng CSS drop-shadow: render nhiều luồng dễ lỗi khung)
    if a.glow > 0:
        core = np.asarray(alpha_im, dtype=np.float32) / 255.0
        halo = np.asarray(alpha_im.filter(ImageFilter.GaussianBlur(a.glow)), dtype=np.float32) / 255.0
        alpha_im = Image.fromarray((np.clip(np.maximum(core, halo * 1.8), 0, 1) * 255).astype(np.uint8))
    rgba = Image.new('RGBA', im.size, GOLD + (0,))
    rgba.putalpha(alpha_im)
    rgba.save(a.out, optimize=True)
    print(f'Xong: {a.out} {im.size} (giữ {a.keep:.0%} nét)')


if __name__ == '__main__':
    main()
