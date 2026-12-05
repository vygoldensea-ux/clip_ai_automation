"""Che ảnh đại diện + tên người bình luận trong ảnh chụp bình luận (kênh Vũ Trụ Nhà Vin).
  python3 scripts/vin-anon.py public/vin/ep04/shot-02-teo-truong.jpg [...]
Ghi đè file. Chỉ chạy 1 lần trên ảnh cắt gốc (chạy lại sẽ dò sai vì ảnh đã mờ).
Cách dò (ảnh bình luận Facebook chế độ sáng, cắt rộng ~1225–1262px):
  · avatar = vùng có màu ở cột 20–170 → khảm điểm ảnh + làm mờ trong hình tròn
  · tên = chữ ĐEN ĐẬM ở dòng đầu bên phải avatar (chữ xám "· 3 giờ", xanh "Theo dõi" không bị che)
     → phủ thanh xám đặc bo tròn.
"""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter


def mosaic(im, box, block):
    reg = im.crop(box)
    w, h = reg.size
    small = reg.resize((max(1, w // block), max(1, h // block)), Image.BILINEAR)
    return small.resize((w, h), Image.NEAREST).filter(ImageFilter.GaussianBlur(block * 0.45))


def anon(path):
    im = Image.open(path).convert('RGB')
    g = np.asarray(im.convert('L')).astype(int)
    H, W = g.shape
    # avatar
    av = g[:, 20:170] < 225
    ys, xs = np.where(av.any(1))[0], np.where(av.any(0))[0] + 20
    cx, cy = (xs.min() + xs.max()) / 2, (ys.min() + ys.max()) / 2
    r = max(xs.max() - xs.min(), ys.max() - ys.min()) / 2 + 3
    box = (int(cx - r), int(cy - r), int(cx + r), int(cy + r))
    mask = Image.new('L', (box[2] - box[0], box[3] - box[1]), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, mask.width - 1, mask.height - 1), fill=255)
    im.paste(mosaic(im, box, 22), box[:2], mask)
    # tên: chữ đen đậm ở dòng đầu
    rows = np.where((g[:, 170:] < 140).any(1))[0]
    top = rows[0]
    band = g[top:top + 46, 170:] < 70
    cols = np.where(band.any(0))[0] + 170
    # chỉ lấy cụm liền đầu tiên (khoảng trống > 40px = hết tên)
    end = cols[0]
    for c in cols[1:]:
        if c - end > 40:
            break
        end = c
    brow = np.where(band[:, cols[0] - 170:end - 170 + 1].any(1))[0]
    nb = (cols[0] - 8, top + brow.min() - 8, end + 8, top + brow.max() + 10)
    # thanh xám đặc bo tròn (kiểu khung chờ tải) — che kín, không đọc lại được
    ImageDraw.Draw(im).rounded_rectangle(nb, radius=(nb[3] - nb[1]) // 2, fill=(214, 216, 220))
    im.save(path, quality=94)
    print(path, 'avatar', box, 'tên', nb)


if __name__ == '__main__':
    for p in sys.argv[1:]:
        anon(p)
