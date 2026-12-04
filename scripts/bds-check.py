#!/usr/bin/env python3
"""
bds-check.py — kiểm tra 1 tập sau khi render: trích khung mẫu + ảnh safe zone TikTok.

  python3 scripts/bds-check.py ep004 --title-sec 4.6
  # --title-sec = ep.title.sec (mốc hết câu hook); bỏ trống thì đoán 3.5s

Ra 2 file (commit bằng git add -f vì outputs/ bị ignore):
  outputs/bds/<ep>-frames.png    4 khung: ảnh bìa · mở đầu 3D · tiêu đề · giữa tập
  outputs/bds/<ep>-safezone.jpg  6 khung tô đỏ vùng TikTok che (thêm cuối tập + màn kết)
Mở 2 ảnh ra xem: không chữ nào được nằm trong vùng đỏ, không mặt người bị cắt, credit đọc được.
"""
import argparse
import json
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
COVER = 0.2
HOOK3D_MIN = 3.2


def duration(mp4: Path) -> float:
    out = subprocess.run(
        ['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'json', str(mp4)],
        capture_output=True, text=True, check=True,
    ).stdout
    return float(json.loads(out)['format']['duration'])


def grab(mp4: Path, t: float, out: Path) -> None:
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(mp4), '-ss', f'{t:.2f}', '-frames:v', '1', str(out)], check=True)


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('ep')
    ap.add_argument('--title-sec', type=float, default=3.5)
    a = ap.parse_args()

    mp4 = ROOT / 'outputs' / 'bds' / f'{a.ep}.mp4'
    if not mp4.exists():
        sys.exit(f'Chưa có {mp4} — render trước: npm run render:bds -- {a.ep}')
    dur = duration(mp4)
    title_end = COVER + max(a.title_sec, HOOK3D_MIN)
    times = {
        'cover': 0.08,
        'hook3d': COVER + 2.0,
        'title': title_end - 0.3,
        'mid': dur * 0.45,
        'late': dur * 0.75,
        'outro': dur - 0.8,
    }
    tmp = Path(tempfile.mkdtemp(prefix=f'bds-check-{a.ep}-'))
    files = {}
    for k, t in times.items():
        files[k] = tmp / f'{k}.png'
        grab(mp4, t, files[k])

    frames = [Image.open(files[k]).convert('RGB').resize((540, 960)) for k in ('cover', 'hook3d', 'title', 'mid')]
    sheet = Image.new('RGB', (540 * 4 + 60, 1000), (10, 10, 10))
    for i, im in enumerate(frames):
        sheet.paste(im, (20 + i * 550, 20))
    out_frames = ROOT / 'outputs' / 'bds' / f'{a.ep}-frames.png'
    sheet.save(out_frames, optimize=True)

    out_safe = ROOT / 'outputs' / 'bds' / f'{a.ep}-safezone.jpg'
    subprocess.run(
        [sys.executable, str(ROOT / 'scripts' / 'bds-safezone.py'), *[str(files[k]) for k in times], '-o', str(out_safe), '--height', '640'],
        check=True, capture_output=True,
    )
    print(f'Video {dur:.1f}s · khung tại ' + ', '.join(f'{k} {t:.1f}s' for k, t in times.items()))
    print(f'Xong: {out_frames.relative_to(ROOT)}')
    print(f'Xong: {out_safe.relative_to(ROOT)}')


if __name__ == '__main__':
    main()
