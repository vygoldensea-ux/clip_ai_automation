#!/usr/bin/env python3
"""
bds-cutout.py — tách nền ảnh người (ngôi sao) → PNG nền trong suốt, cắt sát người, dùng cho ảnh bìa (ep.cover.cutout).

  pip install rembg            # lần đầu; model tải từ github.com/danielgatis/rembg (~900 MB với birefnet-portrait)
  python3 scripts/bds-cutout.py <ảnh-vào> public/bds/<ep>/<ten>-cutout.png
  # tuỳ chọn: --model birefnet-portrait (mặc định, tóc/râu đẹp) | isnet-general-use (nhẹ ~170 MB) | u2net_human_seg
  #           --bottom 0.62  (chỉ giữ phần trên: 0.62 = cắt ở 62% chiều cao người — chân dung nửa người đẹp hơn trên thumbnail)

Ảnh nền tối / áo tối: kiểm tra mép áo bằng cách ghép lên nền xám (script tự lưu <out>-check.jpg).
"""
import argparse

import numpy as np
from PIL import Image


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('src')
    ap.add_argument('out')
    ap.add_argument('--model', default='birefnet-portrait')
    ap.add_argument('--bottom', type=float, default=1.0, help='giữ từ đỉnh đầu tới tỉ lệ này của chiều cao người (0–1)')
    a = ap.parse_args()

    from rembg import new_session, remove  # import muộn để --help chạy được khi chưa cài

    im = Image.open(a.src).convert('RGB')
    cut = remove(im, session=new_session(a.model), post_process_mask=True)
    alpha = np.asarray(cut)[:, :, 3]
    ys, xs = np.where(alpha > 24)
    if not len(ys):
        raise SystemExit('Không tìm thấy người trong ảnh')
    top, bot = ys.min(), ys.max()
    bot = int(top + (bot - top) * a.bottom)
    cut = cut.crop((xs.min(), top, xs.max() + 1, bot + 1))
    if a.bottom < 1:
        # mờ dần 8% cuối để không bị cắt ngang cứng
        arr = np.asarray(cut).copy()
        h = arr.shape[0]
        n = max(1, int(h * 0.08))
        ramp = np.linspace(1, 0, n)[:, None]
        arr[h - n :, :, 3] = (arr[h - n :, :, 3] * ramp).astype(np.uint8)
        cut = Image.fromarray(arr)
    cut.save(a.out, optimize=True)
    chk = Image.new('RGBA', cut.size, (128, 128, 128, 255))
    chk.alpha_composite(cut)
    chk.convert('RGB').save(a.out.rsplit('.', 1)[0] + '-check.jpg', quality=85)
    print(f'Xong: {a.out} {cut.size} (model {a.model})')


if __name__ == '__main__':
    main()
