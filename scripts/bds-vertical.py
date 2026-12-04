#!/usr/bin/env python3
"""
bds-vertical.py — biến ảnh NGANG (phối cảnh / flycam căn nhà) thành ảnh DỌC 1080×1920 cho mở đầu 3D (hook3d):
căn nhà nằm giữa, rõ nét; phần trên/dưới là chính ảnh đó làm mờ + tối → nét vàng (bds-lineart.py) chỉ bám vào căn nhà.

  python3 scripts/bds-vertical.py <ảnh-ngang> public/bds/<ep>/<ten>-vertical.jpg --crop 0.08,0.78 --y 0.45
    --crop a,b   giữ dải ngang từ a đến b (tỉ lệ bề rộng ảnh) — bao trọn căn nhà
    --y 0.45     tâm dải ảnh nét nằm ở 45% chiều cao khung (chừa chỗ cho tiêu đề phía dưới)
Sau đó: python3 scripts/bds-lineart.py <ten>-vertical.jpg <ten>-vertical-lines.png --glow 5
"""
import argparse

from PIL import Image, ImageEnhance, ImageFilter

W, H = 1080, 1920


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('src')
    ap.add_argument('out')
    ap.add_argument('--crop', default='0,1')
    ap.add_argument('--y', type=float, default=0.45)
    a = ap.parse_args()
    im = Image.open(a.src).convert('RGB')
    # nền: phủ kín khung, mờ mạnh, tối
    k = max(W / im.width, H / im.height)
    bg = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    bg = bg.crop(((bg.width - W) // 2, (bg.height - H) // 2, (bg.width - W) // 2 + W, (bg.height - H) // 2 + H))
    bg = ImageEnhance.Brightness(bg.filter(ImageFilter.GaussianBlur(40))).enhance(0.45)
    # dải nét: cắt ngang theo --crop, phóng vừa bề rộng khung
    x0, x1 = (float(v) for v in a.crop.split(','))
    fg = im.crop((round(x0 * im.width), 0, round(x1 * im.width), im.height))
    fg = fg.resize((W, round(fg.height * W / fg.width)), Image.LANCZOS)
    fg = fg.filter(ImageFilter.UnsharpMask(radius=2, percent=60, threshold=3))
    top = round(a.y * H - fg.height / 2)
    # mép trên/dưới dải nét hoà dần vào nền (60px)
    mask = Image.new('L', fg.size, 255)
    fade = 60
    for i in range(fade):
        v = round(255 * i / fade)
        for y in (i, fg.height - 1 - i):
            mask.paste(v, (0, y, W, y + 1))
    bg.paste(fg, (0, top), mask)
    bg.save(a.out, quality=92)
    print(f'Xong: {a.out} · dải nét y {top}–{top + fg.height}')


if __name__ == '__main__':
    main()
