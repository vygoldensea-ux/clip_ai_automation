#!/usr/bin/env python3
"""
fetch-commons.py — tìm & tải ảnh Wikimedia Commons cho kênh Vũ Trụ BĐS (kèm tác giả + giấy phép).

  # Tìm ảnh (in kích thước | tên file | giấy phép | tác giả | ngày chụp)
  python3 scripts/fetch-commons.py search "One Thousand Museum" "David Beckham"

  # Tải ảnh (bản 1280px) vào public/bds/<ep>/, tên file đích:tên file Commons
  python3 scripts/fetch-commons.py get ep003 "otm-night.jpg=The World Famous One Thousand Museum- 1 of 2.jpg"

Lưu ý (rút ra từ ep003, máy cloud):
- Máy cloud thường CHỈ vào được Wikimedia; trang báo bị proxy chặn → ảnh báo nhờ kênh gửi.
- Chỉ tải bản thumbnail cỡ chuẩn (1280px, w.wiki/GHai). Tải ảnh gốc hoặc cỡ lạ → HTTP 429 "robot policy".
- Giữ User-Agent trung thực, nghỉ vài giây giữa các lần tải; API search hay bị 429 → script tự chờ & thử lại.
- KHÔNG đổi User-Agent giả trình duyệt để lách giới hạn.
- Ghi tác giả + giấy phép vào `credit` và CREDITS.md (bắt buộc với CC BY / CC BY-SA).
"""
import hashlib
import json
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

UA = 'vutrubds-clip-research/1.0 (educational video credits)'
ROOT = Path(__file__).resolve().parent.parent
WIDTH = 1280  # cỡ thumbnail chuẩn của Wikimedia


def fetch(url: str, tries: int = 8) -> bytes:
    for i in range(tries):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=90).read()
        except urllib.error.HTTPError as e:
            if e.code == 404:
                raise
            wait = max(int(e.headers.get('retry-after') or 0), 20 * (i + 1))
            print(f'  HTTP {e.code} — chờ {wait}s rồi thử lại', file=sys.stderr, flush=True)
            time.sleep(wait)
        except Exception as e:  # mạng chập chờn
            print(f'  lỗi {e} — thử lại', file=sys.stderr, flush=True)
            time.sleep(15)
    raise SystemExit(f'Bỏ cuộc: {url}')


def search(term: str, limit: int = 20) -> None:
    q = urllib.parse.urlencode({
        'action': 'query', 'generator': 'search', 'gsrsearch': term, 'gsrnamespace': 6, 'gsrlimit': limit,
        'prop': 'imageinfo', 'iiprop': 'size|extmetadata',
        'iiextmetadatafilter': 'LicenseShortName|Artist|DateTimeOriginal', 'format': 'json',
    })
    d = json.loads(fetch('https://commons.wikimedia.org/w/api.php?' + q))
    print(f'== {term}')
    for p in d.get('query', {}).get('pages', {}).values():
        ii = p['imageinfo'][0]
        m = ii.get('extmetadata', {})
        artist = re.sub('<[^>]+>', '', m.get('Artist', {}).get('value', '')).strip()[:40]
        print(f"{ii['width']}x{ii['height']} | {p['title'][5:]} | {m.get('LicenseShortName', {}).get('value', '')} | "
              f"{artist} | {m.get('DateTimeOriginal', {}).get('value', '')[:10]}")


def thumb_url(title: str) -> str:
    t = title.replace(' ', '_')
    h = hashlib.md5(t.encode()).hexdigest()
    q = urllib.parse.quote(t)
    return f'https://upload.wikimedia.org/wikipedia/commons/thumb/{h[0]}/{h[:2]}/{q}/{WIDTH}px-{q}'


def get(ep: str, pairs: list[str]) -> None:
    out = ROOT / 'public' / 'bds' / ep
    out.mkdir(parents=True, exist_ok=True)
    for pair in pairs:
        dst, title = pair.split('=', 1)
        data = fetch(thumb_url(title))
        (out / dst).write_bytes(data)
        print(f'OK {dst}  ← https://commons.wikimedia.org/wiki/File:{title.replace(" ", "_")}', flush=True)
        time.sleep(4)


if __name__ == '__main__':
    if len(sys.argv) < 3 or sys.argv[1] not in ('search', 'get'):
        sys.exit(__doc__)
    if sys.argv[1] == 'search':
        for term in sys.argv[2:]:
            search(term)
            time.sleep(3)
    else:
        get(sys.argv[2], sys.argv[3:])
